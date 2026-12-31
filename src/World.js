import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RESERVED_BLOCKS, FOREST_BLOCKS, SCENIC_BLOCKS } from './Landmarks.js';

function isReservedBlock(cx, cz) {
  return (
    RESERVED_BLOCKS.some((b) => b.x === cx && b.z === cz) ||
    FOREST_BLOCKS.some((b) => b.x === cx && b.z === cz) ||
    SCENIC_BLOCKS.some((b) => b.x === cx && b.z === cz)
  );
}

function isNatureOrScenicBlock(cx, cz) {
  return (
    FOREST_BLOCKS.some((b) => b.x === cx && b.z === cz) ||
    SCENIC_BLOCKS.some((b) => b.x === cx && b.z === cz)
  );
}

export const COLLISION_GROUPS = {
  WORLD: 1,
  CAR: 2,
  RAGDOLL: 4,
};

export const CITY_CONFIG = {
  roadCenters: [-100, -50, 0, 50, 100],
  blockCenters: [-75, -25, 25, 75],
  roadWidth: 14,
  blockSize: 36,
  sidewalkWidth: 3.2,
  boundaryHalfSize: 116,
};

export class World {
  constructor(scene, physicsWorld, worldMaterial) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.worldMaterial = worldMaterial;

    this.buildingColliders = [];
    this.buildingBoxes = [];
    this.sidewalkNodes = [];
    this.lampHeadMaterial = null;
    this.lampGlowMaterial = null;
    this.windowMaterial = null;
    this.beaconTipMaterial = null;
    this.sunLight = null;
    this.hemiLight = null;
    this.ambientLight = null;
    this.skyColor = new THREE.Color('#6bc4ff');
    this.fog = null;
    this.clouds = [];
    this.starsMat = null;
    this.celestialDisc = null;
    this.celestialMat = null;
    this.skyMat = null;

    this._buildLightsAndSky();
    this._buildSkyDecor();
    this._buildGroundAndRoads();
    this._buildSidewalksAndWaypoints();
    this._buildBuildings();
    this._buildTrees();
    this._buildStreetLights();
    this._buildRamps();
    this._buildBoundary();
  }

  _buildLightsAndSky() {
    this.scene.background = this.skyColor.clone();
    this.fog = new THREE.FogExp2('#8bd8ff', 0.0028);
    this.scene.fog = this.fog;

    this.ambientLight = new THREE.AmbientLight('#ffffff', 0.5);
    this.scene.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight('#d6f0ff', '#4b5563', 0.8);
    this.hemiLight.position.set(0, 80, 0);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff5d6', 1.45);
    this.sunLight.position.set(60, 100, 45);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 320;
    const d = 130;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
  }

  _buildSkyDecor() {
    // Gradient Sky Dome
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#38bdf8') },
        horizonColor: { value: new THREE.Color('#bae6fd') },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = pow(clamp(h, 0.0, 1.0), 0.55);
          gl_FragColor = vec4(mix(horizonColor, topColor, t), 1.0);
        }
      `,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(370, 24, 16), this.skyMat);
    this.scene.add(skyDome);

    // Sun / Moon disc
    this.celestialMat = new THREE.MeshBasicMaterial({ color: '#fef08a', fog: false });
    this.celestialDisc = new THREE.Mesh(new THREE.SphereGeometry(11, 16, 12), this.celestialMat);
    this.scene.add(this.celestialDisc);

    // Twinkling stars (visible at dusk & night)
    const starCount = 280;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.44;
      const r = 340;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) + 10;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    this.starsMat = new THREE.PointsMaterial({
      color: '#fef9c3',
      size: 2.2,
      transparent: true,
      opacity: 0,
      fog: false,
      depthWrite: false,
    });
    this.scene.add(new THREE.Points(starGeo, this.starsMat));

    // Secret "P ♥" constellation in the northern night sky
    const constellCoords = [
      // Letter 'P'
      [-34, 104], [-34, 113], [-34, 122], [-34, 131], [-34, 140],
      [-26, 140], [-19, 137], [-17, 131], [-19, 125], [-26, 122],
    ];
    for (let i = 0; i < 16; i++) {
      const t = (i / 16) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      constellCoords.push([18 + hx * 1.15, 122 + hy * 1.15]);
    }
    const cPos = new Float32Array(constellCoords.length * 3);
    constellCoords.forEach(([cx, cy], idx) => {
      cPos[idx * 3] = cx;
      cPos[idx * 3 + 1] = cy;
      cPos[idx * 3 + 2] = -245;
    });
    const cGeo = new THREE.BufferGeometry();
    cGeo.setAttribute('position', new THREE.BufferAttribute(cPos, 3));
    this.constellationMat = new THREE.PointsMaterial({
      color: '#f9a8d4',
      size: 4.5,
      transparent: true,
      opacity: 0,
      fog: false,
      depthWrite: false,
    });
    this.scene.add(new THREE.Points(cGeo, this.constellationMat));

    // Fluffy drifting low-poly clouds
    const cloudMat = new THREE.MeshLambertMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.9,
    });
    this.cloudMat = cloudMat;
    const puffGeo = new THREE.DodecahedronGeometry(3.4, 1);

    for (let i = 0; i < 14; i++) {
      const cg = new THREE.Group();
      const puffs = 3 + (i % 2);
      for (let p = 0; p < puffs; p++) {
        const mesh = new THREE.Mesh(puffGeo, cloudMat);
        mesh.position.set((p - 1) * 3.8, (p % 2) * 1.1, (Math.random() - 0.5) * 1.8);
        const s = p === 1 ? 1.25 : 0.85;
        mesh.scale.set(s * 1.2, s * 0.72, s);
        cg.add(mesh);
      }
      const x = (Math.random() - 0.5) * 290;
      const y = 62 + Math.random() * 20;
      const z = (Math.random() - 0.5) * 290;
      cg.position.set(x, y, z);
      this.scene.add(cg);
      this.clouds.push({ group: cg, speed: 1.6 + Math.random() * 1.8 });
    }
  }

  updateEnvironment(dt) {
    for (const c of this.clouds) {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 165) {
        c.group.position.x = -165;
      }
    }
  }

  /**
   * Smoothly animates sky, fog, sun angle, and city night lights across a 0..1 cycle.
   * cycleProgress = 0 (bright morning) -> 0.5 (golden sunset) -> 0.8 (night) -> 1.0 (dawn)
   */
  updateDayNight(cycleProgress) {
    const angle = cycleProgress * Math.PI * 2;
    const sunHeight = Math.cos(angle); // 1 at noon, -1 at midnight
    const dayFactor = THREE.MathUtils.clamp((sunHeight + 0.25) / 1.1, 0, 1);
    const sunsetFactor = THREE.MathUtils.clamp(1 - Math.abs(sunHeight) * 2.5, 0, 1);

    // Move sun across the sky
    this.sunLight.position.set(
      Math.sin(angle) * 120,
      Math.max(18, sunHeight * 110 + 15),
      45
    );

    const noonTop = new THREE.Color('#2596f3');
    const noonHorizon = new THREE.Color('#bae6fd');
    const sunsetTop = new THREE.Color('#6d28d9');
    const sunsetHorizon = new THREE.Color('#fb7185');
    const nightTop = new THREE.Color('#090d24');
    const nightHorizon = new THREE.Color('#231b4d');

    const topCol = new THREE.Color().lerpColors(nightTop, noonTop, dayFactor);
    topCol.lerp(sunsetTop, sunsetFactor * 0.72);

    const horizonCol = new THREE.Color().lerpColors(nightHorizon, noonHorizon, dayFactor);
    horizonCol.lerp(sunsetHorizon, sunsetFactor * 0.78);

    if (this.skyMat) {
      this.skyMat.uniforms.topColor.value.copy(topCol);
      this.skyMat.uniforms.horizonColor.value.copy(horizonCol);
    }

    this.scene.background.copy(horizonCol);
    this.fog.color.copy(horizonCol);

    if (this.celestialDisc) {
      const skyY = sunHeight > -0.15 ? sunHeight * 165 + 45 : -sunHeight * 145 + 35;
      const skyX = sunHeight > -0.15 ? Math.sin(angle) * 220 : -Math.sin(angle) * 190;
      this.celestialDisc.position.set(skyX, Math.max(25, skyY), -210);
      if (this.celestialMat) {
        const sunCol = new THREE.Color('#fef08a').lerp(new THREE.Color('#fb923c'), sunsetFactor * 0.7);
        const moonCol = new THREE.Color('#e0f2fe');
        this.celestialMat.color.copy(sunHeight > -0.15 ? sunCol : moonCol);
      }
    }

    const nightGlow = THREE.MathUtils.clamp(1 - dayFactor * 1.4, 0, 1);
    if (this.starsMat) {
      this.starsMat.opacity = Math.max(0, nightGlow * 0.92 + sunsetFactor * 0.15);
    }
    if (this.constellationMat) {
      this.constellationMat.opacity = Math.max(0, nightGlow * 0.95);
    }
    if (this.cloudMat) {
      this.cloudMat.opacity = THREE.MathUtils.lerp(0.28, 0.9, dayFactor);
      const cloudTint = new THREE.Color('#ffffff').lerp(new THREE.Color('#fda4af'), sunsetFactor * 0.55);
      this.cloudMat.color.copy(cloudTint);
    }

    this.sunLight.intensity = THREE.MathUtils.lerp(0.32, 1.5, dayFactor);
    const noonSunColor = new THREE.Color('#fff7e0');
    const sunsetSunColor = new THREE.Color('#ff7b3b');
    const moonColor = new THREE.Color('#a5b4fc');
    this.sunLight.color
      .copy(moonColor)
      .lerp(noonSunColor, dayFactor)
      .lerp(sunsetSunColor, sunsetFactor * 0.7);

    this.hemiLight.intensity = THREE.MathUtils.lerp(0.42, 0.85, dayFactor);
    this.ambientLight.intensity = THREE.MathUtils.lerp(0.36, 0.52, dayFactor);

    // Glow street lights, building windows, and rooftop beacons as dusk/night arrives
    if (this.lampHeadMaterial) {
      this.lampHeadMaterial.emissiveIntensity = 0.25 + nightGlow * 2.4;
    }
    if (this.lampGlowMaterial) {
      this.lampGlowMaterial.opacity = nightGlow * 0.34;
    }
    if (this.windowMaterial) {
      this.windowMaterial.emissiveIntensity = 0.08 + nightGlow * 1.05;
    }
    if (this.beaconTipMaterial) {
      this.beaconTipMaterial.emissiveIntensity = 0.35 + nightGlow * 2.2;
    }

    const label = dayFactor > 0.65 ? 'DAY' : sunsetFactor > 0.3 ? 'SUNSET' : 'NIGHT';
    return { label, nightFactor: nightGlow };
  }

  _buildGroundAndRoads() {
    // Visual asphalt ground covering entire city + margin
    const groundGeo = new THREE.PlaneGeometry(340, 340);
    const groundMat = new THREE.MeshLambertMaterial({ color: '#222733' });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    this.scene.add(groundMesh);

    // Physics ground plane
    const groundBody = new CANNON.Body({
      mass: 0,
      material: this.worldMaterial,
      collisionFilterGroup: COLLISION_GROUPS.WORLD,
      collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
    });
    groundBody.addShape(new CANNON.Plane());
    groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.physicsWorld.addBody(groundBody);

    // Road lane markings (instanced white dashes + yellow centerlines + crosswalks)
    const dashGeo = new THREE.PlaneGeometry(0.35, 3.2);
    const dashMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const dashMatrices = [];
    const dummy = new THREE.Object3D();

    const { roadCenters, blockCenters } = CITY_CONFIG;

    // Dashes between intersections along Z and X roads
    for (const rc of roadCenters) {
      for (const bc of blockCenters) {
        for (let offset = -14; offset <= 14; offset += 7) {
          // Vertical road (along Z)
          dummy.position.set(rc, 0.02, bc + offset);
          dummy.rotation.set(-Math.PI / 2, 0, 0);
          dummy.updateMatrix();
          dashMatrices.push(dummy.matrix.clone());

          // Horizontal road (along X)
          dummy.position.set(bc + offset, 0.02, rc);
          dummy.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
          dummy.updateMatrix();
          dashMatrices.push(dummy.matrix.clone());
        }
      }
    }

    const dashMesh = new THREE.InstancedMesh(dashGeo, dashMat, dashMatrices.length);
    dashMatrices.forEach((m, i) => dashMesh.setMatrixAt(i, m));
    dashMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(dashMesh);

    // Warm golden avenue edge accents along central x=0 and z=0 boulevards
    const aveGeo = new THREE.PlaneGeometry(0.22, 34);
    const aveMat = new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.72 });
    const aveMatrices = [];
    for (const bc of blockCenters) {
      for (const side of [-5.8, 5.8]) {
        dummy.position.set(side, 0.022, bc);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.updateMatrix();
        aveMatrices.push(dummy.matrix.clone());

        dummy.position.set(bc, 0.022, side);
        dummy.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
        dummy.updateMatrix();
        aveMatrices.push(dummy.matrix.clone());
      }
    }
    const aveMesh = new THREE.InstancedMesh(aveGeo, aveMat, aveMatrices.length);
    aveMatrices.forEach((m, i) => aveMesh.setMatrixAt(i, m));
    aveMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(aveMesh);

    // Crosswalk zebra stripes at every intersection edge
    const stripeGeo = new THREE.PlaneGeometry(0.9, 2.8);
    const stripeMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
    const stripeMatrices = [];
    for (const rx of roadCenters) {
      for (const rz of roadCenters) {
        for (let s = -4.5; s <= 4.5; s += 2.25) {
          // North & South crosswalks
          for (const side of [-8.2, 8.2]) {
            dummy.position.set(rx + s, 0.025, rz + side);
            dummy.rotation.set(-Math.PI / 2, 0, 0);
            dummy.updateMatrix();
            stripeMatrices.push(dummy.matrix.clone());
          }
          // East & West crosswalks
          for (const side of [-8.2, 8.2]) {
            dummy.position.set(rx + side, 0.025, rz + s);
            dummy.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
            dummy.updateMatrix();
            stripeMatrices.push(dummy.matrix.clone());
          }
        }
      }
    }
    const stripeMesh = new THREE.InstancedMesh(stripeGeo, stripeMat, stripeMatrices.length);
    stripeMatrices.forEach((m, i) => stripeMesh.setMatrixAt(i, m));
    stripeMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(stripeMesh);
  }

  _buildSidewalksAndWaypoints() {
    const { blockCenters, blockSize, sidewalkWidth, roadCenters } = CITY_CONFIG;
    // Visual low-height sidewalk bases (no sharp physics step so car drives smoothly onto sidewalks!)
    const blockGeo = new THREE.BoxGeometry(blockSize, 0.14, blockSize);
    const blockMat = new THREE.MeshLambertMaterial({ color: '#94a3b8' });
    const blockInst = new THREE.InstancedMesh(
      blockGeo,
      blockMat,
      blockCenters.length * blockCenters.length
    );
    blockInst.receiveShadow = true;

    const innerSize = blockSize - sidewalkWidth * 2;
    const plazaGeo = new THREE.BoxGeometry(innerSize, 0.17, innerSize);
    const plazaMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
    const plazaInst = new THREE.InstancedMesh(
      plazaGeo,
      plazaMat,
      blockCenters.length * blockCenters.length
    );
    plazaInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let idx = 0;

    // Build sidewalk waypoint graph nodes around every block perimeter (just inside curb)
    const offset = blockSize / 2 - sidewalkWidth * 0.5; // ~16.4m from block center
    const cornerGrid = new Map();

    const addNode = (x, z) => {
      const key = `${Math.round(x * 10)}_${Math.round(z * 10)}`;
      if (cornerGrid.has(key)) return cornerGrid.get(key);
      const node = { id: this.sidewalkNodes.length, x, z, neighbors: [] };
      this.sidewalkNodes.push(node);
      cornerGrid.set(key, node);
      return node;
    };

    const connectNodes = (a, b) => {
      if (!a.neighbors.includes(b.id)) a.neighbors.push(b.id);
      if (!b.neighbors.includes(a.id)) b.neighbors.push(a.id);
    };

    const blockCorners = [];
    for (let bx = 0; bx < blockCenters.length; bx++) {
      blockCorners[bx] = [];
      for (let bz = 0; bz < blockCenters.length; bz++) {
        const cx = blockCenters[bx];
        const cz = blockCenters[bz];

        dummy.position.set(cx, 0.07, cz);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        blockInst.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(cx, 0.085, cz);
        dummy.updateMatrix();
        plazaInst.setMatrixAt(idx, dummy.matrix);
        idx++;

        const nw = addNode(cx - offset, cz - offset);
        const ne = addNode(cx + offset, cz - offset);
        const se = addNode(cx + offset, cz + offset);
        const sw = addNode(cx - offset, cz + offset);

        connectNodes(nw, ne);
        connectNodes(ne, se);
        connectNodes(se, sw);
        connectNodes(sw, nw);

        blockCorners[bx][bz] = { nw, ne, se, sw };
      }
    }

    // Connect adjacent blocks across crosswalks so pedestrians cross roads!
    for (let bx = 0; bx < blockCenters.length; bx++) {
      for (let bz = 0; bz < blockCenters.length; bz++) {
        const cur = blockCorners[bx][bz];
        if (bx + 1 < blockCenters.length) {
          const right = blockCorners[bx + 1][bz];
          connectNodes(cur.ne, right.nw);
          connectNodes(cur.se, right.sw);
        }
        if (bz + 1 < blockCenters.length) {
          const down = blockCorners[bx][bz + 1];
          connectNodes(cur.sw, down.nw);
          connectNodes(cur.se, down.ne);
        }
      }
    }

    // Add outer ring sidewalk borders visually
    const outerRingGeo = new THREE.BoxGeometry(10, 0.14, 232);
    const outerRingMat = new THREE.MeshLambertMaterial({ color: '#94a3b8' });
    for (const side of [-112, 112]) {
      const m1 = new THREE.Mesh(outerRingGeo, outerRingMat);
      m1.position.set(side, 0.07, 0);
      m1.receiveShadow = true;
      this.scene.add(m1);

      const m2 = new THREE.Mesh(outerRingGeo, outerRingMat);
      m2.rotation.y = Math.PI / 2;
      m2.position.set(0, 0.07, side);
      m2.receiveShadow = true;
      this.scene.add(m2);
    }

    blockInst.instanceMatrix.needsUpdate = true;
    plazaInst.instanceMatrix.needsUpdate = true;
    this.scene.add(blockInst);
    this.scene.add(plazaInst);

    // Keep roadCenters referenced to silence unused lint if any
    void roadCenters;
  }

  _buildBuildings() {
    const { blockCenters } = CITY_CONFIG;

    // Deterministic pseudo-random helper for consistent great-looking city layout
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const palette = [
      '#f97316', // vivid orange
      '#38bdf8', // sky blue
      '#34d399', // mint green
      '#facc15', // sunny yellow
      '#f472b6', // bubblegum pink
      '#a78bfa', // lavender
      '#e2e8f0', // crisp white-gray
      '#fb7185', // coral red
      '#2dd4bf', // teal
    ];

    const buildings = [];
    const subOffsets = [-7.2, 7.2];

    for (const cx of blockCenters) {
      for (const cz of blockCenters) {
        if (isReservedBlock(cx, cz)) {
          continue; // reserved for custom drive-up story landmark
        }
        // Leave one central-ish corner park on a couple blocks for variety
        for (const ox of subOffsets) {
          for (const oz of subOffsets) {
            if (Math.abs(cx) === 25 && Math.abs(cz) === 25 && ox * oz > 0 && rand() < 0.35) {
              continue; // open plaza corner
            }
            const w = 10 + rand() * 3.2;
            const d = 10 + rand() * 3.2;
            const h = 10 + rand() * 28;
            const color = palette[Math.floor(rand() * palette.length)];
            buildings.push({
              x: cx + ox,
              z: cz + oz,
              w,
              d,
              h,
              color,
            });
          }
        }
      }
    }

    // 1. Instanced main building bodies
    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    const bMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const bInst = new THREE.InstancedMesh(bGeo, bMat, buildings.length);
    bInst.castShadow = true;
    bInst.receiveShadow = true;

    // 2. Instanced rooftop trim caps
    const roofGeo = new THREE.BoxGeometry(1, 1, 1);
    const roofMat = new THREE.MeshLambertMaterial({ color: '#334155' });
    const roofInst = new THREE.InstancedMesh(roofGeo, roofMat, buildings.length);
    roofInst.castShadow = true;

    // 3. Instanced glowing window bands (multiple horizontal tiers per building)
    const winGeo = new THREE.BoxGeometry(1, 1, 1);
    this.windowMaterial = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      emissive: '#fde68a',
      emissiveIntensity: 0.1,
      roughness: 0.5,
    });
    const maxWindowBands = buildings.length * 6;
    const winInst = new THREE.InstancedMesh(winGeo, this.windowMaterial, maxWindowBands);
    let winCount = 0;

    // 4. Instanced rooftop spires + night skyline beacon tips on tall buildings
    const spireGeo = new THREE.CylinderGeometry(0.08, 0.18, 3.8, 6);
    const spireInst = new THREE.InstancedMesh(spireGeo, roofMat, buildings.length);
    const tipGeo = new THREE.SphereGeometry(0.28, 6, 6);
    this.beaconTipMaterial = new THREE.MeshStandardMaterial({
      color: '#f472b6',
      emissive: '#ec4899',
      emissiveIntensity: 0.4,
    });
    const tipInst = new THREE.InstancedMesh(tipGeo, this.beaconTipMaterial, buildings.length);
    let spireCount = 0;

    const dummy = new THREE.Object3D();
    const colorObj = new THREE.Color();

    buildings.forEach((b, i) => {
      dummy.position.set(b.x, b.h / 2 + 0.16, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      bInst.setMatrixAt(i, dummy.matrix);
      bInst.setColorAt(i, colorObj.set(b.color));

      // Roof cap
      dummy.position.set(b.x, b.h + 0.45, b.z);
      dummy.scale.set(b.w * 0.86, 0.6, b.d * 0.86);
      dummy.updateMatrix();
      roofInst.setMatrixAt(i, dummy.matrix);

      if (b.h > 24) {
        dummy.position.set(b.x, b.h + 2.6, b.z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        spireInst.setMatrixAt(spireCount, dummy.matrix);

        dummy.position.set(b.x, b.h + 4.55, b.z);
        dummy.updateMatrix();
        tipInst.setMatrixAt(spireCount, dummy.matrix);
        spireCount++;
      }

      // Window bands along height
      const floors = Math.min(6, Math.floor(b.h / 4.8));
      for (let f = 1; f <= floors; f++) {
        if (winCount >= maxWindowBands) break;
        const wy = f * 4.2;
        if (wy >= b.h - 1.5) break;
        dummy.position.set(b.x, wy, b.z);
        dummy.scale.set(b.w + 0.14, 1.3, b.d + 0.14);
        dummy.updateMatrix();
        winInst.setMatrixAt(winCount++, dummy.matrix);
      }

      // Physics collider for building
      const body = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(b.w / 2, b.h / 2 + 1, b.d / 2)));
      body.position.set(b.x, b.h / 2, b.z);
      this.physicsWorld.addBody(body);
      this.buildingColliders.push(body);
      this.buildingBoxes.push({
        minX: b.x - b.w / 2 - 0.5,
        maxX: b.x + b.w / 2 + 0.5,
        minZ: b.z - b.d / 2 - 0.5,
        maxZ: b.z + b.d / 2 + 0.5,
      });
    });

    bInst.instanceMatrix.needsUpdate = true;
    if (bInst.instanceColor) bInst.instanceColor.needsUpdate = true;
    roofInst.instanceMatrix.needsUpdate = true;

    winInst.count = winCount;
    winInst.instanceMatrix.needsUpdate = true;

    spireInst.count = spireCount;
    spireInst.instanceMatrix.needsUpdate = true;
    tipInst.count = spireCount;
    tipInst.instanceMatrix.needsUpdate = true;

    this.scene.add(bInst);
    this.scene.add(roofInst);
    this.scene.add(winInst);
    this.scene.add(spireInst);
    this.scene.add(tipInst);
  }

  _buildTrees() {
    const { blockCenters } = CITY_CONFIG;
    const treePositions = [];

    for (const cx of blockCenters) {
      for (const cz of blockCenters) {
        if (isReservedBlock(cx, cz)) {
          continue; // keep landmark entrances & camera sightlines clear
        }
        // Place low-poly trees at inner plaza edge so sidewalks stay wide and clear to drive
        const d = 13.9;
        treePositions.push({ x: cx - d, z: cz, s: 1.0 });
        treePositions.push({ x: cx + d, z: cz, s: 0.92 });
        treePositions.push({ x: cx, z: cz - d, s: 1.08 });
        treePositions.push({ x: cx, z: cz + d, s: 0.95 });
      }
    }

    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.32, 2.1, 6);
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#78350f' });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
    trunkInst.castShadow = true;

    // Two-tier vibrant stylized evergreen crowns
    const crownLowerGeo = new THREE.ConeGeometry(1.6, 2.7, 7);
    const crownUpperGeo = new THREE.ConeGeometry(1.12, 2.2, 7);
    const crownMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const crownLowerInst = new THREE.InstancedMesh(crownLowerGeo, crownMat, treePositions.length);
    const crownUpperInst = new THREE.InstancedMesh(crownUpperGeo, crownMat, treePositions.length);
    crownLowerInst.castShadow = true;
    crownUpperInst.castShadow = true;

    const greens = ['#22c55e', '#10b981', '#34d399', '#16a34a'];
    const cColor = new THREE.Color();
    const dummy = new THREE.Object3D();
    treePositions.forEach((t, i) => {
      dummy.position.set(t.x, 1.05 * t.s + 0.14, t.z);
      dummy.scale.set(t.s, t.s, t.s);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      cColor.set(greens[i % greens.length]);
      dummy.position.set(t.x, 2.85 * t.s + 0.14, t.z);
      dummy.updateMatrix();
      crownLowerInst.setMatrixAt(i, dummy.matrix);
      crownLowerInst.setColorAt(i, cColor);

      dummy.position.set(t.x, 4.15 * t.s + 0.14, t.z);
      dummy.updateMatrix();
      crownUpperInst.setMatrixAt(i, dummy.matrix);
      crownUpperInst.setColorAt(i, cColor);

      // Small static trunk collider so trees feel solid without blocking wide sidewalks
      const trunkBody = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      trunkBody.addShape(new CANNON.Cylinder(0.22, 0.22, 3.0, 6));
      trunkBody.position.set(t.x, 1.5, t.z);
      this.physicsWorld.addBody(trunkBody);
    });

    trunkInst.instanceMatrix.needsUpdate = true;
    crownLowerInst.instanceMatrix.needsUpdate = true;
    crownUpperInst.instanceMatrix.needsUpdate = true;
    if (crownLowerInst.instanceColor) crownLowerInst.instanceColor.needsUpdate = true;
    if (crownUpperInst.instanceColor) crownUpperInst.instanceColor.needsUpdate = true;
    this.scene.add(trunkInst);
    this.scene.add(crownLowerInst);
    this.scene.add(crownUpperInst);
  }

  _buildStreetLights() {
    const { blockCenters } = CITY_CONFIG;
    const lights = [];

    for (const cx of blockCenters) {
      for (const cz of blockCenters) {
        if (isNatureOrScenicBlock(cx, cz)) {
          continue; // Forest, Carnival & Fountain Park use custom ambient lighting
        }
        const d = 16.8;
        lights.push({ x: cx - d, z: cz - 8, rotY: 0 });
        lights.push({ x: cx + d, z: cz + 8, rotY: Math.PI });
        lights.push({ x: cx - 8, z: cz + d, rotY: Math.PI / 2 });
        lights.push({ x: cx + 8, z: cz - d, rotY: -Math.PI / 2 });
      }
    }

    const poleGeo = new THREE.CylinderGeometry(0.11, 0.15, 5.2, 6);
    const poleMat = new THREE.MeshLambertMaterial({ color: '#475569' });
    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lights.length);
    poleInst.castShadow = true;

    const armGeo = new THREE.BoxGeometry(1.1, 0.12, 0.14);
    const armInst = new THREE.InstancedMesh(armGeo, poleMat, lights.length);

    const headGeo = new THREE.BoxGeometry(0.55, 0.18, 0.36);
    this.lampHeadMaterial = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#fde047',
      emissiveIntensity: 0.3,
    });
    const headInst = new THREE.InstancedMesh(headGeo, this.lampHeadMaterial, lights.length);

    // Warm streetlamp glow cone at night
    const glowGeo = new THREE.ConeGeometry(2.6, 5.0, 10, 1, true);
    this.lampGlowMaterial = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const glowInst = new THREE.InstancedMesh(glowGeo, this.lampGlowMaterial, lights.length);

    const dummy = new THREE.Object3D();
    lights.forEach((l, i) => {
      dummy.position.set(l.x, 2.74, l.z);
      dummy.rotation.set(0, l.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);

      const dirX = Math.cos(l.rotY);
      const dirZ = -Math.sin(l.rotY);
      dummy.position.set(l.x - dirX * 0.45, 5.25, l.z - dirZ * 0.45);
      dummy.updateMatrix();
      armInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(l.x - dirX * 0.85, 5.15, l.z - dirZ * 0.85);
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(l.x - dirX * 0.85, 2.6, l.z - dirZ * 0.85);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      glowInst.setMatrixAt(i, dummy.matrix);
    });

    poleInst.instanceMatrix.needsUpdate = true;
    armInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
    glowInst.instanceMatrix.needsUpdate = true;
    this.scene.add(poleInst);
    this.scene.add(armInst);
    this.scene.add(headInst);
    this.scene.add(glowInst);
  }

  _buildRamps() {
    const rampSpecs = [
      { x: -50, z: -25, rotY: 0 },
      { x: 50, z: 25, rotY: Math.PI },
      { x: 25, z: -50, rotY: Math.PI / 2 },
    ];

    const rampMat = new THREE.MeshLambertMaterial({ color: '#f59e0b' });
    const stripeMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });
    const rampGeo = new THREE.BoxGeometry(6.2, 0.32, 8.2);
    const stripeGeo = new THREE.BoxGeometry(5.6, 0.04, 1.1);
    const tilt = 0.27; // ~15.5 deg launch angle

    for (const r of rampSpecs) {
      const group = new THREE.Group();
      group.position.set(r.x, 1.0, r.z);
      group.rotation.y = r.rotY;

      const deck = new THREE.Mesh(rampGeo, rampMat);
      deck.rotation.x = tilt;
      deck.castShadow = true;
      deck.receiveShadow = true;
      group.add(deck);

      for (const sz of [-2.2, 0, 2.2]) {
        const stripe = new THREE.Mesh(stripeGeo, stripeMat);
        stripe.position.set(0, Math.sin(-tilt) * sz + 0.17, Math.cos(tilt) * sz);
        stripe.rotation.x = tilt;
        group.add(stripe);
      }

      this.scene.add(group);

      const body = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(3.1, 0.16, 4.1)));
      body.position.set(r.x, 1.0, r.z);
      const qYaw = new CANNON.Quaternion().setFromEuler(0, r.rotY, 0);
      const qTilt = new CANNON.Quaternion().setFromEuler(tilt, 0, 0);
      body.quaternion.copy(qYaw.mult(qTilt));
      this.physicsWorld.addBody(body);
    }
  }

  _buildBoundary() {
    const b = CITY_CONFIG.boundaryHalfSize;
    const wallSpecs = [
      { x: 0, z: -b, sx: b * 2, sz: 4 },
      { x: 0, z: b, sx: b * 2, sz: 4 },
      { x: -b, z: 0, sx: 4, sz: b * 2 },
      { x: b, z: 0, sx: 4, sz: b * 2 },
    ];

    const railMat = new THREE.MeshLambertMaterial({ color: '#f59e0b' });
    const postMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });

    for (const w of wallSpecs) {
      // Invisible tall physics boundary
      const body = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(w.sx / 2, 12, w.sz / 2)));
      body.position.set(w.x, 6, w.z);
      this.physicsWorld.addBody(body);

      // Subtle low guardrail visual at edge
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w.sx, 0.45, 0.35), railMat);
      if (w.sx < w.sz) {
        rail.geometry = new THREE.BoxGeometry(0.35, 0.45, w.sz);
      }
      rail.position.set(w.x, 0.75, w.z);
      this.scene.add(rail);

      const base = new THREE.Mesh(
        w.sx < w.sz ? new THREE.BoxGeometry(0.5, 0.55, w.sz) : new THREE.BoxGeometry(w.sx, 0.55, 0.5),
        postMat
      );
      base.position.set(w.x, 0.28, w.z);
      this.scene.add(base);
    }
  }
}
