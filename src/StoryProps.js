import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { COLLISION_GROUPS } from './World.js';

const GIFT_COLORS = ['#ec4899', '#38bdf8', '#a855f7'];
const BALLOON_COLORS = ['#f472b6', '#facc15', '#38bdf8', '#c084fc', '#fb7185', '#34d399'];
const FIREWORK_COLORS = ['#f472b6', '#fde047', '#38bdf8', '#a855f7', '#fb7185', '#4ade80'];
const PETAL_COLORS = ['#f9a8d4', '#fde047', '#c4b5fd', '#7dd3fc'];

/**
 * Renders 3D story collectibles (gift boxes), the grand Birthday Cake stage,
 * celebratory sky fireworks, and drifting night petals.
 */
export class StoryProps {
  constructor(scene, physicsWorld = null, worldMaterial = null) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.worldMaterial = worldMaterial;
    this.elapsed = 0;

    this.gifts = [];
    this.giftGroup = new THREE.Group();
    this.scene.add(this.giftGroup);

    this.exploreGifts = [];
    this.exploreGiftGroup = new THREE.Group();
    this.scene.add(this.exploreGiftGroup);

    this.stageGroup = new THREE.Group();
    this.stageGroup.visible = false;
    this.stagePos = new THREE.Vector3(0, 0, 0);
    this.stageActive = false;
    this.stageReached = false;
    this.cakeCollider = null;
    this.beatBoost = 0;
    this.candleFlames = [];
    this.balloons = [];
    this.stageBeacon = null;
    this._buildBirthdayStage();
    this.scene.add(this.stageGroup);

    this.fireworksActive = false;
    this.fireworkCooldown = 0;
    this._initFireworks();

    this.petalsActive = false;
    this._initPetals();
  }

  _buildGiftMesh(colorHex, beamHeight = 28, beamOpacity = 0.22) {
    const group = new THREE.Group();

    const boxMat = new THREE.MeshLambertMaterial({ color: colorHex });
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#facc15',
      emissiveIntensity: 0.35,
    });

    const box = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.25, 1.45), boxMat);
    box.position.y = 1.15;
    box.castShadow = true;
    group.add(box);

    const ribbonA = new THREE.Mesh(new THREE.BoxGeometry(1.54, 1.32, 0.28), ribbonMat);
    ribbonA.position.y = 1.15;
    group.add(ribbonA);

    const ribbonB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.32, 1.54), ribbonMat);
    ribbonB.position.y = 1.15;
    group.add(ribbonB);

    // Top bow loops
    for (const dir of [-1, 1]) {
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.08, 6, 12), ribbonMat);
      bow.position.set(dir * 0.24, 1.9, 0);
      bow.rotation.y = dir * 0.35;
      group.add(bow);
    }

    // Ground pickup ring + vertical golden sky beacon
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.75, 28), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    group.add(ring);

    const beamMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: beamOpacity,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 1.25, beamHeight, 12, 1, true),
      beamMat
    );
    beam.position.y = beamHeight / 2;
    group.add(beam);

    return { group, box, ribbonA, ribbonB, ring };
  }

  spawnGifts(positions, notes) {
    this.clearGifts();
    positions.forEach((p, idx) => {
      const built = this._buildGiftMesh(GIFT_COLORS[idx % GIFT_COLORS.length]);
      built.group.position.set(p.x, 0, p.z);
      this.giftGroup.add(built.group);
      this.gifts.push({
        id: idx,
        pos: new THREE.Vector3(p.x, 0, p.z),
        collected: false,
        note: notes[idx] || 'Birthday Clue Unlocked!',
        ...built,
      });
    });
  }

  clearGifts() {
    for (const g of this.gifts) {
      this.giftGroup.remove(g.group);
    }
    this.gifts = [];
  }

  checkGiftCollection(carPos, radius = 3.9) {
    const rSq = radius * radius;
    for (const g of this.gifts) {
      if (g.collected) continue;
      const dx = carPos.x - g.pos.x;
      const dz = carPos.z - g.pos.z;
      if (dx * dx + dz * dz <= rSq) {
        g.collected = true;
        g.group.visible = false;
        return g;
      }
    }
    return null;
  }

  getNearestUncollectedGiftPos(carPos) {
    let best = null;
    let bestDistSq = Infinity;
    for (const g of this.gifts) {
      if (g.collected) continue;
      const dx = g.pos.x - carPos.x;
      const dz = g.pos.z - carPos.z;
      const d = dx * dx + dz * dz;
      if (d < bestDistSq) {
        bestDistSq = d;
        best = g.pos;
      }
    }
    return best;
  }

  getActiveGiftPositions() {
    return this.gifts.filter((g) => !g.collected).map((g) => g.pos);
  }

  spawnExploreGifts(list = []) {
    this.clearExploreGifts();
    list.forEach((item, idx) => {
      const built = this._buildGiftMesh(GIFT_COLORS[idx % GIFT_COLORS.length], 14, 0.14);
      built.group.position.set(item.x, 0.16, item.z);
      this.exploreGiftGroup.add(built.group);
      this.exploreGifts.push({
        id: item.id,
        title: item.title || '🎁 Secret Gift',
        area: item.area || '',
        note: item.note || '',
        pos: new THREE.Vector3(item.x, 0, item.z),
        collected: false,
        animIdx: idx,
        ...built,
      });
    });
  }

  clearExploreGifts() {
    for (const g of this.exploreGifts) {
      this.exploreGiftGroup.remove(g.group);
    }
    this.exploreGifts = [];
  }

  checkExploreGiftCollection(carPos, radius = 4.2) {
    const rSq = radius * radius;
    for (const g of this.exploreGifts) {
      if (g.collected) continue;
      const dx = carPos.x - g.pos.x;
      const dz = carPos.z - g.pos.z;
      if (dx * dx + dz * dz <= rSq) {
        g.collected = true;
        g.group.visible = false;
        return g;
      }
    }
    return null;
  }

  getActiveExploreGiftPositions() {
    return this.exploreGifts.filter((g) => !g.collected).map((g) => g.pos);
  }

  _createCakeBannerSprite() {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 768, 160);
      grad.addColorStop(0, 'rgba(219, 39, 119, 0.92)');
      grad.addColorStop(0.5, 'rgba(147, 51, 234, 0.92)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0.92)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(16, 18, 736, 124, 62);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#fde047';
      ctx.stroke();

      ctx.font = '900 48px "Trebuchet MS", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('🎂 HAPPY BIRTHDAY PRACHI! 🎉', 384, 82);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(0, 6.8, 0);
    sprite.scale.set(9.2, 1.92, 1);
    return sprite;
  }

  _buildBirthdayStage() {
    // Glowing stage floor disc with rich festive rim
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#db2777',
      emissive: '#ec4899',
      emissiveIntensity: 0.55,
      roughness: 0.35,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.2, 0.16, 36), baseMat);
    base.position.y = 0.08;
    base.receiveShadow = true;
    this.stageGroup.add(base);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.stageOuterRing = new THREE.Mesh(new THREE.RingGeometry(6.35, 7.2, 40), outerRingMat);
    this.stageOuterRing.rotation.x = -Math.PI / 2;
    this.stageOuterRing.position.y = 0.09;
    this.stageGroup.add(this.stageOuterRing);

    // Sky beacon column so Prachi can see the plaza from blocks away
    const beaconMat = new THREE.MeshBasicMaterial({
      color: '#f472b6',
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.stageBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 3.0, 38, 16, 1, true),
      beaconMat
    );
    this.stageBeacon.position.y = 19;
    this.stageGroup.add(this.stageBeacon);

    // 3-Tier Luminous Low-Poly Birthday Cake at center
    const cakeGroup = new THREE.Group();
    const tierSpecs = [
      { r: 2.15, h: 1.15, y: 0.72, color: '#f472b6', emissive: '#db2777' },
      { r: 1.58, h: 0.95, y: 1.77, color: '#fffbeb', emissive: '#fde68a' },
      { r: 1.08, h: 0.82, y: 2.66, color: '#c084fc', emissive: '#9333ea' },
    ];
    const frostingMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fff7ed',
      emissiveIntensity: 0.26,
      roughness: 0.25,
    });
    const dollopGeo = new THREE.SphereGeometry(0.14, 8, 6);
    const sprinkleGeo = new THREE.BoxGeometry(0.14, 0.06, 0.06);
    const sprinkleColors = ['#f43f5e', '#38bdf8', '#facc15', '#4ade80'];

    for (const t of tierSpecs) {
      const mat = new THREE.MeshStandardMaterial({
        color: t.color,
        emissive: t.emissive,
        emissiveIntensity: 0.22,
        roughness: 0.35,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(t.r, t.r, t.h, 24), mat);
      cyl.position.y = t.y;
      cyl.castShadow = true;
      cakeGroup.add(cyl);

      const trim = new THREE.Mesh(
        new THREE.CylinderGeometry(t.r + 0.08, t.r + 0.08, 0.16, 24),
        frostingMat
      );
      trim.position.y = t.y + t.h * 0.46;
      cakeGroup.add(trim);

      // Icing dollops & colorful sprinkles around each tier rim
      const count = Math.round(t.r * 9);
      for (let d = 0; d < count; d++) {
        const a = (d / count) * Math.PI * 2;
        const dollop = new THREE.Mesh(dollopGeo, frostingMat);
        dollop.position.set(
          Math.cos(a) * (t.r + 0.02),
          t.y + t.h * 0.54,
          Math.sin(a) * (t.r + 0.02)
        );
        cakeGroup.add(dollop);

        const sprMat = new THREE.MeshBasicMaterial({
          color: sprinkleColors[d % sprinkleColors.length],
        });
        const spr = new THREE.Mesh(sprinkleGeo, sprMat);
        spr.position.set(
          Math.cos(a + 0.12) * (t.r + 0.03),
          t.y + 0.08,
          Math.sin(a + 0.12) * (t.r + 0.03)
        );
        spr.rotation.set(d * 0.6, a, d * 0.4);
        cakeGroup.add(spr);
      }
    }

    // 5 Candles with flickering golden flames
    const candleColors = ['#38bdf8', '#f472b6', '#facc15', '#4ade80', '#c084fc'];
    const flameGeo = new THREE.ConeGeometry(0.12, 0.38, 8);
    const flameMat = new THREE.MeshBasicMaterial({ color: '#fde047' });

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const rad = i === 0 ? 0 : 0.58;
      const cx = i === 0 ? 0 : Math.cos(angle) * rad;
      const cz = i === 0 ? 0 : Math.sin(angle) * rad;

      const candleMat = new THREE.MeshStandardMaterial({
        color: candleColors[i],
        emissive: candleColors[i],
        emissiveIntensity: 0.2,
      });
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.56, 8), candleMat);
      candle.position.set(cx, 3.36, cz);
      cakeGroup.add(candle);

      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(cx, 3.78, cz);
      cakeGroup.add(flame);
      this.candleFlames.push(flame);
    }

    // Floating 3D Birthday Sign above the cake
    this.cakeBanner = this._createCakeBannerSprite();
    cakeGroup.add(this.cakeBanner);

    // Warm stage point light for magical night illumination
    this.stageLight = new THREE.PointLight('#ffd166', 4.2, 34);
    this.stageLight.position.set(0, 5.4, 0);
    cakeGroup.add(this.stageLight);

    this.stageGroup.add(cakeGroup);

    // 8 Glossy Floating Balloons neatly framing the outer perimeter
    const stringMat = new THREE.MeshBasicMaterial({
      color: '#e2e8f0',
      transparent: true,
      opacity: 0.42,
    });
    const balloonGeo = new THREE.SphereGeometry(0.62, 14, 12);
    const stringGeo = new THREE.CylinderGeometry(0.012, 0.012, 2.3, 4);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.38;
      const r = 5.45;
      const bGroup = new THREE.Group();
      const baseY = 4.2 + (i % 3) * 0.72;
      bGroup.position.set(Math.cos(a) * r, baseY, Math.sin(a) * r);

      const col = BALLOON_COLORS[i % BALLOON_COLORS.length];
      const bMat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.18,
        roughness: 0.22,
        metalness: 0.1,
      });
      const sphere = new THREE.Mesh(balloonGeo, bMat);
      sphere.scale.set(0.92, 1.16, 0.92);
      bGroup.add(sphere);

      const str = new THREE.Mesh(stringGeo, stringMat);
      str.position.y = -1.75;
      bGroup.add(str);

      this.stageGroup.add(bGroup);
      this.balloons.push({ group: bGroup, baseY, phase: i * 0.85 });
    }
  }

  _removeCakeCollider() {
    if (this.cakeCollider && this.physicsWorld) {
      this.physicsWorld.removeBody(this.cakeCollider);
      this.cakeCollider = null;
    }
  }

  activateBirthdayStage(x, z) {
    this._removeCakeCollider();
    this.stagePos.set(x, 0, z);
    this.stageGroup.position.set(x, 0, z);
    this.stageGroup.visible = true;
    this.stageActive = true;
    this.stageReached = false;
    this.beatBoost = 0;
    if (this.stageBeacon) this.stageBeacon.visible = true;

    if (this.physicsWorld && this.worldMaterial) {
      this.cakeCollider = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      this.cakeCollider.addShape(new CANNON.Cylinder(2.05, 2.05, 3.4, 10));
      this.cakeCollider.position.set(x, 1.7, z);
      this.physicsWorld.addBody(this.cakeCollider);
    }
  }

  markStageReached() {
    this.stageReached = true;
    if (this.stageBeacon) this.stageBeacon.visible = false;
    this.fireworksActive = true;
    this.petalsActive = true;
    this.fireworkCooldown = 0;
  }

  hideStage() {
    this._removeCakeCollider();
    this.stageGroup.visible = false;
    this.stageActive = false;
    this.stageReached = false;
    this.fireworksActive = false;
    this.petalsActive = false;
    this.beatBoost = 0;
    if (this.petalInstanced) this.petalInstanced.visible = false;
  }

  isInsideStage(carPos, radius = 7.4) {
    if (!this.stageActive || this.stageReached) return false;
    const dx = carPos.x - this.stagePos.x;
    const dz = carPos.z - this.stagePos.z;
    return dx * dx + dz * dz <= radius * radius;
  }

  _initFireworks() {
    this.fwMaxCount = 360;
    this.fwParticles = [];
    for (let i = 0; i < this.fwMaxCount; i++) {
      this.fwParticles.push({
        active: false,
        life: 0,
        maxLife: 1,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        scale: 1,
        color: new THREE.Color('#ffffff'),
      });
    }

    const geo = new THREE.OctahedronGeometry(0.38, 0);
    const mat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    this.fwInstanced = new THREE.InstancedMesh(geo, mat, this.fwMaxCount);
    this.fwInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.fwInstanced.frustumCulled = false;

    this.fwDummy = new THREE.Object3D();
    this.fwDummy.scale.set(0, 0, 0);
    this.fwDummy.updateMatrix();
    const white = new THREE.Color('#ffffff');
    for (let i = 0; i < this.fwMaxCount; i++) {
      this.fwInstanced.setMatrixAt(i, this.fwDummy.matrix);
      this.fwInstanced.setColorAt(i, white);
    }
    this.scene.add(this.fwInstanced);
    this.fwCursor = 0;
  }

  _initPetals() {
    this.petalCount = 110;
    this.petals = [];
    const geo = new THREE.OctahedronGeometry(0.18, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.86,
    });
    this.petalInstanced = new THREE.InstancedMesh(geo, mat, this.petalCount);
    this.petalInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.petalInstanced.frustumCulled = false;
    this.petalInstanced.visible = false;

    this.petalDummy = new THREE.Object3D();
    const cObj = new THREE.Color();
    for (let i = 0; i < this.petalCount; i++) {
      const petal = {
        x: (Math.random() - 0.5) * 70,
        y: 2 + Math.random() * 22,
        z: (Math.random() - 0.5) * 70,
        vy: 1.3 + Math.random() * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 3.5,
      };
      this.petals.push(petal);
      this.petalInstanced.setColorAt(i, cObj.set(PETAL_COLORS[i % PETAL_COLORS.length]));
    }
    if (this.petalInstanced.instanceColor) this.petalInstanced.instanceColor.needsUpdate = true;
    this.scene.add(this.petalInstanced);
  }

  _updatePetals(dt, focusPos) {
    if (!this.petalInstanced) return;
    this.petalInstanced.visible = this.petalsActive;
    if (!this.petalsActive) return;

    const cx = focusPos ? focusPos.x : this.stagePos.x;
    const cz = focusPos ? focusPos.z : this.stagePos.z;

    for (let i = 0; i < this.petalCount; i++) {
      const p = this.petals[i];
      p.y -= p.vy * dt;
      if (p.y < 0.25) {
        p.y = 20 + Math.random() * 6;
        p.x = cx + (Math.random() - 0.5) * 68;
        p.z = cz + (Math.random() - 0.5) * 68;
      }
      const swayX = Math.sin(this.elapsed * 1.8 + p.swayPhase) * 0.85 * dt;
      const swayZ = Math.cos(this.elapsed * 1.5 + p.swayPhase) * 0.85 * dt;
      p.x += swayX;
      p.z += swayZ;

      this.petalDummy.position.set(p.x, p.y, p.z);
      this.petalDummy.rotation.set(this.elapsed * p.spin, this.elapsed * 1.8, p.swayPhase);
      this.petalDummy.scale.set(1.2, 0.45, 1.0);
      this.petalDummy.updateMatrix();
      this.petalInstanced.setMatrixAt(i, this.petalDummy.matrix);
    }
    this.petalInstanced.instanceMatrix.needsUpdate = true;
  }

  launchFireworkBurst(centerPos) {
    this.beatBoost = 1.0;
    const colorA = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const colorB = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const count = 40;
    for (let i = 0; i < count; i++) {
      const p = this.fwParticles[this.fwCursor];
      this.fwCursor = (this.fwCursor + 1) % this.fwMaxCount;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 7.5 + Math.random() * 9.5;

      p.active = true;
      p.life = 0;
      p.maxLife = 1.15 + Math.random() * 0.6;
      p.pos.copy(centerPos);
      p.vel.set(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 3.8,
        Math.sin(phi) * Math.sin(theta) * speed
      );
      p.scale = 1.1 + Math.random() * 0.65;
      p.color.set(i % 2 === 0 ? colorA : colorB);
    }
  }

  clearFireworks() {
    this.fireworksActive = false;
    this.fwDummy.scale.set(0, 0, 0);
    this.fwDummy.updateMatrix();
    for (let i = 0; i < this.fwMaxCount; i++) {
      this.fwParticles[i].active = false;
      this.fwInstanced.setMatrixAt(i, this.fwDummy.matrix);
    }
    this.fwInstanced.instanceMatrix.needsUpdate = true;
  }

  update(dt, onFireworkBurst, focusPos = null) {
    this.elapsed += dt;
    this.beatBoost = Math.max(0, this.beatBoost - dt * 2.2);

    // Animate uncollected gift boxes (story + scenic exploration gifts)
    for (const g of this.gifts) {
      if (g.collected) continue;
      const bob = Math.sin(this.elapsed * 2.8 + g.id * 1.4) * 0.25;
      const rot = this.elapsed * 1.6 + g.id;
      g.box.position.y = 1.15 + bob;
      g.ribbonA.position.y = 1.15 + bob;
      g.ribbonB.position.y = 1.15 + bob;
      g.box.rotation.y = rot;
      g.ribbonA.rotation.y = rot;
      g.ribbonB.rotation.y = rot;
      const pulse = 1 + Math.sin(this.elapsed * 4.5 + g.id) * 0.08;
      g.ring.scale.set(pulse, pulse, 1);
    }

    for (const g of this.exploreGifts) {
      if (g.collected) continue;
      const phase = g.animIdx * 1.3;
      const bob = Math.sin(this.elapsed * 2.6 + phase) * 0.24;
      const rot = this.elapsed * 1.4 + phase;
      g.box.position.y = 1.15 + bob;
      g.ribbonA.position.y = 1.15 + bob;
      g.ribbonB.position.y = 1.15 + bob;
      g.box.rotation.y = rot;
      g.ribbonA.rotation.y = rot;
      g.ribbonB.rotation.y = rot;
      const pulse = 1 + Math.sin(this.elapsed * 4.2 + phase) * 0.09;
      g.ring.scale.set(pulse, pulse, 1);
    }

    // Animate Birthday Stage + firework beat pulse
    if (this.stageActive) {
      const pulse = 1 + Math.sin(this.elapsed * 3.5) * 0.045 + this.beatBoost * 0.075;
      this.stageOuterRing.scale.set(pulse, pulse, 1);
      if (this.stageLight) {
        this.stageLight.intensity = 4.2 + this.beatBoost * 3.6;
      }
      this.candleFlames.forEach((f, idx) => {
        const s = 0.85 + Math.sin(this.elapsed * 14 + idx * 2.1) * 0.22;
        f.scale.set(s, 0.9 + Math.cos(this.elapsed * 18 + idx) * 0.2, s);
      });
      for (const b of this.balloons) {
        b.group.position.y = b.baseY + Math.sin(this.elapsed * 2.0 + b.phase) * 0.4;
      }
    }

    this._updatePetals(dt, focusPos);

    // Launch sky fireworks above the stage
    if (this.fireworksActive) {
      this.fireworkCooldown -= dt;
      if (this.fireworkCooldown <= 0) {
        this.fireworkCooldown = 0.72 + Math.random() * 0.45;
        const burstPos = new THREE.Vector3(
          this.stagePos.x + (Math.random() - 0.5) * 26,
          12 + Math.random() * 9,
          this.stagePos.z + (Math.random() - 0.5) * 26
        );
        this.launchFireworkBurst(burstPos);
        onFireworkBurst?.();
      }
    }

    // Update firework particles
    let anyChanged = false;
    for (let i = 0; i < this.fwMaxCount; i++) {
      const p = this.fwParticles[i];
      if (!p.active) continue;

      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        this.fwDummy.scale.set(0, 0, 0);
        this.fwDummy.updateMatrix();
        this.fwInstanced.setMatrixAt(i, this.fwDummy.matrix);
        anyChanged = true;
        continue;
      }

      const t = p.life / p.maxLife;
      p.vel.y -= 9.5 * dt;
      p.vel.multiplyScalar(1 - dt * 1.4);
      p.pos.addScaledVector(p.vel, dt);

      const s = p.scale * (1 - t * 0.9);
      this.fwDummy.position.copy(p.pos);
      this.fwDummy.scale.set(s, s, s);
      this.fwDummy.rotation.set(p.life * 4, p.life * 3, 0);
      this.fwDummy.updateMatrix();
      this.fwInstanced.setMatrixAt(i, this.fwDummy.matrix);
      this.fwInstanced.setColorAt(i, p.color);
      anyChanged = true;
    }

    if (anyChanged) {
      this.fwInstanced.instanceMatrix.needsUpdate = true;
      if (this.fwInstanced.instanceColor) this.fwInstanced.instanceColor.needsUpdate = true;
    }
  }
}
