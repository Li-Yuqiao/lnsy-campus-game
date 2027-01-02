/* ======================= 剧情 UI：标题、立绘对话、分支、手记、画廊、存读档 ======================= */
const STUI = {
  built: false,
  root: null,
  modals: [],
  dlg: null,
  slots: { left: null, right: null }, // {id, mood, asset}
  autoMode: false,
  skipMode: false,
  hiddenBox: false,
  onToolCb: null,

  build() {
    if (this.built && document.getElementById('st-layer')) return;
    this.built = true;
    if (!document.getElementById('st-style')) {
      const st = document.createElement('style');
      st.id = 'st-style'; st.textContent = STORY_CSS;
      document.head.appendChild(st);
    }
    let root = document.getElementById('st-layer');
    if (root) root.remove();
    root = document.createElement('div');
    root.id = 'st-layer';
    root.className = 'letterbox';
    root.innerHTML = `
      <div class="st-era-overlay"></div>
      <div class="st-grain"></div>
      <div class="st-letterbox top"></div>
      <div class="st-letterbox bottom"></div>
      <div class="st-stage-portraits" id="st-portraits">
        <div class="st-portrait p-left" id="st-port-l" hidden></div>
        <div class="st-portrait p-right" id="st-port-r" hidden></div>
      </div>
      <div class="st-world-markers" id="st-world-markers"></div>
      <div class="st-subtitle-bar" id="st-subtitle"></div>
      <div class="st-dlg-wrap" id="st-dlg-wrap" hidden>
        <div class="st-nameplate" id="st-nameplate"><span class="nm" id="st-nm"></span><span class="rl" id="st-rl"></span></div>
        <div class="st-dlg-box" id="st-dlg-box">
          <div class="st-dlg-text st-serif" id="st-dlg-text"></div>
          <div class="st-dlg-foot">
            <span id="st-dlg-hint">点击对话框或按 空格 / Enter 继续 · C 对话历史 · J 手记档案</span>
            <div class="st-dlg-tools">
              <button class="st-tool-btn" type="button" data-dlg-tool="backlog">历史 C</button>
              <button class="st-tool-btn" type="button" id="st-btn-auto" data-dlg-tool="auto">自动</button>
              <button class="st-tool-btn" type="button" id="st-btn-skip" data-dlg-tool="skip">快进</button>
              <button class="st-tool-btn" type="button" id="st-btn-hide" data-dlg-tool="hide">藏框</button>
              <button class="st-tool-btn" type="button" data-dlg-tool="menu">菜单 Esc</button>
            </div>
          </div>
          <div class="st-next-ind" id="st-next-ind" style="position:absolute;right:22px;bottom:44px;font-size:15px" hidden>▼</div>
        </div>
      </div>
      <div class="st-choices" id="st-choices" style="max-height:56vh;overflow-y:auto" hidden></div>
      <div class="st-chap-card" id="st-chap-card" hidden></div>
      <div class="st-cg-view" id="st-cg-view" hidden><div class="st-cg-img" id="st-cg-img"></div><div class="st-cg-cap"><div class="cap-txt" id="st-cg-cap-txt"></div><button class="st-btn primary" id="st-cg-next" type="button">继续 →</button></div></div>
      <div class="st-title-screen" id="st-title-screen" hidden></div>
      <div class="st-credits-roll" id="st-credits" hidden><div class="st-credits-inner" id="st-credits-inner"></div></div>
      <div class="st-toasts" id="st-toasts"></div>
      <div id="st-modals"></div>
      <div class="st-fade" id="st-fade"></div>
    `;
    document.body.appendChild(root);
    this.root = root;
    root.querySelector('#st-dlg-box').addEventListener('click', ev => {
      ev.stopPropagation();
      if (ev.target.closest('[data-dlg-tool]')) return;
      if (STR) STR.advanceInput('click');
    });
    root.addEventListener('click', ev => {
      if (ev.target.closest('button, .st-modal-mask, #st-dlg-box, #st-choices, .st-letter-paper, #st-title-screen')) return;
      if (STR && STR.mode !== 'title') STR.advanceInput('click');
    });
    root.querySelectorAll('[data-dlg-tool]').forEach(b => {
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        const k = b.getAttribute('data-dlg-tool');
        if (k === 'backlog') this.openBacklog();
        else if (k === 'menu') this.openPauseMenu();
        else if (k === 'auto') { this.autoMode = !this.autoMode; if (!this.autoMode && this.dlg && !this.dlg.typing) this.dlg.autoLeft = null; b.classList.toggle('on', this.autoMode); }
        else if (k === 'skip') { this.skipMode = !this.skipMode; b.classList.toggle('on', this.skipMode); }
        else if (k === 'hide') {
          this.hiddenBox = !this.hiddenBox;
          const box = root.querySelector('#st-dlg-box'), np = root.querySelector('#st-nameplate');
          box.style.display = this.hiddenBox ? 'none' : ''; np.style.visibility = this.hiddenBox ? 'hidden' : '';
          b.textContent = this.hiddenBox ? '显框' : '藏框';
        }
      });
    });
  },

  destroy() {
    this.closeAllModals();
    this.dlg = null;
    if (this.root && this.root.parentNode) this.root.parentNode.removeChild(this.root);
    this.root = null; this.built = false;
  },

  letterbox(on) {
    if (this.root) this.root.classList.toggle('letterbox', !!on);
  },

  fade(on, dur) {
    const f = document.getElementById('st-fade');
    if (!f) return Promise.resolve();
    f.style.transitionDuration = (dur != null ? dur : 0.55) + 's';
    f.classList.toggle('on', !!on);
    return new Promise(r => setTimeout(r, (dur != null ? dur : 0.55) * 1000));
  },

  toast(msg, kind, ms) {
    const box = document.getElementById('st-toasts');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'st-toast' + (kind ? ' ' + kind : '');
    el.textContent = msg;
    box.appendChild(el);
    while (box.children.length > 4) box.removeChild(box.firstChild);
    setTimeout(() => { el.style.transition = 'opacity .35s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 380); }, ms || 2600);
  },

  /* ---------------- 立绘与对话 ---------------- */
  clearPortraits() {
    this.slots.left = null; this.slots.right = null;
    ['#st-port-l', '#st-port-r'].forEach(s => { const el = this.root && this.root.querySelector(s); if (el) { el.hidden = true; el.style.backgroundImage = ''; } });
  },

  updatePortraitStage(node) {
    const sp = node.sp || 'narr';
    const narrLike = sp === 'narr' || sp === 'inner' || !ST_CHARS[sp] || sp === 'me';
    const lEl = document.getElementById('st-port-l'), rEl = document.getElementById('st-port-r');
    if (!lEl || !rEl) return;

    if (node.clearCast !== false && node.sceneStart) { this.slots.left = null; this.slots.right = null; }

    // explicit portrait side control (left/right: null clears that side)
    if ('left' in node) this.slots.left = node.left ? { id: node.left, mood: node.leftMood || (sp === node.left || narrLike ? (node.mood || 'normal') : 'normal') } : null;
    if ('right' in node) this.slots.right = node.right ? { id: node.right, mood: node.rightMood || (sp === node.right || narrLike ? (node.mood || 'normal') : 'normal') } : null;

    if (!narrLike) {
      const inL = this.slots.left && this.slots.left.id === sp, inR = this.slots.right && this.slots.right.id === sp;
      if (inL) this.slots.left.mood = node.mood || 'normal';
      else if (inR) this.slots.right.mood = node.mood || 'normal';
      else {
        const hasLUrl = this.slots.left && StPortraitUrl(this.slots.left.id, this.slots.left.mood);
        const hasRUrl = this.slots.right && StPortraitUrl(this.slots.right.id, this.slots.right.mood);
        const selfUrl = StPortraitUrl(sp, node.mood || 'normal');
        if (selfUrl) {
          if (!this.slots.left || !hasLUrl) this.slots.left = { id: sp, mood: node.mood || 'normal' };
          else if (!this.slots.right || !hasRUrl) this.slots.right = { id: sp, mood: node.mood || 'normal' };
          else {
            // both occupied with other characters: replace the one not active for longest (replace right)
            this.slots.right = { id: sp, mood: node.mood || 'normal' };
          }
        }
      }
    }

    const renderSlot = (slot, el, posClass) => {
      if (!slot || !slot.id) { el.hidden = true; return; }
      const url = StPortraitUrl(slot.id, slot.mood);
      const ch = ST_CHARS[slot.id] || {};
      if (!url) { el.hidden = true; return; }
      el.hidden = false;
      el.style.left = ''; el.style.right = '';
      el.className = 'st-portrait ' + posClass + (slot.id === sp ? ' active' : ' dim');
      el.style.backgroundImage = `url("${url}")`;
      if (slot.id === sp && this._lastBumpNode !== node) {
        el.classList.remove('bump', 'hurt-anim');
        void el.offsetWidth;
        el.classList.add(node.fxAnim === 'shake' ? 'hurt-anim' : 'bump');
      }
    };

    const lHas = !!(this.slots.left && StPortraitUrl(this.slots.left.id, this.slots.left.mood));
    const rHas = !!(this.slots.right && StPortraitUrl(this.slots.right.id, this.slots.right.mood));
    if (lHas && rHas) {
      renderSlot(this.slots.left, lEl, 'p-left');
      renderSlot(this.slots.right, rEl, 'p-right');
    } else if (lHas) {
      renderSlot(this.slots.left, lEl, 'solo');
      rEl.hidden = true;
    } else if (rHas) {
      renderSlot(this.slots.right, rEl, 'solo');
      lEl.hidden = true;
    } else {
      lEl.hidden = true; rEl.hidden = true;
    }
  },

  showSay(node) {
    this.build();
    this.letterbox(true);
    document.getElementById('st-dlg-wrap').hidden = false;
    document.getElementById('st-choices').hidden = true;
    this.hiddenBox = false;
    const box = document.getElementById('st-dlg-box'), np = document.getElementById('st-nameplate');
    box.style.display = ''; np.style.visibility = '';
    this.updatePortraitStage(node);

    const sp = node.sp || 'narr';
    const ch = StCharDef(sp);
    const nmEl = document.getElementById('st-nm'), rlEl = document.getElementById('st-rl');
    nmEl.textContent = StNormText(ch.name || '');
    rlEl.textContent = ch.role || '';
    np.classList.toggle('inner', sp === 'inner');
    nmEl.style.color = ch.color ? (sp === 'narr' || sp === 'inner' ? '' : ch.color) : '';
    if (sp !== 'narr' && sp !== 'inner') nmEl.style.color = '#f4dfab'; // warm gold name on dark plate

    const full = StNormText(node.text || '');
    const isNarr = sp === 'narr', isInner = sp === 'inner';
    box.classList.toggle('narr-mode', isNarr);
    box.classList.toggle('inner-mode', isInner);
    document.getElementById('st-next-ind').hidden = true;

    const isRead = !!(window.__stState && window.__stState.read.includes(node._id));
    const skipThis = this.skipMode && (isRead || STSave.meta.settings.assist && node.skippableRead);
    if (isNarr || isInner) {
      // push backlog on show so history always complete even if skipped
    }
    if (window.__stState) {
      const S = window.__stState;
      S.backlog.push({ sp: nmEl.textContent || (isNarr ? '旁白' : ''), text: full, inner: isInner, narr: isNarr });
      if (S.backlog.length > 90) S.backlog.shift();
      if (!S.read.includes(node._id) && node._id) S.read.push(node._id);
    }

    return new Promise(resolve => {
      this.dlg = { text: full, shown: 0, typing: true, resolve, token: STR.runToken, autoLeft: null, node, doneAt: 0 };
      document.getElementById('st-dlg-text').textContent = skipThis ? full : '';
      if (skipThis) this.finishTyping();
      this.updateHintText();
    });
  },

  updateHintText() {
    const h = document.getElementById('st-dlg-hint');
    if (!h) return;
    h.textContent = this.autoMode ? '自动播放中（点击或空格可推进）' : (this.skipMode ? '快进已读模式（点击任意处关闭快进）' : '点击或 空格 / Enter 继续 · C 历史 · J 手记');
  },

  finishTyping() {
    if (!this.dlg || !this.dlg.typing) return;
    this.dlg.typing = false;
    this.dlg.shown = this.dlg.text.length;
    const t = document.getElementById('st-dlg-text'); if (t) t.textContent = this.dlg.text;
    const ni = document.getElementById('st-next-ind'); if (ni) ni.hidden = false;
    if (this.autoMode) this.dlg.autoLeft = STSave.meta.settings.autoSec + this.dlg.text.length * 0.025;
  },

  advanceDialogue() {
    if (!this.dlg) return false;
    if (this.dlg.typing) { this.finishTyping(); return true; }
    const d = this.dlg;
    this.dlg = null;
    const ni = document.getElementById('st-next-ind'); if (ni) ni.hidden = true;
    d.resolve && d.resolve();
    return true;
  },

  tickDialogue(dt) {
    if (!this.dlg) return;
    if (STR && (STR.modalOpen || STR.mode === 'pause' || STR.mode === 'title')) return;
    const d = this.dlg;
    const t = document.getElementById('st-dlg-text');
    if (d.typing) {
      d.shown += dt * (STSave.meta.settings.textSpeed || 40);
      if (d.shown >= d.text.length) this.finishTyping();
      else if (t) t.textContent = d.text.slice(0, Math.floor(d.shown));
    } else {
      const skipThis = this.skipMode && (!d.node || !d.node.slowSkip);
      if (this.autoMode || skipThis) {
        if (d.autoLeft == null) d.autoLeft = skipThis ? 0.14 : (STSave.meta.settings.autoSec + d.text.length * 0.025);
        d.autoLeft -= dt;
        if (d.autoLeft <= 0) { this.skipMode = skipThis ? false : this.skipMode; const sb = document.getElementById('st-btn-skip'); if (sb) sb.classList.remove('on'); this.advanceDialogue(); }
      }
    }
  },

  hideDialogue() {
    this.dlg = null;
    const w = document.getElementById('st-dlg-wrap'); if (w) w.hidden = true;
    const c = document.getElementById('st-choices'); if (c) { c.hidden = true; c.innerHTML = ''; }
    this.clearPortraits();
  },

  /* ---------------- 分支选项 ---------------- */
  showChoices(node) {
    this.build();
    const chBox = document.getElementById('st-choices');
    chBox.innerHTML = '';
    chBox.hidden = false;
    this.dlg = null;
    const ni = document.getElementById('st-next-ind'); if (ni) ni.hidden = true;

    const S = STR.S;
    const list = (node.opts || []).map((o, idx) => ({ o, idx })).filter(x => !(x.o.hideNeed && !StCond(S, x.o.need)));
    if (node.prompt) {
      document.getElementById('st-dlg-wrap').hidden = false;
      document.getElementById('st-dlg-text').textContent = StNormText(node.prompt);
      document.getElementById('st-nm').textContent = node.promptName || '抉择';
      document.getElementById('st-rl').textContent = '你的选择将被记住';
    }
    const promptDiv = document.createElement('div');
    promptDiv.className = 'st-choice-prompt';
    promptDiv.textContent = node.eyebrow || '做出你的选择';
    chBox.appendChild(promptDiv);

    return new Promise(resolve => {
      const pickOpt = entry => {
        if (entry.locked) { STR.toast(entry.lockReason || '条件尚未满足', '', 2200); return; }
        chBox.hidden = true; chBox.innerHTML = '';
        this._choiceActive = null;
        this.sfx('click');
        resolve(entry.o);
      };
      this._choiceActive = { pickByNumber: (num) => {
        const entries = this._choiceActive.list;
        if (entries && entries[num - 1]) pickOpt(entries[num - 1]);
      } };

      list.forEach((entry, i) => {
        const o = entry.o;
        const ok = StCond(S, o.need);
        entry.locked = !ok;
        entry.lockReason = o.lockText || (o.needText ? ('需要：' + o.needText) : '条件未满足');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'st-opt' + (!ok ? ' locked' : '');
        b.setAttribute('data-st-choice', String(i));
        const tagHtml = o.tag ? `<span class="st-opt-tag ${o.tagKind || ''}">${StEsc(o.tag)}</span>` : (ok && o.need ? (o.showNeedTag ? `<span class="st-opt-tag">${StEsc(o.needText || '条件达成')}</span>` : '') : '');
        b.innerHTML = `<span class="st-keycap">${i + 1}</span><span class="st-opt-body">${StEsc(StNormText(o.text))}${tagHtml}${!ok ? `<div style="font-size:11px;color:#c99c94;margin-top:3px">🔒 ${StEsc(entry.lockReason)}</div>` : ''}</div>`;
        b.addEventListener('click', ev => { ev.stopPropagation(); pickOpt(entry); });
        chBox.appendChild(b);
      });
      this._choiceActive.list = list;
    });
  },

  sfx(n) { try { Je && Je.sfx && Je.sfx(n); } catch (e) {} },

  /* ---------------- 章节卡 / CG / 字幕 ---------------- */
  playChapterCard(info) {
    const el = document.getElementById('st-chap-card');
    if (!el) return Promise.resolve();
    document.getElementById('st-dlg-wrap').hidden = true;
    document.getElementById('st-choices').hidden = true;
    this.clearPortraits();
    el.innerHTML = `
      <div class="cc-era">${StEsc(info.eraLabel || info.era || '')}</div>
      <div class="cc-num">${StEsc(info.num || '')}</div>
      <div class="cc-title">${StEsc(info.title || '')}</div>
      <div class="cc-rule"></div>
      <div class="cc-sub">${StEsc(StNormText(info.sub || ''))}</div>
    `;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('on'));
    this.sfx('bell');
    return new Promise(resolve => {
      const tok = STR.runToken;
      let finished = false;
      const fin = () => {
        if (finished) return;
        finished = true;
        el.classList.remove('on');
        setTimeout(() => { if (!el.classList.contains('on')) el.hidden = true; }, 650);
        this._chapSkip = null;
        resolve();
      };
      this._chapSkip = fin;
      const holdMs = (info.hold || 4.2) * 1000;
      setTimeout(() => { if (tok === STR.runToken) fin(); }, holdMs);
    });
  },

  showSubtitle(text) {
    const s = document.getElementById('st-subtitle');
    if (!s) return;
    if (!text) { s.classList.remove('on'); s.textContent = ''; return; }
    s.textContent = StNormText(text);
    s.classList.add('on');
  },

  showCG(cgId, caption, opts) {
    const url = ST_ASSETS[cgId];
    if (!url) return Promise.resolve();
    STSave.unlockGallery(cgId);
    const view = document.getElementById('st-cg-view'), img = document.getElementById('st-cg-img');
    document.getElementById('st-dlg-wrap').hidden = true;
    document.getElementById('st-choices').hidden = true;
    this.clearPortraits();
    view.hidden = false;
    img.style.backgroundImage = `url("${url}")`;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    document.getElementById('st-cg-cap-txt').textContent = StNormText(caption || '');
    this.sfx('shutter');
    return new Promise(resolve => {
      let finFlag = false;
      const fin = () => {
        if (finFlag) return;
        finFlag = true;
        view.hidden = true;
        this._cgSkip = null;
        resolve();
      };
      this._cgSkip = fin;
      const b = document.getElementById('st-cg-next');
      const handler = ev => { ev.stopPropagation(); fin(); };
      b.onclick = handler;
      view.onclick = ev => { if (!ev.target.closest('button')) handler(ev); };
    });
  },

  hideCG() { const v = document.getElementById('st-cg-view'); if (v) v.hidden = true; this._cgSkip = null; },

  /* ---------------- 主标题界面 ---------------- */
  showTitle() {
    this.build();
    this.hideDialogue();
    this.hideCG();
    this.showSubtitle('');
    document.getElementById('st-letterbox-hide')?.remove();
    this.letterbox(false);
    this.setTintSafe('cold');
    const el = document.getElementById('st-title-screen');
    el.hidden = false;
    const meta = STSave.meta;
    const auto = STSave.loadMain();
    const hasSave = !!(auto && auto.node);
    const openMainCount = (window.ST_CHAPTER_LIST || []).filter(c => meta.chapterReached.includes(c.id) || c.alwaysOpen).length;
    const totalPlanned = 12; // 序章 + 10章 + 尾声
    const doneEndings = meta.endings.length;

    const infoTxt = hasSave ? `${StEsc(auto.eraLabel || (auto.era + '年'))} · ${StEsc(ST_CHAPTERS_META[auto.chapter] ? ST_CHAPTERS_META[auto.chapter].title : auto.chapter)}` : '';
    el.innerHTML = `
      <div class="st-title-main">
        <div class="st-title-eyebrow">LNSYZX · STORY MODE · 1949 — 2027</div>
        <h1 class="st-title-h1 st-serif">明心知往</h1>
        <div class="st-title-h2">实验园 · 七十七年回响</div>
        <p class="st-title-lede">
          一封 1949 年未寄出的信，一枚刻着暗号的铜校徽。<br>
          从黄河南大街 89 号的雨夜出发，在现实群像与建校年代之间来回聆听——<br>
          有些真相被雪埋了七十七年，只等一个愿意推开门的后来人。
        </p>
        <div class="st-title-menu">
          <button class="st-tm-btn primary" type="button" data-tm="continue" ${hasSave ? '' : 'disabled'}>
            <span>继续剧情</span><small>${infoTxt || '暂无自动存档'}</small>
          </button>
          <button class="st-tm-btn" type="button" data-tm="new"><span>新的开始</span><small>序章 · 雨夜来信</small></button>
          <button class="st-tm-btn" type="button" data-tm="chapters"><span>章节选择</span><small>已开放 ${Math.min(totalPlanned, Math.max(openMainCount, ST_CHAPTER_LIST.length))} / 12 幕</small></button>
          <button class="st-tm-btn" type="button" data-tm="load"><span>读取存档</span><small>自动 + 3 个存档位</small></button>
          <button class="st-tm-btn" type="button" data-tm="gallery"><span>结局与 CG 画廊</span><small>结局 ${doneEndings} / 4 · CG ${meta.gallery.length}</small></button>
          <button class="st-tm-btn" type="button" data-tm="archive"><span>人物档案</span><small>角色小传与关系</small></button>
          <button class="st-tm-btn" type="button" data-tm="settings"><span>设置与辅助</span><small>文字速度 / 辅助模式</small></button>
          <button class="st-tm-btn" type="button" data-tm="exit"><span>返回自由漫游</span><small>回到校园主菜单（主存档零改动）</small></button>
        </div>
      </div>
      <div class="st-title-foot">
        <div>
          剧情模式拥有完全独立的本地存档，不读取也不写入自由漫游存档。<br>
          已开放篇章：${ST_CHAPTER_LIST.map(c => StEsc(c.short || c.title)).join(' · ')}${ST_CHAPTER_LIST.length < totalPlanned ? `（主线共 12 幕，后续批次持续上线）` : '（全主线与番外已完整开放）'}
        </div>
        <div class="st-seal-stamp st-serif"><span>明心</span><span>知往</span></div>
      </div>
    `;
    el.querySelectorAll('[data-tm]').forEach(b => {
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        const k = b.getAttribute('data-tm');
        if (k === 'continue') STR.continueGame();
        else if (k === 'new') this.openNewGameDialog();
        else if (k === 'chapters') this.openChapterSelect();
        else if (k === 'load') this.openSaveLoad('load', true);
        else if (k === 'gallery') this.openGallery();
        else if (k === 'archive') this.openJournal('chars');
        else if (k === 'settings') this.openSettings();
        else if (k === 'exit') STR.exitStoryToMainMenu();
      });
    });
  },

  setTintSafe(t) { try { STWorld.setTint(t); } catch (e) {} },
  hideTitle() { const el = document.getElementById('st-title-screen'); if (el) el.hidden = true; },

  /* ---------------- 通用模态栈 ---------------- */
  openModal(opts) {
    const wrap = document.getElementById('st-modals');
    const mask = document.createElement('div');
    mask.className = 'st-modal-mask';
    mask.style.zIndex = String(65 + this.modals.length);
    const dark = opts.dark ? ' dark' : '';
    mask.innerHTML = `
      <div class="st-modal${dark}" style="${opts.width ? 'width:' + opts.width : ''}">
        <div class="st-modal-head">
          <div class="st-modal-title">${opts.title || ''}${opts.sub ? `<small>${StEsc(opts.sub)}</small>` : ''}</div>
          <button class="st-modal-close" type="button" data-m-close aria-label="关闭">×</button>
        </div>
        ${opts.tabs ? `<div class="st-tabs">${opts.tabs.map(t => `<button class="st-tab ${t.id === opts.activeTab ? 'on' : ''}" type="button" data-m-tab="${t.id}">${StEsc(t.label)}</button>`).join('')}</div>` : ''}
        <div class="st-modal-body"></div>
      </div>`;
    const body = mask.querySelector('.st-modal-body');
    if (typeof opts.body === 'string') body.innerHTML = opts.body; else if (opts.body instanceof HTMLElement) body.appendChild(opts.body);
    wrap.appendChild(mask);
    const rec = { el: mask, opts, body };
    this.modals.push(rec);
    STR && STR.updateModalState();

    const close = () => {
      const i = this.modals.indexOf(rec);
      if (i < 0) return;
      this.modals.splice(i, 1);
      mask.remove();
      if (opts.onClose) { try { opts.onClose(); } catch (e) {} }
      STR && STR.updateModalState();
    };
    rec.close = close;
    mask.querySelector('[data-m-close]').addEventListener('click', ev => { ev.stopPropagation(); if (opts.onBeforeClose) { if (opts.onBeforeClose(close) === false) return; } close(); });
    mask.addEventListener('pointerdown', ev => { if (ev.target === mask && opts.closeOnMask !== false) close(); });
    if (opts.onMount) { try { opts.onMount(body, close, mask); } catch (e) { console.error('[ST] modal mount err', e); } }
    return rec;
  },

  closeTopModal() {
    if (!this.modals.length) return false;
    const top = this.modals[this.modals.length - 1];
    if (top.opts.onBeforeClose) { if (top.opts.onBeforeClose(top.close) === false) return true; }
    top.close();
    return true;
  },

  closeAllModals() {
    while (this.modals.length) { try { this.modals[this.modals.length - 1].close(); } catch (e) { break; } }
    STR && STR.updateModalState();
  },

  /* ---------------- 新游戏与姓名设定 ---------------- */
  openNewGameDialog() {
    let name = (STSave.loadMeta() && (STSave.meta.heroName || ST_CHARS.me.name)) || '林澈';
    const hasOld = !!(STSave.loadMain() && STSave.loadMain().node);
    this.openModal({
      title: '开启新的故事', sub: '你的名字将出现在所有对话与信纸中', closeOnMask: false,
      body: `
        <div style="font-size:13.5px;line-height:1.9;margin-bottom:14px;color:#4d3f2d">
          你是开学前一周提前返校的高二学生。接下来的一年里，你会认识新朋友、站进风雨里，也会偶尔听见来自 1949 年的回声。<br>
          <span style="color:#2f6b48;font-weight:700">剧情存档与自由漫游存档完全分开，无论怎么选都不会改变你的校园主存档。</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px">
          <label style="font-size:13.5px;font-weight:700;color:#3c2f20" for="st-hero-name-in">主角姓名</label>
          <input class="st-name-in" id="st-hero-name-in" type="text" maxlength="10" value="${StEsc(name)}" placeholder="输入你的名字">
          <button class="st-btn ghost" type="button" id="st-name-rand">随机一个</button>
        </div>
        <label style="display:flex;align-items:center;gap:9px;font-size:13px;color:#4d3f2d;margin-bottom:18px;cursor:pointer">
          <input type="checkbox" id="st-ng-assist" ${STSave.meta.settings.assist ? 'checked' : ''}> 开启剧情辅助模式（小游戏更易通过、守卫反应放缓，可随时跳过难点）
        </label>
        ${hasOld ? `<div style="padding:10px 13px;background:rgba(156,51,39,.1);border-left:3px solid #9c3327;color:#7d2a20;font-size:12.5px;border-radius:4px;margin-bottom:14px">注意：已存在剧情自动存档，开始新故事将覆盖自动存档（手动存档槽不受影响，已解锁结局与 CG 画廊永久保留）。</div>` : ''}
        <div style="display:flex;justify-content:flex-end;gap:10px">
          <button class="st-btn primary" type="button" id="st-ng-start">推门而入 · 开始序章</button>
        </div>`,
      onMount: (body, close) => {
        body.querySelector('#st-name-rand').addEventListener('click', () => {
          const names = ['林澈', '沈砚', '陈默', '苏禾', '许知夏', '周朗', '江眠', '顾星野', '孟繁', '白露'];
          body.querySelector('#st-hero-name-in').value = names[Math.floor(Math.random() * names.length)];
        });
        body.querySelector('#st-ng-start').addEventListener('click', () => {
          const raw = body.querySelector('#st-hero-name-in').value || '林澈';
          const clean = raw.replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 10) || '林澈';
          STSave.meta.settings.assist = body.querySelector('#st-ng-assist').checked;
          STSave.meta.heroName = clean;
          STSave.saveMeta();
          close();
          STR.newGame(clean);
        });
      }
    });
  },

  /* ---------------- 章节选择 ---------------- */
  openChapterSelect() {
    const meta = STSave.meta;
    const list = window.ST_CHAPTER_LIST || [];
    const cards = list.map((c, i) => {
      const unlocked = meta.chapterReached.includes(c.id) || c.alwaysOpen || meta.chaptersDone.includes(c.id);
      const done = meta.chaptersDone.includes(c.id);
      return `<button class="st-ch-card" type="button" data-ch-sel="${StEsc(c.id)}" ${unlocked ? '' : 'disabled'}>
        <div class="ch-n">${StEsc(c.num || '')} · ${StEsc(c.eraShort || '')}</div>
        <div class="ch-t">${StEsc(c.title)}</div>
        <div class="ch-d">${StEsc(c.desc || c.sub || '')}</div>
        <span class="ch-st ${done ? 'done' : ''}">${!unlocked ? '未解锁 · 按剧情推进开放' : done ? '已通关 · 可重玩分支' : '可游玩'}</span>
      </button>`;
    }).join('');
    this.openModal({
      title: '章节选择', sub: '重玩已解锁章节将从该章入口状态重新开始，不影响全局画廊收藏', dark: true, width: 'min(1040px,96vw)',
      body: `<div class="st-card-grid">${cards}</div>
        <div style="margin-top:14px;font-size:12px;color:#b9a888;line-height:1.8">提示：选择已解锁章节会回到该章开篇时的线索、好感与关键抉择状态，方便你补收错过的线索或体验不同分支。未解锁的章节会随着主线推进或后续版本上线自动开放。</div>`,
      onMount: (body, close) => {
        body.querySelectorAll('[data-ch-sel]').forEach(b => b.addEventListener('click', () => {
          const id = b.getAttribute('data-ch-sel');
          close();
          STR.startChapterFromSelect(id);
        }));
      }
    });
  },

  /* ---------------- 存档 / 读档 ---------------- */
  openSaveLoad(mode, fromTitle) {
    const canWrite = mode === 'save' || mode === 'both';
    const allowManualWrite = canWrite && STR.mode !== 'title' && STR.mode !== 'ak' && STR.mode !== 'stealth';
    const slots = [0, 1, 2, 3].map(n => STSave.slotSummary(n));
    const renderCards = (body, close) => {
      body.innerHTML = `<div class="st-slot-grid">${slots.map((s, idx) => {
        const n = idx === 0 ? 0 : idx;
        const label = n === 0 ? '自动存档' : `手动存档 ${n}`;
        return `<div class="st-slot-card">
          <div class="sl-h"><span>${label}</span><span>${s ? StEsc(StFmtDate(s.updatedAt)) : '空'}</span></div>
          <div class="sl-t">${s ? StEsc(s.chapterTitle) : '（暂无记录）'}</div>
          <div class="sl-m">${s ? `主角：${StEsc(s.heroName)} · 年代：${StEsc(s.eraLabel)}<br>线索 ${s.cluesCount} 条 · 累计游玩 ${StFmtTime(s.playSec)}` : '尚未保存任何剧情进度'}</div>
          <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap">
            ${(allowManualWrite && n > 0) || (allowManualWrite && n === 0) ? `<button class="st-btn ghost" type="button" data-slot-save="${n}">${s ? '覆盖保存' : '保存到此'}</button>` : ''}
            ${s ? `<button class="st-btn" type="button" data-slot-load="${n}">读取</button>` : ''}
          </div>
        </div>`;
      }).join('')}</div>
      ${canWrite && !allowManualWrite ? `<div style="margin-top:12px;font-size:12px;color:#8a3b2d">当前正处于关卡或剧情演出中，可读取存档，但请回到普通探索或对话时再进行手动存档（主线节点切换时已自动存档）。</div>` : ''}
      <div style="margin-top:14px;font-size:12px;color:#7a674b">剧情在每次进入新场景、做出关键选择、完成小游戏或取证后都会自动写入自动存档；刷新页面也不会丢失主线进度。</div>`;
      body.querySelectorAll('[data-slot-save]').forEach(b => b.addEventListener('click', () => {
        const n = +b.getAttribute('data-slot-save');
        STR.saveToSlot(n);
        for (let i = 0; i < 4; i++) slots[i] = STSave.slotSummary(i);
        renderCards(body, close);
      }));
      body.querySelectorAll('[data-slot-load]').forEach(b => b.addEventListener('click', () => {
        const n = +b.getAttribute('data-slot-load');
        close();
        STR.loadFromSlot(n);
      }));
    };
    this.openModal({
      title: canWrite ? '保存 / 读取剧情进度' : '读取剧情进度', sub: '与自由漫游存档完全独立', closeOnMask: false,
      body: '',
      onMount: (body, close) => renderCards(body, close)
    });
  },

  /* ---------------- 设置 ---------------- */
  openSettings() {
    const s = STSave.meta.settings;
    this.openModal({
      title: '剧情设置与辅助', sub: '设置自动保存在剧情全局配置中', closeOnMask: false,
      body: `
        <div class="st-set-row"><span>文字显示速度（字/秒，越大越快）</span><div style="display:flex;align-items:center;gap:10px"><input type="range" id="st-set-speed" min="15" max="120" value="${s.textSpeed}"><b id="st-set-speed-v" style="width:34px">${s.textSpeed}</b></div></div>
        <div class="st-set-row"><span>自动播放基础停留（秒）</span><div style="display:flex;align-items:center;gap:10px"><input type="range" id="st-set-auto" min="1.5" max="8" step="0.5" value="${s.autoSec}"><b id="st-set-auto-v" style="width:34px">${s.autoSec}</b></div></div>
        <div class="st-set-row"><span><b>剧情辅助模式</b><br><small style="color:#7a674b;font-size:11.5px">小游戏自动按及格处理（Esc 也可跳过）、潜入守卫反应减半、提供额外引导</small></span><input type="checkbox" id="st-set-assist" style="width:20px;height:20px" ${s.assist ? 'checked' : ''}></div>
        <div class="st-set-row"><span>音效与校园环境声</span><input type="checkbox" id="st-set-sound" style="width:20px;height:20px" ${s.sound ? 'checked' : ''}></div>
        <div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <button class="st-btn ghost" type="button" id="st-set-reduce-data">重置剧情自动存档（保留画廊）</button>
          <button class="st-btn primary" type="button" id="st-set-ok">保存设置</button>
        </div>`,
      onMount: (body, close) => {
        body.querySelector('#st-set-speed').addEventListener('input', e => { body.querySelector('#st-set-speed-v').textContent = e.target.value; });
        body.querySelector('#st-set-auto').addEventListener('input', e => { body.querySelector('#st-set-auto-v').textContent = e.target.value; });
        body.querySelector('#st-set-sound').addEventListener('change', e => { try { Je.setEnabled(!!e.target.checked); } catch (err) {} });
        body.querySelector('#st-set-ok').addEventListener('click', () => {
          s.textSpeed = +body.querySelector('#st-set-speed').value || 40;
          s.autoSec = +body.querySelector('#st-set-auto').value || 3.2;
          s.assist = body.querySelector('#st-set-assist').checked;
          s.sound = body.querySelector('#st-set-sound').checked;
          STSave.saveMeta();
          STR.toast('剧情设置已保存');
          close();
        });
        body.querySelector('#st-set-reduce-data').addEventListener('click', () => {
          try { localStorage.removeItem(ST_KEY); } catch (e) {}
          STR.toast('剧情自动存档已清空（主存档与画廊未动）');
          close();
          if (STR.mode === 'title') this.showTitle();
        });
      }
    });
  },

  /* ---------------- 手记：目标 / 线索 / 推论 / 信件 / 角色档案 ---------------- */
  openJournal(tab) {
    const tabs = [
      { id: 'obj', label: '目标与状态' },
      { id: 'clues', label: `线索档案` },
      { id: 'ded', label: '推理结论' },
      { id: 'chars', label: '人物档案' }
    ];
    const render = (t, body) => {
      const S = STR.S || STSave.defaultState();
      if (t === 'obj') {
        const bMap = [['trust', '众人信任'], ['open', '坦诚公开'], ['shadow', '隐秘独行'], ['conviction', '信念坚守']];
        body.innerHTML = `
          <div style="font-size:13px;color:#6d5b40;margin-bottom:10px">当前章节：<b>${StEsc(ST_CHAPTERS_META[S.chapter] ? ST_CHAPTERS_META[S.chapter].title : S.chapter)}</b>　·　年代：${StEsc(S.eraLabel || S.era + '年')}</div>
          <div class="st-paper-card" style="margin-bottom:14px"><h4>当前行动目标</h4><p style="font-size:14px;color:#3c2d1c">${StEsc(StNormText(S.objText || '跟随剧情指引推进调查'))}</p></div>
          <div class="st-card-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
            ${bMap.map(([k, lb]) => `<div class="st-paper-card"><h4>${lb}</h4><div style="font-size:22px;font-weight:700;color:#9c3327">${StVar(S, k, 0)}</div><div class="st-bond-bar"><i style="width:${StClamp(StVar(S, k, 0), 0, 100)}%"></i></div></div>`).join('')}
          </div>
          <h4 style="margin:18px 0 8px;color:#4a3a26">随身物品</h4>
          ${S.items.length ? `<div class="st-card-grid">${S.items.map(id => { const it = ST_ITEMS[id]; return `<div class="st-paper-card"><h4>${StEsc(it ? it.name : id)}</h4><p>${StEsc(it ? it.desc : '')}</p></div>`; }).join('')}</div>` : '<p style="color:#7a674b;font-size:13px">口袋里暂时只有校园卡和一点零钱。</p>'}
          ${S.clues.length >= 0 ? `<h4 style="margin:18px 0 8px;color:#4a3a26">主角行囊里的信物</h4><p style="font-size:12.5px;color:#6d5b40">已收集线索 ${S.clues.length} 条 · 已做推论 ${S.deductions.length} 条 · 当前周目游玩 ${StFmtTime(S.playSec)}</p>` : ''}
        `;
      } else if (t === 'clues') {
        body.innerHTML = S.clues.length
          ? `<div class="st-card-grid">${S.clues.slice().reverse().map(id => {
              const c = ST_CLUES[id]; if (!c) return '';
              return `<div class="st-paper-card"><div style="font-size:10.5px;color:#9c3327;letter-spacing:.1em;margin-bottom:4px">${StEsc(c.tag)} · ${StEsc(c.place)}</div><h4>${StEsc(c.title)}</h4><p style="margin-bottom:7px">${StEsc(c.desc)}</p><details style="font-size:12px;color:#4d3d29"><summary style="cursor:pointer;color:#8e2b21;font-weight:700">展开完整记录</summary><div style="margin-top:6px;white-space:pre-line;line-height:1.7">${StEsc(c.body || '')}</div></details></div>`;
            }).join('')}</div>`
          : '<p style="color:#7a674b">尚未收集到正式线索。留意发光的调查点、人物对话中的细节与取证特写。</p>';
      } else if (t === 'ded') {
        body.innerHTML = S.deductions.length
          ? S.deductions.map(d => `<div class="st-deduce-found" style="font-size:13.5px;padding:12px 16px;margin-bottom:10px"><b style="font-size:14.5px">${StEsc(d.t)}</b><br><span style="color:#4d3d29">${StEsc(d.d)}</span></div>`).join('')
          : '<p style="color:#7a674b">还没有写下成形的推理结论。在线索推理板上用红线把互相关联的证据连起来试试。</p>';
      } else if (t === 'chars') {
        const ids = Object.keys(ST_CHARS).filter(id => ST_CHARS[id].bio && !['narr', 'inner', 'mystery'].includes(id) && !ST_CHARS[id].me);
        body.innerHTML = `<div class="st-card-grid">${ids.map(id => {
          const c = ST_CHARS[id];
          const url = StPortraitUrl(id, 'normal');
          const bond = StBond(S, id);
          const notes = ((STSave.meta.notes && STSave.meta.notes[id]) || []).concat((S.notes && S.notes[id]) || []);
          const uniqNotes = Array.from(new Set(notes));
          return `<div class="st-paper-card" style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;gap:12px;align-items:center">
              ${url ? `<div style="width:62px;height:82px;border-radius:5px;background-image:url('${url}');background-size:cover;background-position:center top;border:1px solid rgba(130,105,65,.4);flex-shrink:0"></div>` : `<div style="width:62px;height:82px;border-radius:5px;background:#2a251e;color:#cbb077;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0">${StEsc(c.name.slice(0, 1))}</div>`}
              <div><h4 style="margin-bottom:2px">${StEsc(c.name)}</h4><div style="font-size:11px;color:#8b6f42">${StEsc(c.role)}</div><div style="font-size:11.5px;color:#9c3327;margin-top:4px">羁绊 ${bond > 0 ? '+' + bond : bond}</div></div>
            </div>
            <div class="st-bond-bar"><i style="width:${StClamp(bond * 8 + 12, 4, 100)}%"></i></div>
            <p>${StEsc(c.bio)}</p>
            ${uniqNotes.length ? `<div style="font-size:11.5px;color:#6b3b2e;background:rgba(156,51,39,.07);padding:7px 9px;border-radius:4px;line-height:1.65">${uniqNotes.map(n => '· ' + StEsc(n)).join('<br>')}</div>` : ''}
          </div>`;
        }).join('')}</div>`;
      }
    };
    this.openModal({
      title: '校园手记与档案', sub: '记录你在这条世界线里收集到的真相', activeTab: tabs.some(t => t.id === tab) ? tab : 'obj', tabs,
      width: 'min(1020px,96vw)',
      body: '',
      onMount: (body, close, mask) => {
        render(tabs.some(t => t.id === tab) ? tab : 'obj', body);
        mask.querySelectorAll('[data-m-tab]').forEach(btn => btn.addEventListener('click', () => {
          mask.querySelectorAll('[data-m-tab]').forEach(x => x.classList.toggle('on', x === btn));
          render(btn.getAttribute('data-m-tab'), body);
        }));
      }
    });
  },

  openBacklog() {
    const S = STR.S || { backlog: [] };
    const items = (S.backlog || []).slice().reverse();
    this.openModal({
      title: '对话历史记录', sub: `最近 ${items.length} 条对白`, dark: false,
      body: items.length ? items.map(b => `<div class="st-bk-item">${b.narr ? `<span style="color:#6d5b40">${StEsc(StNormText(b.text))}</span>` : `<b>${StEsc(b.sp || '')}${b.inner ? '（心声）' : ''}</b><span>${StEsc(StNormText(b.text))}</span>`}</div>`).join('') : '<p style="color:#7a674b">暂无对白记录。</p>',
      width: 'min(780px,94vw)'
    });
  },

  /* ---------------- 结局与 CG 画廊 ---------------- */
  openGallery(viewCgId) {
    const meta = STSave.meta;
    const endingsDef = [
      { id: 'end_true', title: '结局壹 · 钟声长鸣', desc: '真相、人心与时代的和解——两代人隔着七十七年共享同一口钟声。' },
      { id: 'end_warm', title: '结局贰 · 灯火人间', desc: '有些账留待以后算清，今晚先让想唱歌的人站在台上。' },
      { id: 'end_lone', title: '结局叁 · 孤胆长夜', desc: '一个人走进了最深的手电光里，扳倒了黑手，也站到了人群之外。' },
      { id: 'end_unsent', title: '结局肆 · 未完的信', desc: '信封依然没有邮戳。抽屉深处，铜校徽在等下一次敲门声。' }
    ];
    const cgIds = Object.keys(ST_ASSETS).filter(k => k.startsWith('cg_'));
    const cgNames = {
      cg_pro_rain: '雨夜 · 未寄出的信', cg_ch1_gate: '九月清晨 · 黄河南大街 89 号', cg_ch1_class: '午后教室 · 校报与招新',
      cg_ch2_archive: '台灯下 · 被涂黑的副页', cg_ch2_clock: '子夜 · 老礼堂钟阁'
    };
    this.openModal({
      title: '结局与 CG 画廊', sub: `结局 ${meta.endings.length}/4 · 插画收藏 ${meta.gallery.filter(g => g.startsWith('cg_')).length}/${cgIds.length}（跨周目永久保存）`, dark: true, width: 'min(1080px,96vw)',
      body: `
        <h4 style="margin:0 0 10px;color:#e3c68c;letter-spacing:.14em">四种结局</h4>
        ${endingsDef.map(e => `<div class="st-ending-row ${meta.endings.includes(e.id) ? 'unlocked' : ''}" style="${meta.endings.includes(e.id) ? '' : 'opacity:.68;background:rgba(255,255,255,.05);color:#a99b80;border-color:rgba(196,161,92,.2)'}">
          <div style="flex:1"><b style="font-size:14px;color:${meta.endings.includes(e.id) ? '#8e2b21' : '#d9c59d'}">${meta.endings.includes(e.id) ? e.title : '？？？ · 未达成的结局'}</b><div style="font-size:12px;color:${meta.endings.includes(e.id) ? '#5c4b36' : '#8e816b'};margin-top:3px">${meta.endings.includes(e.id) ? e.desc : '在主线第十章的最终抉择与一路累积的线索、羁绊将决定结局走向。'}</div></div>
        </div>`).join('')}
        <h4 style="margin:20px 0 10px;color:#e3c68c;letter-spacing:.14em">剧情 CG 插画（点击放大欣赏）</h4>
        <div class="st-card-grid">
          ${cgIds.map(id => {
            const has = meta.gallery.includes(id);
            return `<div class="st-gal-item" data-gal-cg="${has ? id : ''}">
              ${has ? `<img src="${ST_ASSETS[id]}" alt="">` : ''}
              ${has ? '' : `<div class="gal-lock">${ST_SVG.lock}<span style="margin-top:6px">尚未解锁</span></div>`}
              <div class="gal-name">${has ? StEsc(cgNames[id] || id) : '？？？ · 随剧情解锁'}</div>
            </div>`;
          }).join('')}
        </div>`,
      onMount: (body) => {
        body.querySelectorAll('[data-gal-cg]').forEach(el => el.addEventListener('click', () => {
          const id = el.getAttribute('data-gal-cg');
          if (id) this.openCgLightbox(id, cgNames[id] || id);
        }));
        if (viewCgId && meta.gallery.includes(viewCgId)) this.openCgLightbox(viewCgId, cgNames[viewCgId] || viewCgId);
      }
    });
  },

  openCgLightbox(id, name) {
    this.openModal({
      title: StEsc(name || 'CG 收藏'), sub: '剧情画廊高清原图', dark: true, width: 'min(1180px,97vw)',
      body: `<img src="${ST_ASSETS[id]}" style="width:100%;display:block;border-radius:6px;border:1px solid rgba(196,161,92,.4)" alt="">`
    });
  },

  /* ---------------- 暂停菜单（Esc） ---------------- */
  openPauseMenu() {
    if (STR.mode === 'title') return;
    this.openModal({
      title: '剧情模式菜单', sub: StEsc(ST_CHAPTERS_META[STR.S.chapter] ? ST_CHAPTERS_META[STR.S.chapter].title : ''), dark: true, closeOnMask: true,
      body: `<div style="display:flex;flex-direction:column;gap:9px;max-width:360px;margin:0 auto">
        <button class="st-tm-btn primary" type="button" data-pm="resume"><span>继续故事</span></button>
        <button class="st-tm-btn" type="button" data-pm="save"><span>保存 / 读取进度</span></button>
        <button class="st-tm-btn" type="button" data-pm="journal"><span>手记与人物档案</span></button>
        <button class="st-tm-btn" type="button" data-pm="chapters"><span>章节选择</span></button>
        <button class="st-tm-btn" type="button" data-pm="settings"><span>设置与辅助模式</span></button>
        <button class="st-tm-btn" type="button" data-pm="totitle"><span>保存并回到剧情主界面</span><small>不离开游戏页面</small></button>
        <button class="st-tm-btn" type="button" data-pm="exit"><span>退出剧情模式</span><small>整页刷新回校园自由漫游主菜单</small></button>
      </div>`,
      onMount: (body, close) => {
        body.querySelectorAll('[data-pm]').forEach(b => b.addEventListener('click', () => {
          const k = b.getAttribute('data-pm');
          if (k === 'resume') close();
          else if (k === 'save') { close(); this.openSaveLoad('both'); }
          else if (k === 'journal') { close(); this.openJournal('clues'); }
          else if (k === 'chapters') { close(); this.openChapterSelect(); }
          else if (k === 'settings') { close(); this.openSettings(); }
          else if (k === 'totitle') { close(); STR.backToStoryTitle(true); }
          else if (k === 'exit') { close(); STR.exitStoryToMainMenu(); }
        }));
      }
    });
  },

  /* ---------------- 章节小结与片尾字幕 ---------------- */
  showChapterSummary(node, onNext, onMenu) {
    const S = STR.S;
    const chDoneN = S._chStartClueCount != null ? Math.max(0, S.clues.length - S._chStartClueCount) : S.clues.length;
    const dur = S._chStartSec != null ? S.playSec - S._chStartSec : S.playSec;
    const bonds = Object.keys(ST_CHARS).filter(id => ST_CHARS[id].bio && !ST_CHARS[id].me).map(id => ({ id, name: ST_CHARS[id].name, v: StBond(S, id) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 4);
    this.openModal({
      title: (node.title || '本幕完') + ' · 幕间小结', sub: '进度已自动保存', dark: true, closeOnMask: false,
      onBeforeClose: () => false,
      body: `<div class="st-summary-box">
        <div style="font-size:15px;color:#e9d7b0;line-height:1.9;max-width:640px;margin:0 auto">${StEsc(StNormText(node.text || '故事仍在继续。'))}</div>
        <div class="st-summary-stats">
          <div class="st-summary-stat"><b>${chDoneN}</b><span>本幕新增线索</span></div>
          <div class="st-summary-stat"><b>${S.clues.length}</b><span>累计线索</span></div>
          <div class="st-summary-stat"><b>${S.deductions.length}</b><span>推理结论</span></div>
          <div class="st-summary-stat"><b>${Math.max(1, Math.round(dur / 60))}</b><span>本幕分钟数</span></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:20px">
          ${bonds.map(b => `<span style="padding:4px 12px;border-radius:16px;background:rgba(196,161,92,.15);color:#e8cb8a;font-size:12px">${StEsc(b.name)} 羁绊 +${b.v}</span>`).join('') || '<span style="color:#b9a788;font-size:12px">每一段相遇都在悄悄积累羁绊</span>'}
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          ${node.nextLabel !== '' ? `<button class="st-btn primary" type="button" id="st-sum-next">${StEsc(node.nextLabel || '继续下一章 →')}</button>` : ''}
          <button class="st-btn gold" type="button" id="st-sum-chs">章节选择</button>
          <button class="st-btn dark-ghost" type="button" id="st-sum-menu">回到剧情主界面</button>
        </div>
      </div>`,
      onMount: (body) => {
        const nx = body.querySelector('#st-sum-next');
        if (nx) nx.addEventListener('click', () => { this.closeAllModals(); onNext && onNext(); });
        body.querySelector('#st-sum-chs').addEventListener('click', () => { this.closeAllModals(); onMenu && onMenu('chapters'); });
        body.querySelector('#st-sum-menu').addEventListener('click', () => { this.closeAllModals(); onMenu && onMenu('title'); });
      }
    });
  },

  playCredits(lines, cb) {
    const el = document.getElementById('st-credits'), inner = document.getElementById('st-credits-inner');
    el.hidden = false;
    inner.style.animation = 'none';
    inner.innerHTML = (lines || []).map(l => `<div style="margin-bottom:${l.big ? 30 : 14}px;font-size:${l.big ? '30px' : l.head ? '20px' : '15px'};color:${l.big ? '#f4dfb0' : l.head ? '#d8b56c' : '#dfd3bb'};letter-spacing:${l.big ? '.3em' : '.12em'};line-height:1.8">${StEsc(l.t)}</div>`).join('');
    void inner.offsetWidth;
    inner.style.animation = '';
    this._creditsCb = cb;
    this._creditsTimer = setTimeout(() => { this.stopCredits(); }, 40000);
    el.onclick = () => { this.stopCredits(); };
  },
  stopCredits() {
    if (this._creditsTimer) clearTimeout(this._creditsTimer);
    this._creditsTimer = null;
    const el = document.getElementById('st-credits'); if (el) el.hidden = true;
    const cb = this._creditsCb; this._creditsCb = null;
    if (cb) cb();
  }
};
