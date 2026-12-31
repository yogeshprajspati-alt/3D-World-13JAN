import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { World } from './World.js';
import { Car } from './Car.js';
import { PedestrianManager } from './Pedestrian.js';
import { UI } from './UI.js';
import { StoryProps } from './StoryProps.js';
import { Landmarks } from './Landmarks.js';
import { STORY_CHAPTERS, CHAPTER_PHRASES, BIRTHDAY_FINALE, DISTRICTS, EXPLORE_GIFTS } from './storyConfig.js';

const SCRAPBOOK_KEY = 'prachi_birthday_scrapbook_v1';
const CUTSCENE_PAN_DURATION = 1.05;
const AUTO_PARK_TRIGGER_SECONDS = 0.95;

const ROUND_DURATION = 120; // 2 minutes for Arcade Mode
const COMBO_WINDOW = 9.0; // Generous 9s window between bumps
const FINALE_CINEMATIC_DURATION = 2.4;

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
    this.engineOsc = null;
    this.engineSub = null;
    this.engineGain = null;
    this.screechGain = null;
    this.activeBirthdayNodes = [];
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.45;
    this.masterGain.connect(this.ctx.destination);

    // Engine synthesizer (sawtooth + sub triangle through lowpass)
    const engineFilter = this.ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 320;
    this.engineFilter = engineFilter;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 55;

    this.engineSub = this.ctx.createOscillator();
    this.engineSub.type = 'triangle';
    this.engineSub.frequency.value = 27.5;

    this.engineOsc.connect(engineFilter);
    this.engineSub.connect(engineFilter);
    engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.engineOsc.start();
    this.engineSub.start();

    // Tire screech noise generator
    const bufferSize = this.ctx.sampleRate * 1.5;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    noiseSrc.loop = true;

    const screechFilter = this.ctx.createBiquadFilter();
    screechFilter.type = 'bandpass';
    screechFilter.frequency.value = 1450;
    screechFilter.Q.value = 4.5;

    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;

    noiseSrc.connect(screechFilter);
    screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.masterGain);
    noiseSrc.start();

    this.noiseBuffer = noiseBuffer;
    this.initialized = true;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.45, this.ctx.currentTime, 0.04);
    }
  }

  updateContinuous(active, speedKmh, boosting, driftIntensity) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }

    const speedFactor = Math.min(1, speedKmh / 120);
    const baseFreq = 48 + speedFactor * 125 + (boosting ? 30 : 0);
    this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.05);
    this.engineSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.05);
    this.engineFilter.frequency.setTargetAtTime(
      240 + speedFactor * 750 + (boosting ? 260 : 0),
      now,
      0.05
    );
    this.engineGain.gain.setTargetAtTime(0.06 + speedFactor * 0.09, now, 0.06);

    const screechVol = driftIntensity > 0 ? Math.min(0.22, driftIntensity * 0.2) : 0;
    this.screechGain.gain.setTargetAtTime(screechVol, now, 0.04);
  }

  _playTone(freq, startTime, duration, type = 'sine', volume = 0.22) {
    if (!this.initialized || !this.ctx || this.muted) return null;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
    return osc;
  }

  playImpact(speedMs, combo) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;

    // Punchy cartoon thwack / boing
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const startFreq = 210 + Math.min(240, speedMs * 8) + Math.min(160, combo * 22);
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.19);

    gain.gain.setValueAtTime(0.42, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.23);

    // Pop noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.24, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.11);

    // Musical pentatonic chime on streak >= 2
    if (combo >= 2) {
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      const noteFreq = pentatonic[Math.min(pentatonic.length - 1, combo - 2)];
      this._playTone(noteFreq, now + 0.03, 0.24, 'triangle', 0.2);
    }
  }

  playGiftChime() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._playTone(f, now + i * 0.065, 0.28, 'triangle', 0.22);
    });
  }

  playChapterFanfare() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._playTone(f, now + i * 0.09, 0.4, 'sine', 0.24);
    });
  }

  playShopBell() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    this._playTone(987.77, now, 0.35, 'sine', 0.18);
    this._playTone(1318.51, now + 0.11, 0.48, 'sine', 0.16);
  }

  playTrainWhistle() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    this._playTone(440, now, 0.5, 'triangle', 0.16);
    this._playTone(554.37, now, 0.5, 'triangle', 0.12);
    this._playTone(440, now + 0.58, 0.65, 'triangle', 0.16);
    this._playTone(554.37, now + 0.58, 0.65, 'triangle', 0.12);
  }

  playStampThud() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.12);
    gain.gain.setValueAtTime(0.36, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
    this._playTone(784, now + 0.05, 0.22, 'sine', 0.14);
  }

  playBoostGate() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._playTone(f, now + i * 0.04, 0.18, 'sine', 0.14);
    });
  }

  playFireworkPop() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100 + Math.random() * 900;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.25);
  }

  stopBirthdayMelody() {
    for (const osc of this.activeBirthdayNodes) {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    }
    this.activeBirthdayNodes = [];
  }

  playHappyBirthdayMelody() {
    if (!this.initialized || !this.ctx || this.muted) return;
    this.stopBirthdayMelody();

    const now = this.ctx.currentTime + 0.1;
    // [freqHz, beatDuration]
    const melody = [
      [392.0, 0.28], [392.0, 0.2], [440.0, 0.45], [392.0, 0.45], [523.25, 0.45], [493.88, 0.8],
      [392.0, 0.28], [392.0, 0.2], [440.0, 0.45], [392.0, 0.45], [587.33, 0.45], [523.25, 0.8],
      [392.0, 0.28], [392.0, 0.2], [783.99, 0.45], [659.25, 0.45], [523.25, 0.42], [493.88, 0.42], [440.0, 0.72],
      [698.46, 0.28], [698.46, 0.2], [659.25, 0.45], [523.25, 0.45], [587.33, 0.45], [523.25, 1.05],
    ];

    let t = now;
    for (const [freq, dur] of melody) {
      const mainOsc = this._playTone(freq, t, dur * 0.92, 'triangle', 0.22);
      const shimmerOsc = this._playTone(freq * 2, t, dur * 0.7, 'sine', 0.06);
      if (mainOsc) this.activeBirthdayNodes.push(mainOsc);
      if (shimmerOsc) this.activeBirthdayNodes.push(shimmerOsc);
      t += dur;
    }
  }
}

class ParticleSystem {
  constructor(scene, maxCount = 220) {
    this.maxCount = maxCount;
    this.particles = [];
    for (let i = 0; i < maxCount; i++) {
      this.particles.push({
        active: false,
        life: 0,
        maxLife: 1,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        scale: 1,
        grow: 1,
        color: new THREE.Color('#ffffff'),
      });
    }

    const geo = new THREE.DodecahedronGeometry(0.35, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.78,
    });
    this.instanced = new THREE.InstancedMesh(geo, mat, maxCount);
    this.instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.instanced.frustumCulled = false;

    const dummy = new THREE.Object3D();
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    const white = new THREE.Color('#ffffff');
    for (let i = 0; i < maxCount; i++) {
      this.instanced.setMatrixAt(i, dummy.matrix);
      this.instanced.setColorAt(i, white);
    }
    scene.add(this.instanced);
    this.cursor = 0;
    this.dummy = dummy;
  }

  emit(pos, vel, colorHex, scale = 0.6, maxLife = 0.65, grow = 2.2) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxCount;

    p.active = true;
    p.life = 0;
    p.maxLife = maxLife;
    p.pos.copy(pos);
    p.vel.copy(vel);
    p.scale = scale;
    p.grow = grow;
    p.color.set(colorHex);
  }

  emitTireSmoke(pos, intensity = 1) {
    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 1.8,
      0.8 + Math.random() * 1.2,
      (Math.random() - 0.5) * 1.8
    );
    this.emit(pos, vel, '#e2e8f0', 0.45 + intensity * 0.35, 0.55, 2.4);
  }

  emitImpactBurst(pos, palette = ['#fde047', '#f472b6', '#38bdf8', '#d6d3d1']) {
    for (let i = 0; i < 18; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 7.5;
      const vel = new THREE.Vector3(
        Math.cos(angle) * spd,
        2.5 + Math.random() * 6.5,
        Math.sin(angle) * spd
      );
      const color = palette[i % palette.length];
      this.emit(pos, vel, color, 0.55, 0.58, 1.4);
    }
  }

  update(dt) {
    let anyChanged = false;
    for (let i = 0; i < this.maxCount; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        this.dummy.scale.set(0, 0, 0);
        this.dummy.updateMatrix();
        this.instanced.setMatrixAt(i, this.dummy.matrix);
        anyChanged = true;
        continue;
      }

      const t = p.life / p.maxLife;
      p.pos.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(1 - dt * 2.2);

      const s = p.scale * (1 + t * p.grow) * (1 - t * 0.85);
      this.dummy.position.copy(p.pos);
      this.dummy.scale.set(s, s, s);
      this.dummy.rotation.set(p.life * 2, p.life * 1.5, 0);
      this.dummy.updateMatrix();

      this.instanced.setMatrixAt(i, this.dummy.matrix);
      this.instanced.setColorAt(i, p.color);
      anyChanged = true;
    }

    if (anyChanged) {
      this.instanced.instanceMatrix.needsUpdate = true;
      if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;
    }
  }
}

class SkidMarkSystem {
  constructor(scene, maxMarks = 180) {
    this.maxMarks = maxMarks;
    this.cursor = 0;
    const geo = new THREE.PlaneGeometry(0.36, 0.9);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: '#0b0f17',
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    this.instanced = new THREE.InstancedMesh(geo, mat, maxMarks);
    this.instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.instanced.frustumCulled = false;

    this.dummy = new THREE.Object3D();
    this.dummy.scale.set(0, 0, 0);
    this.dummy.updateMatrix();
    for (let i = 0; i < maxMarks; i++) {
      this.instanced.setMatrixAt(i, this.dummy.matrix);
    }
    scene.add(this.instanced);
  }

  stamp(pos, yaw) {
    this.dummy.position.set(pos.x, 0.035, pos.z);
    this.dummy.rotation.set(0, yaw, 0);
    this.dummy.scale.set(1, 1, 1);
    this.dummy.updateMatrix();
    this.instanced.setMatrixAt(this.cursor, this.dummy.matrix);
    this.cursor = (this.cursor + 1) % this.maxMarks;
    this.instanced.instanceMatrix.needsUpdate = true;
  }

  clear() {
    this.dummy.scale.set(0, 0, 0);
    this.dummy.updateMatrix();
    for (let i = 0; i < this.maxMarks; i++) {
      this.instanced.setMatrixAt(i, this.dummy.matrix);
    }
    this.instanced.instanceMatrix.needsUpdate = true;
    this.cursor = 0;
  }
}

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = 'story'; // 'story' | 'arcade' | 'free_birthday'
    this.state = 'menu'; // 'menu' | 'dialogue' | 'playing' | 'finale_cinematic' | 'finale' | 'gameover'

    this.score = 0;
    this.hits = 0;
    this.combo = 0;
    this.bestCombo = 1;
    this.comboTimer = 0;
    this.timeLeft = ROUND_DURATION;
    this.topSpeedKmh = 0;
    this.cameraMode = 'chase'; // 'chase' | 'hood'

    this.chapterIndex = 0;
    this.chapterProgress = 0;
    this.storyCycleProgress = 0.06;
    this.dialogueOpenedAt = 0;
    this.finaleTimer = 0;
    this.finaleOrbitAngle = 0;
    this.parkedTimer = 0;
    this.cutsceneTimer = 0;
    this.cutsceneSpec = null;
    this.activeRevealChapter = null;
    this.selectedRevealChoice = null;
    this.stateBeforeScrapbook = null;
    this.currentDistrictId = null;
    this.districtCooldown = 0;
    this.districtLastShown = new Map();
    this.earnedStamps = new Set();
    this.scrapbookEntries = [];
    this.bonusGiftsFound = [];
    this.accessories = {
      bow: false,
      flower: false,
      flowerColor: '#f472b6',
      pennant: false,
      crown: false,
    };

    this.slowMoTimer = 0;
    this.shakeIntensity = 0;
    this.menuOrbitAngle = 0;
    this.smokeCooldown = 0;

    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      handbrake: false,
      boost: false,
      steerAxis: 0,
      throttleAxis: 0,
    };

    this._initRendererAndScene();
    this._initPhysics();

    this.world = new World(this.scene, this.physicsWorld, this.worldMaterial);
    this.landmarks = new Landmarks(
      this.scene,
      this.physicsWorld,
      this.worldMaterial,
      this.world.buildingBoxes
    );
    this.car = new Car(this.scene, this.physicsWorld, this.carMaterial, this.worldMaterial);
    this.pedestrians = new PedestrianManager(
      this.scene,
      this.physicsWorld,
      this.worldMaterial,
      this.world.sidewalkNodes,
      this.world.buildingBoxes,
      44
    );
    this.storyProps = new StoryProps(this.scene, this.physicsWorld, this.worldMaterial);
    this.particles = new ParticleSystem(this.scene);
    this.skidMarks = new SkidMarkSystem(this.scene);
    this.sound = new SoundEngine();

    this.slowFrameCount = 0;
    this.lowQualityApplied = false;

    this.ui = new UI({
      onStartStory: () => this.startStory(),
      onStartArcade: () => this.startArcade(),
      onRestartArcade: () => this.startArcade(),
      onStoryContinue: () => this._continueFromDialogue(),
      onInteractPrompt: () => this._triggerLandmarkVisit(),
      onRevealChoice: (ch, choice) => this._handleRevealChoice(ch, choice),
      onRevealOpen: (rev) => this._handleRevealOpen(rev),
      onRevealContinue: () => this._completeRevealChapter(),
      onOpenScrapbook: () => this._openScrapbook(),
      onCloseScrapbook: () => this._closeScrapbook(),
      onFinaleCruise: () => this.enterFreeBirthdayCruise(),
      onFinaleReplay: () => this.startStory(),
      onOpenCard: () => this._reopenBirthdayCard(),
      onToggleMute: () => this.toggleMute(),
    });

    this._isMobile = navigator.maxTouchPoints > 0;

    this.camPos = new THREE.Vector3(0, 6, 18);
    this.camLook = new THREE.Vector3(0, 1, 0);
    this.prevCarPos = new THREE.Vector3(0, 1.1, 8);

    this._bindEvents();
    this.ui.showMainMenu();
    this.world.updateDayNight(0.06);

    this.lastTime = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _initRendererAndScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      64,
      window.innerWidth / window.innerHeight,
      0.15,
      450
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    const isMobile = navigator.maxTouchPoints > 0;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  _initPhysics() {
    this.physicsWorld = new CANNON.World();
    this.physicsWorld.gravity.set(0, -22, 0);
    this.physicsWorld.broadphase = new CANNON.SAPBroadphase(this.physicsWorld);
    this.physicsWorld.defaultContactMaterial.friction = 0.25;
    this.physicsWorld.defaultContactMaterial.restitution = 0.2;

    this.worldMaterial = new CANNON.Material('world');
    this.carMaterial = new CANNON.Material('car');
  }

  _clearInputs() {
    this.input.forward = false;
    this.input.backward = false;
    this.input.left = false;
    this.input.right = false;
    this.input.handbrake = false;
    this.input.boost = false;
    this.input.steerAxis = 0;
    this.input.throttleAxis = 0;
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const setKey = (code, pressed) => {
      switch (code) {
        case 'KeyW':
        case 'ArrowUp':
          this.input.forward = pressed;
          break;
        case 'KeyS':
        case 'ArrowDown':
          this.input.backward = pressed;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          this.input.left = pressed;
          break;
        case 'KeyD':
        case 'ArrowRight':
          this.input.right = pressed;
          break;
        case 'Space':
          this.input.handbrake = pressed;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.input.boost = pressed;
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      setKey(e.code, true);

      if (!e.repeat && this.state === 'dialogue') {
        if ((e.code === 'Space' || e.code === 'Enter') && performance.now() - this.dialogueOpenedAt > 350) {
          this._continueFromDialogue();
        }
        return;
      }

      if (!e.repeat && this.state === 'playing') {
        if (e.code === 'KeyE') {
          this._triggerLandmarkVisit();
        } else if (e.code === 'KeyJ') {
          this._openScrapbook();
        } else if (e.code === 'KeyC') {
          this.cameraMode = this.cameraMode === 'chase' ? 'hood' : 'chase';
        } else if (e.code === 'KeyR') {
          this.car.resetUpright();
        } else if (e.code === 'KeyM') {
          this.toggleMute();
        }
      } else if (!e.repeat && this.state === 'scrapbook' && (e.code === 'Escape' || e.code === 'KeyJ')) {
        this._closeScrapbook();
      }
    });

    window.addEventListener('keyup', (e) => {
      setKey(e.code, false);
    });

    window.addEventListener('blur', () => {
      this._clearInputs();
    });

    this._bindTouchControls();
  }

  _bindTouchControls() {
    const isCoarseTouchDevice = () =>
      window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    const touchControlsEl = document.getElementById('touch-controls');
    const joystickBase = document.getElementById('joystick-base');
    const joystickKnob = document.getElementById('joystick-knob');
    const btnBoost = document.getElementById('btn-boost-touch');
    const btnBrake = document.getElementById('btn-brake-touch');
    const btnCam = document.getElementById('btn-cam-touch');
    const btnReset = document.getElementById('btn-reset-touch');

    const showTouchControls = () => {
      touchControlsEl.classList.remove('hidden');
      document.body.classList.add('touch-ui-active');
    };
    const hideTouchControls = () => {
      touchControlsEl.classList.add('hidden');
      document.body.classList.remove('touch-ui-active');
    };

    let hasTouchInput = isCoarseTouchDevice();

    this._onGameStateChange = (state) => {
      if (state === 'playing' && (isCoarseTouchDevice() || hasTouchInput)) {
        showTouchControls();
      } else {
        hideTouchControls();
      }
    };

    window.addEventListener(
      'touchstart',
      () => {
        hasTouchInput = true;
        if (this.state === 'playing') showTouchControls();
      },
      { once: true, passive: true }
    );

    const DEAD_ZONE = 10;
    const MAX_RADIUS = 52;
    let joystickTouchId = null;
    let joystickOriginX = 0;
    let joystickOriginY = 0;

    const updateJoystick = (dx, dy) => {
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, MAX_RADIUS);
      const angle = Math.atan2(dy, dx);
      const kx = Math.cos(angle) * clamped;
      const ky = Math.sin(angle) * clamped;

      joystickKnob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;

      const strength = dist > DEAD_ZONE ? Math.min(1, (dist - DEAD_ZONE) / (MAX_RADIUS - DEAD_ZONE)) : 0;
      const nx = strength > 0 ? Math.cos(angle) * strength : 0;
      const ny = strength > 0 ? Math.sin(angle) * strength : 0;

      // Smooth analog steering & throttle for mobile ease
      this.input.steerAxis = THREE.MathUtils.clamp(-nx, -1, 1);
      this.input.throttleAxis = THREE.MathUtils.clamp(-ny, -1, 1);
      this.input.forward = ny < -0.22;
      this.input.backward = ny > 0.22;
      this.input.left = nx < -0.22;
      this.input.right = nx > 0.22;
    };

    const resetJoystick = () => {
      joystickKnob.style.transform = 'translate(-50%, -50%)';
      this.input.forward = false;
      this.input.backward = false;
      this.input.left = false;
      this.input.right = false;
      this.input.steerAxis = 0;
      this.input.throttleAxis = 0;
      joystickTouchId = null;
    };

    joystickBase.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        if (joystickTouchId !== null) return;
        const t = e.changedTouches[0];
        joystickTouchId = t.identifier;
        const rect = joystickBase.getBoundingClientRect();
        joystickOriginX = rect.left + rect.width / 2;
        joystickOriginY = rect.top + rect.height / 2;
        updateJoystick(t.clientX - joystickOriginX, t.clientY - joystickOriginY);
      },
      { passive: false }
    );

    joystickBase.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === joystickTouchId) {
            updateJoystick(t.clientX - joystickOriginX, t.clientY - joystickOriginY);
          }
        }
      },
      { passive: false }
    );

    joystickBase.addEventListener('touchend', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === joystickTouchId) {
          resetJoystick();
        }
      }
    });

    joystickBase.addEventListener('touchcancel', resetJoystick);

    const holdBtn = (el, inputKey) => {
      el.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          this.input[inputKey] = true;
          el.classList.add('pressed');
          this.sound.init();
        },
        { passive: false }
      );
      el.addEventListener(
        'touchend',
        (e) => {
          e.preventDefault();
          this.input[inputKey] = false;
          el.classList.remove('pressed');
        },
        { passive: false }
      );
      el.addEventListener('touchcancel', () => {
        this.input[inputKey] = false;
        el.classList.remove('pressed');
      });
    };

    holdBtn(btnBoost, 'boost');
    holdBtn(btnBrake, 'handbrake');

    btnCam.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        if (this.state === 'playing') {
          this.cameraMode = this.cameraMode === 'chase' ? 'hood' : 'chase';
        }
        btnCam.classList.add('pressed');
      },
      { passive: false }
    );
    btnCam.addEventListener('touchend', () => btnCam.classList.remove('pressed'));

    btnReset.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        if (this.state === 'playing') this.car.resetUpright();
        btnReset.classList.add('pressed');
      },
      { passive: false }
    );
    btnReset.addEventListener('touchend', () => btnReset.classList.remove('pressed'));

    document.addEventListener(
      'touchstart',
      () => {
        this.sound.init();
      },
      { once: true, passive: true }
    );

    this.canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    this.canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  }

  toggleMute() {
    this.sound.setMuted(!this.sound.muted);
    this.ui.setMuted(this.sound.muted);
  }

  _resetWorldAndCar() {
    this.score = 0;
    this.hits = 0;
    this.combo = 0;
    this.bestCombo = 1;
    this.comboTimer = 0;
    this.timeLeft = ROUND_DURATION;
    this.topSpeedKmh = 0;
    this.slowMoTimer = 0;
    this.shakeIntensity = 0;
    this.cameraMode = 'chase';
    this._clearInputs();
    this.sound.stopBirthdayMelody();

    this.car.reset(0, 1.1, 8);
    this.accessories = {
      bow: false,
      flower: false,
      flowerColor: '#f472b6',
      pennant: false,
      crown: false,
    };
    this.car.setStoryAccessories(this.accessories);
    this.car.syncVisuals();
    this.prevCarPos.copy(this.car.mesh.position);
    this.pedestrians.resetAll(this.car.mesh.position);
    this.storyProps.clearGifts();
    this.storyProps.clearExploreGifts();
    this.storyProps.hideStage();
    this.storyProps.clearFireworks();
    this.landmarks.setActiveLandmark(null);
    this.landmarks.updateGpsTrail(this.car.mesh.position, null, false);
    this.parkedTimer = 0;
    this.cutsceneTimer = 0;
    this.cutsceneSpec = null;
    this.activeRevealChapter = null;
    this.selectedRevealChoice = null;
    this.currentDistrictId = null;
    this.districtCooldown = 0;
    this.districtLastShown.clear();
    this.ui.setInteractPrompt(false);

    this.camPos.set(0, 5.2, 17);
    this.camLook.copy(this.car.mesh.position);

    this.ui.clearPopups();
    this.skidMarks.clear();
  }

  startStory() {
    this.sound.init();
    this.mode = 'story';
    this._resetWorldAndCar();

    this.earnedStamps = new Set();
    this.scrapbookEntries = [];
    this.bonusGiftsFound = [];
    this.ui.updateStampBar(this.earnedStamps);
    this.storyProps.spawnExploreGifts(EXPLORE_GIFTS);

    this.chapterIndex = 0;
    this.chapterProgress = 0;
    this.storyCycleProgress = STORY_CHAPTERS[0].targetCycle;
    this._setupChapter(0);

    this.ui.showHUD('story');
    this._syncStoryHUD();

    const ch0 = STORY_CHAPTERS[0];
    this._openDialogue({
      badge: ch0.introBadge,
      speaker: ch0.introSpeaker,
      title: ch0.introTitle,
      text: ch0.introText,
      tip: ch0.introTip,
      buttonText: ch0.introBtn,
    });
  }

  startArcade() {
    this.sound.init();
    this.mode = 'arcade';
    this._resetWorldAndCar();

    this.ui.showHUD('arcade');
    this.state = 'playing';
    this._onGameStateChange?.('playing');
  }

  _setupChapter(idx) {
    this.chapterIndex = idx;
    this.chapterProgress = 0;
    this.parkedTimer = 0;
    this.ui.setInteractPrompt(false);
    const ch = STORY_CHAPTERS[idx];
    if (!ch) return;

    this.storyProps.clearGifts();
    this.pedestrians.clearPartyDeepaks();
    this.storyProps.hideStage();
    this.landmarks.setActiveLandmark(null);

    if (ch.type === 'visit_landmark') {
      this.landmarks.setActiveLandmark(ch.landmarkId);
    } else if (ch.type === 'collect_gifts') {
      this.storyProps.spawnGifts(ch.giftPositions, ch.giftNotes);
    } else if (ch.type === 'catch_party_deepaks') {
      this.pedestrians.spawnPartyDeepaks(ch.partyPositions);
    } else if (ch.type === 'reach_stage') {
      const carPos = this.car.mesh.position;
      const distPrimary = Math.hypot(
        carPos.x - ch.stagePrimaryPos.x,
        carPos.z - ch.stagePrimaryPos.z
      );
      const pos = distPrimary < 22 ? ch.stageFallbackPos : ch.stagePrimaryPos;
      this.storyProps.activateBirthdayStage(pos.x, pos.z);
    }
    this._syncStoryHUD();
  }

  _recordStamp({ id, title, note, choiceLabel = '' }) {
    this.earnedStamps.add(id);
    const idx = this.scrapbookEntries.findIndex((e) => e.id === id);
    const entry = { id, title, note, choiceLabel };
    if (idx >= 0) this.scrapbookEntries[idx] = entry;
    else this.scrapbookEntries.push(entry);
    this.ui.updateStampBar(this.earnedStamps);
    try {
      window.localStorage.setItem(SCRAPBOOK_KEY, JSON.stringify(this.scrapbookEntries));
    } catch {
      // ignore storage errors
    }
  }

  _triggerLandmarkVisit() {
    if (this.mode !== 'story' || this.state !== 'playing') return;
    const ch = STORY_CHAPTERS[this.chapterIndex];
    if (!ch || ch.type !== 'visit_landmark') return;
    if (!this.landmarks.isInsideActiveBay(this.car.mesh.position)) return;

    this.sound.init();
    if (ch.landmarkId === 'railway_station') {
      this.sound.playTrainWhistle();
    } else {
      this.sound.playShopBell();
    }

    this._clearInputs();
    this.car.bringToStop();
    this.parkedTimer = 0;
    this.ui.setInteractPrompt(false);

    this.activeRevealChapter = ch;
    this.selectedRevealChoice = null;
    this.cutsceneSpec = this.landmarks.getLandmarkSpec(ch.landmarkId);
    this.cutsceneTimer = CUTSCENE_PAN_DURATION;
    this.state = 'landmark_cutscene';
    this._onGameStateChange?.('landmark_cutscene');
    this.sound.updateContinuous(false, 0, false, 0);
  }

  _handleRevealChoice(chapter, choice) {
    this.selectedRevealChoice = choice;
    this.sound.playGiftChime();
    if (chapter?.landmarkId === 'flower_shop' && choice?.color) {
      this.accessories.flower = true;
      this.accessories.flowerColor = choice.color;
      this.car.setStoryAccessories(this.accessories);
    }
  }

  _handleRevealOpen(rev) {
    if (rev?.kind === 'ticket') {
      this.sound.playStampThud();
    } else {
      this.sound.playChapterFanfare();
    }
    const spec = this.cutsceneSpec;
    if (spec) {
      this.particles.emitImpactBurst(
        new THREE.Vector3(spec.bayPos.x, 1.8, spec.bayPos.z)
      );
    }
  }

  _completeRevealChapter() {
    const ch = this.activeRevealChapter;
    this.ui.hideRevealModal();
    if (!ch) {
      this.state = 'playing';
      this._onGameStateChange?.('playing');
      return;
    }

    this.score += 750;
    this._recordStamp({
      id: ch.id,
      title: ch.reveal.itemTitle,
      note: ch.reveal.message,
      choiceLabel: this.selectedRevealChoice
        ? `${this.selectedRevealChoice.icon} ${this.selectedRevealChoice.label}`
        : '',
    });

    if (ch.reward?.bow) this.accessories.bow = true;
    if (ch.reward?.flower) {
      this.accessories.flower = true;
      if (this.selectedRevealChoice?.color) {
        this.accessories.flowerColor = this.selectedRevealChoice.color;
      }
    }
    if (ch.reward?.pennant) this.accessories.pennant = true;
    this.car.setStoryAccessories(this.accessories);

    this.activeRevealChapter = null;
    this.selectedRevealChoice = null;
    this.cutsceneSpec = null;

    const nextIdx = this.chapterIndex + 1;
    this._setupChapter(nextIdx);
    this.state = 'playing';
    this._onGameStateChange?.('playing');
    if (ch.reveal?.nextHint) {
      this.ui.showStoryToast(ch.reveal.nextHint, 4200);
    }
  }

  _openScrapbook() {
    if (this.state === 'scrapbook' || this.state === 'menu' || this.state === 'gameover') return;
    this.stateBeforeScrapbook = this.state;
    this._clearInputs();
    this.car.bringToStop();
    this.ui.setInteractPrompt(false);
    this.sound.updateContinuous(false, 0, false, 0);
    this.state = 'scrapbook';
    this._onGameStateChange?.('scrapbook');
    this.ui.showScrapbookModal(this.scrapbookEntries, this.bonusGiftsFound, EXPLORE_GIFTS.length);
  }

  _closeScrapbook() {
    if (this.state !== 'scrapbook') return;
    this.ui.hideScrapbookModal();
    const restore = this.stateBeforeScrapbook || 'playing';
    this.stateBeforeScrapbook = null;
    this.state = restore;
    this._onGameStateChange?.(restore);
  }

  _openDialogue(content) {
    this.state = 'dialogue';
    this.dialogueOpenedAt = performance.now();
    this._clearInputs();
    this.car.bringToStop();
    this.sound.updateContinuous(false, 0, false, 0);
    this._onGameStateChange?.('dialogue');
    this.ui.showStoryModal(content);
  }

  _continueFromDialogue() {
    if (this.state !== 'dialogue') return;
    this.sound.init();
    this.slowMoTimer = 0;
    this.ui.hideStoryModal();
    this.state = 'playing';
    this._onGameStateChange?.('playing');
  }

  _advanceFromChapter(completedIdx) {
    const completed = STORY_CHAPTERS[completedIdx];
    const nextIdx = completedIdx + 1;
    if (nextIdx >= STORY_CHAPTERS.length) return;

    if (completed?.type === 'catch_deepaks') {
      this._recordStamp({
        id: completed.id,
        title: 'Runaway Deepak Chase',
        note: 'Caught 3 runaway Deepaks and collected every playful sorry! 😂',
      });
    }

    this.sound.playChapterFanfare();
    this._setupChapter(nextIdx);
    this._openDialogue({
      badge: completed.completeBadge,
      speaker: completed.completeSpeaker,
      title: completed.completeTitle,
      text: completed.completeText,
      tip: completed.completeTip,
      buttonText: completed.completeBtn,
    });
  }

  _triggerBirthdayFinale() {
    this.state = 'finale_cinematic';
    this.finaleTimer = FINALE_CINEMATIC_DURATION;
    this.finaleOrbitAngle = 0;
    this._clearInputs();

    // Park car neatly at the front edge of the stage pad so it never clips into the 3D cake
    const sx = this.storyProps.stagePos.x;
    const sz = this.storyProps.stagePos.z;
    const dx = this.car.mesh.position.x - sx;
    const dz = this.car.mesh.position.z - sz;
    if (Math.hypot(dx, dz) < 4.5) {
      this.car.reset(sx, 1.05, sz + 4.8);
      this.car.syncVisuals();
    } else {
      this.car.bringToStop();
    }

    document.body.classList.remove('is-boosting');
    this._onGameStateChange?.('finale_cinematic');
    this.sound.updateContinuous(false, 0, false, 0);

    this.storyProps.markStageReached();
    this.accessories.crown = true;
    this.car.setStoryAccessories(this.accessories);
    this._recordStamp({
      id: 'finale_stage',
      title: 'Birthday Plaza Finale',
      note: BIRTHDAY_FINALE.paragraphs.join(' '),
    });
    this.pedestrians.celebrateAroundStage(this.storyProps.stagePos, 10);
    this.particles.emitImpactBurst(this.storyProps.stagePos.clone().add(new THREE.Vector3(0, 2, 0)));
    this.sound.playHappyBirthdayMelody();
    this.ui.showStoryToast('🎂 Happy Birthday, Prachi!! Enjoy the fireworks! 🎆', 3200);
  }

  enterFreeBirthdayCruise() {
    this.ui.hideBirthdayFinale();
    this.mode = 'free_birthday';
    this.state = 'playing';
    this.ui.showHUD('free_birthday');
    this._onGameStateChange?.('playing');
  }

  _reopenBirthdayCard() {
    this._clearInputs();
    this.car.bringToStop();
    this.state = 'finale';
    this._onGameStateChange?.('finale');
    this.sound.updateContinuous(false, 0, false, 0);
    this.ui.showBirthdayFinale({
      ...BIRTHDAY_FINALE,
      hits: this.hits,
      score: this.score,
      stampCount: this.earnedStamps.size,
    });
  }

  _endRound() {
    this.state = 'gameover';
    document.body.classList.remove('is-boosting');
    this._onGameStateChange?.('gameover');
    this.sound.updateContinuous(false, 0, false, 0);
    this.ui.showGameOver({
      score: this.score,
      hits: this.hits,
      bestCombo: this.bestCombo,
      topSpeedKmh: this.topSpeedKmh,
    });
  }

  _getStoryTargetInfo(carPos) {
    const ch = STORY_CHAPTERS[this.chapterIndex];
    if (!ch) return { pos: null, label: '' };

    if (ch.type === 'visit_landmark') {
      const spec = this.landmarks.getLandmarkSpec(ch.landmarkId);
      return {
        pos: spec ? new THREE.Vector3(spec.bayPos.x, 0, spec.bayPos.z) : null,
        label: ch.compassLabel,
      };
    }
    if (ch.type === 'catch_deepaks') {
      return {
        pos: this.pedestrians.getNearestActivePos(carPos),
        label: ch.compassLabel,
      };
    }
    if (ch.type === 'collect_gifts') {
      return {
        pos: this.storyProps.getNearestUncollectedGiftPos(carPos),
        label: ch.compassLabel,
      };
    }
    if (ch.type === 'catch_party_deepaks') {
      return {
        pos: this.pedestrians.getNearestPartyPos(carPos),
        label: ch.compassLabel,
      };
    }
    if (ch.type === 'reach_stage' && this.storyProps.stageActive) {
      return {
        pos: this.storyProps.stagePos,
        label: ch.compassLabel,
      };
    }
    return { pos: null, label: '' };
  }

  _syncStoryHUD() {
    if (this.mode !== 'story') return;
    const ch = STORY_CHAPTERS[this.chapterIndex];
    if (!ch) return;

    const carPos = this.car.mesh.position;
    const carQuat = this.car.mesh.quaternion;
    const target = this._getStoryTargetInfo(carPos);

    let compassAngleDeg = 0;
    let compassDist = 0;
    let showCompass = false;

    if (target.pos) {
      const dx = target.pos.x - carPos.x;
      const dz = target.pos.z - carPos.z;
      compassDist = Math.hypot(dx, dz);
      showCompass = true;

      if (compassDist > 0.1) {
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(carQuat);
        fwd.y = 0;
        if (fwd.lengthSq() > 0.001) fwd.normalize();
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(carQuat);
        right.y = 0;
        if (right.lengthSq() > 0.001) right.normalize();

        const toTarget = new THREE.Vector3(dx / compassDist, 0, dz / compassDist);
        const fwdDot = toTarget.dot(fwd);
        const rightDot = toTarget.dot(right);
        compassAngleDeg = (Math.atan2(rightDot, fwdDot) * 180) / Math.PI;
      }
    }

    this.ui.updateStoryHUD({
      chapterLabel: ch.hudTitle,
      objectiveText: ch.hudObjective,
      progress: this.chapterProgress,
      goal: ch.goal,
      compassAngleDeg,
      compassDist,
      compassLabel: target.label,
      showCompass,
    });
  }

  _spawnWorldPopup(worldPos, points, combo, highSpeed, phrases) {
    const projected = worldPos.clone().add(new THREE.Vector3(0, 1.6, 0)).project(this.camera);
    if (projected.z < 1) {
      const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;
      this.ui.spawnWhackPopup(sx, sy, points, combo, highSpeed, phrases);
    }
  }

  _handlePedestrianHit(hitWorldPos, carSpeedMs, ped) {
    this.hits += 1;

    if (this.comboTimer > 0) {
      this.combo += 1;
    } else {
      this.combo = 1;
    }
    this.comboTimer = COMBO_WINDOW;
    if (this.combo > this.bestCombo) {
      this.bestCombo = this.combo;
    }

    const speedKmh = carSpeedMs * 3.6;
    const basePoints = Math.max(50, Math.round(speedKmh * 6));
    const points = basePoints * this.combo;
    this.score += points;

    const highSpeed = speedKmh >= 48;
    this.shakeIntensity = Math.min(1.1, 0.3 + speedKmh / 110);

    if (highSpeed) {
      this.slowMoTimer = 0.32;
    }

    this.sound.playImpact(carSpeedMs, this.combo);
    this.particles.emitImpactBurst(hitWorldPos);
    this.ui.showStreakBanner(this.combo);

    const ch = STORY_CHAPTERS[this.chapterIndex];
    let phrases = CHAPTER_PHRASES.apologies;
    if (ped?.isParty) {
      phrases = CHAPTER_PHRASES.party;
    } else if (this.mode !== 'story' || this.chapterIndex >= 1) {
      phrases = CHAPTER_PHRASES.celebration;
    }
    this._spawnWorldPopup(hitWorldPos, points, this.combo, highSpeed, phrases);

    if (this.mode === 'story' && ch) {
      if (ch.type === 'catch_deepaks' && !ped?.isParty) {
        this.chapterProgress += 1;
        this._syncStoryHUD();
        if (this.chapterProgress >= ch.goal) {
          this._advanceFromChapter(this.chapterIndex);
        }
      } else if (ch.type === 'catch_party_deepaks' && ped?.isParty) {
        this.chapterProgress += 1;
        const note = ch.partyNotes[this.chapterProgress - 1];
        if (note) this.ui.showStoryToast(note);
        this._syncStoryHUD();
        if (this.chapterProgress >= ch.goal) {
          this._advanceFromChapter(this.chapterIndex);
        }
      }
    }
  }

  _findDistrict(x, z) {
    for (const d of DISTRICTS) {
      if (d.circle) {
        const dx = x - d.circle.x;
        const dz = z - d.circle.z;
        if (dx * dx + dz * dz <= d.circle.r * d.circle.r) return d;
      } else if (d.bounds) {
        const b = d.bounds;
        if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) return d;
      }
    }
    return null;
  }

  _updateDistrictBanner(carPos, realDt) {
    if (this.districtCooldown > 0) {
      this.districtCooldown = Math.max(0, this.districtCooldown - realDt);
    }
    const district = this._findDistrict(carPos.x, carPos.z);
    if (!district) return;

    // Record initial spawn district silently so it doesn't flash before driving starts
    if (this.currentDistrictId === null) {
      this.currentDistrictId = district.id;
      return;
    }

    if (district.id !== this.currentDistrictId) {
      this.currentDistrictId = district.id;
      const nowMs = performance.now();
      const lastMs = this.districtLastShown.get(district.id) || 0;
      if (this.districtCooldown <= 0 && nowMs - lastMs > 8500) {
        this.districtCooldown = 2.0;
        this.districtLastShown.set(district.id, nowMs);
        this.ui.showDistrictBanner(district);
      }
    }
  }

  _updateStoryObjectives(realDt) {
    if (this.mode !== 'story' || this.state !== 'playing') {
      this.ui.setInteractPrompt(false);
      return;
    }
    const ch = STORY_CHAPTERS[this.chapterIndex];
    if (!ch) return;

    const carPos = this.car.mesh.position;

    if (ch.type === 'visit_landmark') {
      const inside = this.landmarks.isInsideActiveBay(carPos);
      this.ui.setInteractPrompt(inside, ch.promptText || 'Collect Note');
      if (inside && this.car.speedKmh < 4.5) {
        this.parkedTimer += realDt;
        if (this.parkedTimer >= AUTO_PARK_TRIGGER_SECONDS) {
          this._triggerLandmarkVisit();
        }
      } else {
        this.parkedTimer = Math.max(0, this.parkedTimer - realDt * 2);
      }
      return;
    }

    this.ui.setInteractPrompt(false);

    if (ch.type === 'collect_gifts') {
      const gift = this.storyProps.checkGiftCollection(carPos);
      if (gift) {
        this.chapterProgress += 1;
        this.score += 500;
        this.sound.playGiftChime();
        this.particles.emitImpactBurst(gift.pos.clone().add(new THREE.Vector3(0, 1.5, 0)));
        this._spawnWorldPopup(
          gift.pos.clone().add(new THREE.Vector3(0, 1.5, 0)),
          500,
          1,
          true,
          CHAPTER_PHRASES.gift
        );
        this.ui.showStoryToast(gift.note);
        this._syncStoryHUD();

        if (this.chapterProgress >= ch.goal) {
          this._advanceFromChapter(this.chapterIndex);
        }
      }
    } else if (ch.type === 'reach_stage') {
      if (this.storyProps.isInsideStage(carPos)) {
        this.score += 1500;
        this._triggerBirthdayFinale();
      }
    }
  }

  _updateCamera(realDt) {
    if (this.state === 'menu') {
      this.menuOrbitAngle += realDt * 0.22;
      const radius = 15;
      const target = this.car.mesh.position;
      this.camera.position.set(
        target.x + Math.sin(this.menuOrbitAngle) * radius,
        6.5,
        target.z + Math.cos(this.menuOrbitAngle) * radius
      );
      this.camera.lookAt(target.x, target.y + 1.2, target.z);
      return;
    }

    if (this.state === 'landmark_cutscene' || this.state === 'reveal') {
      const spec = this.cutsceneSpec;
      if (spec) {
        const desiredPos = new THREE.Vector3(spec.camPos.x, spec.camPos.y, spec.camPos.z);
        const desiredLook = new THREE.Vector3(spec.camLook.x, spec.camLook.y, spec.camLook.z);
        const lerpAmt = 1 - Math.exp(-3.6 * realDt);
        this.camPos.lerp(desiredPos, lerpAmt);
        this.camLook.lerp(desiredLook, lerpAmt);
        this.camera.position.copy(this.camPos);
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 58, realDt * 3.5);
        this.camera.updateProjectionMatrix();
        this.camera.lookAt(this.camLook);
        return;
      }
    }

    if (this.state === 'finale_cinematic' || this.state === 'finale') {
      this.finaleOrbitAngle += realDt * 0.42;
      const center = this.storyProps.stagePos;
      const radius = 14.5;
      const desiredPos = new THREE.Vector3(
        center.x + Math.sin(this.finaleOrbitAngle) * radius,
        7.8,
        center.z + Math.cos(this.finaleOrbitAngle) * radius
      );
      const desiredLook = new THREE.Vector3(center.x, 3.0, center.z);
      const lerpAmt = 1 - Math.exp(-3.5 * realDt);
      this.camPos.lerp(desiredPos, lerpAmt);
      this.camLook.lerp(desiredLook, lerpAmt);
      this.camera.position.copy(this.camPos);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 64, realDt * 4);
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(this.camLook);
      return;
    }

    const carPos = this.car.mesh.position;
    const carQuat = this.car.mesh.quaternion;

    if (this.cameraMode === 'hood') {
      const hoodOffset = new THREE.Vector3(0, 1.04, -0.95).applyQuaternion(carQuat);
      const lookTargetOffset = new THREE.Vector3(0, 0.9, -24).applyQuaternion(carQuat);
      this.camera.position.copy(carPos).add(hoodOffset);
      this.camLook.copy(carPos).add(lookTargetOffset);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.car.isBoosting ? 76 : 70, realDt * 8);
    } else {
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(carQuat);
      forward.y = 0;
      if (forward.lengthSq() > 0.001) forward.normalize();

      const desiredPos = carPos
        .clone()
        .addScaledVector(forward, -8.8)
        .add(new THREE.Vector3(0, 4.4, 0));

      const desiredLook = carPos
        .clone()
        .addScaledVector(forward, 6.5)
        .add(new THREE.Vector3(0, 1.1, 0));

      const posLerp = 1 - Math.exp(-9.0 * realDt);
      const lookLerp = 1 - Math.exp(-12 * realDt);
      this.camPos.lerp(desiredPos, posLerp);
      this.camLook.lerp(desiredLook, lookLerp);

      this.camera.position.copy(this.camPos);

      const speedFov = 62 + Math.min(12, (this.car.speedKmh / 120) * 10) + (this.car.isBoosting ? 5 : 0);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, speedFov, realDt * 6);
    }

    if (this.shakeIntensity > 0.01) {
      this.camera.position.x += (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeIntensity * 0.7;
      this.camera.position.z += (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - realDt * 2.8);
    }

    this.camera.updateProjectionMatrix();
    this.camera.lookAt(this.camLook);
  }

  _trackPerformance(rawDt) {
    if (this.lowQualityApplied || this.state !== 'playing') return;
    if (rawDt > 0.048 && rawDt < 0.25) {
      this.slowFrameCount++;
      if (this.slowFrameCount >= 65) {
        this.lowQualityApplied = true;
        this.renderer.shadowMap.enabled = false;
        this.renderer.setPixelRatio(1);
      }
    } else if (rawDt <= 0.04) {
      this.slowFrameCount = Math.max(0, this.slowFrameCount - 1);
    }
  }

  _loop(now) {
    requestAnimationFrame(this._loop);

    const rawDt = (now - this.lastTime) / 1000;
    const realDt = Math.min(0.05, rawDt);
    this.lastTime = now;
    this._trackPerformance(rawDt);

    // Slow-motion timing
    let timeScale = 1.0;
    if (this.slowMoTimer > 0) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - realDt);
      timeScale = 0.42;
    }
    const simDt = realDt * timeScale;

    if (this.state === 'playing') {
      if (this.mode === 'arcade') {
        this.timeLeft = Math.max(0, this.timeLeft - realDt);
        if (this.timeLeft <= 0) {
          this._endRound();
        }
      }

      if (this.comboTimer > 0) {
        this.comboTimer = Math.max(0, this.comboTimer - realDt);
        if (this.comboTimer === 0) {
          this.combo = 0;
        }
      }

      this.car.updateControls(this.input, simDt);
    } else {
      this.car.updateControls(
        {
          forward: false,
          backward: false,
          left: false,
          right: false,
          handbrake: true,
          boost: false,
          steerAxis: 0,
          throttleAxis: 0,
        },
        simDt
      );
    }

    if (this.state === 'landmark_cutscene') {
      this.cutsceneTimer -= realDt;
      if (this.cutsceneTimer <= 0 && this.activeRevealChapter) {
        this.state = 'reveal';
        this.ui.showRevealModal(this.activeRevealChapter);
      }
    }

    if (this.state === 'finale_cinematic') {
      this.finaleTimer -= realDt;
      if (this.finaleTimer <= 0) {
        this.state = 'finale';
        this.ui.showBirthdayFinale({
          ...BIRTHDAY_FINALE,
          hits: this.hits,
          score: this.score,
          stampCount: this.earnedStamps.size,
        });
      }
    }

    this.physicsWorld.step(1 / 60, simDt, 4);
    this.car.syncVisuals();

    const carPos = this.car.mesh.position;
    const carVel = this.car.chassisBody.velocity;
    const carQuat = this.car.mesh.quaternion;

    this.pedestrians.update(
      simDt,
      carPos,
      carVel,
      carQuat,
      this.prevCarPos,
      (hitPos, speedMs, ped) => {
        if (this.state === 'playing') {
          this._handlePedestrianHit(hitPos, speedMs, ped);
        }
      }
    );
    this.prevCarPos.copy(carPos);

    this.landmarks.update(realDt, carPos);

    // Fun boulevard boost ribbon gates
    if (this.state === 'playing') {
      const gatePos = this.landmarks.checkBoostGates(carPos);
      if (gatePos) {
        this.sound.playBoostGate();
        this.particles.emitImpactBurst(gatePos.clone().add(new THREE.Vector3(0, 1.4, 0)));
        const fwdBoost = new THREE.Vector3(0, 0, -1).applyQuaternion(carQuat);
        this.car.chassisBody.velocity.x += fwdBoost.x * 7.5;
        this.car.chassisBody.velocity.z += fwdBoost.z * 7.5;
      }
    }

    this.storyProps.update(
      realDt,
      () => {
        if (this.state === 'finale_cinematic' || this.state === 'finale' || this.mode === 'free_birthday') {
          this.sound.playFireworkPop();
        }
      },
      carPos
    );
    this._updateStoryObjectives(realDt);
    if (this.state === 'playing') {
      this._updateDistrictBanner(carPos, realDt);
      if (this.mode !== 'arcade') {
        const bonusGift = this.storyProps.checkExploreGiftCollection(carPos);
        if (bonusGift) {
          this.score += 300;
          this.bonusGiftsFound.push({
            id: bonusGift.id,
            title: bonusGift.title,
            area: bonusGift.area,
            note: bonusGift.note,
          });
          this.sound.playGiftChime();
          this.particles.emitImpactBurst(bonusGift.pos.clone().add(new THREE.Vector3(0, 1.5, 0)));
          this._spawnWorldPopup(
            bonusGift.pos.clone().add(new THREE.Vector3(0, 1.5, 0)),
            300,
            1,
            true,
            CHAPTER_PHRASES.gift
          );
          this.ui.showStoryToast(`${bonusGift.title}: ${bonusGift.note} (Saved in 📖 Notes)`, 8500);
        }
      }
    }

    // Tire smoke & skid marks on drift or boost launch
    this.smokeCooldown -= realDt;
    if (
      this.state === 'playing' &&
      this.smokeCooldown <= 0 &&
      (this.car.isDrifting || (this.car.isBoosting && this.car.speedKmh < 65))
    ) {
      this.smokeCooldown = 0.04;
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(carQuat);
      const carYaw = Math.atan2(-fwd.x, -fwd.z);
      for (const wp of this.car.getRearWheelWorldPositions()) {
        this.particles.emitTireSmoke(wp, this.car.driftIntensity || 0.6);
        if (this.car.isDrifting && wp.y < 0.6) {
          this.skidMarks.stamp(wp, carYaw);
        }
      }
    }
    this.particles.update(simDt);

    // Day/Night cycle: chapter-driven in Story Mode, timed in Arcade Mode
    let cycleProgress = 0.06;
    if (this.mode === 'arcade' && this.state === 'playing') {
      const elapsedRatio = (ROUND_DURATION - this.timeLeft) / ROUND_DURATION;
      cycleProgress = 0.08 + elapsedRatio * 0.58;
    } else if (this.mode === 'free_birthday' || this.state === 'finale_cinematic' || this.state === 'finale') {
      this.storyCycleProgress = THREE.MathUtils.lerp(this.storyCycleProgress, 0.76, realDt * 1.4);
      cycleProgress = this.storyCycleProgress;
    } else if (this.mode === 'story' && this.state !== 'menu') {
      const target = STORY_CHAPTERS[this.chapterIndex]?.targetCycle ?? 0.06;
      this.storyCycleProgress = THREE.MathUtils.lerp(this.storyCycleProgress, target, realDt * 0.9);
      cycleProgress = this.storyCycleProgress;
    }
    const tod = this.world.updateDayNight(cycleProgress);
    this.world.updateEnvironment(realDt);
    this.car.setNightIntensity(tod.nightFactor);
    this.landmarks.setNightIntensity(tod.nightFactor);

    if (this.state === 'playing') {
      if (this.car.speedKmh > this.topSpeedKmh) {
        this.topSpeedKmh = this.car.speedKmh;
      }

      this.sound.updateContinuous(
        true,
        this.car.speedKmh,
        this.car.isBoosting,
        this.car.driftIntensity
      );

      this.ui.updateHUD({
        score: this.score,
        hits: this.hits,
        combo: this.combo,
        comboRatio: this.comboTimer / COMBO_WINDOW,
        timeLeft: this.mode === 'arcade' ? this.timeLeft : null,
        speedKmh: this.car.speedKmh,
        boosting: this.car.isBoosting,
        cameraMode: this.cameraMode,
        timeOfDayLabel: tod.label,
      });

      this._syncStoryHUD();

      const targetInfo = this.mode === 'story' ? this._getStoryTargetInfo(carPos) : { pos: null };
      this.landmarks.updateGpsTrail(carPos, targetInfo.pos, this.mode === 'story');

      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(carQuat);
      const carYaw = Math.atan2(-fwd.x, -fwd.z);
      const activeSpec =
        this.mode === 'story' && this.landmarks.activeLandmarkId
          ? this.landmarks.getLandmarkSpec(this.landmarks.activeLandmarkId)
          : null;
      this.ui.updateMinimap(carPos, carYaw, this.pedestrians.pedestrians, {
        gifts: this.storyProps.getActiveGiftPositions(),
        exploreGifts:
          this.mode !== 'arcade' ? this.storyProps.getActiveExploreGiftPositions() : null,
        partyPeds: this.pedestrians.partyPedestrians,
        activeLandmark: activeSpec,
        stagePos: this.storyProps.stageActive ? this.storyProps.stagePos : null,
      });
    } else {
      this.landmarks.updateGpsTrail(carPos, null, false);
    }

    this._updateCamera(realDt);
    this.renderer.render(this.scene, this.camera);
  }
}
