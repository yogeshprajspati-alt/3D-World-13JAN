import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { COLLISION_GROUPS } from './World.js';

export class Car {
  constructor(scene, physicsWorld, carMaterial, worldMaterial) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;

    // Contact material between chassis and world (low friction & bounce so wall scrapes slide smoothly)
    const carWorldContact = new CANNON.ContactMaterial(carMaterial, worldMaterial, {
      friction: 0.03,
      restitution: 0.05,
    });
    this.physicsWorld.addContactMaterial(carWorldContact);

    this.chassisBody = new CANNON.Body({
      mass: 460,
      material: carMaterial,
      angularDamping: 0.35,
      linearDamping: 0.04,
      collisionFilterGroup: COLLISION_GROUPS.CAR,
      collisionFilterMask: COLLISION_GROUPS.WORLD | COLLISION_GROUPS.RAGDOLL,
    });

    // Low center of mass box keeps arcade handling planted
    this.chassisBody.addShape(
      new CANNON.Box(new CANNON.Vec3(1.02, 0.36, 2.2)),
      new CANNON.Vec3(0, 0.28, 0)
    );
    this.chassisBody.position.set(0, 1.1, 8);

    this.vehicle = new CANNON.RaycastVehicle({
      chassisBody: this.chassisBody,
      indexRightAxis: 0,
      indexUpAxis: 1,
      indexForwardAxis: 2,
    });

    const wheelOptions = {
      radius: 0.4,
      directionLocal: new CANNON.Vec3(0, -1, 0),
      suspensionStiffness: 42,
      suspensionRestLength: 0.38,
      frictionSlip: 3.8,
      dampingRelaxation: 3.6,
      dampingCompression: 4.8,
      maxSuspensionForce: 100000,
      rollInfluence: 0.04,
      axleLocal: new CANNON.Vec3(-1, 0, 0),
      chassisConnectionPointLocal: new CANNON.Vec3(),
      maxSuspensionTravel: 0.28,
      customSlidingRotationalSpeed: -30,
      useCustomSlidingRotationalSpeed: true,
    };

    // Wheel order: 0=FL, 1=FR, 2=RL, 3=RR (Car faces -Z)
    const wheelPositions = [
      new CANNON.Vec3(-0.96, 0.14, -1.38),
      new CANNON.Vec3(0.96, 0.14, -1.38),
      new CANNON.Vec3(-0.96, 0.14, 1.38),
      new CANNON.Vec3(0.96, 0.14, 1.38),
    ];

    for (const pos of wheelPositions) {
      wheelOptions.chassisConnectionPointLocal.copy(pos);
      this.vehicle.addWheel({ ...wheelOptions });
    }

    this.vehicle.addToWorld(this.physicsWorld);

    this.steering = 0;
    this.speedMs = 0;
    this.speedKmh = 0;
    this.forwardSpeedMs = 0;
    this.lateralSpeedMs = 0;
    this.isDrifting = false;
    this.isBoosting = false;
    this.driftIntensity = 0;

    this._buildVisuals();
  }

  _buildVisuals() {
    this.mesh = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#ff2e54', // vivid candy sports-red
      roughness: 0.28,
      metalness: 0.22,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      roughness: 0.55,
      metalness: 0.25,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      roughness: 0.12,
      metalness: 0.65,
    });
    const stripeMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      roughness: 0.35,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      roughness: 0.2,
      metalness: 0.85,
    });

    // Lower chassis + sculpted side skirts
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.5, 4.35), bodyMat);
    lowerBody.position.set(0, 0.32, 0);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    this.mesh.add(lowerBody);

    const sideSkirt = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.14, 3.65), trimMat);
    sideSkirt.position.set(0, 0.13, 0);
    this.mesh.add(sideSkirt);

    // Tapered front nose / hood scoop
    const hoodSlope = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 1.55), bodyMat);
    hoodSlope.position.set(0, 0.56, -1.35);
    hoodSlope.rotation.x = 0.09;
    this.mesh.add(hoodSlope);

    // Twin racing stripes along hood, roof & deck
    for (const sx of [-0.18, 0.18]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 4.32), stripeMat);
      hoodStripe.position.set(sx, 0.61, 0);
      this.mesh.add(hoodStripe);

      const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 1.78), stripeMat);
      roofStripe.position.set(sx, 1.07, 0.22);
      this.mesh.add(roofStripe);
    }

    // Sleek cabin with angled front & rear glass
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.46, 1.78), bodyMat);
    cabin.position.set(0, 0.82, 0.22);
    cabin.castShadow = true;
    this.mesh.add(cabin);

    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.34, 1.52), glassMat);
    sideGlass.position.set(0, 0.8, 0.22);
    this.mesh.add(sideGlass);

    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.48, 0.16), glassMat);
    frontGlass.position.set(0, 0.78, -0.74);
    frontGlass.rotation.x = -0.62;
    this.mesh.add(frontGlass);

    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.44, 0.16), glassMat);
    rearGlass.position.set(0, 0.78, 1.18);
    rearGlass.rotation.x = 0.58;
    this.mesh.add(rearGlass);

    // Front splitter & rear diffuser
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.18, 0.3), trimMat);
    frontBumper.position.set(0, 0.14, -2.14);
    this.mesh.add(frontBumper);

    const rearDiffuser = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.22, 0.24), trimMat);
    rearDiffuser.position.set(0, 0.18, 2.15);
    this.mesh.add(rearDiffuser);

    // Rear wing spoiler
    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.08, 0.4), trimMat);
    spoilerWing.position.set(0, 0.9, 1.98);
    spoilerWing.rotation.x = -0.1;
    spoilerWing.castShadow = true;
    this.mesh.add(spoilerWing);

    for (const sx of [-0.68, 0.68]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.16), trimMat);
      strut.position.set(sx, 0.74, 1.98);
      this.mesh.add(strut);
    }

    // Side mirrors
    for (const mx of [-0.94, 0.94]) {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.16), bodyMat);
      mirror.position.set(mx, 0.68, -0.45);
      this.mesh.add(mirror);
    }

    // Dual chrome exhaust tips
    const pipeGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.26, 8);
    pipeGeo.rotateX(Math.PI / 2);
    for (const ex of [-0.45, 0.45]) {
      const pipe = new THREE.Mesh(pipeGeo, chromeMat);
      pipe.position.set(ex, 0.18, 2.24);
      this.mesh.add(pipe);
    }

    // Subtle festive pink-gold neon underglow at dusk/night
    this.underglowMat = new THREE.MeshBasicMaterial({
      color: '#f472b6',
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const underglow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.6), this.underglowMat);
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.set(0, 0.06, 0);
    this.mesh.add(underglow);

    // Headlights + night beam cones
    this.headlightMat = new THREE.MeshStandardMaterial({
      color: '#fef9c3',
      emissive: '#fef08a',
      emissiveIntensity: 1.0,
    });
    const beamGeo = new THREE.ConeGeometry(1.25, 8.0, 10, 1, true);
    beamGeo.translate(0, -4.0, 0);
    beamGeo.rotateX(Math.PI / 2);
    this.headlightBeamMat = new THREE.MeshBasicMaterial({
      color: '#fef08a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    for (const hx of [-0.68, 0.68]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.1), this.headlightMat);
      hl.position.set(hx, 0.38, -2.16);
      this.mesh.add(hl);

      const beam = new THREE.Mesh(beamGeo, this.headlightBeamMat);
      beam.position.set(hx, 0.38, -2.2);
      this.mesh.add(beam);
    }

    // Taillights (sleek LED bar style)
    this.taillightMat = new THREE.MeshStandardMaterial({
      color: '#ef4444',
      emissive: '#ff1f5a',
      emissiveIntensity: 0.75,
    });
    for (const tx of [-0.66, 0.66]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.1), this.taillightMat);
      tl.position.set(tx, 0.42, 2.16);
      this.mesh.add(tl);
    }

    // Custom "PRACHI" rear license plate
    const plateCanvas = document.createElement('canvas');
    plateCanvas.width = 256;
    plateCanvas.height = 64;
    const pCtx = plateCanvas.getContext('2d');
    if (pCtx) {
      pCtx.fillStyle = '#0f172a';
      pCtx.fillRect(0, 0, 256, 64);
      pCtx.strokeStyle = '#fde047';
      pCtx.lineWidth = 6;
      pCtx.strokeRect(4, 4, 248, 56);
      pCtx.font = '900 36px "Trebuchet MS", system-ui, sans-serif';
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillStyle = '#fbcfe8';
      pCtx.fillText('PRACHI ✨', 128, 34);
    }
    const plateTex = new THREE.CanvasTexture(plateCanvas);
    plateTex.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.17),
      new THREE.MeshBasicMaterial({ map: plateTex })
    );
    plate.position.set(0, 0.34, 2.28);
    this.mesh.add(plate);

    // Golden Birthday Crown (unlocked on finale / Free Birthday Cruise)
    this.crownGroup = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#f59e0b',
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.6,
    });
    const gemMat = new THREE.MeshStandardMaterial({
      color: '#ec4899',
      emissive: '#f472b6',
      emissiveIntensity: 0.65,
    });
    const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.32, 0.16, 12), goldMat);
    this.crownGroup.add(crownBand);
    const spikeGeo = new THREE.ConeGeometry(0.08, 0.24, 5);
    const gemGeo = new THREE.SphereGeometry(0.055, 6, 6);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const sx = Math.cos(a) * 0.26;
      const sz = Math.sin(a) * 0.26;
      const spike = new THREE.Mesh(spikeGeo, goldMat);
      spike.position.set(sx, 0.18, sz);
      this.crownGroup.add(spike);

      const gem = new THREE.Mesh(gemGeo, gemMat);
      gem.position.set(sx * 1.12, 0.04, sz * 1.12);
      this.crownGroup.add(gem);
    }
    this.crownGroup.position.set(0, 1.16, 0.22);
    this.crownGroup.visible = false;
    this.mesh.add(this.crownGroup);

    // Story Reward #1: Cute Pink Ribbon Bow on the hood (Bakery)
    this.bowGroup = new THREE.Group();
    const bowMat = new THREE.MeshStandardMaterial({
      color: '#f472b6',
      emissive: '#ec4899',
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), bowMat);
    const bowLeft = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 8), bowMat);
    bowLeft.rotation.z = Math.PI / 2;
    bowLeft.position.x = -0.18;
    const bowRight = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 8), bowMat);
    bowRight.rotation.z = -Math.PI / 2;
    bowRight.position.x = 0.18;
    this.bowGroup.add(bowCenter, bowLeft, bowRight);
    this.bowGroup.position.set(0, 0.68, -1.52);
    this.bowGroup.visible = false;
    this.mesh.add(this.bowGroup);

    // Story Reward #2: Bouquet Flower pinned near the windshield (Flower Shop)
    this.flowerGroup = new THREE.Group();
    this.flowerPetalMat = new THREE.MeshStandardMaterial({
      color: '#facc15',
      emissive: '#f59e0b',
      emissiveIntensity: 0.22,
      roughness: 0.35,
    });
    const fCenter = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 8),
      new THREE.MeshBasicMaterial({ color: '#78350f' })
    );
    fCenter.position.y = 0.18;
    this.flowerGroup.add(fCenter);
    const pGeo = new THREE.SphereGeometry(0.09, 7, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(pGeo, this.flowerPetalMat);
      p.position.set(Math.cos(a) * 0.14, 0.18, Math.sin(a) * 0.14);
      this.flowerGroup.add(p);
    }
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.22, 6),
      new THREE.MeshLambertMaterial({ color: '#16a34a' })
    );
    stem.position.y = 0.08;
    this.flowerGroup.add(stem);
    this.flowerGroup.position.set(0.62, 1.04, -0.35);
    this.flowerGroup.visible = false;
    this.mesh.add(this.flowerGroup);

    // Story Reward #3: Golden Birthday Express Pennant on rear antenna (Railway Station)
    this.pennantGroup = new THREE.Group();
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.03, 0.85, 6),
      chromeMat
    );
    mast.position.y = 0.42;
    const flag = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.56, 3),
      goldMat
    );
    flag.rotation.x = Math.PI / 2;
    flag.position.set(0, 0.72, 0.26);
    this.pennantGroup.add(mast, flag);
    this.pennantGroup.position.set(-0.78, 0.74, 1.85);
    this.pennantGroup.visible = false;
    this.mesh.add(this.pennantGroup);

    // Twin boost exhaust flames (outer orange + bright inner core)
    const flameGeo = new THREE.ConeGeometry(0.18, 0.95, 8);
    flameGeo.rotateX(Math.PI / 2);
    const coreGeo = new THREE.ConeGeometry(0.09, 0.62, 6);
    coreGeo.rotateX(Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({ color: '#ff9f1c' });
    const coreMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    this.boostFlames = [];
    for (const fx of [-0.45, 0.45]) {
      const flameGroup = new THREE.Group();
      const outer = new THREE.Mesh(flameGeo, flameMat);
      const inner = new THREE.Mesh(coreGeo, coreMat);
      inner.position.z = -0.1;
      flameGroup.add(outer);
      flameGroup.add(inner);
      flameGroup.position.set(fx, 0.18, 2.65);
      flameGroup.visible = false;
      this.mesh.add(flameGroup);
      this.boostFlames.push(flameGroup);
    }

    this.scene.add(this.mesh);

    // 4 wheel meshes with glossy sporty rims
    const tireGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.34, 14);
    tireGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.8 });

    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.36, 10);
    rimGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.38, 8);
    hubGeo.rotateZ(Math.PI / 2);

    this.wheelMeshes = [];
    for (let i = 0; i < 4; i++) {
      const wg = new THREE.Group();
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      const rim = new THREE.Mesh(rimGeo, chromeMat);
      const hub = new THREE.Mesh(hubGeo, stripeMat);
      wg.add(tire);
      wg.add(rim);
      wg.add(hub);
      this.scene.add(wg);
      this.wheelMeshes.push(wg);
    }
  }

  reset(x = 0, y = 1.1, z = 8) {
    this.chassisBody.position.set(x, y, z);
    this.chassisBody.quaternion.set(0, 0, 0, 1);
    this.chassisBody.velocity.set(0, 0, 0);
    this.chassisBody.angularVelocity.set(0, 0, 0);
    this.steering = 0;
    for (let i = 0; i < 4; i++) {
      this.vehicle.applyEngineForce(0, i);
      this.vehicle.setBrake(0, i);
      this.vehicle.setSteeringValue(0, i);
    }
  }

  resetUpright() {
    const pos = this.chassisBody.position;
    // Extract current yaw from forward vector
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.mesh.quaternion);
    const yaw = Math.atan2(-fwd.x, -fwd.z);
    this.chassisBody.position.set(pos.x, Math.max(1.2, pos.y + 0.5), pos.z);
    this.chassisBody.quaternion.setFromEuler(0, yaw, 0);
    this.chassisBody.angularVelocity.set(0, 0, 0);
  }

  bringToStop() {
    this.chassisBody.velocity.set(0, 0, 0);
    this.chassisBody.angularVelocity.set(0, 0, 0);
    this.steering = 0;
    this.isBoosting = false;
    this.isDrifting = false;
    for (let i = 0; i < 4; i++) {
      this.vehicle.applyEngineForce(0, i);
      this.vehicle.setBrake(28, i);
      this.vehicle.setSteeringValue(0, i);
    }
    for (const flame of this.boostFlames) {
      flame.visible = false;
    }
  }

  updateControls(input, dt) {
    const hasAnalogThrottle =
      typeof input.throttleAxis === 'number' && Math.abs(input.throttleAxis) > 0.05;
    const accelInput = hasAnalogThrottle
      ? THREE.MathUtils.clamp(input.throttleAxis, -1, 1)
      : (input.forward ? 1 : 0) - (input.backward ? 1 : 0);

    const hasAnalogSteer =
      typeof input.steerAxis === 'number' && Math.abs(input.steerAxis) > 0.01;
    const steerInput = hasAnalogSteer
      ? THREE.MathUtils.clamp(input.steerAxis, -1, 1)
      : (input.left ? 1 : 0) - (input.right ? 1 : 0);

    const handbrake = input.handbrake;
    const boost = input.boost;

    // Speed calculations in car frame
    const quat = new THREE.Quaternion(
      this.chassisBody.quaternion.x,
      this.chassisBody.quaternion.y,
      this.chassisBody.quaternion.z,
      this.chassisBody.quaternion.w
    );
    const forwardVec = new THREE.Vector3(0, 0, -1).applyQuaternion(quat);
    const rightVec = new THREE.Vector3(1, 0, 0).applyQuaternion(quat);
    const vel = new THREE.Vector3(
      this.chassisBody.velocity.x,
      this.chassisBody.velocity.y,
      this.chassisBody.velocity.z
    );

    this.forwardSpeedMs = vel.dot(forwardVec);
    this.lateralSpeedMs = vel.dot(rightVec);
    this.speedMs = Math.hypot(vel.x, vel.z);
    this.speedKmh = this.speedMs * 3.6;

    // Responsive, forgiving city steering
    const maxSteer = THREE.MathUtils.lerp(0.66, 0.42, Math.min(1, this.speedMs / 25));
    const targetSteer = steerInput * maxSteer;
    this.steering = THREE.MathUtils.lerp(this.steering, targetSteer, Math.min(1, dt * 14));

    this.vehicle.setSteeringValue(this.steering, 0);
    this.vehicle.setSteeringValue(this.steering, 1);

    // Comfortable, easy-to-control city speeds
    const pressingForward = accelInput > 0.05;
    const pressingBackward = accelInput < -0.05;
    this.isBoosting = boost && (pressingForward || this.forwardSpeedMs > 2.5);
    const topSpeedMs = this.isBoosting ? 34 : 23; // ~122 km/h boost, ~83 km/h normal
    const enginePower = this.isBoosting ? 2750 : 1850;
    const reversePower = 1350;

    let force = 0;
    let frontBrake = 0;
    let rearBrake = 0;

    if (pressingForward) {
      if (this.forwardSpeedMs < -1.5) {
        frontBrake = 68;
        rearBrake = 68;
      } else if (this.forwardSpeedMs < topSpeedMs) {
        const throttleScale = hasAnalogThrottle ? Math.max(0.45, Math.abs(accelInput)) : 1;
        force = enginePower * throttleScale;
      }
    } else if (pressingBackward) {
      if (this.forwardSpeedMs > 1.5) {
        frontBrake = 72;
        rearBrake = 72;
      } else if (this.forwardSpeedMs > -14) {
        const reverseScale = hasAnalogThrottle ? Math.max(0.45, Math.abs(accelInput)) : 1;
        force = -reversePower * reverseScale;
      }
    } else {
      // Smooth rolling deceleration when coasting so corners are easy
      frontBrake = 4.2;
      rearBrake = 4.2;
    }

    if (this.isBoosting && this.forwardSpeedMs < topSpeedMs && !pressingBackward) {
      force = Math.max(force, 2750);
      // Controlled arcade boost thrust
      const thrust = 14 * this.chassisBody.mass;
      this.chassisBody.applyForce(
        new CANNON.Vec3(forwardVec.x * thrust, 0, forwardVec.z * thrust),
        this.chassisBody.position
      );
    }

    // Handbrake / Drift & planted normal grip tuning
    if (handbrake) {
      rearBrake = 36;
      this.vehicle.wheelInfos[2].frictionSlip = 1.15;
      this.vehicle.wheelInfos[3].frictionSlip = 1.15;
      this.vehicle.wheelInfos[0].frictionSlip = 5.6;
      this.vehicle.wheelInfos[1].frictionSlip = 5.6;
      if (Math.abs(steerInput) > 0.05 && this.speedMs > 5) {
        this.chassisBody.angularVelocity.y += steerInput * 2.0 * dt;
      }
    } else {
      this.vehicle.wheelInfos[0].frictionSlip = 5.8;
      this.vehicle.wheelInfos[1].frictionSlip = 5.8;
      this.vehicle.wheelInfos[2].frictionSlip = 5.4;
      this.vehicle.wheelInfos[3].frictionSlip = 5.4;

      // Gentle arcade turn-in assist & straight-line stability
      if (Math.abs(steerInput) > 0.1 && this.speedMs > 4 && this.vehicle.numWheelsOnGround >= 2) {
        const dirSign = this.forwardSpeedMs >= -0.5 ? 1 : -1;
        this.chassisBody.angularVelocity.y += steerInput * dirSign * 0.95 * dt;
      } else if (Math.abs(steerInput) < 0.05) {
        this.chassisBody.angularVelocity.y *= Math.pow(0.18, dt);
      }
    }

    // All-wheel drive feel for crisp acceleration
    this.vehicle.applyEngineForce(force * 0.45, 0);
    this.vehicle.applyEngineForce(force * 0.45, 1);
    this.vehicle.applyEngineForce(force * 0.85, 2);
    this.vehicle.applyEngineForce(force * 0.85, 3);

    this.vehicle.setBrake(frontBrake, 0);
    this.vehicle.setBrake(frontBrake, 1);
    this.vehicle.setBrake(rearBrake, 2);
    this.vehicle.setBrake(rearBrake, 3);

    // Keep car stable and prevent upside-down flips
    const upVec = new THREE.Vector3(0, 1, 0).applyQuaternion(quat);
    if (upVec.y < 0.35) {
      this.resetUpright();
    } else {
      // Subtle anti-roll damping on pitch & roll
      this.chassisBody.angularVelocity.x *= 0.92;
      this.chassisBody.angularVelocity.z *= 0.92;
    }

    // Drift detection for tire smoke & screech sound
    const lateralRatio = Math.abs(this.lateralSpeedMs);
    this.isDrifting =
      this.vehicle.numWheelsOnGround >= 2 &&
      this.speedMs > 6.5 &&
      (lateralRatio > 3.6 || (handbrake && this.speedMs > 8));
    this.driftIntensity = this.isDrifting
      ? THREE.MathUtils.clamp((lateralRatio - 2.5) / 10 + (handbrake ? 0.35 : 0), 0.15, 1)
      : 0;

    // Taillight brightness on brake/handbrake
    const braking = (pressingBackward && this.forwardSpeedMs > 1) || handbrake;
    this.taillightMat.emissiveIntensity = braking ? 2.4 : 0.6;

    // Boost flame visual
    for (const flame of this.boostFlames) {
      flame.visible = this.isBoosting;
      if (this.isBoosting) {
        const s = 0.8 + Math.random() * 0.55;
        flame.scale.set(1, 1, s);
      }
    }
  }

  syncVisuals() {
    this.mesh.position.set(
      this.chassisBody.position.x,
      this.chassisBody.position.y,
      this.chassisBody.position.z
    );
    this.mesh.quaternion.set(
      this.chassisBody.quaternion.x,
      this.chassisBody.quaternion.y,
      this.chassisBody.quaternion.z,
      this.chassisBody.quaternion.w
    );

    for (let i = 0; i < this.vehicle.wheelInfos.length; i++) {
      this.vehicle.updateWheelTransform(i);
      const t = this.vehicle.wheelInfos[i].worldTransform;
      const wm = this.wheelMeshes[i];
      wm.position.set(t.position.x, t.position.y, t.position.z);
      wm.quaternion.set(t.quaternion.x, t.quaternion.y, t.quaternion.z, t.quaternion.w);
    }
  }

  setBirthdayCrown(visible) {
    if (this.crownGroup) {
      this.crownGroup.visible = Boolean(visible);
    }
  }

  setStoryAccessories({ bow = false, flower = false, flowerColor = '#f472b6', pennant = false, crown = false } = {}) {
    if (this.bowGroup) this.bowGroup.visible = Boolean(bow);
    if (this.flowerGroup) {
      this.flowerGroup.visible = Boolean(flower);
      if (this.flowerPetalMat && flowerColor) {
        this.flowerPetalMat.color.set(flowerColor);
        this.flowerPetalMat.emissive.set(flowerColor);
      }
    }
    if (this.pennantGroup) this.pennantGroup.visible = Boolean(pennant);
    if (this.crownGroup) this.crownGroup.visible = Boolean(crown);
  }

  setNightIntensity(nightFactor) {
    if (this.headlightBeamMat) {
      this.headlightBeamMat.opacity = nightFactor * 0.18;
    }
    if (this.headlightMat) {
      this.headlightMat.emissiveIntensity = 0.8 + nightFactor * 2.0;
    }
    if (this.underglowMat) {
      this.underglowMat.opacity = 0.08 + nightFactor * 0.28;
    }
  }

  getRearWheelWorldPositions() {
    const out = [];
    for (const idx of [2, 3]) {
      const wm = this.wheelMeshes[idx];
      out.push(new THREE.Vector3(wm.position.x, Math.max(0.15, wm.position.y - 0.28), wm.position.z));
    }
    return out;
  }
}
