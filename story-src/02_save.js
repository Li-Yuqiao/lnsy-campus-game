/* ======================= 独立剧情存档与主存档磁盘隔离 ======================= */
const STSave = {
  nativeSet: null,
  nativeDel: null,
  mainJuBefore: null,
  mainJuBeforePos: null,
  meta: null,
  installed: false,

  defaultSettings() {
    return { textSpeed: 40, autoSec: 3.2, assist: false, lowFx: false, sound: true };
  },
  defaultMeta() {
    return { ver: ST_VER, endings: [], gallery: [], chapterReached: ['ch0'], chaptersDone: [], notes: {}, settings: this.defaultSettings(), totalEndingsSeen: 0 };
  },
  defaultState() {
    return {
      ver: ST_VER, heroName: '林澈', chapter: 'ch0', node: '', era: 2026, eraLabel: '',
      vars: { trust: 20, open: 0, shadow: 0, conviction: 10, stones: 5 },
      flags: {}, clues: [], items: [], notes: {}, deductions: [], read: [], backlog: [],
      playSec: 0, updatedAt: Date.now(), endingId: null, snap: {}
    };
  },
  installGuard() {
    if (!window.__stOrigSetItem) {
      window.__stOrigSetItem = Storage.prototype.setItem;
      window.__stOrigRemoveItem = Storage.prototype.removeItem;
      const blockMainWrite = () => {
        if (window.__stActive) return true;
        try {
          if (sessionStorage.getItem(ST_RESUME_KEY) === '1') return true;
          if (new URLSearchParams(location.search).get('story') === '1') return true;
        } catch (e) {}
        return false;
      };
      Storage.prototype.setItem = function (k, v) {
        try {
          if ((k === Ju || k === ju) && blockMainWrite()) return;
        } catch (e) {}
        return window.__stOrigSetItem.call(this, k, v);
      };
      Storage.prototype.removeItem = function (k) {
        try {
          if ((k === Ju || k === ju) && blockMainWrite()) return;
        } catch (e) {}
        return window.__stOrigRemoveItem.call(this, k);
      };
    }
    this.nativeSet = window.__stOrigSetItem;
    this.nativeDel = window.__stOrigRemoveItem;
    this.installed = true;
  },
  readRaw(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  },
  writeRaw(k, obj) {
    try { this.nativeSet ? this.nativeSet.call(localStorage, k, JSON.stringify(obj)) : localStorage.setItem(k, JSON.stringify(obj)); return true; } catch (e) { return false; }
  },
  loadMeta() {
    let m = null;
    try { m = JSON.parse(this.readRaw(ST_META_KEY) || 'null'); } catch (e) { m = null; }
    const base = this.defaultMeta();
    if (!m || typeof m !== 'object') return base;
    return {
      ver: ST_VER,
      endings: Array.isArray(m.endings) ? m.endings : [],
      gallery: Array.isArray(m.gallery) ? m.gallery : [],
      chapterReached: Array.isArray(m.chapterReached) && m.chapterReached.length ? m.chapterReached : ['ch0'],
      chaptersDone: Array.isArray(m.chaptersDone) ? m.chaptersDone : [],
      notes: m.notes && typeof m.notes === 'object' ? m.notes : {},
      settings: Object.assign(base.settings, m.settings || {}),
      totalEndingsSeen: m.totalEndingsSeen || 0
    };
  },
  saveMeta() {
    if (this.meta) this.writeRaw(ST_META_KEY, this.meta);
  },
  unlockGallery(ids) {
    if (!this.meta || !ids) return false;
    const arr = Array.isArray(ids) ? ids : [ids];
    let changed = false;
    for (const id of arr) if (id && ST_ASSETS[id] && !this.meta.gallery.includes(id)) { this.meta.gallery.push(id); changed = true; }
    if (changed) this.saveMeta();
    return changed;
  },
  addMetaNotes(list) {
    if (!this.meta || !list || !list.length) return;
    this.meta.notes = this.meta.notes || {};
    for (const n of list) {
      if (!n || !n.char || !n.text) continue;
      const a = (this.meta.notes[n.char] = this.meta.notes[n.char] || []);
      if (!a.includes(n.text)) a.push(n.text);
    }
    this.saveMeta();
  },
  markChapterReached(chId) {
    if (!this.meta || !chId) return;
    if (!this.meta.chapterReached.includes(chId)) { this.meta.chapterReached.push(chId); this.saveMeta(); }
  },
  markChapterDone(chId) {
    this.markChapterReached(chId);
    if (this.meta && !this.meta.chaptersDone.includes(chId)) { this.meta.chaptersDone.push(chId); this.saveMeta(); }
  },
  markEnding(endId, cgIds) {
    if (!this.meta) return;
    if (endId && !this.meta.endings.includes(endId)) { this.meta.endings.push(endId); this.meta.totalEndingsSeen = (this.meta.totalEndingsSeen || 0) + 1; }
    if (cgIds) for (const c of (Array.isArray(cgIds) ? cgIds : [cgIds])) if (c && ST_ASSETS[c] && !this.meta.gallery.includes(c)) this.meta.gallery.push(c);
    this.saveMeta();
  },

  normalizeState(raw) {
    const d = this.defaultState();
    if (!raw || typeof raw !== 'object') return d;
    const s = Object.assign(d, raw);
    s.vars = Object.assign(d.vars, raw.vars || {});
    s.flags = Object.assign({}, raw.flags || {});
    s.clues = Array.isArray(raw.clues) ? raw.clues.filter(k => !!ST_CLUES[k]) : [];
    s.items = Array.isArray(raw.items) ? raw.items.filter(k => !!ST_ITEMS[k]) : [];
    s.notes = raw.notes && typeof s.notes === 'object' ? raw.notes : {};
    s.deductions = Array.isArray(raw.deductions) ? raw.deductions : [];
    s.read = Array.isArray(raw.read) ? raw.read : [];
    s.backlog = Array.isArray(raw.backlog) ? raw.backlog.slice(-90) : [];
    s.snap = raw.snap && typeof raw.snap === 'object' ? raw.snap : {};
    s.playSec = typeof raw.playSec === 'number' && raw.playSec >= 0 ? raw.playSec : 0;
    s.heroName = String(s.heroName || '林澈').replace(/[<>\u0000-\u001f]/g, '').slice(0, 10) || '林澈';
    return s;
  },
  loadMain() {
    try { return this.normalizeState(JSON.parse(this.readRaw(ST_KEY) || 'null')); } catch (e) { return null; }
  },
  saveMain(S) {
    if (!S) return false;
    S.updatedAt = Date.now();
    return this.writeRaw(ST_KEY, S);
  },
  loadSlot(n) {
    if (n === 0) return this.loadMain();
    try { return this.normalizeState(JSON.parse(this.readRaw(ST_SLOT_KEY(n)) || 'null')); } catch (e) { return null; }
  },
  saveSlot(n, S) {
    return this.writeRaw(n === 0 ? ST_KEY : ST_SLOT_KEY(n), S);
  },
  slotSummary(n) {
    const s = this.loadSlot(n);
    if (!s || !s.node) return null;
    return { n, heroName: s.heroName, chapter: s.chapter, chapterTitle: (typeof ST_CHAPTERS_META !== 'undefined' && ST_CHAPTERS_META[s.chapter]) ? ST_CHAPTERS_META[s.chapter].title : s.chapter, node: s.node, eraLabel: s.eraLabel || (s.era + '年'), playSec: s.playSec, updatedAt: s.updatedAt, cluesCount: s.clues.length, vars: s.vars };
  },
  snapshotState(S) {
    return StDeep({ vars: S.vars, flags: S.flags, clues: S.clues, items: S.items, notes: S.notes, deductions: S.deductions, chapter: S.chapter });
  },
  restoreSnapshot(S, snap) {
    if (!snap) return;
    S.vars = Object.assign({}, snap.vars || {});
    S.flags = Object.assign({}, snap.flags || {});
    S.clues = (snap.clues || []).slice();
    S.items = (snap.items || []).slice();
    S.notes = StDeep(snap.notes || {});
    S.deductions = StDeep(snap.deductions || []);
  },
  applyBaseline(S, chMeta) {
    const b = (chMeta && chMeta.baseline) || {};
    if (b.vars) Object.assign(S.vars, b.vars);
    if (b.flags) Object.assign(S.flags, b.flags);
    if (b.clues) for (const c of b.clues) if (ST_CLUES[c] && !S.clues.includes(c)) S.clues.push(c);
    if (b.items) for (const c of b.items) if (ST_ITEMS[c] && !S.items.includes(c)) S.items.push(c);
    if (b.deductions) for (const d of b.deductions) if (!S.deductions.some(x => x.t === d.t)) S.deductions.push({ t: d.t, d: d.d || '' });
  },
  mainSaveUntouched() {
    if (!this.mainJuCaptured) return true;
    return this.readRaw(Ju) === this.mainJuBefore && this.readRaw(ju) === this.mainJuBeforePos;
  }
};
