import { CITY_CONFIG } from './World.js';
import { CHAPTER_PHRASES, STAMP_LIST } from './storyConfig.js';
import { FOREST_BLOCKS } from './Landmarks.js';

const BEST_SCORE_KEY = 'turbo_whack_city_best_score';
const CONFETTI_COLORS = ['#f472b6', '#fde047', '#38bdf8', '#c084fc', '#fb7185', '#34d399'];

export class UI {
  constructor({
    onStartStory,
    onStartArcade,
    onRestartArcade,
    onStoryContinue,
    onInteractPrompt,
    onRevealChoice,
    onRevealOpen,
    onRevealContinue,
    onOpenScrapbook,
    onCloseScrapbook,
    onFinaleCruise,
    onFinaleReplay,
    onOpenCard,
    onToggleMute,
  }) {
    this.mainMenuEl = document.getElementById('main-menu');
    this.gameOverEl = document.getElementById('game-over');
    this.storyModalEl = document.getElementById('story-modal');
    this.finaleEl = document.getElementById('birthday-finale');
    this.confettiLayerEl = document.getElementById('confetti-layer');
    this.hudEl = document.getElementById('hud');
    this.popupLayerEl = document.getElementById('popup-layer');
    this.streakBannerEl = document.getElementById('streak-banner');
    this.storyToastEl = document.getElementById('story-toast');
    this.districtBannerEl = document.getElementById('district-banner');
    this.districtIconEl = document.getElementById('district-icon');
    this.districtNameEl = document.getElementById('district-name');
    this.districtSubtitleEl = document.getElementById('district-subtitle');
    this.districtTimerId = null;

    this.scoreEl = document.getElementById('hud-score');
    this.hitsEl = document.getElementById('hud-hits');
    this.comboWrapEl = document.getElementById('hud-combo-wrap');
    this.comboEl = document.getElementById('hud-combo');
    this.comboBarEl = document.getElementById('hud-combo-bar');

    this.timerCardEl = document.getElementById('timer-card');
    this.timerEl = document.getElementById('hud-timer');
    this.todEl = document.getElementById('hud-tod');

    // Story HUD elements
    this.questCardEl = document.getElementById('story-quest-card');
    this.chapterLabelEl = document.getElementById('story-chapter-label');
    this.progressCountEl = document.getElementById('story-progress-count');
    this.objectiveTextEl = document.getElementById('story-objective-text');
    this.progressBarEl = document.getElementById('story-progress-bar');

    this.compassPillEl = document.getElementById('compass-pill');
    this.compassArrowEl = document.getElementById('compass-arrow');
    this.compassLabelEl = document.getElementById('compass-label');
    this.compassDistEl = document.getElementById('compass-dist');

    // Story Modal elements
    this.modalBadgeEl = document.getElementById('story-modal-badge');
    this.modalSpeakerEl = document.getElementById('story-modal-speaker');
    this.modalTitleEl = document.getElementById('story-modal-title');
    this.modalTextEl = document.getElementById('story-modal-text');
    this.modalTipEl = document.getElementById('story-modal-tip');
    this.modalContinueBtn = document.getElementById('btn-story-continue');

    // Finale elements
    this.finaleBadgeEl = document.getElementById('finale-badge');
    this.finaleTitleEl = document.getElementById('finale-title');
    this.finaleBodyEl = document.getElementById('finale-body');
    this.finaleSigEl = document.getElementById('finale-signature');
    this.finHitsEl = document.getElementById('fin-hits');
    this.finScoreEl = document.getElementById('fin-score');
    this.finStampsEl = document.getElementById('fin-stamps');
    this.openCardBtn = document.getElementById('btn-open-card');

    // Stamp bar, Interact Prompt, Reveal & Scrapbook elements
    this.stampBarEl = document.getElementById('stamp-bar');
    this.mapToggleBtn = document.getElementById('btn-map-toggle');
    this.minimapCardEl = document.getElementById('minimap-card');
    this.scrapbookBtn = document.getElementById('btn-scrapbook');
    this.interactPromptEl = document.getElementById('interact-prompt');
    this.interactTextEl = document.getElementById('interact-text');

    this.revealModalEl = document.getElementById('reveal-modal');
    this.revealHeaderEl = document.getElementById('reveal-header');
    this.revealSpeakerEl = document.getElementById('reveal-speaker');
    this.revealStepChoiceEl = document.getElementById('reveal-step-choice');
    this.revealChoicePromptEl = document.getElementById('reveal-choice-prompt');
    this.revealChoicesEl = document.getElementById('reveal-choices');
    this.revealStepActionEl = document.getElementById('reveal-step-action');
    this.revealReplyEl = document.getElementById('reveal-reply');
    this.revealObjectBtn = document.getElementById('reveal-object-btn');
    this.revealObjectArtEl = document.getElementById('reveal-object-art');
    this.revealActionLabelEl = document.getElementById('reveal-action-label');
    this.revealStepNoteEl = document.getElementById('reveal-step-note');
    this.revealRevealedArtEl = document.getElementById('reveal-revealed-art');
    this.revealItemTitleEl = document.getElementById('reveal-item-title');
    this.revealMessageEl = document.getElementById('reveal-message');
    this.revealNextHintEl = document.getElementById('reveal-next-hint');
    this.revealContinueBtn = document.getElementById('btn-reveal-continue');

    this.scrapbookModalEl = document.getElementById('scrapbook-modal');
    this.scrapbookListEl = document.getElementById('scrapbook-list');

    this._onRevealChoice = onRevealChoice;
    this._onRevealOpen = onRevealOpen;
    this._activeReveal = null;
    this._selectedChoice = null;

    this.speedEl = document.getElementById('hud-speed');
    this.speedArcEl = document.getElementById('hud-speed-arc');
    this.boostBadgeEl = document.getElementById('hud-boost-badge');
    this.camBadgeEl = document.getElementById('hud-cam-badge');

    this.menuBestWrapEl = document.getElementById('menu-best-wrap');
    this.menuBestScoreEl = document.getElementById('menu-best-score');
    this.goRecordBadgeEl = document.getElementById('go-record-badge');

    this.goScoreEl = document.getElementById('go-score');
    this.goHitsEl = document.getElementById('go-hits');
    this.goComboEl = document.getElementById('go-combo');
    this.goTopSpeedEl = document.getElementById('go-top-speed');

    this.minimapCanvas = document.getElementById('minimap');
    this.minimapCtx = this.minimapCanvas ? this.minimapCanvas.getContext('2d') : null;
    this.streakTimerId = null;
    this.toastTimerId = null;

    this.muteBtn = document.getElementById('btn-mute');
    document.getElementById('btn-start').addEventListener('click', onStartStory);
    document.getElementById('btn-start-arcade').addEventListener('click', onStartArcade);
    document.getElementById('btn-restart').addEventListener('click', onRestartArcade);
    document.getElementById('btn-go-story').addEventListener('click', onStartStory);
    this.modalContinueBtn.addEventListener('click', onStoryContinue);
    this.interactPromptEl.addEventListener('click', () => onInteractPrompt?.());
    this.revealObjectBtn.addEventListener('click', () => this._handleRevealObjectTap());
    this.revealContinueBtn.addEventListener('click', () => onRevealContinue?.());
    this.scrapbookBtn.addEventListener('click', () => onOpenScrapbook?.());
    if (this.mapToggleBtn) {
      this.mapToggleBtn.addEventListener('click', () => this.toggleMobileMap());
    }
    if (this.minimapCardEl) {
      this.minimapCardEl.addEventListener('click', () => {
        if (document.body.classList.contains('mobile-map-open')) {
          this.setMobileMapOpen(false);
        }
      });
    }
    if (this.storyToastEl) {
      this.storyToastEl.addEventListener('click', () => {
        this.storyToastEl.classList.add('hidden');
        if (this.toastTimerId) window.clearTimeout(this.toastTimerId);
      });
    }
    document.getElementById('btn-scrapbook-close').addEventListener('click', () => onCloseScrapbook?.());
    document.getElementById('btn-finale-scrapbook').addEventListener('click', () => onOpenScrapbook?.());
    document.getElementById('btn-finale-cruise').addEventListener('click', onFinaleCruise);
    document.getElementById('btn-finale-replay').addEventListener('click', onFinaleReplay);
    this.openCardBtn.addEventListener('click', onOpenCard);
    this.muteBtn.addEventListener('click', onToggleMute);

    this.bestScore = this._loadBestScore();
    this._refreshMenuBest();
    this.updateStampBar(new Set());
  }

  _loadBestScore() {
    try {
      const v = Number(window.localStorage.getItem(BEST_SCORE_KEY) || 0);
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch {
      return 0;
    }
  }

  _saveBestScore(score) {
    try {
      window.localStorage.setItem(BEST_SCORE_KEY, String(score));
    } catch {
      // ignore storage errors in restricted contexts
    }
  }

  _refreshMenuBest() {
    if (!this.menuBestWrapEl || !this.menuBestScoreEl) return;
    if (this.bestScore > 0) {
      this.menuBestWrapEl.classList.remove('hidden');
      this.menuBestScoreEl.textContent = this.bestScore.toLocaleString();
    } else {
      this.menuBestWrapEl.classList.add('hidden');
    }
  }

  showMainMenu() {
    this._refreshMenuBest();
    this.mainMenuEl.classList.remove('hidden');
    this.gameOverEl.classList.add('hidden');
    this.storyModalEl.classList.add('hidden');
    this.revealModalEl.classList.add('hidden');
    this.scrapbookModalEl.classList.add('hidden');
    this.interactPromptEl.classList.add('hidden');
    this.finaleEl.classList.add('hidden');
    this.hudEl.classList.add('hidden');
    this.setMobileMapOpen(false);
    document.body.classList.remove('mode-story', 'mode-arcade', 'mode-free-birthday');
    this.clearPopups();
  }

  setMobileMapOpen(open) {
    document.body.classList.toggle('mobile-map-open', Boolean(open));
    if (this.mapToggleBtn) {
      this.mapToggleBtn.classList.toggle('is-active', Boolean(open));
    }
  }

  toggleMobileMap() {
    this.setMobileMapOpen(!document.body.classList.contains('mobile-map-open'));
  }

  showHUD(mode = 'story') {
    this.mainMenuEl.classList.add('hidden');
    this.gameOverEl.classList.add('hidden');
    this.finaleEl.classList.add('hidden');
    this.hudEl.classList.remove('hidden');

    document.body.classList.remove('mode-story', 'mode-arcade', 'mode-free-birthday');
    document.body.classList.add(
      mode === 'arcade' ? 'mode-arcade' : mode === 'free_birthday' ? 'mode-free-birthday' : 'mode-story'
    );
    this.setMobileMapOpen(false);

    const isArcade = mode === 'arcade';
    const isStory = mode === 'story';
    const isFreeBirthday = mode === 'free_birthday';

    this.timerCardEl.classList.toggle('hidden', !isArcade);
    this.questCardEl.classList.toggle('hidden', !isStory);
    this.compassPillEl.classList.toggle('hidden', !isStory);
    this.stampBarEl.classList.toggle('hidden', !(isStory || isFreeBirthday));
    this.scrapbookBtn.classList.toggle('hidden', !(isStory || isFreeBirthday));
    if (this.mapToggleBtn) this.mapToggleBtn.classList.remove('hidden');
    this.openCardBtn.classList.toggle('hidden', !isFreeBirthday);
    if (!isStory) {
      this.interactPromptEl.classList.add('hidden');
    }
  }

  showStoryModal({ badge, speaker, title, text, tip, buttonText }) {
    this.modalBadgeEl.textContent = badge;
    this.modalSpeakerEl.textContent = speaker;
    this.modalTitleEl.textContent = title;
    this.modalTextEl.textContent = text;
    this.modalTipEl.textContent = tip;
    this.modalContinueBtn.textContent = buttonText || "LET'S DRIVE! →";
    this.setMobileMapOpen(false);
    this.storyModalEl.classList.remove('hidden');
  }

  hideStoryModal() {
    this.storyModalEl.classList.add('hidden');
  }

  showStoryToast(text, durationMs = 4500) {
    if (!this.storyToastEl) return;
    this.storyToastEl.textContent = text;
    this.storyToastEl.classList.remove('hidden');
    this.storyToastEl.style.animation = 'none';
    void this.storyToastEl.offsetWidth;
    this.storyToastEl.style.animation = '';
    this.storyToastEl.style.animationDuration = `${durationMs}ms`;

    if (this.toastTimerId) window.clearTimeout(this.toastTimerId);
    this.toastTimerId = window.setTimeout(() => {
      this.storyToastEl.classList.add('hidden');
    }, durationMs);
  }

  setInteractPrompt(visible, text = '') {
    if (!this.interactPromptEl) return;
    this.interactPromptEl.classList.toggle('hidden', !visible);
    if (visible) {
      if (this.districtBannerEl) this.districtBannerEl.classList.add('hidden');
      if (text && this.interactTextEl) this.interactTextEl.textContent = text;
    }
  }

  updateStampBar(earnedIds = new Set()) {
    if (!this.stampBarEl) return;
    this.stampBarEl.innerHTML = STAMP_LIST.map((s) => {
      const has = earnedIds.has(s.id);
      return `<span class="stamp-dot${has ? ' earned' : ''}" title="${s.label}">${s.icon}</span>`;
    }).join('');
  }

  _buildRevealArt(reveal, choice, stamped) {
    if (reveal.kind === 'pastry') {
      const emoji = stamped ? '💌' : (choice?.id === 'berry' ? '🍰' : '🧁');
      return `<div class="art-pastry">${emoji}</div>`;
    }
    if (reveal.kind === 'bouquet') {
      const emoji = stamped ? '🎀' : (choice?.id === 'sunflowers' ? '🌻' : '💐');
      return `<div class="art-pastry">${emoji}</div>`;
    }
    if (reveal.kind === 'ticket') {
      const seat = choice?.seatLabel || 'COACH P1 · SEAT 01';
      return `
        <div class="art-ticket">
          <div class="art-ticket-top">PRACHI EXPRESS · PLATFORM 1</div>
          <div class="art-ticket-route">${reveal.ticketRoute || 'TODAY → BEST YEAR YET'}</div>
          <div class="art-ticket-seat">${seat}</div>
          ${stamped ? '<span class="art-ticket-stamp">✓ CONFIRMED</span>' : ''}
        </div>
      `;
    }
    const cupEmoji = choice?.id === 'hotchoco' ? '☕' : '🧋';
    return `
      <div class="art-cup">
        <span style="font-size:2.4rem">${stamped ? '✨' : cupEmoji}</span>
        <span>${stamped ? 'FOR PRACHI · WITH LOVE 💖' : (choice?.label || 'COZY CUP')}</span>
      </div>
    `;
  }

  showRevealModal(chapter) {
    const rev = chapter.reveal;
    this._activeReveal = rev;
    this._selectedChoice = null;
    this.interactPromptEl.classList.add('hidden');

    this.revealHeaderEl.textContent = rev.header;
    this.revealSpeakerEl.textContent = rev.speaker;
    this.revealChoicePromptEl.textContent = rev.choicePrompt;

    this.revealChoicesEl.innerHTML = '';
    rev.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-card';
      btn.innerHTML = `<span class="choice-icon">${choice.icon}</span><span>${choice.label}</span>`;
      btn.addEventListener('click', () => {
        this._selectedChoice = choice;
        this._onRevealChoice?.(chapter, choice);
        this.revealStepChoiceEl.classList.add('hidden');
        this.revealReplyEl.textContent = choice.reply;
        this.revealObjectBtn.classList.remove('is-opening');
        this.revealObjectArtEl.innerHTML = this._buildRevealArt(rev, choice, false);
        this.revealActionLabelEl.textContent = rev.actionLabel;
        this.revealStepActionEl.classList.remove('hidden');
      });
      this.revealChoicesEl.appendChild(btn);
    });

    this.revealStepChoiceEl.classList.remove('hidden');
    this.revealStepActionEl.classList.add('hidden');
    this.revealStepNoteEl.classList.add('hidden');
    this.setMobileMapOpen(false);
    this.revealModalEl.classList.remove('hidden');
  }

  _handleRevealObjectTap() {
    if (!this._activeReveal || this.revealStepActionEl.classList.contains('hidden')) return;
    if (this.revealObjectBtn.classList.contains('is-opening')) return;

    this.revealObjectBtn.classList.add('is-opening');
    this._onRevealOpen?.(this._activeReveal);

    window.setTimeout(() => {
      this.revealStepActionEl.classList.add('hidden');
      this.revealRevealedArtEl.innerHTML = this._buildRevealArt(
        this._activeReveal,
        this._selectedChoice,
        true
      );
      this.revealItemTitleEl.textContent = this._activeReveal.itemTitle;
      this.revealMessageEl.textContent = this._activeReveal.message;
      this.revealNextHintEl.textContent = this._activeReveal.nextHint;
      this.revealContinueBtn.textContent = this._activeReveal.continueBtn || 'CONTINUE →';
      this.revealStepNoteEl.classList.remove('hidden');
    }, 380);
  }

  hideRevealModal() {
    this.revealModalEl.classList.add('hidden');
    this._activeReveal = null;
  }

  showScrapbookModal(entries = [], bonusGifts = [], totalBonusGifts = 3) {
    const byId = new Map(entries.map((e) => [e.id, e]));
    const stampsHtml = STAMP_LIST.map((stamp) => {
      const saved = byId.get(stamp.id);
      if (!saved) {
        return `
          <div class="scrapbook-item locked">
            <div class="scrapbook-item-head"><span>🔒 ${stamp.icon} ${stamp.label}</span></div>
            <div class="scrapbook-item-body">Keep driving to unlock this birthday stamp!</div>
          </div>
        `;
      }
      const choiceBadge = saved.choiceLabel
        ? `<span class="scrapbook-choice-tag">${saved.choiceLabel}</span>`
        : '';
      return `
        <div class="scrapbook-item">
          <div class="scrapbook-item-head">
            <span>${stamp.icon} ${saved.title || stamp.label}</span>
            ${choiceBadge}
          </div>
          <div class="scrapbook-item-body">${saved.note}</div>
        </div>
      `;
    }).join('');

    let giftsHtml = '';
    if (bonusGifts.length > 0) {
      giftsHtml = `
        <div class="scrapbook-item-head" style="margin-top:8px;">
          <span>🎁 Hidden Gift Boxes (${bonusGifts.length} / ${totalBonusGifts})</span>
        </div>
        ${bonusGifts
          .map(
            (g) => `
          <div class="scrapbook-item">
            <div class="scrapbook-item-head">
              <span>${g.title}</span>
              ${g.area ? `<span class="scrapbook-choice-tag">${g.area}</span>` : ''}
            </div>
            <div class="scrapbook-item-body">${g.note}</div>
          </div>
        `
          )
          .join('')}
      `;
    } else {
      giftsHtml = `
        <div class="scrapbook-item locked" style="margin-top:6px;">
          <div class="scrapbook-item-head"><span>🎁 Hidden Gift Boxes (0 / ${totalBonusGifts})</span></div>
          <div class="scrapbook-item-body">Explore Blossom Forest, Fountain Park, Carnival &amp; Sunset Pier to find glowing gift boxes!</div>
        </div>
      `;
    }

    this.scrapbookListEl.innerHTML = stampsHtml + giftsHtml;
    this.setMobileMapOpen(false);
    this.scrapbookModalEl.classList.remove('hidden');
  }

  hideScrapbookModal() {
    this.scrapbookModalEl.classList.add('hidden');
  }

  showBirthdayFinale({ badge, title, paragraphs, signature, hits, score, stampCount = 6 }) {
    this.hudEl.classList.add('hidden');
    this.storyModalEl.classList.add('hidden');
    this.revealModalEl.classList.add('hidden');
    this.scrapbookModalEl.classList.add('hidden');
    this.interactPromptEl.classList.add('hidden');
    this.finaleBadgeEl.textContent = badge;
    this.finaleTitleEl.textContent = title;
    this.finaleBodyEl.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join('');
    this.finaleSigEl.textContent = signature;
    this.finHitsEl.textContent = String(hits);
    this.finScoreEl.textContent = score.toLocaleString();
    if (this.finStampsEl) {
      this.finStampsEl.textContent = `${stampCount} / ${STAMP_LIST.length} ✨`;
    }
    this._spawnConfetti();
    this.finaleEl.classList.remove('hidden');
  }

  hideBirthdayFinale() {
    this.finaleEl.classList.add('hidden');
  }

  _spawnConfetti() {
    if (!this.confettiLayerEl) return;
    this.confettiLayerEl.innerHTML = '';
    for (let i = 0; i < 48; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.animationDelay = `${(Math.random() * 2.4).toFixed(2)}s`;
      piece.style.animationDuration = `${(2.8 + Math.random() * 2.0).toFixed(2)}s`;
      this.confettiLayerEl.appendChild(piece);
    }
  }

  showGameOver({ score, hits, bestCombo, topSpeedKmh }) {
    this.hudEl.classList.add('hidden');
    this.gameOverEl.classList.remove('hidden');
    this.goScoreEl.textContent = score.toLocaleString();
    this.goHitsEl.textContent = String(hits);
    this.goComboEl.textContent = `x${bestCombo}`;
    this.goTopSpeedEl.textContent = `${Math.round(topSpeedKmh)} km/h`;

    const isNewRecord = score > 0 && score > this.bestScore;
    if (isNewRecord) {
      this.bestScore = score;
      this._saveBestScore(score);
    }
    if (this.goRecordBadgeEl) {
      this.goRecordBadgeEl.classList.toggle('hidden', !isNewRecord);
    }
  }

  setMuted(muted) {
    this.muteBtn.textContent = muted ? '🔇' : '🔊';
  }

  updateStoryHUD({
    chapterLabel,
    objectiveText,
    progress,
    goal,
    compassAngleDeg,
    compassDist,
    compassLabel,
    showCompass,
  }) {
    if (chapterLabel) this.chapterLabelEl.textContent = chapterLabel;
    if (objectiveText) this.objectiveTextEl.textContent = objectiveText;
    if (typeof progress === 'number' && typeof goal === 'number' && goal > 0) {
      this.progressCountEl.textContent = `${Math.min(progress, goal)} / ${goal}`;
      this.progressBarEl.style.width = `${Math.min(100, (progress / goal) * 100)}%`;
    }
    if (this.compassPillEl) {
      this.compassPillEl.classList.toggle('hidden', !showCompass);
      if (showCompass) {
        this.compassArrowEl.style.transform = `rotate(${compassAngleDeg.toFixed(1)}deg)`;
        this.compassLabelEl.textContent = compassLabel || 'Target';
        this.compassDistEl.textContent = `${Math.max(0, Math.round(compassDist))}m`;
      }
    }
  }

  updateHUD({
    score,
    hits,
    combo,
    comboRatio,
    timeLeft,
    speedKmh,
    boosting,
    cameraMode,
    timeOfDayLabel,
  }) {
    this.scoreEl.textContent = score.toLocaleString();
    this.hitsEl.textContent = String(hits);

    if (combo > 1 && comboRatio > 0) {
      this.comboWrapEl.classList.remove('hidden');
      this.comboEl.textContent = `x${combo}`;
      this.comboBarEl.style.width = `${Math.max(0, Math.min(100, comboRatio * 100))}%`;
    } else {
      this.comboWrapEl.classList.add('hidden');
    }

    if (typeof timeLeft === 'number') {
      const totalSec = Math.max(0, Math.ceil(timeLeft));
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      this.timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      this.timerCardEl.classList.toggle('urgent', totalSec <= 10 && totalSec > 0);
    }

    if (timeOfDayLabel) {
      this.todEl.textContent = timeOfDayLabel;
    }

    const roundedSpeed = Math.round(speedKmh);
    this.speedEl.textContent = String(roundedSpeed);
    const speedRatio = Math.min(1, roundedSpeed / 125);
    if (this.speedArcEl) {
      const arcLen = 170;
      this.speedArcEl.style.strokeDashoffset = `${(arcLen * (1 - speedRatio)).toFixed(1)}`;
    }

    this.boostBadgeEl.classList.toggle('active', Boolean(boosting));
    this.camBadgeEl.textContent = cameraMode === 'hood' ? '📷 HOOD' : '📷 CHASE';
    document.body.classList.toggle('is-boosting', Boolean(boosting));
  }

  updateMinimap(carPos, carYaw, pedestrians, storyMarkers = {}) {
    const ctx = this.minimapCtx;
    if (!ctx) return;

    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;
    const halfCity = CITY_CONFIG.boundaryHalfSize;
    const scale = w / (halfCity * 2);
    const toMapX = (wx) => w / 2 + wx * scale;
    const toMapY = (wz) => h / 2 + wz * scale;

    ctx.clearRect(0, 0, w, h);

    // City background + subtle boulevard grid lines
    ctx.fillStyle = '#090e1d';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    for (const rc of CITY_CONFIG.roadCenters) {
      const rx = toMapX(rc);
      const ry = toMapY(rc);
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx, h);
      ctx.moveTo(0, ry);
      ctx.lineTo(w, ry);
      ctx.stroke();
    }

    // Subtle turquoise ocean strip along South waterfront edge
    ctx.fillStyle = '#0891b2';
    ctx.fillRect(0, h - 4, w, 4);

    // City blocks with subtle border (forest, carnival & park color-coded!)
    ctx.lineWidth = 0.8;
    const bSize = CITY_CONFIG.blockSize * scale;
    for (const bx of CITY_CONFIG.blockCenters) {
      for (const bz of CITY_CONFIG.blockCenters) {
        const isForest = FOREST_BLOCKS.some((fb) => fb.x === bx && fb.z === bz);
        const isCarnival = bx === 75 && bz === 25;
        const isPark = bx === 75 && bz === -25;
        const x = toMapX(bx) - bSize / 2;
        const y = toMapY(bz) - bSize / 2;
        if (isForest) {
          ctx.fillStyle = '#166534';
          ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
        } else if (isCarnival) {
          ctx.fillStyle = '#701a75';
          ctx.strokeStyle = 'rgba(244, 114, 182, 0.65)';
        } else if (isPark) {
          ctx.fillStyle = '#115e59';
          ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
        } else {
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        }
        ctx.fillRect(x, y, bSize, bSize);
        ctx.strokeRect(x, y, bSize, bSize);
      }
    }

    // Active regular Deepaks
    for (const p of pedestrians) {
      if (p.inactive || p.state === 'ragdoll') continue;
      ctx.fillStyle = p.state === 'flee' ? '#fb7185' : '#facc15';
      ctx.beginPath();
      ctx.arc(toMapX(p.rig.position.x), toMapY(p.rig.position.z), 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hidden Scenic Explore Gift Boxes (glowing pink-gold diamond dots)
    if (storyMarkers.exploreGifts) {
      for (const gPos of storyMarkers.exploreGifts) {
        ctx.fillStyle = '#f472b6';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(toMapX(gPos.x), toMapY(gPos.z), 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Story Gift Boxes (glowing gold/pink dots)
    if (storyMarkers.gifts) {
      for (const gPos of storyMarkers.gifts) {
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(toMapX(gPos.x), toMapY(gPos.z), 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Story Party Deepaks
    if (storyMarkers.partyPeds) {
      for (const pp of storyMarkers.partyPeds) {
        if (pp.inactive || pp.state === 'ragdoll') continue;
        ctx.fillStyle = '#f472b6';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(toMapX(pp.rig.position.x), toMapY(pp.rig.position.z), 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Active Story Landmark parking bay marker
    if (storyMarkers.activeLandmark) {
      const lm = storyMarkers.activeLandmark;
      const lx = toMapX(lm.bayPos.x);
      const ly = toMapY(lm.bayPos.z);
      ctx.fillStyle = lm.mapColor || '#f472b6';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Grand Birthday Stage marker
    if (storyMarkers.stagePos) {
      const sx = toMapX(storyMarkers.stagePos.x);
      const sy = toMapY(storyMarkers.stagePos.z);
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Player car directional arrow
    const px = toMapX(carPos.x);
    const py = toMapY(carPos.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-carYaw);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(4.8, 5.2);
    ctx.lineTo(0, 2.8);
    ctx.lineTo(-4.8, 5.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  showStreakBanner(combo) {
    if (!this.streakBannerEl) return;
    let text = '';
    if (combo === 3) text = '🔥 TRIPLE APOLOGY! x3';
    else if (combo === 5) text = '⚡ UNSTOPPABLE PRACHI! x5';
    else if (combo === 8) text = '💥 DEEPAK CHAOS! x8';
    else if (combo >= 10 && combo % 5 === 0) text = `👑 BIRTHDAY QUEEN!! x${combo}`;
    else return;

    this.streakBannerEl.textContent = text;
    this.streakBannerEl.classList.remove('hidden');
    this.streakBannerEl.style.animation = 'none';
    void this.streakBannerEl.offsetWidth;
    this.streakBannerEl.style.animation = '';

    if (this.streakTimerId) window.clearTimeout(this.streakTimerId);
    this.streakTimerId = window.setTimeout(() => {
      this.streakBannerEl.classList.add('hidden');
    }, 1500);
  }

  spawnWhackPopup(screenX, screenY, points, combo, highSpeed, phrases = CHAPTER_PHRASES.apologies) {
    if (
      screenX < -60 ||
      screenX > window.innerWidth + 60 ||
      screenY < -60 ||
      screenY > window.innerHeight + 60
    ) {
      return;
    }

    const el = document.createElement('div');
    el.className = highSpeed ? 'whack-popup high-speed' : 'whack-popup';
    el.style.left = `${screenX}px`;
    el.style.top = `${screenY}px`;

    const word = phrases[Math.floor(Math.random() * phrases.length)];
    const comboStr = combo > 1 ? ` (x${combo})` : '';
    const ptsLine = points > 0 ? `<span class="whack-points">+${points}${comboStr}</span>` : '';
    el.innerHTML = `${word}${ptsLine}`;

    this.popupLayerEl.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 950);
  }

  showDistrictBanner(district, durationMs = 2800) {
    if (!this.districtBannerEl || !district) return;
    this.districtIconEl.textContent = district.icon || '📍';
    this.districtNameEl.textContent = district.name || '';
    this.districtSubtitleEl.textContent = district.subtitle || '';
    this.districtBannerEl.style.setProperty('--district-accent', district.color || '#f472b6');

    this.districtBannerEl.classList.remove('hidden');
    this.districtBannerEl.style.animation = 'none';
    void this.districtBannerEl.offsetWidth;
    this.districtBannerEl.style.animation = '';

    if (this.districtTimerId) window.clearTimeout(this.districtTimerId);
    this.districtTimerId = window.setTimeout(() => {
      this.districtBannerEl.classList.add('hidden');
    }, durationMs);
  }

  clearPopups() {
    this.popupLayerEl.innerHTML = '';
    if (this.streakBannerEl) this.streakBannerEl.classList.add('hidden');
    if (this.storyToastEl) this.storyToastEl.classList.add('hidden');
    if (this.districtBannerEl) this.districtBannerEl.classList.add('hidden');
    if (this.districtTimerId) {
      window.clearTimeout(this.districtTimerId);
      this.districtTimerId = null;
    }
  }
}
