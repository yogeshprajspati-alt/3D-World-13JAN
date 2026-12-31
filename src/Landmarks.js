import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { COLLISION_GROUPS } from './World.js';

/**
 * Blocks reserved exclusively for custom drive-up story landmarks.
 * World.js skips procedural generic boxes & trees on these blocks.
 */
export const RESERVED_BLOCKS = [
  { x: -25, z: -25 }, // Sweet Spot Bakery
  { x: 25, z: -25 },  // Blossom Flower Shop
  { x: 25, z: -75 },  // Central Railway Station
  { x: -25, z: 25 },  // Starlight Cafe
];

/**
 * Two connected SW blocks transformed into a peaceful Blossom Forest oasis.
 * World.js skips generic buildings, street trees, and streetlamps on these blocks.
 */
export const FOREST_BLOCKS = [
  { x: -75, z: 25 },  // North Grove (mini pond + sakura trees)
  { x: -75, z: 75 },  // South Glade (flower meadow + fairy-light gazebo)
];

/**
 * Additional scenic blocks: Rotating Ferris Wheel Carnival & Fountain Park.
 */
export const SCENIC_BLOCKS = [
  { x: 75, z: 25 },   // Mini Carnival & Rotating Ferris Wheel
  { x: 75, z: -25 },  // Peaceful Fountain Park
];

export const LANDMARK_SPECS = {
  bakery: {
    id: 'bakery',
    name: 'Sweet Spot Bakery',
    mapColor: '#fb7185',
    mapIcon: '🧁',
    bayPos: { x: -4.5, z: -25 },
    bayRadius: 6.4,
    buildingPos: { x: -28, z: -25 },
    colliderSize: { w: 14, h: 8, d: 18 },
    camPos: { x: 4.5, y: 4.4, z: -14.5 },
    camLook: { x: -18.5, y: 2.8, z: -25 },
  },
  flower_shop: {
    id: 'flower_shop',
    name: 'Blossom Flower Shop',
    mapColor: '#f472b6',
    mapIcon: '💐',
    bayPos: { x: 25, z: -4.5 },
    bayRadius: 6.4,
    buildingPos: { x: 25, z: -28.5 },
    colliderSize: { w: 16, h: 7, d: 13 },
    camPos: { x: 36.5, y: 4.4, z: 2.5 },
    camLook: { x: 25, y: 2.6, z: -21 },
  },
  railway_station: {
    id: 'railway_station',
    name: 'Central Railway Station',
    mapColor: '#38bdf8',
    mapIcon: '🚂',
    bayPos: { x: 25, z: -96.5 },
    bayRadius: 6.8,
    buildingPos: { x: 25, z: -81 },
    colliderSize: { w: 22, h: 8, d: 12 },
    camPos: { x: 11.5, y: 5.2, z: -104.5 },
    camLook: { x: 25, y: 3.1, z: -84 },
  },
  starlight_cafe: {
    id: 'starlight_cafe',
    name: 'Starlight Cafe',
    mapColor: '#facc15',
    mapIcon: '☕',
    bayPos: { x: -25, z: 5.5 },
    bayRadius: 6.4,
    buildingPos: { x: -25, z: 28 },
    colliderSize: { w: 16, h: 7, d: 12 },
    camPos: { x: -36.5, y: 4.4, z: -1.5 },
    camLook: { x: -25, y: 2.6, z: 21 },
  },
};

function createSignTexture(title, subtitle, bgHex, borderHex, textHex = '#ffffff') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.beginPath();
    ctx.roundRect(10, 10, 492, 108, 22);
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = borderHex;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = textHex;
    ctx.font = '900 44px "Trebuchet MS", system-ui, sans-serif';
    ctx.fillText(title, 256, subtitle ? 50 : 66);

    if (subtitle) {
      ctx.font = '700 22px "Trebuchet MS", system-ui, sans-serif';
      ctx.fillStyle = borderHex;
      ctx.fillText(subtitle, 256, 92);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBayLabelSprite(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.beginPath();
    ctx.roundRect(10, 12, 364, 72, 36);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fde047';
    ctx.stroke();

    ctx.font = '900 32px "Trebuchet MS", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fef9c3';
    ctx.fillText(text, 192, 49);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  sprite.scale.set(5.4, 1.35, 1);
  return sprite;
}

function createShopNPC({ shirtColor, apronColor, hatType, hatColor }) {
  const npc = new THREE.Group();
  const skinMat = new THREE.MeshLambertMaterial({ color: '#fbd3b6' });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtColor });
  const pantsMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });
  const apronMat = apronColor ? new THREE.MeshLambertMaterial({ color: apronColor }) : null;

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.18), pantsMat);
  leftLeg.position.set(-0.13, 0.31, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.18), pantsMat);
  rightLeg.position.set(0.13, 0.31, 0);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.64, 0.28), shirtMat);
  torso.position.set(0, 0.94, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), skinMat);
  head.position.set(0, 1.46, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.52, 0.15), shirtMat);
  leftArm.position.set(-0.33, 0.96, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.52, 0.15), shirtMat);
  rightArm.position.set(0.33, 0.96, 0);
  npc.add(leftLeg, rightLeg, torso, head, leftArm, rightArm);

  if (apronMat) {
    const apron = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.04), apronMat);
    apron.position.set(0, 0.8, 0.16);
    npc.add(apron);
  }

  const hatMat = new THREE.MeshLambertMaterial({ color: hatColor || '#ffffff' });
  if (hatType === 'chef') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.12, 10), hatMat);
    brim.position.set(0, 1.68, 0);
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), hatMat);
    puff.scale.set(1, 0.72, 1);
    puff.position.set(0, 1.82, 0);
    npc.add(brim, puff);
  } else if (hatType === 'conductor') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.14, 10), hatMat);
    cap.position.set(0, 1.68, 0);
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.04, 0.18),
      new THREE.MeshLambertMaterial({ color: '#0f172a' })
    );
    visor.position.set(0, 1.63, 0.16);
    const badge = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 6, 6),
      new THREE.MeshBasicMaterial({ color: '#fde047' })
    );
    badge.position.set(0, 1.71, 0.19);
    npc.add(cap, visor, badge);
  } else if (hatType === 'sunhat') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 12), hatMat);
    brim.position.set(0, 1.65, 0);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.15, 10), hatMat);
    crown.position.set(0, 1.74, 0);
    npc.add(brim, crown);
  } else {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.36), hatMat);
    cap.position.set(0, 1.66, 0);
    npc.add(cap);
  }

  return { group: npc, rightArm };
}

/**
 * Lightweight low-poly drive-up story landmarks, animated North railway train,
 * boost ribbon gates, and dynamic road GPS chevron trail.
 * Zero extra real PointLights are added so mobile FPS stays silky smooth.
 */
export class Landmarks {
  constructor(scene, physicsWorld, worldMaterial, buildingBoxes) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.worldMaterial = worldMaterial;
    this.buildingBoxes = buildingBoxes;

    this.elapsed = 0;
    this.entries = {};
    this.activeLandmarkId = null;
    this.steamPuffs = [];
    this.fairyMats = [];
    this.windowEmissiveMats = [];

    this._buildBakery();
    this._buildFlowerShop();
    this._buildRailwayStation();
    this._buildStarlightCafe();
    this._buildRailwayAndTrain();
    this._buildBoostGates();
    this._buildRoadGpsTrail();
    this._buildBlossomForest();
    this._buildCarnivalCorner();
    this._buildFountainPark();
    this._buildSunsetWaterfront();
    this._buildDaytimeBirds();
  }

  _registerCollider({ x, z }, { w, h, d }) {
    const body = new CANNON.Body({
      mass: 0,
      material: this.worldMaterial,
      collisionFilterGroup: COLLISION_GROUPS.WORLD,
      collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
    });
    body.addShape(new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)));
    body.position.set(x, h / 2, z);
    this.physicsWorld.addBody(body);

    this.buildingBoxes.push({
      minX: x - w / 2 - 0.5,
      maxX: x + w / 2 + 0.5,
      minZ: z - d / 2 - 0.5,
      maxZ: z + d / 2 + 0.5,
    });
  }

  _createParkingBay(spec, labelText) {
    const group = new THREE.Group();
    group.position.set(spec.bayPos.x, 0.05, spec.bayPos.z);

    const fillMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const fill = new THREE.Mesh(new THREE.CircleGeometry(spec.bayRadius * 0.72, 28), fillMat);
    fill.rotation.x = -Math.PI / 2;
    group.add(fill);

    const ringMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(spec.bayRadius * 0.72, spec.bayRadius * 0.86, 32),
      ringMat
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    group.add(ring);

    const beamMat = new THREE.MeshBasicMaterial({
      color: spec.mapColor,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.2, 34, 14, 1, true), beamMat);
    beam.position.y = 17;
    group.add(beam);

    const label = createBayLabelSprite(labelText);
    label.position.set(0, 3.6, 0);
    group.add(label);

    group.visible = false;
    this.scene.add(group);
    return { group, fillMat, ringMat, ring, beam, label };
  }

  _buildAwning(width, depth, colorA, colorB) {
    const group = new THREE.Group();
    const stripes = 8;
    const sw = width / stripes;
    const geo = new THREE.BoxGeometry(sw + 0.02, 0.16, depth);
    const matA = new THREE.MeshLambertMaterial({ color: colorA });
    const matB = new THREE.MeshLambertMaterial({ color: colorB });
    for (let i = 0; i < stripes; i++) {
      const m = new THREE.Mesh(geo, i % 2 === 0 ? matA : matB);
      m.position.x = -width / 2 + sw * (i + 0.5);
      group.add(m);
    }
    group.rotation.x = 0.26;
    return group;
  }

  _buildBakery() {
    const spec = LANDMARK_SPECS.bakery;
    this._registerCollider(spec.buildingPos, spec.colliderSize);

    const g = new THREE.Group();
    g.position.set(spec.buildingPos.x, 0.16, spec.buildingPos.z);
    // Rotate so local +Z faces world +X (toward central road x=0)
    g.rotation.y = Math.PI / 2;

    const wallMat = new THREE.MeshLambertMaterial({ color: '#fff1f2' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#ec4899' });
    const roofMat = new THREE.MeshLambertMaterial({ color: '#be185d' });
    const winMat = new THREE.MeshStandardMaterial({
      color: '#fef3c7',
      emissive: '#fbbf24',
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    this.windowEmissiveMats.push(winMat);

    // Main pastel bakery building
    const body = new THREE.Mesh(new THREE.BoxGeometry(17.5, 6.4, 13.5), wallMat);
    body.position.y = 3.2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.65, 14.2), trimMat);
    cornice.position.y = 6.5;
    g.add(cornice);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(17.0, 0.9, 13.0), roofMat);
    roof.position.y = 7.2;
    g.add(roof);

    // Giant cute cupcake sign on the roof!
    const cupBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.85, 1.3, 12),
      new THREE.MeshLambertMaterial({ color: '#d97706' })
    );
    cupBase.position.set(0, 8.2, 1.5);
    const icing = new THREE.Mesh(
      new THREE.SphereGeometry(1.3, 12, 10),
      new THREE.MeshLambertMaterial({ color: '#f472b6' })
    );
    icing.scale.set(1, 0.72, 1);
    icing.position.set(0, 9.1, 1.5);
    const cherry = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 8, 8),
      new THREE.MeshBasicMaterial({ color: '#ef4444' })
    );
    cherry.position.set(0, 9.95, 1.5);
    g.add(cupBase, icing, cherry);

    // Chimney + rising steam puffs
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 2.2, 1.2),
      new THREE.MeshLambertMaterial({ color: '#9d174d' })
    );
    chimney.position.set(-5.6, 8.1, -2.5);
    g.add(chimney);
    for (let i = 0; i < 4; i++) {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.45, 0),
        new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.65 })
      );
      g.add(puff);
      this.steamPuffs.push({ mesh: puff, base: new THREE.Vector3(-5.6, 9.5, -2.5), phase: i * 0.25 });
    }

    // Glowing front display windows + wooden door
    for (const wx of [-4.7, 4.7]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.7, 0.2), winMat);
      win.position.set(wx, 2.3, 6.8);
      g.add(win);
      // Display pastries inside window ledge
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.18, 0.7), trimMat);
      shelf.position.set(wx, 1.15, 7.0);
      g.add(shelf);
    }
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 3.2, 0.25),
      new THREE.MeshLambertMaterial({ color: '#831843' })
    );
    door.position.set(0, 1.6, 6.8);
    g.add(door);

    // Striped pink-cream awning
    const awning = this._buildAwning(15.2, 2.8, '#ec4899', '#fff7ed');
    awning.position.set(0, 4.15, 8.0);
    g.add(awning);

    // Storefront sign
    const signTex = createSignTexture('BAKERY', 'SWEET SPOT · FRESH PASTRIES', '#9d174d', '#fde047');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(10.6, 2.65),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(0, 5.55, 7.12);
    g.add(sign);

    // Outdoor patio floor & pastry counter
    const patio = new THREE.Mesh(
      new THREE.BoxGeometry(17.5, 0.12, 4.8),
      new THREE.MeshLambertMaterial({ color: '#fbcfe8' })
    );
    patio.position.set(0, 0.06, 9.2);
    patio.receiveShadow = true;
    g.add(patio);

    const npc = createShopNPC({
      shirtColor: '#f472b6',
      apronColor: '#ffffff',
      hatType: 'chef',
      hatColor: '#ffffff',
    });
    npc.group.position.set(0, 0, 9.3);
    g.add(npc.group);

    this.scene.add(g);
    const bay = this._createParkingBay(spec, '🧁 SWEET SPOT BAKERY');
    this.entries.bakery = { spec, group: g, bay, npc };
  }

  _buildFlowerShop() {
    const spec = LANDMARK_SPECS.flower_shop;
    this._registerCollider(spec.buildingPos, spec.colliderSize);

    const g = new THREE.Group();
    g.position.set(spec.buildingPos.x, 0.16, spec.buildingPos.z);
    // Local +Z faces world +Z (south toward central road z=0)

    const wallMat = new THREE.MeshLambertMaterial({ color: '#ecfdf5' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#10b981' });
    const roofMat = new THREE.MeshLambertMaterial({ color: '#047857' });
    const winMat = new THREE.MeshStandardMaterial({
      color: '#fef9c3',
      emissive: '#f472b6',
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    this.windowEmissiveMats.push(winMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(15.5, 5.8, 12.2), wallMat);
    body.position.y = 2.9;
    body.castShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.75, 13.0), roofMat);
    roof.position.y = 6.0;
    g.add(roof);

    // Greenhouse glass dome accent on roof
    const glassDome = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 1.8, 10),
      new THREE.MeshStandardMaterial({
        color: '#a7f3d0',
        emissive: '#34d399',
        emissiveIntensity: 0.18,
        transparent: true,
        opacity: 0.72,
      })
    );
    glassDome.position.set(0, 7.25, 0);
    g.add(glassDome);

    const awning = this._buildAwning(13.6, 2.5, '#10b981', '#fef9c3');
    awning.position.set(0, 3.8, 7.2);
    g.add(awning);

    for (const wx of [-4.2, 4.2]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.5, 0.2), winMat);
      win.position.set(wx, 2.1, 6.15);
      g.add(win);
    }

    // Colorful flower display buckets along the patio
    const flowerPalette = ['#f472b6', '#facc15', '#fb7185', '#c084fc', '#38bdf8'];
    const potMat = new THREE.MeshLambertMaterial({ color: '#92400e' });
    for (let i = 0; i < 6; i++) {
      const fx = i < 3 ? -5.8 + i * 1.45 : 2.9 + (i - 3) * 1.45;
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.65, 8), potMat);
      pot.position.set(fx, 0.38, 7.8);
      const bloom = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.48, 0),
        new THREE.MeshLambertMaterial({ color: flowerPalette[i % flowerPalette.length] })
      );
      bloom.position.set(fx, 0.95, 7.8);
      g.add(pot, bloom);
    }

    const signTex = createSignTexture('FLOWERS', 'BLOSSOM SHOP · BOUQUETS', '#065f46', '#fbcfe8');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(10.0, 2.5),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(0, 5.1, 6.45);
    g.add(sign);

    const npc = createShopNPC({
      shirtColor: '#34d399',
      apronColor: '#fef9c3',
      hatType: 'sunhat',
      hatColor: '#fde68a',
    });
    npc.group.position.set(0, 0, 8.8);
    g.add(npc.group);

    this.scene.add(g);
    const bay = this._createParkingBay(spec, '💐 BLOSSOM FLOWERS');
    this.entries.flower_shop = { spec, group: g, bay, npc };
  }

  _buildRailwayStation() {
    const spec = LANDMARK_SPECS.railway_station;
    this._registerCollider(spec.buildingPos, spec.colliderSize);

    const g = new THREE.Group();
    g.position.set(spec.buildingPos.x, 0.16, spec.buildingPos.z);
    // Rotate 180° so local +Z faces world -Z (toward road z=-100 & North railway tracks z=-111)
    g.rotation.y = Math.PI;

    const wallMat = new THREE.MeshLambertMaterial({ color: '#e0f2fe' });
    const brickMat = new THREE.MeshLambertMaterial({ color: '#0369a1' });
    const roofMat = new THREE.MeshLambertMaterial({ color: '#1e3a8a' });
    const winMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#f59e0b',
      emissiveIntensity: 0.45,
    });
    this.windowEmissiveMats.push(winMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(21.5, 6.2, 11.4), wallMat);
    body.position.y = 3.1;
    body.castShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.9, 13.5), roofMat);
    roof.position.set(0, 6.45, 0.7);
    g.add(roof);

    // Classic railway clock tower
    const tower = new THREE.Mesh(new THREE.BoxGeometry(4.2, 12.0, 4.2), brickMat);
    tower.position.set(0, 6.0, 1.8);
    g.add(tower);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.2, 4), roofMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(0, 13.5, 1.8);
    g.add(spire);

    // Glowing clock face on front of tower
    const clockFace = new THREE.Mesh(
      new THREE.CircleGeometry(1.18, 20),
      new THREE.MeshBasicMaterial({ color: '#fef9c3' })
    );
    clockFace.position.set(0, 10.2, 3.96);
    const handA = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.78, 0.05),
      new THREE.MeshBasicMaterial({ color: '#0f172a' })
    );
    handA.position.set(0, 10.48, 4.0);
    const handB = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.12, 0.05),
      new THREE.MeshBasicMaterial({ color: '#db2777' })
    );
    handB.position.set(0.24, 10.2, 4.0);
    g.add(clockFace, handA, handB);

    // Platform canopy & pillars
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(22.5, 0.2, 4.6),
      new THREE.MeshLambertMaterial({ color: '#cbd5e1' })
    );
    platform.position.set(0, 0.1, 7.6);
    g.add(platform);

    for (const wx of [-7.0, 7.0]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.7, 0.2), winMat);
      win.position.set(wx, 2.3, 5.75);
      g.add(win);
    }

    const signTex = createSignTexture('CENTRAL STATION', 'PLATFORM 1 · PRACHI EXPRESS', '#1e3a8a', '#fde047');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(13.0, 3.2),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(0, 5.15, 6.9);
    g.add(sign);

    const npc = createShopNPC({
      shirtColor: '#2563eb',
      apronColor: null,
      hatType: 'conductor',
      hatColor: '#1e3a8a',
    });
    npc.group.position.set(0, 0, 9.2);
    g.add(npc.group);

    this.scene.add(g);
    const bay = this._createParkingBay(spec, '🚂 CENTRAL STATION');
    this.entries.railway_station = { spec, group: g, bay, npc };
  }

  _buildStarlightCafe() {
    const spec = LANDMARK_SPECS.starlight_cafe;
    this._registerCollider(spec.buildingPos, spec.colliderSize);

    const g = new THREE.Group();
    g.position.set(spec.buildingPos.x, 0.16, spec.buildingPos.z);
    // Rotate 180° so local +Z faces world -Z (toward road z=0)
    g.rotation.y = Math.PI;

    const wallMat = new THREE.MeshLambertMaterial({ color: '#3b0764' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#f59e0b' });
    const roofMat = new THREE.MeshLambertMaterial({ color: '#1e1b4b' });
    const winMat = new THREE.MeshStandardMaterial({
      color: '#fef3c7',
      emissive: '#fbbf24',
      emissiveIntensity: 0.55,
    });
    this.windowEmissiveMats.push(winMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(15.5, 5.8, 11.4), wallMat);
    body.position.y = 2.9;
    body.castShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.75, 12.2), roofMat);
    roof.position.y = 6.0;
    g.add(roof);

    // Glowing coffee cup rooftop icon
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 0.85, 1.8, 12),
      new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fde68a', emissiveIntensity: 0.35 })
    );
    cup.position.set(0, 7.3, 1.8);
    const sleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 0.94, 0.58, 12),
      new THREE.MeshLambertMaterial({ color: '#f59e0b' })
    );
    sleeve.position.set(0, 7.25, 1.8);
    g.add(cup, sleeve);

    for (const wx of [-4.2, 4.2]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.5, 0.2), winMat);
      win.position.set(wx, 2.15, 5.75);
      g.add(win);
    }

    const awning = this._buildAwning(13.6, 2.6, '#7c3aed', '#fde047');
    awning.position.set(0, 3.85, 6.9);
    g.add(awning);

    // Wooden patio + fairy string lights between two cozy posts
    const patio = new THREE.Mesh(
      new THREE.BoxGeometry(15.8, 0.12, 5.6),
      new THREE.MeshLambertMaterial({ color: '#451a03' })
    );
    patio.position.set(0, 0.06, 8.6);
    g.add(patio);

    const postGeo = new THREE.CylinderGeometry(0.14, 0.14, 4.4, 6);
    const bulbGeo = new THREE.SphereGeometry(0.18, 6, 6);
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    this.fairyMats.push(bulbMat);

    for (const px of [-6.8, 6.8]) {
      const post = new THREE.Mesh(postGeo, trimMat);
      post.position.set(px, 2.2, 10.6);
      g.add(post);
    }
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const bx = THREE.MathUtils.lerp(-6.8, 6.8, t);
      const by = 4.25 - Math.sin(t * Math.PI) * 0.65;
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(bx, by, 10.6);
      g.add(bulb);
    }

    const signTex = createSignTexture('STARLIGHT CAFE', 'WARM NIGHTS · SWEET NOTES', '#2e1065', '#fde047');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(10.6, 2.65),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(0, 5.15, 6.08);
    g.add(sign);

    const npc = createShopNPC({
      shirtColor: '#f59e0b',
      apronColor: '#312e81',
      hatType: 'cap',
      hatColor: '#7c3aed',
    });
    npc.group.position.set(0, 0, 10.8);
    g.add(npc.group);

    this.scene.add(g);
    const bay = this._createParkingBay(spec, '☕ STARLIGHT CAFE');
    this.entries.starlight_cafe = { spec, group: g, bay, npc };
  }

  _buildRailwayAndTrain() {
    // Twin steel rails & wooden sleepers running across the entire North edge (z = -111)
    const railZ = -111;
    const railLen = 228;
    const railMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.7, roughness: 0.35 });
    const railGeo = new THREE.BoxGeometry(railLen, 0.22, 0.18);
    for (const offset of [-1.25, 1.25]) {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(0, 0.26, railZ + offset);
      this.scene.add(rail);
    }

    const sleeperGeo = new THREE.BoxGeometry(0.42, 0.12, 3.6);
    const sleeperMat = new THREE.MeshLambertMaterial({ color: '#78350f' });
    const count = 92;
    const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set(-112 + (i / (count - 1)) * 224, 0.19, railZ);
      dummy.updateMatrix();
      sleepers.setMatrixAt(i, dummy.matrix);
    }
    sleepers.instanceMatrix.needsUpdate = true;
    this.scene.add(sleepers);

    // Animated low-poly Birthday Express Train (pure visual, outside driving road)
    this.trainGroup = new THREE.Group();
    const locoMat = new THREE.MeshLambertMaterial({ color: '#db2777' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#fde047' });
    const wheelMat = new THREE.MeshLambertMaterial({ color: '#0f172a' });
    const winMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });

    const loco = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.3, 2.7), locoMat);
    loco.position.set(0, 1.55, 0);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 2.8), locoMat);
    cab.position.set(-1.5, 3.1, 0);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.3, 8), trimMat);
    stack.position.set(1.9, 3.2, 0);
    const headlamp = new THREE.Mesh(new THREE.CircleGeometry(0.38, 10), winMat);
    headlamp.rotation.y = Math.PI / 2;
    headlamp.position.set(2.82, 1.9, 0);
    this.trainGroup.add(loco, cab, stack, headlamp);

    const coachColors = ['#38bdf8', '#a855f7', '#fbbf24'];
    coachColors.forEach((col, i) => {
      const cx = -6.8 - i * 6.4;
      const coach = new THREE.Mesh(
        new THREE.BoxGeometry(5.4, 2.5, 2.65),
        new THREE.MeshLambertMaterial({ color: col })
      );
      coach.position.set(cx, 1.65, 0);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.28, 2.7), trimMat);
      stripe.position.set(cx, 2.82, 0);
      this.trainGroup.add(coach, stripe);

      for (let w = -1.6; w <= 1.6; w += 1.6) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 2.72), winMat);
        win.position.set(cx + w, 1.95, 0);
        this.trainGroup.add(win);
      }
      const wGeo = new THREE.CylinderGeometry(0.38, 0.38, 2.9, 8);
      wGeo.rotateX(Math.PI / 2);
      for (const wx of [-1.7, 1.7]) {
        const wh = new THREE.Mesh(wGeo, wheelMat);
        wh.position.set(cx + wx, 0.55, 0);
        this.trainGroup.add(wh);
      }
    });

    // Loco smoke puffs
    this.trainSmoke = [];
    const sGeo = new THREE.DodecahedronGeometry(0.42, 0);
    const sMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.72 });
    for (let i = 0; i < 4; i++) {
      const puff = new THREE.Mesh(sGeo, sMat);
      this.trainGroup.add(puff);
      this.trainSmoke.push({ mesh: puff, phase: i * 0.25 });
    }

    this.trainX = -40;
    this.trainGroup.position.set(this.trainX, 0.14, railZ);
    this.scene.add(this.trainGroup);
  }

  _buildBoostGates() {
    this.boostGates = [];
    const specs = [
      { x: 0, z: -10, rotY: 0 },
      { x: 0, z: -75, rotY: 0 },
      { x: 50, z: -25, rotY: 0 },
      { x: 0, z: 25, rotY: 0 },
    ];
    const poleMat = new THREE.MeshLambertMaterial({ color: '#ec4899' });
    const barMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#f59e0b',
      emissiveIntensity: 0.65,
    });
    const fieldMat = new THREE.MeshBasicMaterial({
      color: '#f472b6',
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    for (const s of specs) {
      const g = new THREE.Group();
      g.position.set(s.x, 0, s.z);
      g.rotation.y = s.rotY;

      for (const sx of [-4.8, 4.8]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.8, 8), poleMat);
        pole.position.set(sx, 2.9, 0);
        g.add(pole);
      }
      const arch = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.55, 0.55), barMat);
      arch.position.set(0, 5.8, 0);
      const field = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 5.2), fieldMat);
      field.position.set(0, 2.8, 0);
      g.add(arch, field);

      this.scene.add(g);
      this.boostGates.push({ pos: new THREE.Vector3(s.x, 0, s.z), cooldown: 0 });
    }
  }

  _buildForestArch(x, z, title, subtitle) {
    const g = new THREE.Group();
    g.position.set(x, 0.18, z);
    // Rotate so local +Z faces East (+X toward road x=-50)
    g.rotation.y = Math.PI / 2;

    const woodMat = new THREE.MeshLambertMaterial({ color: '#78350f' });
    const leafMat = new THREE.MeshLambertMaterial({ color: '#f472b6' });
    const postGeo = new THREE.CylinderGeometry(0.28, 0.36, 5.4, 7);

    // Wide 11m gap between posts so drifting in effortlessly never snags the car
    for (const sx of [-5.5, 5.5]) {
      const post = new THREE.Mesh(postGeo, woodMat);
      post.position.set(sx, 2.7, 0);
      g.add(post);

      const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), leafMat);
      shrub.position.set(sx, 5.4, 0);
      g.add(shrub);
    }

    const beam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.55, 0.55), woodMat);
    beam.position.set(0, 5.2, 0);
    g.add(beam);

    const signTex = createSignTexture(title, subtitle, '#14532d', '#fbcfe8', '#fef9c3');
    const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.8), signMat);
    sign.position.set(0, 5.95, 0.3);
    g.add(sign);

    // Subtle slender post colliders on outer side only (leaving 10.2m open lane!)
    for (const sx of [-5.5, 5.5]) {
      const body = new CANNON.Body({
        mass: 0,
        material: this.worldMaterial,
        collisionFilterGroup: COLLISION_GROUPS.WORLD,
        collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
      });
      body.addShape(new CANNON.Cylinder(0.32, 0.32, 5.2, 6));
      body.position.set(x, 2.6, z + sx);
      this.physicsWorld.addBody(body);
    }

    this.scene.add(g);
  }

  _buildBlossomForest() {
    this.fireflies = [];
    this.fireflyMat = null;
    this.pondMat = null;

    // Deterministic RNG so the forest always looks hand-arranged
    let seed = 2026;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    // 1. Lush mossy-green meadow carpets covering both SW blocks cleanly above concrete
    const meadowMatA = new THREE.MeshLambertMaterial({ color: '#2d6a4f' });
    const meadowMatB = new THREE.MeshLambertMaterial({ color: '#347a57' });
    const meadowGeo = new THREE.BoxGeometry(36.2, 0.04, 36.2);
    FOREST_BLOCKS.forEach((b, i) => {
      const turf = new THREE.Mesh(meadowGeo, i === 0 ? meadowMatA : meadowMatB);
      turf.position.set(b.x, 0.19, b.z);
      turf.receiveShadow = true;
      this.scene.add(turf);
    });

    // 2. Winding sunlit sandy path looping cleanly from East road (-50) through both groves
    const pathPts = [
      { x: -57, z: 25 },
      { x: -64, z: 25.5 },
      { x: -70, z: 28 },
      { x: -73.5, z: 33.5 },
      { x: -74.5, z: 40 },
      // crosses road z=50 cleanly and re-enters South Glade
      { x: -74.5, z: 60 },
      { x: -73.5, z: 66.5 },
      { x: -70, z: 72 },
      { x: -64, z: 74.5 },
      { x: -57, z: 75 },
    ];
    const distToPath = (px, pz) => {
      let best = Infinity;
      for (const pt of pathPts) {
        const d = Math.hypot(px - pt.x, pz - pt.z);
        if (d < best) best = d;
      }
      return best;
    };

    const sandGeo = new THREE.CircleGeometry(3.55, 16);
    sandGeo.rotateX(-Math.PI / 2);
    const sandMat = new THREE.MeshLambertMaterial({ color: '#d4b483' });
    const edgeGeo = new THREE.CircleGeometry(4.15, 16);
    edgeGeo.rotateX(-Math.PI / 2);
    const edgeMat = new THREE.MeshLambertMaterial({ color: '#528258' });

    const pathInst = new THREE.InstancedMesh(sandGeo, sandMat, 40);
    const edgeInst = new THREE.InstancedMesh(edgeGeo, edgeMat, 40);
    const dummy = new THREE.Object3D();
    let pCount = 0;

    const addPathSegment = (a, b, steps) => {
      for (let i = 0; i <= steps; i++) {
        if (pCount >= 40) break;
        const t = i / steps;
        const sx = THREE.MathUtils.lerp(a.x, b.x, t);
        const sz = THREE.MathUtils.lerp(a.z, b.z, t);
        dummy.position.set(sx, 0.214, sz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        edgeInst.setMatrixAt(pCount, dummy.matrix);

        dummy.position.set(sx, 0.222, sz);
        dummy.updateMatrix();
        pathInst.setMatrixAt(pCount, dummy.matrix);
        pCount++;
      }
    };
    for (let i = 0; i < 4; i++) addPathSegment(pathPts[i], pathPts[i + 1], 3);
    for (let i = 5; i < 9; i++) addPathSegment(pathPts[i], pathPts[i + 1], 3);
    pathInst.count = pCount;
    edgeInst.count = pCount;
    pathInst.instanceMatrix.needsUpdate = true;
    edgeInst.instanceMatrix.needsUpdate = true;
    this.scene.add(edgeInst, pathInst);

    // 3. Wooden Forest Welcome Arches at both East entrances
    this._buildForestArch(-57.6, 25, 'BLOSSOM FOREST', 'PEACEFUL GROVE · EXPLORE');
    this._buildForestArch(-57.6, 75, 'FLOWER GLADE', 'HIDDEN MEADOW · FIREFLIES');

    // 4. Shimmering Mini Pond in North Grove (-83, 16.5) with lily pads & lotus blossoms
    const pondPos = { x: -83, z: 16.5 };
    const pondRim = new THREE.Mesh(
      new THREE.CircleGeometry(6.7, 24),
      new THREE.MeshLambertMaterial({ color: '#94a3b8' })
    );
    pondRim.rotation.x = -Math.PI / 2;
    pondRim.position.set(pondPos.x, 0.216, pondPos.z);
    this.pondMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0ea5e9',
      emissiveIntensity: 0.22,
      roughness: 0.18,
      metalness: 0.25,
    });
    const pond = new THREE.Mesh(new THREE.CircleGeometry(5.9, 24), this.pondMat);
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(pondPos.x, 0.228, pondPos.z);
    this.scene.add(pondRim, pond);

    const lilyMat = new THREE.MeshLambertMaterial({ color: '#22c55e' });
    const lotusMat = new THREE.MeshLambertMaterial({ color: '#f9a8d4' });
    const lilyOffsets = [
      [-1.8, -1.2],
      [1.9, -1.6],
      [0.4, 2.2],
      [-2.4, 1.5],
    ];
    lilyOffsets.forEach(([lx, lz]) => {
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.68, 12), lilyMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(pondPos.x + lx, 0.245, pondPos.z + lz);
      const lotus = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), lotusMat);
      lotus.position.set(pondPos.x + lx, 0.34, pondPos.z + lz);
      this.scene.add(pad, lotus);
    });

    // 5. Cozy Wooden Pergola / Fairy-Light Clearing in South Glade (-82.5, 79.5)
    const gladePos = { x: -82.5, z: 79.5 };
    const glade = new THREE.Group();
    glade.position.set(gladePos.x, 0.21, gladePos.z);
    const woodMat = new THREE.MeshLambertMaterial({ color: '#92400e' });
    const deck = new THREE.Mesh(
      new THREE.CylinderGeometry(4.3, 4.5, 0.14, 12),
      new THREE.MeshLambertMaterial({ color: '#b45309' })
    );
    deck.position.y = 0.07;
    glade.add(deck);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const px = Math.cos(a) * 3.1;
      const pz = Math.sin(a) * 3.1;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.6, 6), woodMat);
      post.position.set(px, 1.8, pz);
      glade.add(post);
    }
    const canopyRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.22, 6, 12),
      woodMat
    );
    canopyRing.rotation.x = Math.PI / 2;
    canopyRing.position.y = 3.55;
    glade.add(canopyRing);

    const gBulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    this.fairyMats.push(gBulbMat);
    const gBulbGeo = new THREE.SphereGeometry(0.16, 6, 6);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const bulb = new THREE.Mesh(gBulbGeo, gBulbMat);
      bulb.position.set(Math.cos(a) * 3.15, 3.35 - (i % 2) * 0.2, Math.sin(a) * 3.15);
      glade.add(bulb);
    }
    // Two cute wooden benches facing the trail
    for (const bz of [-1.4, 1.4]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.62), woodMat);
      seat.position.set(0, 0.56, bz);
      glade.add(seat);
    }
    this.scene.add(glade);

    // 6. Layered Pine & Sakura Blossom Trees (ONLY 3 InstancedMesh draw calls!)
    const treeList = [];
    const canPlaceTree = (tx, tz) => {
      if (distToPath(tx, tz) < 5.6) return false;
      if (Math.hypot(tx - pondPos.x, tz - pondPos.z) < 8.1) return false;
      if (Math.hypot(tx - gladePos.x, tz - gladePos.z) < 7.2) return false;
      if (tx > -63 && (Math.abs(tz - 25) < 7.5 || Math.abs(tz - 75) < 7.5)) return false;
      for (const existing of treeList) {
        if (Math.hypot(tx - existing.x, tz - existing.z) < 3.4) return false;
      }
      return true;
    };

    const treePalette = [
      '#22c55e', // vivid green
      '#16a34a', // forest pine
      '#10b981', // emerald
      '#4ade80', // soft meadow
      '#f472b6', // sakura pink blossom!
      '#f9a8d4', // pale cherry blossom!
    ];

    for (const b of FOREST_BLOCKS) {
      let tries = 0;
      let added = 0;
      while (added < 34 && tries < 280) {
        tries++;
        const tx = b.x + (rand() - 0.5) * 31.6;
        const tz = b.z + (rand() - 0.5) * 31.6;
        if (!canPlaceTree(tx, tz)) continue;
        const isBlossom = rand() < 0.34;
        const color = isBlossom
          ? treePalette[4 + Math.floor(rand() * 2)]
          : treePalette[Math.floor(rand() * 4)];
        treeList.push({
          x: tx,
          z: tz,
          scale: 0.85 + rand() * 0.58,
          isBlossom,
          color,
        });
        added++;
      }
    }

    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.36, 2.3, 6);
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#6b3a1e' });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeList.length);

    const crownLowerGeo = new THREE.ConeGeometry(1.75, 2.9, 7);
    const crownUpperGeo = new THREE.ConeGeometry(1.22, 2.35, 7);
    const crownMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const crownLowerInst = new THREE.InstancedMesh(crownLowerGeo, crownMat, treeList.length);
    const crownUpperInst = new THREE.InstancedMesh(crownUpperGeo, crownMat, treeList.length);

    const cObj = new THREE.Color();
    treeList.forEach((t, i) => {
      dummy.position.set(t.x, 1.15 * t.scale + 0.2, t.z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(t.scale, t.scale, t.scale);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      cObj.set(t.color);
      dummy.position.set(t.x, 3.05 * t.scale + 0.2, t.z);
      if (t.isBlossom) {
        dummy.scale.set(t.scale * 1.18, t.scale * 0.78, t.scale * 1.18);
      }
      dummy.updateMatrix();
      crownLowerInst.setMatrixAt(i, dummy.matrix);
      crownLowerInst.setColorAt(i, cObj);

      dummy.position.set(t.x, 4.45 * t.scale + 0.2, t.z);
      dummy.scale.set(
        t.scale * (t.isBlossom ? 0.96 : 1),
        t.scale * (t.isBlossom ? 0.78 : 1),
        t.scale * (t.isBlossom ? 0.96 : 1)
      );
      dummy.updateMatrix();
      crownUpperInst.setMatrixAt(i, dummy.matrix);
      crownUpperInst.setColorAt(i, cObj);
    });

    trunkInst.instanceMatrix.needsUpdate = true;
    crownLowerInst.instanceMatrix.needsUpdate = true;
    crownUpperInst.instanceMatrix.needsUpdate = true;
    if (crownLowerInst.instanceColor) crownLowerInst.instanceColor.needsUpdate = true;
    if (crownUpperInst.instanceColor) crownUpperInst.instanceColor.needsUpdate = true;
    this.scene.add(trunkInst, crownLowerInst, crownUpperInst);

    // 7. Colorful Wildflower Meadow (ONLY 2 draw calls!) + Mossy Boulders (1 draw call)
    const flowerCount = 220;
    const stemGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.42, 4);
    const stemMat = new THREE.MeshLambertMaterial({ color: '#15803d' });
    const petalGeo = new THREE.DodecahedronGeometry(0.22, 0);
    const petalMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const stemInst = new THREE.InstancedMesh(stemGeo, stemMat, flowerCount);
    const petalInst = new THREE.InstancedMesh(petalGeo, petalMat, flowerCount);
    const flowerColors = ['#f472b6', '#fde047', '#c084fc', '#f8fafc', '#fb7185', '#7dd3fc'];

    let fIdx = 0;
    let fTries = 0;
    while (fIdx < flowerCount && fTries < 900) {
      fTries++;
      const b = FOREST_BLOCKS[fIdx % FOREST_BLOCKS.length];
      const fx = b.x + (rand() - 0.5) * 33.4;
      const fz = b.z + (rand() - 0.5) * 33.4;
      if (distToPath(fx, fz) < 3.6) continue;
      if (Math.hypot(fx - pondPos.x, fz - pondPos.z) < 6.6) continue;
      if (Math.hypot(fx - gladePos.x, fz - gladePos.z) < 4.8) continue;

      const fs = 0.8 + rand() * 0.7;
      dummy.position.set(fx, 0.4 + 0.02 * fs, fz);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.scale.set(fs, fs, fs);
      dummy.updateMatrix();
      stemInst.setMatrixAt(fIdx, dummy.matrix);

      dummy.position.set(fx, 0.62 + 0.08 * fs, fz);
      dummy.scale.set(fs * 1.15, fs * 0.72, fs * 1.15);
      dummy.updateMatrix();
      petalInst.setMatrixAt(fIdx, dummy.matrix);
      petalInst.setColorAt(fIdx, cObj.set(flowerColors[Math.floor(rand() * flowerColors.length)]));
      fIdx++;
    }
    stemInst.count = fIdx;
    petalInst.count = fIdx;
    stemInst.instanceMatrix.needsUpdate = true;
    petalInst.instanceMatrix.needsUpdate = true;
    if (petalInst.instanceColor) petalInst.instanceColor.needsUpdate = true;
    this.scene.add(stemInst, petalInst);

    // 26 Decorative low-poly boulders & mossy bushes around pond & edges
    const rockGeo = new THREE.DodecahedronGeometry(0.65, 0);
    const rockMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
    const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, 26);
    for (let i = 0; i < 26; i++) {
      let rx, rz;
      if (i < 12) {
        const a = (i / 12) * Math.PI * 2;
        rx = pondPos.x + Math.cos(a) * 6.55;
        rz = pondPos.z + Math.sin(a) * 6.55;
      } else {
        const b = FOREST_BLOCKS[i % FOREST_BLOCKS.length];
        rx = b.x + (i % 2 === 0 ? -15.5 : 15.5) * (0.75 + rand() * 0.25);
        rz = b.z + (rand() - 0.5) * 30;
        if (distToPath(rx, rz) < 4.5) rx = b.x - 15.5;
      }
      const rs = 0.65 + rand() * 0.7;
      dummy.position.set(rx, 0.34 * rs, rz);
      dummy.rotation.set(rand(), rand(), rand());
      dummy.scale.set(rs * 1.2, rs * 0.72, rs);
      dummy.updateMatrix();
      rockInst.setMatrixAt(i, dummy.matrix);
    }
    rockInst.instanceMatrix.needsUpdate = true;
    this.scene.add(rockInst);

    // 8. Drifting Golden Fireflies (single Points draw call — fades in at dusk/night!)
    const ffCount = 72;
    const ffPositions = new Float32Array(ffCount * 3);
    for (let i = 0; i < ffCount; i++) {
      const b = FOREST_BLOCKS[i % FOREST_BLOCKS.length];
      const fx = b.x + (rand() - 0.5) * 32;
      const fy = 1.0 + rand() * 3.8;
      const fz = b.z + (rand() - 0.5) * 32;
      ffPositions[i * 3] = fx;
      ffPositions[i * 3 + 1] = fy;
      ffPositions[i * 3 + 2] = fz;
      this.fireflies.push({ baseX: fx, baseY: fy, baseZ: fz, phase: rand() * Math.PI * 2 });
    }
    const ffGeo = new THREE.BufferGeometry();
    ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
    this.fireflyGeo = ffGeo;
    this.fireflyMat = new THREE.PointsMaterial({
      color: '#fef08a',
      size: 0.75,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.scene.add(new THREE.Points(ffGeo, this.fireflyMat));

    // 9. Gently falling Sakura petals inside Blossom Forest (1 tiny InstancedMesh)
    this.sakuraPetals = [];
    this.sakuraDummy = new THREE.Object3D();
    const skCount = 56;
    const skGeo = new THREE.OctahedronGeometry(0.16, 0);
    const skMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.88,
    });
    this.sakuraInst = new THREE.InstancedMesh(skGeo, skMat, skCount);
    this.sakuraInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.sakuraInst.frustumCulled = false;
    const skPalette = ['#f9a8d4', '#fbcfe8', '#ffffff', '#f472b6'];
    for (let i = 0; i < skCount; i++) {
      const b = FOREST_BLOCKS[i % FOREST_BLOCKS.length];
      this.sakuraPetals.push({
        x: b.x + (rand() - 0.5) * 33,
        y: 0.6 + rand() * 10.5,
        z: b.z + (rand() - 0.5) * 33,
        vy: 0.85 + rand() * 0.75,
        phase: rand() * Math.PI * 2,
        spin: (rand() - 0.5) * 3.0,
        blockX: b.x,
        blockZ: b.z,
      });
      this.sakuraInst.setColorAt(i, cObj.set(skPalette[i % skPalette.length]));
    }
    if (this.sakuraInst.instanceColor) this.sakuraInst.instanceColor.needsUpdate = true;
    this.scene.add(this.sakuraInst);
  }

  _buildCarnivalCorner() {
    // Festive plaza on block (75, 25) with a slowly rotating glowing Ferris wheel
    const cx = 75;
    const cz = 25;

    const plazaMat = new THREE.MeshLambertMaterial({ color: '#3b0764' });
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(36.2, 0.04, 36.2), plazaMat);
    plaza.position.set(cx, 0.19, cz);
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    const trimRing = new THREE.Mesh(
      new THREE.RingGeometry(10.5, 11.4, 32),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    trimRing.rotation.x = -Math.PI / 2;
    trimRing.position.set(cx, 0.22, cz);
    this.scene.add(trimRing);

    // Ferris wheel base & dual A-frame support legs (lightweight collider at base only)
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(cx + 1, 0.2, cz);
    // Face wheel face West/East so its iconic silhouette shines across the city!
    wheelGroup.rotation.y = Math.PI / 2;

    const steelMat = new THREE.MeshLambertMaterial({ color: '#e2e8f0' });
    const accentMat = new THREE.MeshStandardMaterial({
      color: '#f472b6',
      emissive: '#ec4899',
      emissiveIntensity: 0.38,
    });
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    this.fairyMats.push(bulbMat);

    const hubY = 14.0;
    const wheelRadius = 10.2;

    // A-frame support legs
    for (const sideZ of [-1.85, 1.85]) {
      for (const tilt of [-0.34, 0.34]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.55, 16.0, 0.55), steelMat);
        leg.position.set(Math.sin(tilt) * 4.4, 7.6, sideZ);
        leg.rotation.z = tilt;
        wheelGroup.add(leg);
      }
    }

    const basePad = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.55, 5.2),
      new THREE.MeshLambertMaterial({ color: '#1e1b4b' })
    );
    basePad.position.set(0, 0.28, 0);
    wheelGroup.add(basePad);

    // Rotating wheel rotor + 10 upright counter-rotated gondolas
    this.ferrisRotor = new THREE.Group();
    this.ferrisRotor.position.set(0, hubY, 0);

    for (const sideZ of [-1.15, 1.15]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius, 0.22, 6, 28), accentMat);
      rim.position.z = sideZ;
      this.ferrisRotor.add(rim);
    }

    const gondolaColors = ['#f472b6', '#38bdf8', '#fde047', '#a855f7', '#34d399'];
    const spokeGeo = new THREE.BoxGeometry(0.18, wheelRadius * 2, 0.18);
    const cabinGeo = new THREE.BoxGeometry(1.85, 1.5, 1.65);
    const capGeo = new THREE.ConeGeometry(1.35, 0.72, 4);
    const bulbGeo = new THREE.SphereGeometry(0.24, 6, 6);
    this.ferrisGondolas = [];

    const gondolaCount = 10;
    for (let i = 0; i < gondolaCount; i++) {
      const a = (i / gondolaCount) * Math.PI * 2;
      if (i < gondolaCount / 2) {
        const spoke = new THREE.Mesh(spokeGeo, steelMat);
        spoke.rotation.z = a;
        this.ferrisRotor.add(spoke);
      }

      const gx = Math.cos(a) * wheelRadius;
      const gy = Math.sin(a) * wheelRadius;

      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(gx, gy, 1.38);
      this.ferrisRotor.add(bulb);
      const bulbBack = new THREE.Mesh(bulbGeo, bulbMat);
      bulbBack.position.set(gx, gy, -1.38);
      this.ferrisRotor.add(bulbBack);

      const gWrap = new THREE.Group();
      gWrap.position.set(gx, gy, 0);
      const cMat = new THREE.MeshLambertMaterial({ color: gondolaColors[i % gondolaColors.length] });
      const cabin = new THREE.Mesh(cabinGeo, cMat);
      cabin.position.y = -0.85;
      const cap = new THREE.Mesh(capGeo, bulbMat);
      cap.rotation.y = Math.PI / 4;
      cap.position.y = 0.25;
      gWrap.add(cabin, cap);
      this.ferrisRotor.add(gWrap);
      this.ferrisGondolas.push(gWrap);
    }

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 4.4, 12), bulbMat);
    hub.rotation.x = Math.PI / 2;
    this.ferrisRotor.add(hub);
    wheelGroup.add(this.ferrisRotor);
    this.scene.add(wheelGroup);

    // Compact base collider so car drives around the carnival easily without driving through legs
    this._registerCollider({ x: cx + 1, z: cz }, { w: 5.2, h: 4, d: 11.2 });

    // Striped mini carnival tent on NE corner of block
    const tent = new THREE.Group();
    tent.position.set(cx + 9.5, 0.2, cz - 10.5);
    const tBody = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.6, 3.0, 10),
      new THREE.MeshLambertMaterial({ color: '#fff1f2' })
    );
    tBody.position.y = 1.5;
    const tRoof = new THREE.Mesh(
      new THREE.ConeGeometry(4.1, 2.8, 10),
      new THREE.MeshLambertMaterial({ color: '#ec4899' })
    );
    tRoof.position.y = 4.3;
    const tTop = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 6), bulbMat);
    tTop.position.y = 5.85;
    tent.add(tBody, tRoof, tTop);
    this.scene.add(tent);
    this._registerCollider({ x: cx + 9.5, z: cz - 10.5 }, { w: 6.4, h: 4, d: 6.4 });

    // Cute glowing carnival sign at West entrance facing x=50 road
    const signTex = createSignTexture('CARNIVAL', 'FERRIS WHEEL · NIGHT LIGHTS', '#581c87', '#fde047');
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.8),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    signBoard.rotation.y = -Math.PI / 2;
    signBoard.position.set(cx - 17.2, 4.4, cz);
    this.scene.add(signBoard);
    for (const sz of [-3.4, 3.4]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 4.6, 6), steelMat);
      pole.position.set(cx - 17.2, 2.3, cz + sz);
      this.scene.add(pole);
    }
  }

  _buildFountainPark() {
    // Peaceful park courtyard on block (75, -25) with shimmering tiered fountain
    const cx = 75;
    const cz = -25;

    const lawn = new THREE.Mesh(
      new THREE.BoxGeometry(36.2, 0.04, 36.2),
      new THREE.MeshLambertMaterial({ color: '#2f855a' })
    );
    lawn.position.set(cx, 0.19, cz);
    lawn.receiveShadow = true;
    this.scene.add(lawn);

    // Cross stone walkways meeting cleanly at center fountain
    const walkMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
    const wA = new THREE.Mesh(new THREE.BoxGeometry(36.0, 0.04, 5.2), walkMat);
    wA.position.set(cx, 0.212, cz);
    const wB = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.04, 36.0), walkMat);
    wB.position.set(cx, 0.212, cz);
    this.scene.add(wA, wB);

    // 2-Tier low-poly stone fountain
    const fGroup = new THREE.Group();
    fGroup.position.set(cx, 0.22, cz);
    const stoneMat = new THREE.MeshLambertMaterial({ color: '#e2e8f0' });
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0ea5e9',
      emissiveIntensity: 0.28,
      roughness: 0.15,
      metalness: 0.3,
    });
    this.fountainWaterMat = waterMat;

    const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.4, 0.9, 16), stoneMat);
    basin.position.y = 0.45;
    const pool = new THREE.Mesh(new THREE.CircleGeometry(3.65, 16), waterMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.92;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 2.2, 10), stoneMat);
    stem.position.y = 1.6;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 0.9, 0.55, 12), stoneMat);
    bowl.position.y = 2.65;
    const spout = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 8), stoneMat);
    spout.position.y = 3.2;
    fGroup.add(basin, pool, stem, bowl, spout);
    this.scene.add(fGroup);

    // Small circular collider on fountain basin only
    const fBody = new CANNON.Body({
      mass: 0,
      material: this.worldMaterial,
      collisionFilterGroup: COLLISION_GROUPS.WORLD,
      collisionFilterMask: COLLISION_GROUPS.CAR | COLLISION_GROUPS.RAGDOLL,
    });
    fBody.addShape(new CANNON.Cylinder(4.15, 4.15, 2.2, 10));
    fBody.position.set(cx, 1.1, cz);
    this.physicsWorld.addBody(fBody);
    this.buildingBoxes.push({
      minX: cx - 4.4,
      maxX: cx + 4.4,
      minZ: cz - 4.4,
      maxZ: cz + 4.4,
    });

    // Shimmering rising fountain water droplets (single Points draw call)
    this.fountainDrops = [];
    const dropCount = 28;
    const dropPos = new Float32Array(dropCount * 3);
    for (let i = 0; i < dropCount; i++) {
      const a = (i / dropCount) * Math.PI * 2;
      this.fountainDrops.push({
        cx,
        cz,
        angle: a,
        phase: (i / dropCount) * 1.0,
        radius: 0.4 + (i % 3) * 0.45,
      });
      dropPos[i * 3] = cx;
      dropPos[i * 3 + 1] = 3.5;
      dropPos[i * 3 + 2] = cz;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
    this.fountainDropGeo = dGeo;
    const dMat = new THREE.PointsMaterial({
      color: '#bae6fd',
      size: 0.42,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.scene.add(new THREE.Points(dGeo, dMat));

    // Corner benches + miniature ornamental trees framing the square
    const woodMat = new THREE.MeshLambertMaterial({ color: '#92400e' });
    const leafMat = new THREE.MeshLambertMaterial({ color: '#34d399' });
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#78350f' });
    const flowerMats = ['#f472b6', '#fde047', '#c084fc', '#fb7185'].map(
      (col) => new THREE.MeshLambertMaterial({ color: col })
    );
    const corners = [
      [-10.5, -10.5],
      [10.5, -10.5],
      [-10.5, 10.5],
      [10.5, 10.5],
    ];
    corners.forEach(([ox, oz], idx) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 2.2, 6), trunkMat);
      trunk.position.set(cx + ox, 1.3, cz + oz);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(1.85, 3.6, 7), leafMat);
      crown.position.set(cx + ox, 3.8, cz + oz);
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 0.72), woodMat);
      bench.position.set(cx + ox * 0.62, 0.45, cz + oz * 0.62);
      bench.rotation.y = ox * oz > 0 ? Math.PI / 4 : -Math.PI / 4;
      const bed = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, 0.25, 8), flowerMats[idx]);
      bed.position.set(cx + ox, 0.32, cz + oz);
      this.scene.add(trunk, crown, bench, bed);
    });
  }

  _buildSunsetWaterfront() {
    // Golden sandy beach strip & tranquil ocean extending south beyond boundary (z = 116)
    const beach = new THREE.Mesh(
      new THREE.PlaneGeometry(420, 26),
      new THREE.MeshLambertMaterial({ color: '#f3d59b' })
    );
    beach.rotation.x = -Math.PI / 2;
    beach.position.set(0, 0.05, 126);
    this.scene.add(beach);

    this.oceanMat = new THREE.MeshStandardMaterial({
      color: '#0ea5e9',
      emissive: '#0284c7',
      emissiveIntensity: 0.22,
      roughness: 0.22,
      metalness: 0.28,
    });
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(420, 120), this.oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, 0.02, 195);
    this.scene.add(ocean);

    // Subtle animated white shoreline foam strip
    this.foamMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(420, 2.2),
      new THREE.MeshBasicMaterial({
        color: '#e0f2fe',
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
      })
    );
    this.foamMesh.rotation.x = -Math.PI / 2;
    this.foamMesh.position.set(0, 0.08, 136);
    this.scene.add(this.foamMesh);

    // Cozy Wooden Pier jutting over the turquoise ocean at x = 0
    const pierWood = new THREE.MeshLambertMaterial({ color: '#92400e' });
    const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.35, 32), pierWood);
    pierDeck.position.set(0, 0.6, 133);
    this.scene.add(pierDeck);

    const pBulbMat = new THREE.MeshBasicMaterial({ color: '#fde68a' });
    this.fairyMats.push(pBulbMat);
    const pPostGeo = new THREE.CylinderGeometry(0.16, 0.18, 2.8, 6);
    const pBulbGeo = new THREE.SphereGeometry(0.19, 6, 6);
    for (let pz = 119; pz <= 147; pz += 7) {
      for (const px of [-3.9, 3.9]) {
        const post = new THREE.Mesh(pPostGeo, pierWood);
        post.position.set(px, 1.9, pz);
        const bulb = new THREE.Mesh(pBulbGeo, pBulbMat);
        bulb.position.set(px, 3.4, pz);
        this.scene.add(post, bulb);
      }
    }

    const signTex = createSignTexture('SUNSET PIER', 'WATERFRONT · BREATHE IT IN', '#0f766e', '#fde047');
    const pierSign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 1.9),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    pierSign.rotation.y = Math.PI;
    pierSign.position.set(0, 4.4, 118.6);
    this.scene.add(pierSign);

    // 14 Low-poly Palm Trees along the beach edge (outside driving road — zero colliders needed!)
    const palmXs = [-96, -82, -68, -52, -36, -22, -11, 11, 22, 36, 52, 68, 82, 96];
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.38, 6.2, 6);
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#92400e' });
    const leafGeo = new THREE.ConeGeometry(1.15, 3.6, 5);
    leafGeo.rotateZ(Math.PI / 2);
    const leafMat = new THREE.MeshLambertMaterial({ color: '#16a34a' });

    palmXs.forEach((px, i) => {
      const palm = new THREE.Group();
      palm.position.set(px, 0.05, 119.2 + (i % 2) * 1.4);
      const lean = (i % 2 === 0 ? 1 : -1) * 0.14;
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 3.0;
      trunk.rotation.z = lean;
      palm.add(trunk);

      const crownX = -Math.sin(lean) * 3.0;
      for (let f = 0; f < 5; f++) {
        const frond = new THREE.Mesh(leafGeo, leafMat);
        frond.position.set(crownX, 5.9, 0);
        frond.rotation.y = (f / 5) * Math.PI * 2 + i * 0.3;
        frond.rotation.z = -0.35;
        palm.add(frond);
      }
      this.scene.add(palm);
    });
  }

  _buildDaytimeBirds() {
    this.birdsGroup = new THREE.Group();
    this.birds = [];
    const birdMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', side: THREE.DoubleSide });
    const leftGeo = new THREE.PlaneGeometry(1.2, 0.36);
    leftGeo.rotateX(-Math.PI / 2);
    leftGeo.translate(-0.6, 0, 0);
    const rightGeo = new THREE.PlaneGeometry(1.2, 0.36);
    rightGeo.rotateX(-Math.PI / 2);
    rightGeo.translate(0.6, 0, 0);

    for (let i = 0; i < 9; i++) {
      const b = new THREE.Group();
      const leftWing = new THREE.Mesh(leftGeo, birdMat);
      const rightWing = new THREE.Mesh(rightGeo, birdMat);
      b.add(leftWing, rightWing);
      this.birdsGroup.add(b);
      this.birds.push({
        group: b,
        leftWing,
        rightWing,
        angle: (i / 9) * Math.PI * 2,
        radius: 42 + (i % 3) * 14,
        y: 35 + (i % 4) * 3.4,
        speed: 0.11 + (i % 3) * 0.025,
        flapPhase: i * 1.1,
      });
    }
    this.scene.add(this.birdsGroup);
  }

  _buildRoadGpsTrail() {
    this.gpsCount = 12;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.95);
    shape.lineTo(0.82, -0.35);
    shape.lineTo(0.38, -0.35);
    shape.lineTo(0, 0.3);
    shape.lineTo(-0.38, -0.35);
    shape.lineTo(-0.82, -0.35);
    shape.closePath();

    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);

    const mat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.gpsInst = new THREE.InstancedMesh(geo, mat, this.gpsCount);
    this.gpsInst.frustumCulled = false;
    this.gpsInst.visible = false;
    this.gpsDummy = new THREE.Object3D();
    this.scene.add(this.gpsInst);
  }

  setActiveLandmark(landmarkId) {
    this.activeLandmarkId = landmarkId || null;
    for (const [id, entry] of Object.entries(this.entries)) {
      entry.bay.group.visible = id === landmarkId;
    }
  }

  getLandmarkSpec(landmarkId) {
    return LANDMARK_SPECS[landmarkId] || null;
  }

  isInsideActiveBay(carPos) {
    if (!this.activeLandmarkId) return false;
    const entry = this.entries[this.activeLandmarkId];
    if (!entry) return false;
    const dx = carPos.x - entry.spec.bayPos.x;
    const dz = carPos.z - entry.spec.bayPos.z;
    return dx * dx + dz * dz <= entry.spec.bayRadius * entry.spec.bayRadius;
  }

  checkBoostGates(carPos) {
    for (const gate of this.boostGates) {
      if (gate.cooldown > 0) continue;
      const dx = carPos.x - gate.pos.x;
      const dz = carPos.z - gate.pos.z;
      if (dx * dx + dz * dz < 4.8 * 4.8) {
        gate.cooldown = 3.5;
        return gate.pos;
      }
    }
    return null;
  }

  updateGpsTrail(carPos, targetPos, visible) {
    if (!this.gpsInst) return;
    if (!visible || !targetPos) {
      this.gpsInst.visible = false;
      return;
    }
    const dx = targetPos.x - carPos.x;
    const dz = targetPos.z - carPos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 10) {
      this.gpsInst.visible = false;
      return;
    }
    this.gpsInst.visible = true;
    const nx = dx / dist;
    const nz = dz / dist;
    const yaw = Math.atan2(nx, nz) + Math.PI;
    const flowOffset = (this.elapsed * 5.0) % 5.5;

    let drawn = 0;
    for (let i = 0; i < this.gpsCount; i++) {
      const along = 6.5 + i * 5.5 + flowOffset;
      if (along >= dist - 5.5) {
        this.gpsDummy.scale.set(0, 0, 0);
        this.gpsDummy.position.set(0, -10, 0);
      } else {
        const pulse = 0.92 + Math.sin(this.elapsed * 6 - i * 0.55) * 0.16;
        this.gpsDummy.position.set(carPos.x + nx * along, 0.14, carPos.z + nz * along);
        this.gpsDummy.rotation.set(0, yaw, 0);
        this.gpsDummy.scale.set(pulse, pulse, pulse);
        drawn++;
      }
      this.gpsDummy.updateMatrix();
      this.gpsInst.setMatrixAt(i, this.gpsDummy.matrix);
    }
    this.gpsInst.visible = drawn > 0;
    this.gpsInst.instanceMatrix.needsUpdate = true;
  }

  setNightIntensity(nightFactor) {
    for (const mat of this.windowEmissiveMats) {
      mat.emissiveIntensity = 0.25 + nightFactor * 1.15;
    }
    for (const mat of this.fairyMats) {
      mat.color.set(nightFactor > 0.35 ? '#fde047' : '#fef9c3');
    }
    if (this.fireflyMat) {
      this.fireflyMat.opacity = 0.18 + nightFactor * 0.82;
    }
    if (this.pondMat) {
      this.pondMat.emissiveIntensity = 0.18 + nightFactor * 0.45;
    }
    if (this.fountainWaterMat) {
      this.fountainWaterMat.emissiveIntensity = 0.22 + nightFactor * 0.42;
    }
    if (this.oceanMat) {
      this.oceanMat.emissiveIntensity = 0.18 + nightFactor * 0.34;
    }
    if (this.birdsGroup) {
      this.birdsGroup.visible = nightFactor < 0.72;
    }
  }

  update(dt, carPos) {
    this.elapsed += dt;

    // Move Birthday Express train smoothly along North track
    this.trainX += dt * 11.5;
    if (this.trainX > 128) this.trainX = -112;
    this.trainGroup.position.x = this.trainX;

    for (const s of this.trainSmoke) {
      const t = (this.elapsed * 0.8 + s.phase) % 1;
      s.mesh.position.set(1.9 - t * 3.6, 4.0 + t * 2.8, Math.sin(t * 6) * 0.25);
      const sc = 0.6 + t * 1.4;
      s.mesh.scale.set(sc, sc, sc);
    }

    // Bakery chimney steam puffs
    for (const s of this.steamPuffs) {
      const t = (this.elapsed * 0.45 + s.phase) % 1;
      s.mesh.position.set(s.base.x + Math.sin(t * 5) * 0.4, s.base.y + t * 3.8, s.base.z);
      const sc = 0.55 + (1 - Math.abs(t - 0.5) * 2) * 0.9;
      s.mesh.scale.set(sc, sc, sc);
    }

    // Boost gate cooldowns
    for (const gate of this.boostGates) {
      if (gate.cooldown > 0) gate.cooldown = Math.max(0, gate.cooldown - dt);
    }

    // Gentle firefly drift across Blossom Forest
    if (this.fireflyGeo && this.fireflies.length > 0) {
      const attr = this.fireflyGeo.attributes.position;
      for (let i = 0; i < this.fireflies.length; i++) {
        const f = this.fireflies[i];
        const t = this.elapsed * 0.9 + f.phase;
        attr.setXYZ(
          i,
          f.baseX + Math.sin(t) * 1.1,
          f.baseY + Math.sin(t * 1.6) * 0.45,
          f.baseZ + Math.cos(t * 0.85) * 1.1
        );
      }
      attr.needsUpdate = true;
    }

    // Falling Sakura petals inside Blossom Forest
    if (this.sakuraInst && this.sakuraPetals.length > 0) {
      for (let i = 0; i < this.sakuraPetals.length; i++) {
        const p = this.sakuraPetals[i];
        p.y -= p.vy * dt;
        if (p.y < 0.26) {
          p.y = 10.5;
          p.x = p.blockX + Math.sin(this.elapsed + p.phase) * 14.5;
          p.z = p.blockZ + Math.cos(this.elapsed * 0.8 + p.phase) * 14.5;
        }
        p.x += Math.sin(this.elapsed * 1.5 + p.phase) * 0.65 * dt;
        this.sakuraDummy.position.set(p.x, p.y, p.z);
        this.sakuraDummy.rotation.set(this.elapsed * p.spin, this.elapsed * 1.4, p.phase);
        this.sakuraDummy.scale.set(1.25, 0.4, 1.0);
        this.sakuraDummy.updateMatrix();
        this.sakuraInst.setMatrixAt(i, this.sakuraDummy.matrix);
      }
      this.sakuraInst.instanceMatrix.needsUpdate = true;
    }

    // Slowly rotating Carnival Ferris wheel with upright gondolas
    if (this.ferrisRotor) {
      this.ferrisRotor.rotation.z += dt * 0.26;
      const counterRot = -this.ferrisRotor.rotation.z;
      for (const g of this.ferrisGondolas) {
        g.rotation.z = counterRot;
      }
    }

    // Shimmering fountain water droplets arc
    if (this.fountainDropGeo && this.fountainDrops.length > 0) {
      const dAttr = this.fountainDropGeo.attributes.position;
      for (let i = 0; i < this.fountainDrops.length; i++) {
        const d = this.fountainDrops[i];
        const t = (this.elapsed * 0.95 + d.phase) % 1;
        const r = t * 2.6 + d.radius * 0.35;
        const y = 3.45 + Math.sin(t * Math.PI) * 1.85 - t * 2.25;
        dAttr.setXYZ(i, d.cx + Math.cos(d.angle) * r, Math.max(1.1, y), d.cz + Math.sin(d.angle) * r);
      }
      dAttr.needsUpdate = true;
    }

    // Gentle shoreline foam motion
    if (this.foamMesh) {
      this.foamMesh.position.z = 135.8 + Math.sin(this.elapsed * 1.2) * 1.6;
    }

    // Gliding daytime birds
    if (this.birdsGroup && this.birdsGroup.visible) {
      for (const b of this.birds) {
        b.angle += b.speed * dt;
        const x = Math.cos(b.angle) * b.radius;
        const z = Math.sin(b.angle) * b.radius;
        b.group.position.set(x, b.y + Math.sin(this.elapsed * 1.4 + b.flapPhase) * 1.2, z);
        b.group.rotation.y = -b.angle;
        const flap = Math.sin(this.elapsed * 7.2 + b.flapPhase) * 0.45;
        b.leftWing.rotation.z = -flap;
        b.rightWing.rotation.z = flap;
      }
    }

    // Animate NPC wave & active parking bay pulse / ready color
    for (const [id, entry] of Object.entries(this.entries)) {
      entry.npc.rightArm.rotation.z = -0.35 + Math.sin(this.elapsed * 3.8) * 0.32;
      if (id === this.activeLandmarkId) {
        const pulse = 1 + Math.sin(this.elapsed * 4.5) * 0.06;
        entry.bay.ring.scale.set(pulse, pulse, 1);
        const inside = carPos ? this.isInsideActiveBay(carPos) : false;
        const col = inside ? '#4ade80' : '#fde047';
        entry.bay.ringMat.color.set(col);
        entry.bay.fillMat.color.set(col);
        entry.bay.fillMat.opacity = inside ? 0.34 : 0.2;
      }
    }
  }
}
