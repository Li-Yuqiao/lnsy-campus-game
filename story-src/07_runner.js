/* ======================= 剧情主状态机、生命周期与全局启动 ======================= */
const ST_CHAPTERS_META = {};
const ST_CHAPTER_LIST = [];
window.ST_CHAPTERS_META = ST_CHAPTERS_META;
window.ST_CHAPTER_LIST = ST_CHAPTER_LIST;

function StRegisterChapter(ch) {
  if (!ch || !ch.id || !Array.isArray(ch.nodes)) return;
  ch._firstId = ch.nodes.length ? (ch.nodes[0].id || ch.id + '_n000') : (ch.id + '_n000');
  ch.nodes.forEach((n, i) => {
    n._id = n.id || (ch.id + '_n' + String(i).padStart(3, '0'));
    n._ch = ch.id;
  });
  ch.nodes.forEach((n, i) => {
    n._nextId = i + 1 < ch.nodes.length ? ch.nodes[i + 1]._id : ('@chEnd:' + ch.id);
  });
  ch._firstId = ch.nodes.length ? ch.nodes[0]._id : ('@chEnd:' + ch.id);
  ST_CHAPTERS_META[ch.id] = ch;
  const metaIdx = ST_CHAPTER_LIST.findIndex(c => c.id === ch.id);
  const metaItem = { id: ch.id, num: ch.num || '', short: ch.short || ch.title, title: ch.title || ch.id, sub: ch.sub || '', desc: ch.desc || ch.sub || '', eraShort: ch.eraShort || (ch.era + ''), order: ch.order != null ? ch.order : ST_CHAPTER_LIST.length, _firstId: ch._firstId, alwaysOpen: !!ch.alwaysOpen, isExtra: !!ch.isExtra };
  if (metaIdx >= 0) ST_CHAPTER_LIST[metaIdx] = metaItem; else ST_CHAPTER_LIST.push(metaItem);
  STR._allNodes = STR._allNodes || {};
  for (const n of ch.nodes) STR._allNodes[n._id] = n;
}

const STR = {
  active: false,
  mode: 'boot',
  S: null,
  runToken: 0,
  modalOpen: false,
  inputCooldown: 0,
  _allNodes: {},
  _raf: 0,
  _lastFrame: 0,
  _lastCamSp: null,
  _saveClock: 0,
  _waiters: [],
  _hooksBound: false,
  _autoSaveTimer: 0,

  chapterTitle() {
    if (!this.S) return '';
    const m = ST_CHAPTERS_META[this.S.chapter];
    return m ? (m.num + ' · ' + m.title) : (this.S.chapter || '');
  },

  sfx(n) { try { Je && Je.sfx && Je.sfx(n); } catch (e) {} },
  toast(msg, kind, ms) { STUI.toast(msg, kind, ms); },

  updateModalState() {
    this.modalOpen = STUI.modals.length > 0;
  },

  resolveTo(v, fallback) {
    let val = v;
    if (typeof val === 'function') { try { val = val(this.S); } catch (e) { console.warn('[ST] branch fn err', e); } }
    return (typeof val === 'string' && val) ? val : fallback;
  },

  grantClue(id) {
    if (!this.S || !ST_CLUES[id]) return false;
    if (this.S.clues.includes(id)) return false;
    this.S.clues.push(id);
    this.sfx('award');
    this.toast('获得线索 · ' + ST_CLUES[id].title, 'clue', 3000);
    return true;
  },

  applyFx(fx) {
    if (!fx || !this.S) return;
    if (typeof fx === 'function') { fx(this.S, this); STSave.saveMain(this.S); return; }
    const clone = Object.assign({}, fx);
    const clueList = clone.clues;
    delete clone.clues;
    const out = StFx(this.S, clone);
    STSave.addMetaNotes(out.metaNote);
    if (clueList) for (const c of (Array.isArray(clueList) ? clueList : [clueList])) this.grantClue(c);
    if (!fx.quiet && out.vars && out.vars.length) {
      const parts = [];
      for (const v of out.vars.slice(0, 3)) {
        const labelMap = { trust: '众人信任', open: '坦诚', shadow: '隐秘', conviction: '信念' };
        const lb = v.k.indexOf('bond_') === 0 ? ((ST_CHARS[v.k.slice(5)] || {}).name || v.k.slice(5)) + ' 羁绊' : (labelMap[v.k] || v.k);
        parts.push(`${lb} ${v.d > 0 ? '+' : ''}${v.d}`);
      }
      if (parts.length) this.toast(parts.join(' · '), parts.some(p => p.indexOf('-') < 0) ? 'bond' : '', 2400);
    }
    STSave.saveMain(this.S);
  },

  showFxToast(out) {
    if (!out) return;
    if (out.clues) for (const c of out.clues) this.grantClue(c);
  },

  fillQuickBar(el) {
    if (!el) return;
    el.innerHTML = `
      <button class="st-qbtn" type="button" data-sq="journal">${ST_SVG.book}<span>手记</span><span class="st-kbd">J</span></button>
      <button class="st-qbtn" type="button" data-sq="clues">${ST_SVG.clue}<span>线索</span></button>
      <button class="st-qbtn" type="button" data-sq="save">${ST_SVG.save}<span>存档</span></button>
      <button class="st-qbtn" type="button" data-sq="menu">${ST_SVG.menu}<span>菜单</span><span class="st-kbd">Esc</span></button>
    `;
    el.querySelectorAll('[data-sq]').forEach(b => b.addEventListener('click', ev => {
      ev.stopPropagation();
      const k = b.getAttribute('data-sq');
      if (k === 'journal') STUI.openJournal('obj');
      else if (k === 'clues') STUI.openJournal('clues');
      else if (k === 'save') STUI.openSaveLoad('both');
      else if (k === 'menu') STUI.openPauseMenu();
    }));
  },

  /* ---------------- 启动与钩子 ---------------- */
  installStartButton() {
    if (!document.getElementById('st-style')) {
      const st = document.createElement('style'); st.id = 'st-style'; st.textContent = STORY_CSS;
      document.head.appendChild(st);
    }
    const start = document.getElementById('start');
    if (!start) return;
    let btn = document.getElementById('btn-story');
    if (!btn) {
      const anchor = document.getElementById('btn-enter');
      btn = document.createElement('button');
      btn.id = 'btn-story'; btn.type = 'button';
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M8 7h8M8 11h6"/></svg><span>剧情模式</span><span class="st-new-pill">完整故事</span>';
      if (anchor && anchor.parentNode) anchor.insertAdjacentElement('afterend', btn);
      else start.querySelector('.start-actions') ? start.querySelector('.start-actions').appendChild(btn) : start.appendChild(btn);
    }
    if (!btn.dataset.stBound) {
      btn.dataset.stBound = '1';
      btn.addEventListener('click', ev => {
        ev.stopPropagation(); ev.preventDefault();
        this.enter();
      });
    }

    // Install write guard + wrap native E interact function once
    STSave.installGuard();
    if (!window.__stOrigFF && typeof ff === 'function') {
      window.__stOrigFF = ff;
      try { ff = function () { if (window.__stActive) { STR.onInteractKey(); return; } return window.__stOrigFF.apply(this, arguments); }; } catch (e) {}
    }

    // F5 resume inside story session, or ?story=1 direct entry
    let wantAuto = false;
    try { wantAuto = sessionStorage.getItem(ST_RESUME_KEY) === '1' || new URLSearchParams(location.search).get('story') === '1'; } catch (e) {}
    if (wantAuto && !window.__stActive) {
      const poll = setInterval(() => {
        try {
          if (typeof va !== 'undefined' && va && typeof B !== 'undefined' && B && typeof nt !== 'undefined' && nt && document.getElementById('loading') && document.getElementById('loading').classList.contains('hidden')) {
            clearInterval(poll);
            if (!window.__stActive) this.enter(true);
          }
        } catch (e) {}
      }, 250);
      setTimeout(() => clearInterval(poll), 45000);
    }
  },

  enter(fromBoot) {
    if (this.active) return;
    if (!nt || !B || typeof va === 'undefined' || !va) {
      B && B.toast && B.toast('校园还在加载', '稍等几秒再进入剧情模式', 2200);
      return;
    }
    this.installStartButton();
    STSave.meta = STSave.loadMeta();
    STSave.mainJuBefore = STSave.readRaw(Ju);
    STSave.mainJuBeforePos = STSave.readRaw(ju);
    STSave.mainJuCaptured = true;
    try { sessionStorage.setItem(ST_RESUME_KEY, '1'); } catch (e) {}
    window.__stActive = true;
    this.active = true;

    try {
      if (we && we.active && we.exit) we.exit();
      if (nt.isSitting) nt.standUp();
      if (Gn && Gn.isPlaying && Gn.cancel) Gn.cancel();
      if (Zn && Zn.active && Zn.stop) Zn.stop();
    } catch (e) {}
    try { document.body.classList.remove('action-mode', 'photo'); } catch (e) {}
    try { va = true; $e = true; Kd = true; } catch (e) {}
    try { B.hideStart(); B.setActive(false); B.paused = false; B.photoOpen = false; B.setVehiclePrompt(null); } catch (e) {}
    document.body.classList.add('story-mode');

    try { Je.unlock(); Je.setEnabled(X.sound && STSave.meta.settings.sound !== false); } catch (e) {}
    STWorld.init();
    STUI.build();
    this.bindInput();

    // Scenic title background shot (湖畔黄昏 / 校园中轴)
    try {
      $t.setLive(false); if (typeof un !== 'undefined') un = false;
      $t.setWeather('clear', true);
      $t.setPreset(2, true);
      Oe.setSeason('秋');
      STWorld.setEra(2026, 'cold');
      STWorld.placePlayer({ x: -40.5, z: -14.5, yaw: 0.8 }, 'idle', 'none');
      STWorld.setShot({ pos: [-46.5, 4.2, -26.5], look: [-40.8, 2.8, -4.65], fov: 46 }, 0);
      STWorld.setDrift([0.18, 0.02, -0.12], [0.04, 0.01, 0.02]);
      STWorld.setLabelRendererOpacity('0');
    } catch (e) { console.warn('[ST] title scene warn', e); }

    this.S = STSave.loadMain() || STSave.defaultState();
    window.__stState = this.S;
    this.mode = 'title';
    STUI.showTitle();
    this.startLoop();
  },

  bindInput() {
    if (this._hooksBound) return;
    this._hooksBound = true;
    window.addEventListener('keydown', e => this.onKeyDown(e), true);
    window.addEventListener('keyup', e => this.onKeyUp(e), true);
    // Prevent canvas left-click from grabbing pointer lock during story modes other than goto
    try {
      Di.addEventListener('click', e => {
        if (!window.__stActive) return;
        if (this.mode === 'goto') return; // allow pointer lock in free roam
        e.stopImmediatePropagation();
        e.preventDefault();
      }, true);
    } catch (e) {}
    // Also wrap main window bubble handler indirectly: capture stopImmediatePropagation handles window listeners
  },

  onKeyUp(e) {
    if (!window.__stActive) return;
    if (typeof AkBusy === 'function' && AkBusy()) return;
    // Always let keyup reach player so keys don't stick, except swallow game-specific
    if (this.mode !== 'goto' && this.mode !== 'investigate' && this.mode !== 'stealth') {
      // stop nothing on keyup so held keys release cleanly
    }
  },

  onKeyDown(e) {
    if (!window.__stActive) return;
    // Text input guard: never swallow character typing, but stop game hotkeys seeing letters
    if (typeof writing25 === 'function' && writing25(e.target)) {
      if (e.code === 'Escape') { e.target.blur(); e.preventDefault(); e.stopImmediatePropagation(); }
      else { e.stopPropagation(); }
      return;
    }
    if (typeof AkBusy === 'function' && AkBusy()) return;

    const freeModes = (this.mode === 'goto' || (this.mode === 'investigate' && STPlay.mode === 'investigate') || (this.mode === 'stealth' && STStealth.active));
    const swallow = () => { e.preventDefault(); e.stopImmediatePropagation(); };

    if (e.code === 'Escape') {
      if (document.getElementById('st-deduce-modal')) { swallow(); this.toast('推理进行中：可先点「思路提示」，完成连线后继续', '', 2400); return; }
      if (STPlay.closeTopEvidence && STPlay.closeTopEvidence()) { swallow(); return; }
      if (this.mode === 'letter' && STPlay._letterClose) { swallow(); STPlay._letterClose(); return; }
      swallow();
      if (this.modalOpen) { STUI.closeTopModal(); return; }
      if (this.mode === 'credits') { STUI.stopCredits(); return; }
      if (this.mode === 'title') return;
      STUI.openPauseMenu();
      return;
    }

    if (this.modalOpen) {
      // Let native button keyboard activation work, block game hotkeys
      e.stopPropagation();
      if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) { /* let buttons handle */ }
      return;
    }

    if (this.mode === 'stealth' && STStealth.caught) {
      swallow();
      if (e.code === 'Enter' || e.code === 'Space') {
        const b = document.querySelector('#st-caught-overlay [data-st-retry="1"]');
        if (b) b.click();
      }
      return;
    }

    if (freeModes) {
      if (e.code === 'KeyE') { swallow(); if (!e.repeat) this.onInteractKey(); return; }
      if (this.mode === 'stealth') {
        if (e.code === 'KeyQ') { swallow(); if (!e.repeat) STStealth.throwStoneForward(); return; }
        if (e.code === 'KeyF') { swallow(); if (!e.repeat) STStealth.tryTakedown(); return; }
        if (e.code === 'KeyL') { swallow(); if (!e.repeat) this.toast('潜入时保持手电关闭，避免暴露位置'); return; }
        if (e.code === 'Space') { swallow(); return; } // no jumping during stealth
      }
      if (e.code === 'KeyJ') { swallow(); if (!e.repeat) STUI.openJournal('clues'); return; }
      if (e.code === 'KeyC' || e.code === 'KeyB') { swallow(); if (!e.repeat) STUI.openBacklog(); return; }
      if (e.code === 'KeyV') { swallow(); if (!e.repeat && nt) nt.viewMode = nt.viewMode === 1 ? 0 : 1; return; }
      // Swallow all other game hotkeys that are not basic movement/crouch
      const allow = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyZ'];
      if (allow.includes(e.code)) return;
      swallow();
      return;
    }

    // Non free-roam modes
    const stopAll = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter') {
      stopAll();
      if (!e.repeat) this.advanceInput('key');
      return;
    }
    if (/^Digit[1-9]$/.test(e.code) || /^Numpad[1-9]$/.test(e.code)) {
      stopAll();
      if (!e.repeat && this.mode === 'choice' && STUI._choiceActive) STUI._choiceActive.pickByNumber(+e.code.slice(-1));
      return;
    }
    if (!e.repeat && e.code === 'KeyC' && (this.mode === 'say' || this.mode === 'choice')) { stopAll(); STUI.openBacklog(); return; }
    if (!e.repeat && e.code === 'KeyJ' && this.mode !== 'title') { stopAll(); STUI.openJournal('clues'); return; }
    if (e.code === 'KeyH' && !e.repeat && this.mode === 'deduce') { stopAll(); const hb = document.getElementById('st-ded-hint'); if (hb) hb.click(); return; }
    stopAll();
  },

  advanceInput(src) {
    if (!this.active || this.modalOpen) return;
    if (src === 'key' && this.inputCooldown > 0) return;
    if (this.mode === 'say') { if (STUI.skipMode && src === 'click') { STUI.skipMode = false; const b = document.getElementById('st-btn-skip'); if (b) b.classList.remove('on'); return; } STUI.advanceDialogue(); }
    else if (this.mode === 'chapterCard' && this._chapSkip) this._chapSkip();
    else if (this.mode === 'cg' && this._cgSkip) this._cgSkip();
    else if (this.mode === 'letter' && STPlay._letterClose) STPlay._letterClose();
  },

  _interactLockUntil: 0,

  onInteractKey() {
    if (!this.active) return;
    // Native keydown -> ff() wrapper and STR.onKeyDown can both fire for one physical key press
    const now = performance.now();
    if (this._interactLockUntil && now < this._interactLockUntil) return;
    this._interactLockUntil = now + 160;
    if (this.mode === 'goto' || STPlay.mode === 'goto') STPlay.onKeyE();
    else if (this.mode === 'investigate' || STPlay.mode === 'investigate') STPlay.onKeyE();
    else if (this.mode === 'stealth' && STStealth.active) STStealth.onKeyE();
  },

  waitSec(sec, skippable) {
    return new Promise(res => {
      this._waiters.push({ left: sec || 0, skippable: !!skippable, done: res, tok: this.runToken });
    });
  },

  flushWaiters() {
    const list = this._waiters.splice(0);
    for (const w of list) { try { w.done(); } catch (e) {} }
  },

  tickWaiters(dt) {
    for (let i = this._waiters.length - 1; i >= 0; i--) {
      const w = this._waiters[i];
      if (w.tok !== this.runToken) { this._waiters.splice(i, 1); w.done(); continue; }
      if (this.modalOpen) continue;
      w.left -= dt;
      if (w.left <= 0) { this._waiters.splice(i, 1); w.done(); }
    }
  },

  startLoop() {
    if (this._raf) return;
    this._lastFrame = performance.now();
    const frame = (now) => {
      this._raf = requestAnimationFrame(frame);
      if (!this.active) return;
      const rawDt = (now - this._lastFrame) / 1000;
      this._lastFrame = now;
      if (document.hidden) return;
      const dt = StClamp(rawDt || 1 / 60, 0.001, 0.1);
      try {
        if (this.S && this.mode !== 'title') this.S.playSec += dt;
        this.inputCooldown = Math.max(0, this.inputCooldown - dt);
        const worldDt = (this.modalOpen && this.mode !== 'title') ? 0 : dt;
        STWorld.update(worldDt);
        this.tickWaiters(dt);
        STUI.tickDialogue(dt);
        if (this.mode === 'goto' || STPlay.mode === 'goto') STPlay.update(dt);
        if (this.mode === 'stealth') STStealth.update(dt);
        this._saveClock += dt;
        if (this._saveClock > 12 && this.S && this.S.node && this.mode !== 'title' && this.mode !== 'ak' && this.mode !== 'stealth') {
          this._saveClock = 0; STSave.saveMain(this.S);
        }
        // safety: keep B paused false and native prompt hidden
        if (B && (B.paused || B.photoOpen)) { B.paused = false; B.photoOpen = false; }
      } catch (err) { console.error('[ST] tick err', err); }
    };
    this._raf = requestAnimationFrame(frame);
  },

  stopLoop() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
  },

  saveToSlot(n) {
    if (!this.S) return;
    this.S.node = this.currentSaveNode || this.S.node;
    STSave.saveMain(this.S);
    STSave.saveSlot(n, StDeep(this.S));
    this.toast(n === 0 ? '已保存到自动存档' : ('已保存到手动存档 ' + n), 'clue');
  },

  loadFromSlot(n) {
    const s = STSave.loadSlot(n);
    if (!s || !s.node) { this.toast('该存档位为空', '', 2200); return; }
    this.continueState(s);
  },

  continueGame() {
    const s = STSave.loadMain();
    if (!s || !s.node) { this.toast('暂无自动存档，请从「新的开始」进入', '', 2600); return; }
    this.continueState(s);
  },

  continueState(s) {
    this.runToken++;
    this.resetRunWorld();
    this.S = STSave.normalizeState(s);
    window.__stState = this.S;
    STSave.meta.heroName = this.S.heroName;
    STUI.hideTitle();
    STUI.closeAllModals();
    this.toast('已从存档继续剧情', '', 2000);
    this.execById(this.S.node);
  },

  newGame(heroName) {
    this.runToken++;
    this.resetRunWorld();
    const prevRead = this.S && this.S.read ? this.S.read.slice() : [];
    this.S = STSave.defaultState();
    this.S.heroName = heroName || '林澈';
    this.S.read = prevRead;
    window.__stState = this.S;
    STSave.meta.heroName = this.S.heroName;
    STSave.saveMeta();
    STUI.hideTitle();
    STUI.closeAllModals();
    STSave.markChapterReached(ST_CHAPTER_LIST[0] ? ST_CHAPTER_LIST[0].id : 'ch0');
    const startId = ST_CHAPTER_LIST.length ? (ST_CHAPTERS_META[ST_CHAPTER_LIST[0].id]._firstId) : null;
    if (!startId) { this.toast('剧情数据尚未加载', '', 2500); return; }
    this.S._chStartClueCount = 0; this.S._chStartSec = 0;
    this.S.node = startId;
    STSave.saveMain(this.S);
    this.execById(startId);
  },

  startChapterFromSelect(chId) {
    const ch = ST_CHAPTERS_META[chId];
    if (!ch) { this.toast('该章节尚未开放', '', 2200); return; }
    this.runToken++;
    this.resetRunWorld();
    const oldS = this.S || STSave.defaultState();
    const fresh = STSave.defaultState();
    fresh.heroName = oldS.heroName || STSave.meta.heroName || '林澈';
    fresh.read = (oldS.read || []).slice();
    fresh.playSec = oldS.playSec || 0;
    fresh.snap = StDeep(oldS.snap || {});
    if (fresh.snap[chId]) {
      STSave.restoreSnapshot(fresh, fresh.snap[chId]);
    } else {
      STSave.applyBaseline(fresh, ch);
      fresh.snap[chId] = STSave.snapshotState(fresh);
    }
    fresh.chapter = chId;
    fresh._chStartClueCount = fresh.clues.length;
    fresh._chStartSec = fresh.playSec;
    fresh.node = ch._firstId;
    this.S = fresh;
    window.__stState = this.S;
    STSave.markChapterReached(chId);
    STUI.hideTitle();
    STUI.closeAllModals();
    STSave.saveMain(this.S);
    this.execById(ch._firstId);
  },

  resetRunWorld() {
    try { STPlay.cleanup(); } catch (e) {}
    try { STStealth.stopInternal(); } catch (e) {}
    try { STUI.closeAllModals(); } catch (e) {}
    try { STUI.hideCG(); } catch (e) {}
    try { STUI.hideDialogue(); } catch (e) {}
    try { STUI.stopCredits(); } catch (e) {}
    try { STWorld.cancelAsync(); } catch (e) {}
    try { STWorld.clearMarkers(); } catch (e) {}
    try { STWorld.clearProps(); } catch (e) {}
    try { STWorld.clearCast(); } catch (e) {}
    STUI.letterbox(true);
    STUI.showSubtitle('');
    STPlay._letterClose = null;
    this._chapSkip = null;
    this._lastCamSp = null;
    this.flushWaiters();
  },

  backToStoryTitle(saveFirst) {
    if (!this.active) return;
    if (saveFirst && this.S && this.S.node && this.S.node.indexOf('@chEnd') !== 0) {
      this.S.node = this.currentSaveNode || this.S.node;
      STSave.saveMain(this.S);
    }
    this.runToken++;
    this.resetRunWorld();
    // Scenic backdrop for title
    try {
      STWorld.setEra(2026, 'cold');
      STWorld.applyEnv({ era: 2026, clock: 'dusk', weather: 'clear', season: '秋' });
      STWorld.placePlayer({ x: -40.5, z: -14.5, yaw: 0.8 }, 'idle', 'none');
      STWorld.setShot({ pos: [-46.5, 4.2, -26.5], look: [-40.8, 2.8, -4.65], fov: 46 }, 0);
      STWorld.setDrift([0.18, 0.02, -0.12], [0.04, 0.01, 0.02]);
    } catch (e) {}
    STUI.letterbox(false);
    this.mode = 'title';
    STUI.showTitle();
  },

  exitStoryToMainMenu() {
    if (this.S && this.S.node) {
      this.S.node = this.currentSaveNode || this.S.node;
      STSave.saveMain(this.S);
    }
    const intact = STSave.mainSaveUntouched();
    window.__stActive = false;
    try { sessionStorage.removeItem(ST_RESUME_KEY); } catch (e) {}
    this.runToken++;
    this.active = false;
    try { STStealth.stopInternal(); } catch (e) {}
    try { STPlay.cleanup(); } catch (e) {}
    try { STWorld.cleanupAll(); } catch (e) {}
    try { STUI.destroy(); } catch (e) {}
    document.body.classList.remove('story-mode');
    console.log('[ST] exit to main menu; main save untouched =', intact);
    location.reload();
  },

  /* ---------------- 核心节点执行循环 ---------------- */
  async execById(startId) {
    const tok = this.runToken;
    let id = this.resolveTo(startId, null);
    let guard = 0;
    this.currentSaveNode = id;

    while (id && tok === this.runToken && this.active) {
      if (++guard > 60000) { console.error('[ST] loop guard break'); break; }
      this.inputCooldown = 0.14;

      if (id.indexOf('@chEnd:') === 0) { await this.handleChapterEnd(id.slice(7), tok); return; }
      const node = this._allNodes[id];
      if (!node) {
        console.error('[ST] node not found:', id);
        this.backToStoryTitle(false);
        this.toast('该段剧情尚未在当前版本开放', 'clue', 3400);
        return;
      }

      this.S.node = id;
      this.currentSaveNode = id;
      if (node._ch && ST_CHAPTERS_META[node._ch] && this.S.chapter !== node._ch && !node.keepChapter) {
        this.S.chapter = node._ch;
        STSave.markChapterReached(node._ch);
      }
      const t = node.type || node.t || 'say';
      const nextAuto = node._nextId;
      const nextOf = n => this.resolveTo(n.next, n._nextId || nextAuto);

      switch (t) {
        case 'say': {
          this.mode = 'say';
          STUI.showSubtitle('');
          STUI.letterbox(true);
          const sp = node.sp || 'narr';
          const textLen = (node.text || '').length;
          // Actor talking animation & mood gesture
          if (sp !== 'narr' && sp !== 'inner' && sp !== 'me' && STWorld.actors.has(sp)) {
            const a = STWorld.actors.get(sp);
            a.talkUntil = STWorld.clock + Math.min(7, 1.4 + textLen * 0.075);
            if (node.gesture) a.gesture = node.gesture;
            else if (node.mood === 'happy' || node.mood === 'smile') a.gesture = 'wave';
            else if (node.mood === 'angry') a.gesture = 'point';
            else if (node.mood === 'sad' || node.mood === 'worry') a.gesture = 'think';
          }
          if (node.pose && nt) { if (node.pose === 'idle') nt.clearActionPose(); else nt.setActionPose(node.pose, nt.yaw); }
          if (node.propPlayer && STWorld) STWorld.setPlayerProp(node.propPlayer);
          // Camera focus when speaker changes or explicit cam given
          if (node.cam || node.shot) {
            const cs = node.cam || (typeof node.shot === 'string' ? { type: node.shot, a: sp === 'me' || sp === 'narr' || sp === 'inner' ? 'shen' : sp, b: sp === 'me' ? 'shen' : 'me' } : node.shot);
            STWorld.setShot(cs, node.camDur != null ? node.camDur : 0);
          } else if (sp !== this._lastCamSp && !node.noAutoCam) {
            let camSpec = null;
            if (sp !== 'narr' && sp !== 'inner') {
              const other = this._lastOtherChar(sp);
              if (sp === 'me' && other) camSpec = { type: 'ots', a: other, b: 'me', side: this._convSide };
              else if (other && STWorld.posOfChar(other)) camSpec = (this._altShot = !this._altShot) ? { type: 'ots', a: sp, b: other, side: this._convSide } : { type: 'mcu', a: sp, side: -this._convSide };
              else if (STWorld.posOfChar(sp) || sp === 'me') camSpec = { type: 'mcu', a: sp, side: this._convSide };
            }
            if (camSpec) STWorld.setShot(camSpec, 0);
          }
          if (sp !== 'narr' && sp !== 'inner') this._lastCamSp = sp;
          await STUI.showSay(node);
          if (tok !== this.runToken) return;
          this.sfx('click');
          id = nextOf(node);
          break;
        }

        case 'choice': {
          this.mode = 'choice';
          STUI.letterbox(true);
          const chosen = await STUI.showChoices(node);
          if (tok !== this.runToken) return;
          if (chosen.fx) this.applyFx(chosen.fx);
          if (chosen.vars) this.applyFx({ vars: chosen.vars, flags: chosen.flags, clues: chosen.clues, items: chosen.items, quiet: chosen.quietFx });
          this.S.flags['ch_last_choice_' + node._id] = chosen.text;
          id = this.resolveTo(chosen.to, nextOf(node));
          STSave.saveMain(this.S);
          break;
        }

        case 'set': {
          const fx = node.fx || { vars: node.vars, set: node.set, flags: node.flags, clues: node.clues, items: node.items, deduce: node.deduce, note: node.note };
          this.applyFx(fx);
          if (node.toast) this.toast(StNormText(node.toast), node.toastKind || 'clue');
          id = nextOf(node);
          break;
        }

        case 'if': {
          const ok = StCond(this.S, node.if || node.cond);
          id = ok ? this.resolveTo(node.to || node.then, nextAuto) : this.resolveTo(node.elseTo || node.else, nextAuto);
          break;
        }

        case 'jump': {
          id = this.resolveTo(node.to, nextAuto);
          break;
        }

        case 'scene': {
          this.mode = 'scene';
          STWorld.cancelAsync();
          STUI.hideDialogue();
          STUI.showSubtitle('');
          STUI.letterbox(true);
          await STUI.fade(true, 0.42);
          if (tok !== this.runToken) return;
          this.resetPropsAndActorsSoft();
          StApplySceneEnv(this, node);
          if (node.kit) STWorld.buildPropKit(node.kit, node.kitAt || node.playerAt || node.camAt || 'gate');
          if (node.playerAt) STWorld.placePlayer(node.playerAt, node.playerPose || 'idle', node.playerProp || 'none', { firstPerson: node.playerFirst });
          else STWorld.holdPlayerStill();
          if (node.cast) STWorld.spawnCast(node.cast);
          else STWorld.clearCast();
          if (node.obj) { this.S.objText = StNormText(node.obj); }
          if (node.eraLabel) this.S.eraLabel = node.eraLabel;
          this.S.era = node.era || this.S.era || 2026;
          const camSpec = node.cam || { type: 'wide', at: node.camAt || node.playerAt || 'gate', offset: node.camOffset || [6.5, 4.2, 9.5], fov: node.fov || 50 };
          await STWorld.setShot(camSpec, 0, 'inout');
          await STUI.fade(false, 0.5);
          if (tok !== this.runToken) return;
          if (node.subtitle) { STUI.showSubtitle(node.subtitle); }
          STSave.saveMain(this.S);
          id = nextOf(node);
          break;
        }

        case 'stage': {
          this.mode = 'cutscene';
          STUI.letterbox(node.letterbox !== false);
          if (node.clearProps) STWorld.clearProps();
          if (node.kit) STWorld.buildPropKit(node.kit, node.kitAt || node.playerAt || 'gate');
          if (node.playerAt) {
            STWorld.placePlayer(node.playerAt, node.playerPose || 'idle', node.playerProp !== undefined ? node.playerProp : 'none');
          }
          if (node.cast) STWorld.placeActors(node.cast, !!node.hideOthers);
          if (node.posePlayer && nt) { if (node.posePlayer === 'idle') nt.clearActionPose(); else nt.setActionPose(node.posePlayer, nt.yaw); }
          if (node.propPlayer !== undefined) STWorld.setPlayerProp(node.propPlayer);
          if (node.walk) { for (const k of Object.keys(node.walk)) STWorld.walkActor(k, node.walk[k], (node.walkSpeed || {})[k] || 1.7); }
          if (node.cam) STWorld.setShot(node.cam, node.camDur != null ? node.camDur : 1.0);
          if (node.subtitle !== undefined) STUI.showSubtitle(node.subtitle);
          if (node.waitWalk) {
            const t0 = performance.now();
            while (STWorld.anyWalking() && tok === this.runToken && performance.now() - t0 < 14000) await this.waitSec(0.1, false);
          }
          if (node.hold) await this.waitSec(node.hold, node.skippable !== false);
          if (tok !== this.runToken) return;
          id = nextOf(node);
          break;
        }

        case 'shot': {
          this.mode = 'shotMode';
          STUI.hideDialogue();
          if (node.letterbox !== false) STUI.letterbox(true);
          if (node.text) STUI.showSubtitle(node.text); else STUI.showSubtitle('');
          await STWorld.setShot(node.cam || node.pos || { type: 'wide', at: node.at || 'gate' }, node.dur != null ? node.dur : 2.0, node.ease || 'inout');
          if (node.hold) await this.waitSec(node.hold, true);
          if (tok !== this.runToken) return;
          if (!node.keepSub) STUI.showSubtitle('');
          id = nextOf(node);
          break;
        }

        case 'title': {
          this.mode = 'chapterCard';
          STUI.letterbox(false);
          STUI.showSubtitle('');
          const chM = ST_CHAPTERS_META[node._ch] || {};
          await STUI.playChapterCard({ num: node.num || chM.num || '', title: node.title || chM.title || '', eraLabel: node.eraLabel || this.S.eraLabel || '', sub: node.sub || chM.sub || '', hold: node.hold || 4.0 });
          if (tok !== this.runToken) return;
          id = nextOf(node);
          break;
        }

        case 'cg': {
          this.mode = 'cg';
          STUI.letterbox(false);
          await STUI.showCG(node.cg, node.text || node.cap, node);
          if (tok !== this.runToken) return;
          id = nextOf(node);
          break;
        }

        case 'letter': {
          this.mode = 'letter';
          STUI.letterbox(false);
          STUI.hideDialogue();
          await new Promise(res => STPlay.showLetter(node, res));
          if (tok !== this.runToken) return;
          if (node.fx) this.applyFx(node.fx);
          id = nextOf(node);
          break;
        }

        case 'obj': {
          if (node.text) this.S.objText = StNormText(node.text);
          id = nextOf(node);
          break;
        }

        case 'goto': {
          this.mode = 'goto';
          STUI.hideDialogue();
          STUI.letterbox(false);
          if (node.text) this.S.objText = StNormText(node.text);
          if (node.obj) this.S.objText = StNormText(node.obj);
          this.currentSaveNode = id;
          STSave.saveMain(this.S);
          await new Promise(res => STPlay.startGoto(node, res));
          if (tok !== this.runToken) return;
          STWorld.holdPlayerStill();
          STUI.letterbox(true);
          STSave.saveMain(this.S);
          id = nextOf(node);
          break;
        }

        case 'investigate': {
          this.mode = 'investigate';
          STUI.hideDialogue();
          STUI.letterbox(false);
          if (node.obj || node.brief) this.S.objText = StNormText(node.obj || node.brief);
          this.currentSaveNode = id;
          STSave.saveMain(this.S);
          await new Promise(res => STPlay.startInvestigate(node, res));
          if (tok !== this.runToken) return;
          if (node.fx) this.applyFx(node.fx);
          STWorld.holdPlayerStill();
          STUI.letterbox(true);
          STSave.saveMain(this.S);
          id = nextOf(node);
          break;
        }

        case 'deduce': {
          this.mode = 'deduce';
          STUI.letterbox(false);
          STUI.hideDialogue();
          if (node.grantClue) this.grantClue(node.grantClue);
          this.currentSaveNode = id;
          STSave.saveMain(this.S);
          await new Promise(res => STPlay.startDeduce(node, res));
          if (tok !== this.runToken) return;
          if (node.fx) this.applyFx(node.fx);
          STUI.letterbox(true);
          id = nextOf(node);
          break;
        }

        case 'ak': {
          this.mode = 'ak';
          STUI.hideDialogue();
          this.currentSaveNode = id;
          STSave.saveMain(this.S);
          const res = await new Promise(r => STPlay.runAK(node, r));
          if (tok !== this.runToken) return;
          STWorld.holdPlayerStill();
          if (res.ok) {
            if (node.passFx) this.applyFx(node.passFx);
            if (node.passClue) this.grantClue(node.passClue);
          } else {
            if (node.failFx) this.applyFx(node.failFx);
            if (node.failClue) this.grantClue(node.failClue);
          }
          const nx = res.ok ? this.resolveTo(node.onPass, nextOf(node)) : this.resolveTo(node.onFail, nextOf(node));
          id = nx;
          break;
        }

        case 'stealth': {
          this.mode = 'stealth';
          STUI.hideDialogue();
          STUI.letterbox(false);
          this.currentSaveNode = id;
          STSave.saveMain(this.S);
          const res = await new Promise(r => STStealth.start(node, r));
          if (tok !== this.runToken) return;
          STWorld.holdPlayerStill();
          if (res.win) {
            this.applyFx(node.fx || { clues: [] });
            if (node.passClue) this.grantClue(node.passClue);
            if (res.ghost) {
              this.toast('幽灵行动达成：全程未触发警报、未惊动守卫！', 'clue', 3800);
              if (node.ghostFx) this.applyFx(node.ghostFx);
              if (node.ghostClue) this.grantClue(node.ghostClue);
            }
            STSave.saveMain(this.S);
            id = this.resolveTo(node.onWin || node.next, nextAuto);
          } else {
            // route alt
            id = this.resolveTo(node.altNext, nextAuto);
          }
          STUI.letterbox(true);
          break;
        }

        case 'ending': {
          STSave.markEnding(node.endingId || node.id, node.cg);
          this.S.endingId = node.endingId || node.id;
          this.toast('解锁结局：' + (node.label || node.title || '新结局'), 'bond', 4200);
          STSave.saveMain(this.S);
          id = nextOf(node);
          break;
        }

        case 'credits': {
          this.mode = 'credits';
          STUI.letterbox(false);
          STUI.hideDialogue();
          await new Promise(res => {
            STUI.playCredits(node.lines || ST_DEFAULT_CREDITS, res);
          });
          if (tok !== this.runToken) return;
          STSave.saveMain(this.S);
          this.backToStoryTitle(false);
          return;
        }

        case 'end': {
          await this.handleChapterEnd(node._ch || this.S.chapter, tok, node);
          return;
        }

        default:
          console.warn('[ST] unknown node type', t, id);
          id = nextOf(node);
      }
    }
  },

  _lastOtherChar(sp) {
    // find most recent other visible actor on stage
    let best = null;
    for (const [id, a] of STWorld.actors) {
      if (id !== sp && a.holder.visible) { best = id; if (id === 'shen') return id; }
    }
    if (!best && nt) return 'me';
    return best;
  },

  resetPropsAndActorsSoft() {
    STPlay.hideExploreHud();
    STWorld.clearMarkers();
    STWorld.clearProps();
    STWorld.clearCast();
    STUI.clearPortraits();
    STUI.showSubtitle('');
    this._lastCamSp = null;
    this._convSide = 1; this._altShot = false;
  },

  async handleChapterEnd(chId, tok, node) {
    if (tok !== this.runToken) return;
    this.mode = 'summary';
    STWorld.holdPlayerStill();
    STUI.hideDialogue();
    STUI.letterbox(false);
    STPlay.hideExploreHud();
    STSave.markChapterDone(chId);
    const idx = ST_CHAPTER_LIST.findIndex(c => c.id === chId);
    const nextMeta = idx >= 0 ? (ST_CHAPTER_LIST.slice(idx + 1).find(c => !c.isExtra) || null) : null;
    const nextFirstId = nextMeta ? ((ST_CHAPTERS_META[nextMeta.id] && ST_CHAPTERS_META[nextMeta.id]._firstId) || nextMeta._firstId || null) : null;
    const S = this.S;

    if (nextMeta && nextFirstId) {
      S.chapter = nextMeta.id;
      if (!S.snap[nextMeta.id]) S.snap[nextMeta.id] = STSave.snapshotState(S);
      STSave.markChapterReached(nextMeta.id);
      S.node = nextFirstId;
      this.currentSaveNode = S.node;
      STSave.saveMain(S);
      const chEndSummary = (node && node.summary) || (ST_CHAPTERS_META[chId] && ST_CHAPTERS_META[chId].summary) || '故事仍在继续。';
      STUI.showChapterSummary({ title: (ST_CHAPTERS_META[chId] && ST_CHAPTERS_META[chId].num + ' · ' + ST_CHAPTERS_META[chId].title) || chId, text: chEndSummary, nextLabel: '继续 · ' + nextMeta.num + '《' + nextMeta.title + '》' },
        () => {
          S._chStartClueCount = S.clues.length; S._chStartSec = S.playSec;
          STSave.saveMain(S);
          this.execById(nextFirstId);
        },
        (where) => {
          if (where === 'chapters') { this.backToStoryTitle(true); setTimeout(() => STUI.openChapterSelect(), 60); }
          else this.backToStoryTitle(true);
        });
    } else {
      S.flags.releaseComplete = true;
      S.node = '@chEnd:' + chId;
      this.currentSaveNode = S.node;
      STSave.saveMain(S);
      const baseTxt = (node && node.summary) || (ST_CHAPTERS_META[chId] && ST_CHAPTERS_META[chId].summary) || '本幕到此结束。';
      const moreNote = '　【版本进度】你已通关当前开放的主线篇章；后续篇章将按批次在 GitHub Pages 持续上线，存档与结局画廊会自动延续。也可点击「章节选择」重玩已解锁章节，体验不同线索收集与抉择分支。';
      STUI.showChapterSummary({ title: (ST_CHAPTERS_META[chId] && ST_CHAPTERS_META[chId].num + ' · ' + ST_CHAPTERS_META[chId].title) || chId, text: baseTxt + moreNote, nextLabel: '' },
        null,
        (where) => {
          if (where === 'chapters') { this.backToStoryTitle(true); setTimeout(() => STUI.openChapterSelect(), 60); }
          else this.backToStoryTitle(true);
        });
    }
  },

  _chapSkipDispatch() {},

  // Allow skip of chapter card / CG / shot hold via advanceInput extension
  _wrapSkippables() {}

};

const __strOrigAdvanceInput = STR.advanceInput.bind(STR);
STR.advanceInput = function (src) {
  if (this.active && !this.modalOpen) {
    if (src !== 'key' || this.inputCooldown <= 0) {
      if (this.mode === 'shotMode') { this.flushWaiters(); return; }
      if (this.mode === 'chapterCard') { if (STUI._chapSkip) STUI._chapSkip(); return; }
      if (this.mode === 'cg') { if (STUI._cgSkip) STUI._cgSkip(); return; }
    } else if (this.mode === 'shotMode' || this.mode === 'chapterCard' || this.mode === 'cg') return;
  }
  return __strOrigAdvanceInput(src);
};

function StApplySceneEnv(R, node) {
  STWorld.applyEnv({ era: node.era || 2026, clock: node.clock || 'noon', weather: node.weather || 'clear', season: node.season || (node.era === 1949 ? '冬' : '秋'), tint: node.tint, month: node.month, day: node.day, torch: node.torch });
}

const ST_DEFAULT_CREDITS = [
  { t: '明心知往 · 力行求至', big: true },
  { t: '实验园 · 七十七年回响', head: true },
  { t: '纪念辽宁省实验中学 1949 建校以来每一位守护者' },
  { t: '方向感来自内心，答案写在行动里。' }
];

/* ---------------- 脚本引用完整性自检 ---------------- */
STR.validateScripts = function () {
  const all = this._allNodes;
  const bad = [];
  const checkRef = (from, ref, kind) => {
    if (ref == null || typeof ref === 'function') return;
    if (typeof ref !== 'string') { bad.push({ from, kind, ref: String(ref) }); return; }
    if (ref.indexOf('@chEnd:') === 0) { const cid = ref.slice(7); if (!ST_CHAPTERS_META[cid]) bad.push({ from, kind, ref }); return; }
    if (!all[ref]) bad.push({ from, kind, ref });
  };
  Object.keys(all).forEach(id => {
    const n = all[id];
    if (n.next != null && typeof n.next !== 'function') checkRef(id, n.next, 'next');
    if (n.onPass) checkRef(id, n.onPass, 'onPass');
    if (n.onFail) checkRef(id, n.onFail, 'onFail');
    if (n.altNext) checkRef(id, n.altNext, 'altNext');
    if (n.to != null && typeof n.to !== 'function') checkRef(id, n.to, 'to');
    if (n.elseTo) checkRef(id, n.elseTo, 'elseTo');
    if (Array.isArray(n.opts)) n.opts.forEach((o, i) => { if (o.to != null) checkRef(id, o.to, 'opt[' + i + '].to'); });
    // Say text must be non-empty
    if ((n.type || 'say') === 'say' && !String(n.text || '').trim()) bad.push({ from: id, kind: 'empty_say' });
  });
  return { totalNodes: Object.keys(all).length, chapters: ST_CHAPTER_LIST.length, badRefs: bad };
};

/* ---------------- 剧情模式内调试/自动化测试接口（?debug 下开放） ---------------- */
if (typeof Ix !== 'undefined' && Ix) {
  window.__st = {
    STR, STWorld, STUI, STSave, STStealth, STPlay, ST_CLUES, ST_ITEMS, ST_CHARS, ST_ASSETS, ST_CHAPTERS_META, ST_CHAPTER_LIST,
    validate: () => STR.validateScripts(),
    state: () => STR.S ? { mode: STR.mode, node: STR.S.node, chapter: STR.S.chapter, vars: Object.assign({}, STR.S.vars), clues: STR.S.clues.slice(), flags: Object.assign({}, STR.S.flags), modalOpen: STR.modalOpen, runToken: STR.runToken } : { mode: STR.mode, active: STR.active },
    skipType: () => { if (STUI.dlg && STUI.dlg.typing) STUI.finishTyping(); else STR.advanceInput('click'); },
    advance: () => { STR.advanceInput('click'); },
    choose: i => { if (STUI._choiceActive) STUI._choiceActive.pickByNumber(i + 1); },
    jump: id => { STR.runToken++; STR.execById(id); },
    enter: () => STR.enter(),
    newGame: n => STR.newGame(n || '测试生')
  };
}


