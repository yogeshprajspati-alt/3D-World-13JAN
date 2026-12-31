import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { COLLISION_GROUPS, CITY_CONFIG } from './World.js';

const SHIRT_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ec4899', '#06b6d4'];
const PANTS_COLORS = ['#1e293b', '#334155', '#475569', '#1d4ed8', '#78350f'];
const SKIN_COLORS = ['#fbd3b6', '#f3c19d', '#d99b6c', '#9c6644'];
const HAIR_COLORS = ['#1f2937', '#78350f', '#d97706', '#9ca3af'];

// Shared geometries across all pedestrians for 60 FPS performance
const GEO = {
  torso: new THREE.BoxGeometry(0.46, 0.62, 0.26),
  head: new THREE.BoxGeometry(0.32, 0.32, 0.32),
  hair: new THREE.BoxGeometry(0.34, 0.12, 0.34),
  arm: new THREE.BoxGeometry(0.15, 0.54, 0.15),
  leg: new THREE.BoxGeometry(0.18, 0.62, 0.18),
};

// Local offsets when attached to animated rig
const LIMB_LOCAL_POS = {
  torso: new THREE.Vector3(0, 1.02, 0),
  head: new THREE.Vector3(0, 1.54, 0),
  leftArm: new THREE.Vector3(-0.33, 1.02, 0),
  rightArm: new THREE.Vector3(0.33, 1.02, 0),
  leftLeg: new THREE.Vector3(-0.13, 0.36, 0),
  rightLeg: new THREE.Vector3(0.13, 0.36, 0),
};

function createNameTagMaterial({ width, height, bgColor, borderColor, font, text }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const padX = 12;
    const padY = 10;
    const rectW = width - padX * 2;
    const rectH = height - padY * 2;
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(padX, padY, rectW, rectH, rectH / 2);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = borderColor;
    ctx.stroke();

    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fef08a';
    ctx.fillText(text, width / 2, height / 2 + 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
}

let sharedDeepakLabelMat = null;
function getDeepakLabelMaterial() {
  if (!sharedDeepakLabelMat) {
    sharedDeepakLabelMat = createNameTagMaterial({
      width: 256,
      height: 80,
      bgColor: 'rgba(15, 23, 42, 0.82)',
      borderColor: '#facc15',
      font: '900 34px "Trebuchet MS", system-ui, sans-serif',
      text: 'Deepak',
    });
  }
  return sharedDeepakLabelMat;
}

let sharedPartyLabelMat = null;
function getPartyLabelMaterial() {
  if (!sharedPartyLabelMat) {
    sharedPartyLabelMat = createNameTagMaterial({
      width: 320,
      height: 88,
      bgColor: 'rgba(88, 28, 135, 0.9)',
      borderColor: '#fde047',
      font: '900 32px "Trebuchet MS", system-ui, sans-serif',
      text: '🥳 Party Deepak',
    });
  }
  return sharedPartyLabelMat;
}

class Pedestrian {
  constructor(scene, physicsWorld, worldMaterial, sidewalkNodes, buildingBoxes, options = {}) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.worldMaterial = worldMaterial;
    this.sidewalkNodes = sidewalkNodes;
    this.buildingBoxes = buildingBoxes || [];

    this.isParty = Boolean(options.isParty);
    this.partyIndex = options.partyIndex ?? -1;
    this.partyHome = options.homePos ? options.homePos.clone() : null;
    this.cheerTarget = null;
    this.cheerCenter = null;
    this.inactive = false;

    this.state = 'walk'; // 'walk' | 'flee' | 'cheer' | 'ragdoll'
    this.walkSpeed = 1.55 + Math.random() * 0.65;
    this.fleeSpeed = 2.55 + Math.random() * 0.65;
    this.animTime = Math.random() * 10;

    this.currentNode = null;
    this.prevNodeId = -1;
    this.targetPos = new THREE.Vector3();
    this.laneOffset = new THREE.Vector3((Math.random() - 0.5) * 1.5, 0, (Math.random() - 0.5) * 1.5);

    this.ragdollTimer = 0;
    this.ragdollDuration = 4.2;
    this.ragdollBodies = [];
    this.ragdollConstraints = [];

    this._buildVisuals();
    if (this.isParty && this.partyHome) {
      this.spawnAtPartyHome();
    } else {
      this.respawn(null);
    }
  }

  _buildVisuals() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    this.materials = {
      shirt: new THREE.MeshLambertMaterial({ color: pick(SHIRT_COLORS) }),
      pants: new THREE.MeshLambertMaterial({ color: pick(PANTS_COLORS) }),
      skin: new THREE.MeshLambertMaterial({ color: pick(SKIN_COLORS) }),
      hair: new THREE.MeshLambertMaterial({ color: pick(HAIR_COLORS) }),
    };

    this.rig = new THREE.Group();

    this.parts = {
      torso: new THREE.Mesh(GEO.torso, this.materials.shirt),
      head: new THREE.Mesh(GEO.head, this.materials.skin),
      leftArm: new THREE.Mesh(GEO.arm, this.materials.shirt),
      rightArm: new THREE.Mesh(GEO.arm, this.materials.shirt),
      leftLeg: new THREE.Mesh(GEO.leg, this.materials.pants),
      rightLeg: new THREE.Mesh(GEO.leg, this.materials.pants),
    };

    // Hair cap on head
    const hair = new THREE.Mesh(GEO.hair, this.materials.hair);
    hair.position.set(0, 0.14, 0);
    this.parts.head.add(hair);

    // Party hat & golden beacon for Party Deepak targets
    if (this.isParty) {
      const hatMat = new THREE.MeshLambertMaterial({ color: '#ec4899' });
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.42, 8), hatMat);
      hat.position.set(0, 0.36, 0);
      this.parts.head.add(hat);

      const pomMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), pomMat);
      pom.position.set(0, 0.58, 0);
      this.parts.head.add(pom);

      const ringMat = new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      this.partyRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.85, 24), ringMat);
      this.partyRing.rotation.x = -Math.PI / 2;
      this.partyRing.position.y = -0.08;
      this.rig.add(this.partyRing);

      const beamMat = new THREE.MeshBasicMaterial({
        color: '#f472b6',
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.partyBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 1.15, 26, 12, 1, true),
        beamMat
      );
      this.partyBeam.position.y = 13;
      this.rig.add(this.partyBeam);
    }

    Object.values(this.parts).forEach((mesh) => {
      mesh.castShadow = true;
      this.rig.add(mesh);
    });

    // Overhead nametag
    this.nameSprite = new THREE.Sprite(
      this.isParty ? getPartyLabelMaterial() : getDeepakLabelMaterial()
    );
    this.nameSprite.position.set(0, this.isParty ? 2.45 : 2.15, 0);
    this.nameSprite.scale.set(this.isParty ? 1.95 : 1.45, this.isParty ? 0.54 : 0.45, 1);
    this.rig.add(this.nameSprite);

    this._resetRigLocalTransforms();
    this.scene.add(this.rig);

    // Separate world-space group used during ragdoll mode
    this.ragdollGroup = new THREE.Group();
    this.ragdollGroup.visible = false;
    this.scene.add(this.ragdollGroup);
  }

  _resetRigLocalTransforms() {
    for (const [name, mesh] of Object.entries(this.parts)) {
      if (mesh.parent !== this.rig) {
        this.rig.add(mesh);
      }
      mesh.position.copy(LIMB_LOCAL_POS[name]);
      mesh.rotation.set(0, 0, 0);
      mesh.quaternion.identity();
    }
  }

  _setOpacity(alpha) {
    const isTransparent = alpha < 0.999;
    for (const mat of Object.values(this.materials)) {
      mat.transparent = isTransparent;
      mat.opacity = alpha;
    }
  }

  spawnAtPartyHome() {
    if (!this.partyHome) return;
    this._cleanupRagdollPhysics();
    this._resetRigLocalTransforms();
    this._setOpacity(1);
    this.inactive = false;
    this.cheerTarget = null;
    this.cheerCenter = null;
    this.ragdollGroup.visible = false;
    this.rig.visible = true;
    this.state = 'walk';
    this.ragdollTimer = 0;
    this.rig.position.set(this.partyHome.x, 0.14, this.partyHome.z);
  }

  respawn(carPos) {
    this._cleanupRagdollPhysics();
    this._resetRigLocalTransforms();
    this._setOpacity(1);

    this.inactive = false;
    this.cheerTarget = null;
    this.cheerCenter = null;
    this.ragdollGroup.visible = false;
    this.rig.visible = true;
    this.state = 'walk';
    this.ragdollTimer = 0;

    // Pick a sidewalk node at least 14m away from the car so nearby Deepaks are easy to spot
    let chosen = this.sidewalkNodes[Math.floor(Math.random() * this.sidewalkNodes.length)];
    if (carPos) {
      for (let tries = 0; tries < 15; tries++) {
        const cand = this.sidewalkNodes[Math.floor(Math.random() * this.sidewalkNodes.length)];
        const dx = cand.x - carPos.x;
        const dz = cand.z - carPos.z;
        if (dx * dx + dz * dz > 14 * 14) {
          chosen = cand;
          break;
        }
      }
    }

    this.currentNode = chosen;
    this.prevNodeId = -1;
    this.rig.position.set(
      chosen.x + this.laneOffset.x,
      0.14,
      chosen.z + this.laneOffset.z
    );
    this._pickNextTarget();
  }

  _pickNextTarget() {
    if (!this.currentNode || this.currentNode.neighbors.length === 0) return;
    const neighbors = this.currentNode.neighbors;
    const candidates =
      neighbors.length > 1 ? neighbors.filter((id) => id !== this.prevNodeId) : neighbors;
    const nextId = candidates[Math.floor(Math.random() * candidates.length)];
    this.prevNodeId = this.currentNode.id;
    this.currentNode = this.sidewalkNodes[nextId];
    this.targetPos.set(
      this.currentNode.x + this.laneOffset.x,
      0.14,
      this.currentNode.z + this.laneOffset.z
    );
  }

  getWorldPosition(out = new THREE.Vector3()) {
    if (this.state === 'ragdoll' && this.ragdollBodies.length > 0) {
      const p = this.ragdollBodies[0].position;
      return out.set(p.x, p.y, p.z);
    }
    return out.copy(this.rig.position).add(new THREE.Vector3(0, 1.0, 0));
  }

  triggerHit(carPos, carVelocity) {
    if (this.state === 'ragdoll') return false;

    this.state = 'ragdoll';
    this.ragdollTimer = 0;

    // Capture world transforms of each limb before switching parent
    this.rig.updateMatrixWorld(true);
    const limbTransforms = {};
    for (const [name, mesh] of Object.entries(this.parts)) {
      const wp = new THREE.Vector3();
      const wq = new THREE.Quaternion();
      mesh.getWorldPosition(wp);
      mesh.getWorldQuaternion(wq);
      limbTransforms[name] = { pos: wp, quat: wq };
    }

    this.rig.visible = false;
    this.ragdollGroup.visible = true;
    for (const mesh of Object.values(this.parts)) {
      this.ragdollGroup.add(mesh);
    }

    const ragdollMat = this.worldMaterial;
    const makeBody = (name, shape, mass) => {
      const { pos, quat } = limbTransforms[name];
      const body = new CANNON.Body({
        mass,
        material: ragdollMat,
        linearDamping: 0.08,
        angularDamping: 0.15,
        collisionFilterGroup: COLLISION_GROUPS.RAGDOLL,
        collisionFilterMask:
          COLLISION_GROUPS.WORLD | COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      body.addShape(shape);
      body.position.set(pos.x, pos.y, pos.z);
      body.quaternion.set(quat.x, quat.y, quat.z, quat.w);
      this.physicsWorld.addBody(body);
      this.ragdollBodies.push(body);
      return { body, mesh: this.parts[name] };
    };

    const torso = makeBody('torso', new CANNON.Box(new CANNON.Vec3(0.22, 0.3, 0.13)), 32);
    const head = makeBody('head', new CANNON.Sphere(0.17), 7);
    const leftArm = makeBody('leftArm', new CANNON.Box(new CANNON.Vec3(0.075, 0.26, 0.075)), 5);
    const rightArm = makeBody('rightArm', new CANNON.Box(new CANNON.Vec3(0.075, 0.26, 0.075)), 5);
    const leftLeg = makeBody('leftLeg', new CANNON.Box(new CANNON.Vec3(0.09, 0.3, 0.09)), 9);
    const rightLeg = makeBody('rightLeg', new CANNON.Box(new CANNON.Vec3(0.09, 0.3, 0.09)), 9);

    this.ragdollPartMap = [torso, head, leftArm, rightArm, leftLeg, rightLeg];

    const link = (bodyA, pivotA, bodyB, pivotB) => {
      const c = new CANNON.PointToPointConstraint(bodyA, pivotA, bodyB, pivotB, 1e6);
      this.physicsWorld.addConstraint(c);
      this.ragdollConstraints.push(c);
    };

    // Connect head, arms, and legs to torso
    link(torso.body, new CANNON.Vec3(0, 0.34, 0), head.body, new CANNON.Vec3(0, -0.18, 0));
    link(torso.body, new CANNON.Vec3(-0.31, 0.24, 0), leftArm.body, new CANNON.Vec3(0, 0.24, 0));
    link(torso.body, new CANNON.Vec3(0.31, 0.24, 0), rightArm.body, new CANNON.Vec3(0, 0.24, 0));
    link(torso.body, new CANNON.Vec3(-0.13, -0.32, 0), leftLeg.body, new CANNON.Vec3(0, 0.28, 0));
    link(torso.body, new CANNON.Vec3(0.13, -0.32, 0), rightLeg.body, new CANNON.Vec3(0, 0.28, 0));

    // Compute arcade launch velocity based on car speed and impact angle
    const carVel = new THREE.Vector3(carVelocity.x, 0, carVelocity.z);
    const carSpeed = carVel.length();
    const pedPos = limbTransforms.torso.pos;
    const deflect = new THREE.Vector3(pedPos.x - carPos.x, 0, pedPos.z - carPos.z);
    if (deflect.lengthSq() > 0.001) deflect.normalize();

    const dir = carSpeed > 0.5 ? carVel.clone().normalize().lerp(deflect, 0.35).normalize() : deflect;
    const launchHorizontal = carSpeed * 1.2 + 5.0;
    const launchUp = Math.min(18, 4.2 + carSpeed * 0.42);

    for (const { body } of this.ragdollPartMap) {
      const jitter = 0.85 + Math.random() * 0.35;
      body.velocity.set(
        dir.x * launchHorizontal * jitter,
        launchUp * (0.9 + Math.random() * 0.25),
        dir.z * launchHorizontal * jitter
      );
      body.angularVelocity.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      );
    }

    return true;
  }

  _cleanupRagdollPhysics() {
    for (const c of this.ragdollConstraints) {
      this.physicsWorld.removeConstraint(c);
    }
    this.ragdollConstraints = [];
    for (const b of this.ragdollBodies) {
      this.physicsWorld.removeBody(b);
    }
    this.ragdollBodies = [];
    this.ragdollPartMap = null;
  }

  update(dt, carPos, carSpeed) {
    if (this.inactive) return;

    if (this.state === 'ragdoll') {
      this.ragdollTimer += dt;

      if (this.ragdollPartMap) {
        for (const { body, mesh } of this.ragdollPartMap) {
          mesh.position.set(body.position.x, body.position.y, body.position.z);
          mesh.quaternion.set(
            body.quaternion.x,
            body.quaternion.y,
            body.quaternion.z,
            body.quaternion.w
          );
        }
      }

      if (this.ragdollTimer >= this.ragdollDuration - 0.85) {
        const fadeProgress = Math.max(0, (this.ragdollDuration - this.ragdollTimer) / 0.85);
        this._setOpacity(fadeProgress);
      }

      if (this.ragdollTimer >= this.ragdollDuration) {
        if (this.isParty) {
          this._cleanupRagdollPhysics();
          this.ragdollGroup.visible = false;
          this.rig.visible = false;
          this.inactive = true;
        } else {
          this.respawn(carPos);
        }
      }
      return;
    }

    // Special cheerful dance-in-place behavior for Party Deepaks so they stay easy to bump!
    if (this.isParty && this.partyHome) {
      this.animTime += dt * 7.5;
      const angle = this.animTime * 0.25 + this.partyIndex * 2;
      this.rig.position.set(
        this.partyHome.x + Math.cos(angle) * 1.6,
        0.14 + Math.abs(Math.sin(this.animTime * 0.9)) * 0.28,
        this.partyHome.z + Math.sin(angle) * 1.6
      );
      this.rig.rotation.y = Math.atan2(carPos.x - this.rig.position.x, carPos.z - this.rig.position.z);

      const swing = Math.sin(this.animTime);
      this.parts.leftArm.rotation.x = -2.4 + swing * 0.55;
      this.parts.rightArm.rotation.x = -2.4 - swing * 0.55;
      this.parts.leftLeg.rotation.x = swing * 0.4;
      this.parts.rightLeg.rotation.x = -swing * 0.4;
      return;
    }

    // Cheering around the Birthday Cake Stage at Finale!
    if (this.state === 'cheer' && this.cheerTarget) {
      const pos = this.rig.position;
      const dx = this.cheerTarget.x - pos.x;
      const dz = this.cheerTarget.z - pos.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.45) {
        const jogSpeed = 4.2;
        pos.x += (dx / dist) * jogSpeed * dt;
        pos.z += (dz / dist) * jogSpeed * dt;
        pos.y = 0.14;
        this.rig.rotation.y = Math.atan2(dx, dz);
        this.animTime += dt * 11;
        const swing = Math.sin(this.animTime);
        this.parts.leftArm.rotation.x = -2.1 + swing * 0.4;
        this.parts.rightArm.rotation.x = -2.1 - swing * 0.4;
        this.parts.leftLeg.rotation.x = swing * 0.65;
        this.parts.rightLeg.rotation.x = -swing * 0.65;
      } else {
        this.animTime += dt * 8.5;
        pos.y = 0.14 + Math.abs(Math.sin(this.animTime * 0.9)) * 0.34;
        if (this.cheerCenter) {
          this.rig.rotation.y = Math.atan2(this.cheerCenter.x - pos.x, this.cheerCenter.z - pos.z);
        }
        const swing = Math.sin(this.animTime);
        this.parts.leftArm.rotation.x = -2.65 + swing * 0.42;
        this.parts.rightArm.rotation.x = -2.65 - swing * 0.42;
        this.parts.leftLeg.rotation.x = swing * 0.28;
        this.parts.rightLeg.rotation.x = -swing * 0.28;
      }
      return;
    }

    // AI Walk / Flee update (forgiving flee radius & relaxed speed)
    const pos = this.rig.position;
    const dxCar = pos.x - carPos.x;
    const dzCar = pos.z - carPos.z;
    const distSq = dxCar * dxCar + dzCar * dzCar;

    const fleeRadius = carSpeed > 4 ? 9.5 : 5.5;
    if (distSq < fleeRadius * fleeRadius) {
      this.state = 'flee';
    } else if (this.state === 'flee' && distSq > 15 * 15) {
      this.state = 'walk';
      // Snap target to nearest sidewalk node
      let best = this.sidewalkNodes[0];
      let bestDist = Infinity;
      for (const n of this.sidewalkNodes) {
        const d = (n.x - pos.x) ** 2 + (n.z - pos.z) ** 2;
        if (d < bestDist) {
          bestDist = d;
          best = n;
        }
      }
      this.currentNode = best;
      this.targetPos.set(best.x + this.laneOffset.x, 0.14, best.z + this.laneOffset.z);
    }

    let moveX = 0;
    let moveZ = 0;
    let speed = this.walkSpeed;

    if (this.state === 'flee') {
      const dist = Math.max(0.01, Math.sqrt(distSq));
      moveX = dxCar / dist;
      moveZ = dzCar / dist;
      speed = this.fleeSpeed;
    } else {
      const tx = this.targetPos.x - pos.x;
      const tz = this.targetPos.z - pos.z;
      const tDist = Math.hypot(tx, tz);
      if (tDist < 0.65) {
        this._pickNextTarget();
      } else {
        moveX = tx / tDist;
        moveZ = tz / tDist;
      }
    }

    const bound = CITY_CONFIG.boundaryHalfSize - 4;
    pos.x = THREE.MathUtils.clamp(pos.x + moveX * speed * dt, -bound, bound);
    pos.z = THREE.MathUtils.clamp(pos.z + moveZ * speed * dt, -bound, bound);

    // Keep walking/fleeing pedestrians outside building footprints
    for (const box of this.buildingBoxes) {
      if (pos.x > box.minX && pos.x < box.maxX && pos.z > box.minZ && pos.z < box.maxZ) {
        const dLeft = pos.x - box.minX;
        const dRight = box.maxX - pos.x;
        const dTop = pos.z - box.minZ;
        const dBottom = box.maxZ - pos.z;
        const m = Math.min(dLeft, dRight, dTop, dBottom);
        if (m === dLeft) pos.x = box.minX;
        else if (m === dRight) pos.x = box.maxX;
        else if (m === dTop) pos.z = box.minZ;
        else pos.z = box.maxZ;
      }
    }

    if (moveX !== 0 || moveZ !== 0) {
      const targetYaw = Math.atan2(moveX, moveZ);
      this.rig.rotation.y = targetYaw;
    }

    // Limb animation
    this.animTime += dt * (this.state === 'flee' ? 14 : 6.5);
    const swing = Math.sin(this.animTime);

    if (this.state === 'flee') {
      // Arms raised in panic!
      this.parts.leftArm.rotation.x = -2.45 + swing * 0.45;
      this.parts.rightArm.rotation.x = -2.45 - swing * 0.45;
      this.parts.leftLeg.rotation.x = swing * 0.85;
      this.parts.rightLeg.rotation.x = -swing * 0.85;
    } else {
      this.parts.leftArm.rotation.x = -swing * 0.48;
      this.parts.rightArm.rotation.x = swing * 0.48;
      this.parts.leftLeg.rotation.x = swing * 0.55;
      this.parts.rightLeg.rotation.x = -swing * 0.55;
    }
  }

  dispose() {
    this._cleanupRagdollPhysics();
    this.scene.remove(this.rig);
    this.scene.remove(this.ragdollGroup);
    Object.values(this.materials).forEach((m) => m.dispose());
  }
}

export class PedestrianManager {
  constructor(scene, physicsWorld, worldMaterial, sidewalkNodes, buildingBoxes, count = 42) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.worldMaterial = worldMaterial;
    this.sidewalkNodes = sidewalkNodes;
    this.buildingBoxes = buildingBoxes;

    this.pedestrians = [];
    for (let i = 0; i < count; i++) {
      this.pedestrians.push(
        new Pedestrian(scene, physicsWorld, worldMaterial, sidewalkNodes, buildingBoxes)
      );
    }
    this.partyPedestrians = [];
  }

  spawnPartyDeepaks(positions) {
    this.clearPartyDeepaks();
    positions.forEach((p, idx) => {
      const partyPed = new Pedestrian(
        this.scene,
        this.physicsWorld,
        this.worldMaterial,
        this.sidewalkNodes,
        this.buildingBoxes,
        {
          isParty: true,
          partyIndex: idx,
          homePos: new THREE.Vector3(p.x, 0.14, p.z),
        }
      );
      this.partyPedestrians.push(partyPed);
    });
  }

  clearPartyDeepaks() {
    for (const ped of this.partyPedestrians) {
      ped.dispose();
    }
    this.partyPedestrians = [];
  }

  _getNearestFrom(list, carPos) {
    let best = null;
    let bestDistSq = Infinity;
    for (const ped of list) {
      if (ped.inactive || ped.state === 'ragdoll') continue;
      const dx = ped.rig.position.x - carPos.x;
      const dz = ped.rig.position.z - carPos.z;
      const d = dx * dx + dz * dz;
      if (d < bestDistSq) {
        bestDistSq = d;
        best = ped.rig.position;
      }
    }
    return best;
  }

  getNearestActivePos(carPos) {
    return this._getNearestFrom(this.pedestrians, carPos);
  }

  getNearestPartyPos(carPos) {
    return this._getNearestFrom(this.partyPedestrians, carPos);
  }

  update(dt, carPos, carVel, carQuat, prevCarPos, onHit) {
    const carSpeed = Math.hypot(carVel.x, carVel.z);

    // Build car inverse transform to test generous OBB around car chassis
    const invQuat = carQuat.clone().invert();
    const localPt = new THREE.Vector3();
    const pedPos = new THREE.Vector3();
    const midCarPos = new THREE.Vector3().lerpVectors(prevCarPos, carPos, 0.5);

    const all =
      this.partyPedestrians.length > 0
        ? [...this.pedestrians, ...this.partyPedestrians]
        : this.pedestrians;

    for (const ped of all) {
      ped.update(dt, carPos, carSpeed);

      if (!ped.inactive && ped.state !== 'ragdoll' && carSpeed >= 1.1) {
        ped.getWorldPosition(pedPos);

        // Check both current car position and swept midpoint to prevent high-speed tunneling
        const hitCurrent = this._isInsideCarBox(pedPos, carPos, invQuat, localPt);
        const hitMid = !hitCurrent && this._isInsideCarBox(pedPos, midCarPos, invQuat, localPt);

        if (hitCurrent || hitMid) {
          if (ped.triggerHit(carPos, carVel)) {
            onHit(pedPos.clone(), carSpeed, ped);
          }
        }
      }
    }
  }

  _isInsideCarBox(pedPos, carCenter, invCarQuat, scratch) {
    scratch.copy(pedPos).sub(carCenter).applyQuaternion(invCarQuat);
    return Math.abs(scratch.x) < 1.75 && Math.abs(scratch.y) < 1.85 && Math.abs(scratch.z) < 2.85;
  }

  celebrateAroundStage(stagePos, count = 10) {
    let assigned = 0;
    for (const ped of this.pedestrians) {
      if (assigned >= count) break;
      if (ped.inactive || ped.state === 'ragdoll') continue;

      const angle = (assigned / count) * Math.PI * 2 + 0.25;
      const rad = 8.4;
      const tx = stagePos.x + Math.cos(angle) * rad;
      const tz = stagePos.z + Math.sin(angle) * rad;

      // Bring distant Deepaks closer onto the plaza edge so they arrive promptly
      const curDist = Math.hypot(ped.rig.position.x - tx, ped.rig.position.z - tz);
      if (curDist > 26) {
        ped.rig.position.set(
          stagePos.x + Math.cos(angle) * 16,
          0.14,
          stagePos.z + Math.sin(angle) * 16
        );
      }

      ped.state = 'cheer';
      ped.cheerTarget = new THREE.Vector3(tx, 0.14, tz);
      ped.cheerCenter = stagePos.clone();
      assigned++;
    }
  }

  resetAll(carPos) {
    this.clearPartyDeepaks();
    for (const ped of this.pedestrians) {
      ped.respawn(carPos);
    }
  }
}
