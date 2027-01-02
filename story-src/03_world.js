/* ======================= 3D 世界导演：环境、演员池、运镜、道具、浮标 ======================= */
function StMakeCanvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new ge(c);
  try { t.colorSpace = ne; } catch (e) {}
  t.anisotropy = 4;
  return t;
}
function StGlowTex() {
  if (STWorld._glowTex) return STWorld._glowTex;
  STWorld._glowTex = StMakeCanvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,238,180,0.95)');
    gr.addColorStop(0.28, 'rgba(255,206,112,0.5)');
    gr.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  return STWorld._glowTex;
}

const ST_LOCS = {
  gate: { x: -92.9, z: -1.0, yaw: -Math.PI / 2, label: '校门校训广场' },
  gate_in: { x: -88.5, z: 2.5, yaw: -Math.PI / 2, label: '校门内林荫道' },
  bulletin: { x: -95.5, z: 5.2, label: '校园公告栏' },
  statue: { x: -38.6, z: -4.6, yaw: Math.PI / 2, label: '车向忱雕像广场' },
  statue_side: { x: -36.2, z: -7.8, label: '雕像广场侧道' },
  pavilion: { x: -46.2, z: -36.8, label: '明心亭畔' },
  lake: { x: -49.2, z: -39.8, label: '校园水景钓台' },
  library: { x: -35.4, z: 62.7, label: '逸夫图书馆门前' },
  library_side: { x: -35.5, z: 56.0, label: '图书馆东侧廊' },
  canteen: { x: 32.2, z: -166.0, yaw: Math.PI / 2, label: '生活服务中心（食堂）东门外' },
  canteen_front: { x: 4.0, z: -151.5, label: '生活服务中心北侧广场' },
  hoop: { x: 44.2, z: 108.2, label: '室外篮球场' },
  track: { x: 46.0, z: 158.0, label: '田径场看台边' },
  hall_front: { x: 49.0, z: -15.0, label: '礼堂前广场' },
  hall_west: { x: 50.0, z: -8.0, label: '老礼堂西侧廊' },
  hall_side_door: { x: 51.2, z: -14.0, label: '礼堂西侧门廊外' },
  hall_north_lane: { x: 49.5, z: -1.0, label: '礼堂北侧甬道' },
  hall_south_west: { x: 52.0, z: -30.0, label: '礼堂西南角' },
  teaching_door: { x: 42.0, z: 67.5, label: '高一高二教学楼门前' },
  teach_west_lane: { x: -22.0, z: 84.0, label: '教学楼西侧林荫道' },
  teach_north: { x: 28.0, z: 65.5, label: '教学楼北侧甬路' },
  tech_door: { x: 52.0, z: 36.0, label: '科技楼西侧门前' },
  library_east: { x: -32.5, z: 65.0, label: '逸夫图书馆东侧小径' },
  garage: { x: 46.8, z: -68.0, label: '车库与总务库西门外' },
  club_lane: { x: 38.0, z: 52.0, label: '社团活动区林荫道' }
};

const STWorld = {
  group: null,
  actors: new Map(),
  propGroup: null,
  propOwned: [],
  markersGroup: null,
  beacons: [],
  clock: 0,
  runToken: 0,
  cameraTween: null,
  cameraCur: { pos: new k(0, 3, 8), look: new k(0, 1.4, 0), fov: 50 },
  camDrift: null,
  playerOrigStyle: null,
  playerProp: null,
  playerPropKind: 'none',
  savedEnv: null,
  era: 2026,
  tint: 'none',
  _glowTex: null,
  _locsCache: {},
  _actorIdCounter: 0,

  init() {
    if (this.group) return;
    this.group = new Mt();
    this.group.name = 'st-world-root';
    hn.add(this.group);
    this.fillLight = new qu(0xffe8cc, 4.0, 13, 2);
    this.fillLight.visible = false;
    this.group.add(this.fillLight);
    this.propGroup = new Mt();
    this.group.add(this.propGroup);
    this.markersGroup = new Mt();
    this.group.add(this.markersGroup);
    if (nt && !this.playerOrigStyle) this.playerOrigStyle = Object.assign({}, nt.style || {});
  },

  freeXZ(x, z, rad = 0.48, maxR = 9) {
    const ok = (px, pz) => {
      try { if (Oe.isWater && Oe.isWater(px, pz)) return false; } catch (e) {}
      try { if (typeof Ji === 'function' && Oe.colliders) return !Ji(px, pz, rad, Oe.colliders).hit; } catch (e) {}
      return true;
    };
    if (ok(x, z)) return { x, z };
    for (let r = 0.6; r <= maxR; r += 0.6) {
      for (let a = 0; a < 16; a++) {
        const th = a / 16 * Math.PI * 2, px = x + Math.cos(th) * r, pz = z + Math.sin(th) * r;
        if (ok(px, pz)) return { x: px, z: pz };
      }
    }
    return { x, z };
  },

  poiById(id) {
    try {
      const arr = (Gn && Gn.pois) || [];
      return arr.find(p => p.id === id) || null;
    } catch (e) { return null; }
  },

  doorPoint(namePart, outDist = 2.6) {
    const es = (Oe && Oe.entrances) || [];
    const e = es.find(x => String(x.name || '').includes(namePart));
    if (!e) return null;
    const x = e.x + Math.sin(e.yaw) * outDist, z = e.z + Math.cos(e.yaw) * outDist;
    const s = this.freeXZ(x, z);
    return { x: s.x, z: s.z, yaw: e.yaw + Math.PI };
  },

  loc(spec) {
    if (typeof spec === 'function') { try { spec = spec(this); } catch (e) {} }
    if (!spec) return { x: -92.9, z: -1, yaw: 0, label: '' };
    if (Array.isArray(spec)) {
      const s = this.freeXZ(spec[0], spec[1]);
      return { x: s.x, z: s.z, yaw: spec[2] != null ? spec[2] : 0, label: spec[3] || '' };
    }
    if (typeof spec === 'object') {
      if (spec.poi) { const p = this.poiById(spec.poi); if (p) { const s = this.freeXZ(p.x, p.z + 1.4); return { x: s.x, z: s.z, yaw: spec.yaw != null ? spec.yaw : Math.PI, label: p.name }; } }
      if (spec.door) { const d = this.doorPoint(spec.door, spec.dist || 2.6); if (d) return { x: d.x, z: d.z, yaw: d.yaw, label: spec.door + '门前' }; }
      if (spec.room != null) {
        const r = this.getRoom(spec.room);
        if (r) {
          const lx = spec.lx || 0, lz = spec.lz || 0;
          const wp = world48(r, lx, lz);
          const s = this.freeXZ(wp.x, wp.z, 0.42, 3.2);
          const fy = (r.base != null ? r.base : 0) + (spec.yOff || 0);
          let yaw = spec.yaw != null ? spec.yaw : 0;
          if (spec.yawLocal != null) {
            const pA = world48(r, lx, lz), pB = world48(r, lx - Math.sin(spec.yawLocal), lz - Math.cos(spec.yawLocal));
            yaw = Math.atan2(-(pB.x - pA.x), -(pB.z - pA.z));
          }
          return { x: s.x, z: s.z, yaw, label: (r.name || '室内'), y: fy, indoor: r, lx, lz };
        }
      }
      if (spec.x != null && spec.z != null) {
        const s = this.freeXZ(spec.x, spec.z);
        return { x: s.x, z: s.z, yaw: spec.yaw != null ? spec.yaw : 0, label: spec.label || '', y: spec.y };
      }
    }
    if (typeof spec === 'string') {
      if (this._locsCache[spec]) return Object.assign({}, this._locsCache[spec]);
      const raw = ST_LOCS[spec];
      if (raw) {
        const s = this.freeXZ(raw.x, raw.z);
        const res = { x: s.x, z: s.z, yaw: raw.yaw != null ? raw.yaw : 0, label: raw.label || '' };
        this._locsCache[spec] = res;
        return Object.assign({}, res);
      }
    }
    const s = this.freeXZ(-92.9, -1);
    return { x: s.x, z: s.z, yaw: 0, label: '' };
  },

  // Room-local camera: camL = [lx, heightAboveFloor, lz], lookL = [lx, heightAboveFloor, lz]
  roomCam(room, camL, lookL, fov) {
    const r = this.getRoom(room);
    if (!r) return { pos: [0, 3, 5], look: [0, 1.4, 0], fov: fov || 48 };
    const a = world48(r, camL[0], camL[2]), b = world48(r, lookL[0], lookL[2]);
    const by = (r.base || 0);
    const pos = [a.x, by + camL[1], a.z];
    const look = [b.x, by + lookL[1], b.z];
    return { pos: this.safeCam(new k(look[0], look[1], look[2]), new k(pos[0], pos[1], pos[2])).toArray(), look, fov: fov || 48 };
  },

  npcSpotPos(npcId) {
    try {
      const n = (Vr.npcs || []).find(n => n.spot && n.spot.def && n.spot.def.id === npcId);
      if (n) return { x: n.spot.x, z: n.spot.z, yaw: n.spot.yaw };
    } catch (e) {}
    return null;
  },

  getRoom(which) {
    try {
      if (typeof sharedRooms48 === 'undefined' || !sharedRooms48 || !sharedRooms48.length) return null;
      if (typeof which === 'number') return sharedRooms48[which] || null;
      const ws = String(which);
      return sharedRooms48.find(r => String(r.name || '').includes(ws)) || null;
    } catch (e) { return null; }
  },

  /* ---------------- 环境：昼夜、天气、季节、年代调色 ---------------- */
  applyEnv(e) {
    if (!e) return;
    this.init();
    try { if (typeof un !== 'undefined') un = false; } catch (err) {}
    try { $t.setLive(false); } catch (err) {}
    try { X.timeManual = true; } catch (err) {}
    const w = e.weather || 'clear';
    try { $t.setWeather(w, true); X.weather = w; } catch (err) {}
    if (e.season) {
      try { Oe.setSeason(e.season); } catch (err) {}
      try { X.season = e.season; } catch (err) {}
    }
    if (e.clock) {
      const map = { morning: 0, noon: 1, dusk: 2, night: 3 };
      try {
        if (map[e.clock] != null) $t.setPreset(map[e.clock], true);
        else if (/^\d{1,2}:\d{2}$/.test(e.clock)) {
          const [hh, mm] = e.clock.split(':').map(Number);
          const yr = e.era || this.era || 2026;
          const mo = e.month != null ? e.month - 1 : (e.season === '冬' ? 11 : e.season === '秋' ? 9 : e.season === '春' ? 3 : 5);
          const day = e.day || 17;
          $t.applyClockNow(new Date(yr, mo, day, hh, mm));
        }
      } catch (err) {}
    }
    if (e.era) this.setEra(e.era, e.tint);
    else if (e.tint) this.setTint(e.tint);
    try { Je.setScene(w, $t.night > .5); } catch (err) {}
    const torchOn = e.torch != null ? !!e.torch : (e.clock === 'night' && w !== 'clear');
    try { if (typeof Mi !== 'undefined' && typeof Vc === 'function' && !!Mi !== torchOn) Vc(); } catch (err) {}
    try { nt && nt.setTorchVisible && nt.setTorchVisible(torchOn); } catch (err) {}
  },

  setEra(era, tint) {
    this.era = era || 2026;
    const is49 = this.era < 1950;
    const wantWalkers = !is49;
    try {
      for (const sys of [tf, patrol23]) {
        if (!sys) continue;
        if (sys.group && sys.group.isObject3D) sys.group.visible = wantWalkers;
        for (const k of Object.keys(sys)) {
          if (k === 'userData') continue;
          const v = sys[k];
          if (v && v.isObject3D && (v.isInstancedMesh || v.isMesh || v.isGroup)) v.visible = wantWalkers;
        }
      }
    } catch (e) {}
    try {
      for (const n of (Vr && Vr.npcs) || []) n.group.visible = !is49;
    } catch (e) {}
    if (nt) {
      const base = Object.assign({}, this.playerOrigStyle || nt.style || {});
      try { nt.setStyle(is49 ? Object.assign({}, base, { outfit: 'navy', hat: 'none' }) : base); } catch (e) {}
    }
    this.setTint(tint || (is49 ? 'era49' : 'none'));
    const layer = document.getElementById('st-layer');
    if (layer) layer.classList.toggle('era-49', is49);
  },

  setTint(t) {
    this.tint = t || 'none';
    document.querySelectorAll('.st-era-overlay').forEach(el => {
      el.className = 'st-era-overlay' + (this.tint === 'era49' ? ' era49' : this.tint === 'cold' ? ' cold' : this.tint === 'warm' ? ' warm' : '');
    });
  },

  /* ---------------- 演员池：Mx 精修模型 + 配饰 + 动作叠加 ---------------- */
  ensureActor(id) {
    if (this.actors.has(id)) return this.actors.get(id);
    this.init();
    const def = ST_CHARS[id];
    if (!def || !def.mx) return null;
    const holder = new Mt();
    holder.name = 'st-actor-' + id;
    let model = null;
    try { model = Mx(Object.assign({}, def.mx)); } catch (e) { console.warn('[ST] Mx build fail', id, e); }
    if (!model) return null;
    holder.add(model);
    model.visible = true;
    holder.visible = false;
    this.group.add(holder);
    const body = model.children[0];
    const head = body && body.children[0];
    const arms = body ? body.children.filter(c => c.userData && c.userData.grip) : [];
    const actor = {
      id, def, holder, model, body, head, arms,
      yaw: 0, phase: this._actorIdCounter++ * 1.71,
      palmL: this._computePalmLocal(arms[0]), palmR: this._computePalmLocal(arms[1]),
      gesture: 'idle', gestureT: 0, talkUntil: 0,
      walk: null, holdKind: def.hold || 'none', holdMeshes: [],
      accDone: false, fwdSign: 1, sideSignL: 1, sideSignR: -1
    };
    // Determine forward arm-swing sign in holder local space empirically once
    if (arms[1]) {
      holder.updateMatrixWorld(true);
      const a = arms[1], origX = a.rotation.x;
      a.rotation.x = origX + 0.5;
      holder.updateMatrixWorld(true);
      const pPlus = new k(); a.userData.grip.getWorldPosition(pPlus); holder.worldToLocal(pPlus);
      a.rotation.x = origX - 0.5;
      holder.updateMatrixWorld(true);
      const pMinus = new k(); a.userData.grip.getWorldPosition(pMinus); holder.worldToLocal(pMinus);
      a.rotation.x = origX;
      this.actors && (actor.fwdSign = (pPlus.z < pMinus.z ? 1 : -1));
    }
    if (arms[0]) {
      holder.updateMatrixWorld(true);
      const a = arms[0], origZ = a.rotation.z;
      a.rotation.z = origZ + 0.4;
      holder.updateMatrixWorld(true);
      const pPlus = new k(); a.userData.grip.getWorldPosition(pPlus); holder.worldToLocal(pPlus);
      a.rotation.z = origZ;
      actor.sideSignL = pPlus.x < 0 ? 1 : -1; // moving toward -X (actor's left)
    }
    this.buildAcc(actor);
    this.setActorHold(actor, actor.holdKind);
    this.actors.set(id, actor);
    return actor;
  },

  addMesh(parent, geo, color, pos, rot, extra) {
    const mat = new L(Object.assign({ color, roughness: .8 }, extra || {}));
    const m = new M(geo, mat);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    m.castShadow = true;
    parent.add(m);
    return m;
  },

  buildAcc(a) {
    if (a.accDone) return;
    a.accDone = true;
    const list = (a.def.acc || []);
    const body = a.body, head = a.head;
    for (const tag of list) {
      if (tag === 'scarf' && body) {
        const tex = StMakeCanvasTex(128, 128, (g, w, h) => {
          g.fillStyle = '#6e2430'; g.fillRect(0, 0, w, h);
          g.strokeStyle = 'rgba(235,210,180,.45)'; g.lineWidth = 3;
          for (let i = 0; i < w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
        });
        tex.wrapS = tex.wrapT = 1000; tex.repeat.set(4, 2);
        const ring = this.addMesh(body, new dn(.112, .034, 12, 28).rotateX(Math.PI / 2), '#ffffff', [0, .595, -.01], null, { map: tex, roughness: .92 });
        this.addMesh(body, new N(.055, .16, .018), '#ffffff', [.035, .515, -.115], [0.08, 0, -.16], { map: tex, roughness: .92 });
        this.addMesh(body, new N(.05, .13, .018), '#ffffff', [-.022, .53, -.118], [0.06, 0, .12], { map: tex, roughness: .92 });
        ring.userData.stTag = 'scarf';
      } else if (tag === 'keys' && body) {
        const r = new dn(.03, .006, 8, 16), m = new L({ color: '#c8a24e', metalness: .78, roughness: .3 });
        for (let i = 0; i < 4; i++) {
          const k1 = new M(r, m.clone()); k1.position.set(.175 + i * .008, .21, -.035 + i * .008); k1.rotation.y = i * .3; body.add(k1);
          this.addMesh(body, new N(.011, .032, .003), '#d6b258', [.175 + i * .008, .185, -.035 + i * .008], null, { metalness: .75, roughness: .32 });
        }
      } else if (tag === 'skirt49' && body) {
        const skirt = this.addMesh(body, new ot(.145, .235, .54, 22, 1, true), '#242730', [0, -.22, 0], null, { side: qt, roughness: .92 });
        skirt.castShadow = true;
        // Dye school jacket into indigo cotton blouse (torso direct-child meshes only; never head or hands)
        for (const ch of body.children.slice()) {
          if (ch.isMesh && ch !== skirt && ch !== head && ch.material) {
            ch.material = ch.material.clone();
            ch.material.color.multiply(new dt('#7f97c2'));
          }
        }
      } else if (tag === 'braids' && head) {
        for (const s of [-1, 1]) {
          for (let j = 0; j < 6; j++) this.addMesh(head, new Vt(.019 - j * .0014, 10, 8), '#1e1b19', [s * (.077 + (j % 2) * .003), -.04 - j * .026, .065], null, { roughness: .85 });
          this.addMesh(head, new ot(.012, .012, .008, 8), '#8f2c28', [s * .077, -.185, .065], null);
        }
      } else if (tag === 'robe' && body) {
        this.addMesh(body, new ot(.162, .205, .56, 24, 1, true), '#3b444f', [0, -.16, -.004], null, { side: qt, roughness: .9 });
      }
    }
  },

  _computePalmLocal(arm) {
    if (!arm || !arm.geometry) return new k(0, -0.58, -0.1);
    if (!arm.geometry.boundingBox) arm.geometry.computeBoundingBox();
    const cuffY = arm.geometry.boundingBox.min.y;
    const hand = arm.children.find(c => c.isMesh && c !== arm.userData.grip);
    const out = new k(0, cuffY - 0.06, -0.11);
    if (hand && hand.geometry && hand.geometry.attributes.position) {
      hand.updateMatrix();
      const pa = hand.geometry.attributes.position, v = new k(), acc = new k();
      let n = 0;
      for (let j = 0; j < pa.count; j++) {
        v.fromBufferAttribute(pa, j).applyMatrix4(hand.matrix);
        if (v.y <= cuffY - 0.025 && v.y >= cuffY - 0.095) { acc.add(v); n++; }
      }
      if (n > 4) out.copy(acc.divideScalar(n));
    }
    return out;
  },

  _placeProp(a, g) {
    const side = g.userData.holdSide != null ? g.userData.holdSide : 1;
    const arm = a.arms[side];
    if (!arm || !a.body) return;
    arm.updateMatrix();
    const pl = side === 0 ? (a.palmL || new k(0, -0.58, -0.1)) : (a.palmR || new k(0, -0.58, -0.1));
    const p = (a._tmpP || (a._tmpP = new k())).copy(pl).applyMatrix4(arm.matrix);
    const bo = g.userData.baseOff || [0, 0, 0], hr = g.userData.holdRot || [0, 0, 0];
    g.position.set(p.x + bo[0], p.y + bo[1], p.z + bo[2]);
    g.rotation.set(hr[0], hr[1], hr[2]);
  },

  palmWorldPos(a, sideIdx) {
    const arm = a.arms[sideIdx];
    if (!arm) return a.holder.position.clone();
    a.holder.updateMatrixWorld(true);
    const pl = sideIdx === 0 ? a.palmL : a.palmR;
    return arm.localToWorld(pl.clone());
  },

  setActorHold(a, kind) {
    if (a.holdKind === kind && a.holdMeshes.length) return;
    for (const m of a.holdMeshes) { if (m.parent) m.parent.remove(m); }
    a.holdMeshes = [];
    a.holdKind = kind || 'none';
    if (!kind || kind === 'none' || !a.body || !a.arms.length) return;
    const put = (sideIdx, buildFn, baseOff, holdRot) => {
      const g = new Mt();
      buildFn(g);
      g.userData.holdSide = sideIdx;
      g.userData.baseOff = baseOff || [0, -0.02, -0.035];
      g.userData.holdRot = holdRot || [0.32, 0, sideIdx === 0 ? 0.12 : -0.12];
      a.body.add(g);
      a.holdMeshes.push(g);
      this._placeProp(a, g);
    };
    if (kind === 'book') {
      put(0, g => {
        this.addMesh(g, new N(.15, .21, .03), '#233650', [0, 0, 0]);
        this.addMesh(g, new N(.142, .2, .026), '#ece4d0', [0, 0, -.004]);
        this.addMesh(g, new N(.018, .21, .032), '#1b2b42', [-.07, 0, 0]);
      }, [0, -0.01, -0.05], [0.3, 0, 0.1]);
    } else if (kind === 'notebook') {
      put(1, g => {
        this.addMesh(g, new N(.13, .18, .016), '#b48b54', [0, 0, 0]);
        this.addMesh(g, new N(.122, .17, .014), '#f2ead8', [0, 0, -.004]);
      }, [0, -0.01, -0.05], [0.36, 0, -0.1]);
    } else if (kind === 'clipboard' || kind === 'folder') {
      put(1, g => {
        this.addMesh(g, new N(.22, .29, .012), kind === 'folder' ? '#3a2b22' : '#6d4d32', [0, 0, 0]);
        this.addMesh(g, new N(.198, .26, .006), '#f2ebd8', [0, -.005, -.009]);
        if (kind === 'clipboard') this.addMesh(g, new N(.07, .022, .02), '#9aa0a6', [0, .14, -.005]);
      }, [0.01, -0.01, -0.055], [0.34, 0, -0.1]);
    } else if (kind === 'papers') {
      put(1, g => {
        for (let i = 0; i < 4; i++) this.addMesh(g, new N(.2, .27, .004), i % 2 ? '#f7f2e6' : '#e8e2d2', [0, i * .002, -i * .005], [0, 0, i * .03]);
      }, [0, -0.01, -0.05], [0.42, 0, -0.08]);
    } else if (kind === 'ball') {
      put(1, g => {
        this.addMesh(g, new Vt(.12, 20, 14), '#b65a26', [0, 0, 0], null, { roughness: .72 });
      }, [0, -0.11, -0.02], [0, 0, 0]);
    } else if (kind === 'letter') {
      put(1, g => {
        this.addMesh(g, new N(.14, .2, .004), '#efe3c2', [0, 0, 0]);
      }, [0, -0.015, -0.05], [0.42, 0, -0.08]);
    } else if (kind === 'lantern') {
      put(1, g => {
        this.addMesh(g, new dn(.016, .004, 8, 14), '#2d2b28', [0, 0, 0], null, { metalness: .5 });
        this.addMesh(g, new ot(.035, .045, .014, 12), '#2d2b28', [0, -.028, 0]);
        this.addMesh(g, new ot(.03, .03, .075, 12), '#ffcf70', [0, -.072, 0], null, { emissive: '#ffb845', emissiveIntensity: 1.2 });
        this.addMesh(g, new ot(.04, .032, .018, 12), '#2d2b28', [0, -.118, 0]);
      }, [0, -0.015, -0.01], [0, 0, 0]);
    } else if (kind === 'flashlight') {
      put(1, g => {
        this.addMesh(g, new ot(.02, .022, .16, 12), '#2b3036', [0, -.06, 0], null, { metalness: .5, roughness: .4 });
        this.addMesh(g, new ot(.028, .024, .035, 12), '#3b424a', [0, -.14, 0], null, { metalness: .6, roughness: .35 });
      }, [0, -0.01, -0.02], [Math.PI / 2, 0, 0]);
    }
  },

  placeActors(list, hideOthers = true) {
    this.spawnCast(list, !hideOthers);
  },

  spawnCast(list, keepOthers = false) {
    this.init();
    list = list || [];
    if (keepOthers) {
      const prevVis = new Map();
      for (const [id, a] of this.actors) prevVis.set(id, a.holder.visible);
      this._applyCastItems(list, false);
      for (const [id, v] of prevVis) {
        if (list.some(x => x && x.id === id)) continue;
        const a = this.actors.get(id);
        if (a) a.holder.visible = v;
      }
      return;
    }
    this._applyCastItems(list, true);
  },

  _applyCastItems(list, hideOthers) {
    const wanted = new Set();
    const placed = [];
    for (const item of (list || [])) {
      if (!item || !item.id) continue;
      const a = this.ensureActor(item.id);
      if (!a) continue;
      wanted.add(item.id);
      placed.push({ item, a });
      if (item.hidden) { a.holder.visible = false; continue; }
      a.holder.visible = true;
      if (item.at) {
        const p = this.loc(item.at);
        a.holder.position.set(p.x, p.y != null ? p.y : 0, p.z);
        a.yaw = p.yaw != null ? p.yaw : a.yaw;
      }
      if (item.gesture) { a.gesture = item.gesture; a.gestureT = 0; }
      if (item.hold != null) this.setActorHold(a, item.hold);
    }
    for (const { item, a } of placed) {
      if (item.hidden) continue;
      if (item.faceTo) {
        const t = this.posOfChar(item.faceTo);
        if (t) a.yaw = Math.atan2(-(t.x - a.holder.position.x), -(t.z - a.holder.position.z));
      }
      if (item.yaw != null) a.yaw = item.yaw;
      a.holder.rotation.y = a.yaw;
    }
    if (hideOthers) for (const [id, a] of this.actors) if (!wanted.has(id)) a.holder.visible = false;
  },

  clearCast() {
    for (const [, a] of this.actors) { a.holder.visible = false; a.walk = null; a.gesture = 'idle'; a.talkUntil = 0; }
    if (nt) try { nt.setActionPose && nt.clearActionPose(); } catch (e) {}
    try { if (nt && nt.isSitting) nt.standUp(); } catch (e) {}
  },

  posOfChar(id) {
    if (!id || id === 'me') {
      return nt ? { x: nt.position.x, y: nt.position.y || 0, z: nt.position.z, yaw: nt.yaw } : null;
    }
    const a = this.actors.get(id);
    if (a && a.holder.visible) return { x: a.holder.position.x, y: a.holder.position.y || 0, z: a.holder.position.z, yaw: a.holder.rotation.y };
    return null;
  },

  placePlayer(at, pose, prop, extra) {
    if (!nt) return;
    this.init();
    const p = this.loc(at);
    try { if (nt.isSitting) nt.standUp(); } catch (e) {}
    try { if (we && we.active) we.exit && we.exit(); } catch (e) {}
    nt.place(p.x, p.z, p.yaw != null ? p.yaw : (extra && extra.yaw != null ? extra.yaw : 0));
    if (p.y != null || (extra && extra.y != null)) try { nt.position.y = extra && extra.y != null ? extra.y : p.y; } catch (e) {}
    nt.viewMode = (extra && extra.firstPerson) ? 0 : 1;
    nt.pitch = 0;
    nt.resetInput();
    nt.enterActionView();
    nt.cameraLocked = true;
    nt.avatar.visible = nt.viewMode === 1;
    if (nt.fill) nt.fill.visible = nt.avatar.visible;
    if (!pose || pose === 'idle') nt.clearActionPose();
    else nt.setActionPose(pose, nt.yaw);
    this.setPlayerProp(prop || 'none');
  },

  setPlayerProp(kind) {
    if (this.playerProp) {
      if (this.playerProp.parent) this.playerProp.parent.remove(this.playerProp);
      this.playerProp = null;
    }
    this.playerPropKind = kind || 'none';
    if (!nt || !this.playerPropKind || this.playerPropKind === 'none') return;
    let anchor = null;
    try { anchor = nt.getActionAnchor(kind === 'book' || kind === 'letter' ? 'left' : 'right'); } catch (e) {}
    if (!anchor) return;
    const g = new Mt();
    if (kind === 'letter') this.addMesh(g, new N(.14, .004, .19), '#efe1bd', [0, -.22, -.04], [0.4, 0, 0]);
    else if (kind === 'book') this.addMesh(g, new N(.15, .21, .028), '#283d5c', [0, -.24, -.05], [0.5, 0, 0]);
    else if (kind === 'lantern') {
      this.addMesh(g, new ot(.03, .03, .07, 10), '#ffcf70', [0, -.26, -.05], null, { emissive: '#ffb845', emissiveIntensity: 1.3 });
      this.addMesh(g, new ot(.038, .038, .015, 10), '#2d2b28', [0, -.305, -.05]);
    } else if (kind === 'flashlight') {
      this.addMesh(g, new ot(.022, .026, .17, 12).rotateX(Math.PI / 2), '#2b3036', [0, -.24, -.1], [0.3, 0, 0], { metalness: .5, roughness: .4 });
    }
    anchor.add(g);
    this.playerProp = g;
  },

  releasePlayer(third = true) {
    if (!nt) return;
    this.setPlayerProp('none');
    try { nt.clearActionPose(); } catch (e) {}
    try { if (nt.isSitting) nt.standUp(); } catch (e) {}
    nt.cameraLocked = false;
    nt.enabled = true;
    nt.viewMode = third ? 1 : 0;
    nt.pitch = third ? -0.12 : 0;
    nt.avatar.visible = third;
    if (nt.fill) nt.fill.visible = third;
    nt.resetInput();
  },

  holdPlayerStill() {
    if (!nt) return;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) {}
    nt.enabled = false;
    nt.resetInput();
    nt.cameraLocked = true;
  },

  walkActor(id, target, speed = 1.6) {
    const a = this.ensureActor(id);
    if (!a) return;
    const p = this.loc(target);
    a.holder.visible = true;
    a.walk = { tx: p.x, tz: p.z, speed: speed || 1.6 };
  },

  anyWalking() {
    for (const [, a] of this.actors) if (a.walk && a.holder.visible) return true;
    return false;
  },

  /* ---------------- 机位预设与平滑运镜 ---------------- */
  charHead(id) {
    const p = this.posOfChar(id);
    if (!p) return new k(0, 1.5, 0);
    return new k(p.x, p.y + (id === 'me' ? 1.52 : 1.50), p.z);
  },

  safeCam(targetPos, desiredPos) {
    const tryPt = (x, y, z) => {
      if (y < 0.65) return false;
      try { if (typeof Ji === 'function' && Oe.colliders && Ji(x, z, 0.3, Oe.colliders).hit) return false; } catch (e) {}
      return true;
    };
    if (tryPt(desiredPos.x, desiredPos.y, desiredPos.z)) return desiredPos;
    for (const f of [0.78, 0.62, 0.48, 0.35, 0.24]) {
      const p = targetPos.clone().lerp(desiredPos, f);
      if (tryPt(p.x, p.y, p.z)) return p;
    }
    // try rotated angles around target
    const dx = desiredPos.x - targetPos.x, dz = desiredPos.z - targetPos.z;
    for (const ang of [0.5, -0.5, 1.0, -1.0, 1.5, -1.5, 2.2, -2.2]) {
      const c = Math.cos(ang), s = Math.sin(ang);
      const px = targetPos.x + dx * c - dz * s, pz = targetPos.z + dx * s + dz * c;
      if (tryPt(px, desiredPos.y, pz)) return new k(px, desiredPos.y, pz);
    }
    return desiredPos;
  },

  buildShot(spec) {
    if (!spec) return null;
    if (typeof spec === 'function') { try { spec = spec(this); } catch (e) { return null; } }
    if (typeof spec === 'string') spec = { type: spec };
    if (spec && spec.type === 'roomCam') {
      const s = this.roomCam(spec.room, spec.c, spec.l, spec.fov);
      return { pos: new k(s.pos[0], s.pos[1], s.pos[2]), look: new k(s.look[0], s.look[1], s.look[2]), fov: s.fov || 48 };
    }
    if (Array.isArray(spec.pos) && Array.isArray(spec.look)) {
      return { pos: new k(spec.pos[0], spec.pos[1], spec.pos[2]), look: new k(spec.look[0], spec.look[1], spec.look[2]), fov: spec.fov || 50 };
    }
    const type = spec.type || 'wide';
    const A = spec.a || spec.speaker || 'shen';
    const Bch = spec.b || spec.target || 'me';
    const side = spec.side != null ? spec.side : 1;
    const ha = this.charHead(A), hb = this.charHead(Bch);
    if (type === 'wide' || type === 'establish') {
      const center = spec.at ? (() => { const l = this.loc(spec.at); return new k(l.x, (l.y || 0) + 1.2, l.z); })() : ha.clone().lerp(hb, 0.5);
      const off = spec.offset || [6, 5.5, 10];
      const pos = new k(center.x + off[0], center.y + off[1], center.z + off[2]);
      return { pos: this.safeCam(center, pos), look: new k(center.x + (spec.lookOffset ? spec.lookOffset[0] : 0), center.y + (spec.lookOffset ? spec.lookOffset[1] : 0), center.z + (spec.lookOffset ? spec.lookOffset[2] : 0)), fov: spec.fov || 50 };
    }
    if (type === 'ots') {
      const dir = ha.clone().sub(hb); dir.y = 0;
      const len = dir.length() || 1; dir.divideScalar(len);
      const perp = new k(-dir.z, 0, dir.x).multiplyScalar(side);
      const pos = hb.clone().addScaledVector(dir, -1.05).addScaledVector(perp, 0.8);
      pos.y = hb.y + 0.22;
      const look = ha.clone(); look.y -= 0.05;
      return { pos: this.safeCam(ha, pos), look, fov: spec.fov || 40 };
    }
    if (type === 'cu' || type === 'mcu') {
      const dist = type === 'cu' ? 1.55 : 2.25;
      const yaw = this.posOfChar(A) ? this.posOfChar(A).yaw : 0;
      let chosen = null;
      const clearOfOthers = (pos) => {
        const dx = ha.x - pos.x, dz = ha.z - pos.z, len2 = dx * dx + dz * dz || 1;
        for (const [oid, oa] of this.actors) {
          if (oid === A || !oa.holder.visible) continue;
          const op = oa.holder.position;
          if (Math.hypot(op.x - pos.x, op.z - pos.z) < 0.85) return false;
          const t = ((op.x - pos.x) * dx + (op.z - pos.z) * dz) / len2;
          if (t > 0.05 && t < 0.92) {
            const cx = pos.x + dx * t, cz = pos.z + dz * t;
            if (Math.hypot(op.x - cx, op.z - cz) < 0.46) return false;
          }
        }
        return true;
      };
      const angles = [0.32 * side, -0.32 * side, 0.08 * side, 0.55 * side, -0.55 * side, 0.85 * side, -0.85 * side];
      for (let ai = 0; ai < angles.length; ai++) {
        const ang = yaw + angles[ai];
        const fc = new k(-Math.sin(ang), 0, -Math.cos(ang));
        const pos = ha.clone().addScaledVector(fc, dist);
        pos.y = ha.y - (type === 'cu' ? 0.04 : 0.15) + (spec.elev || 0);
        chosen = pos;
        if (clearOfOthers(pos)) break;
      }
      return { pos: this.safeCam(ha, chosen), look: ha.clone().add(new k(0, type === 'cu' ? -0.04 : -0.16, 0)), fov: spec.fov || (type === 'cu' ? 36 : 42) };
    }
    if (type === 'two') {
      const mid = ha.clone().lerp(hb, 0.5);
      const d = hb.clone().sub(ha); d.y = 0;
      const len = d.length() || 1; d.divideScalar(len);
      const perp = new k(-d.z, 0, d.x).multiplyScalar(side);
      const dist = Math.max(3.4, len * 1.45);
      const pos = mid.clone().addScaledVector(perp, dist);
      pos.y = mid.y + 0.55 + (spec.elev || 0);
      return { pos: this.safeCam(mid, pos), look: new k(mid.x, mid.y - 0.12, mid.z), fov: spec.fov || 45 };
    }
    if (type === 'low' || type === 'high') {
      const base = this.buildShot({ type: 'ots', a: A, b: Bch, side });
      base.pos.y = type === 'low' ? 1.05 : 5.6;
      base.fov = spec.fov || (type === 'low' ? 46 : 52);
      return base;
    }
    if (type === 'pov') {
      const p = this.posOfChar('me');
      const eye = new k(p.x, p.y + 1.58, p.z);
      const look = spec.lookAt ? (() => { const l = this.loc(spec.lookAt); return new k(l.x, l.y != null ? l.y + 1.4 : 1.4, l.z); })() : (spec.atChar ? this.charHead(spec.atChar) : hb);
      const fwd = look.clone().sub(eye).normalize();
      return { pos: eye.clone(), look: eye.clone().addScaledVector(fwd, 5), fov: spec.fov || 58 };
    }
    const center = this.charHead(A);
    return { pos: new k(center.x + 2, center.y + 1.5, center.z + 3), look: center, fov: spec.fov || 48 };
  },

  setShot(spec, dur, ease) {
    const s = typeof spec === 'object' && spec.pos && Array.isArray(spec.pos) ? this.buildShot(spec) : this.buildShot(spec);
    if (!s) return Promise.resolve();
    this.holdPlayerStill();
    this.camDrift = null;
    if (nt && nt.avatar) {
      const spT = typeof spec === 'object' && spec ? spec.type : null;
      const focusA = typeof spec === 'object' && spec ? (spec.a || spec.speaker || 'shen') : 'shen';
      const hideP = (spT === 'cu' || spT === 'mcu' || spT === 'ots' || spT === 'two' || spT === 'roomCam') && !(typeof spec === 'object' && spec && spec.showPlayer);
      const pv = !hideP && nt.viewMode === 1;
      nt.avatar.visible = pv;
      if (nt.fill) nt.fill.visible = pv;
    }
    if (!dur) {
      this.cameraCur.pos.copy(s.pos); this.cameraCur.look.copy(s.look); this.cameraCur.fov = s.fov;
      Ke.position.copy(s.pos); Ke.fov = s.fov; Ke.updateProjectionMatrix(); Ke.lookAt(s.look);
      this.cameraTween = null;
      return Promise.resolve();
    }
    return new Promise(res => {
      this.cameraTween = {
        fromPos: Ke.position.clone(), fromLook: this.cameraCur.look.clone(), fromFov: Ke.fov,
        toPos: s.pos, toLook: s.look, toFov: s.fov, t: 0, dur: Math.max(0.05, dur), ease: ease || 'inout', done: res, token: this.runToken
      };
    });
  },

  setDrift(vec, lookDrift) {
    this.camDrift = { vec: vec || [0, 0, 0], look: lookDrift || [0, 0, 0] };
  },

  /* ---------------- 年代与现代道具组 ---------------- */
  clearProps() {
    if (!this.propGroup) return;
    while (this.propGroup.children.length) {
      const ch = this.propGroup.children[0];
      this.propGroup.remove(ch);
    }
    for (const o of this.propOwned) {
      try { if (o.isTexture) o.dispose(); else if (o.dispose) o.dispose(); } catch (e) {}
    }
    this.propOwned = [];
  },

  ownMat(m) { this.propOwned.push(m); if (m.map) this.propOwned.push(m.map); return m; },
  pBox(parent, w, h, d, color, x, y, z, ry, extra) {
    const mat = this.ownMat(new L(Object.assign({ color, roughness: .85 }, extra || {})));
    const geo = this.ownMat(new N(w, h, d));
    const m = new M(geo, mat);
    m.position.set(x, y, z); if (ry) m.rotation.y = ry;
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  },

  bannerTex(text, bg, fg) {
    return this.ownMat(StMakeCanvasTex(1024, 160, (g, w, h) => {
      g.fillStyle = bg || '#b52b24'; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < w; i += 24) g.fillRect(i, 0, 2, h);
      g.fillStyle = fg || '#fff4dc';
      g.font = 'bold 84px "Songti SC", SimSun, serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(text, w / 2, h / 2 + 4);
    }));
  },

  buildPropKit(kit, originSpec) {
    this.init();
    const base = this.loc(originSpec || { x: 0, z: 0 });
    const g = new Mt();
    const bx = 0, bz = 0;
    const R = base.indoor || null;
    const lowTier = this.isLowTier();
    const box = (w, h, d, c, x, y, z, ry, extra) => {
      const m = new M(new N(w, h, d), new L(Object.assign({ color: c, roughness: .85 }, extra || {})));
      m.position.set(x, y, z); if (ry) m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      this.propOwned.push(m.geometry, m.material);
      return m;
    };
    const cyl = (rt, rb, h, c, x, y, z, extra) => {
      const m = new M(new ot(rt, rb, h, 16), new L(Object.assign({ color: c, roughness: .8 }, extra || {})));
      m.position.set(x, y, z); m.castShadow = true;
      g.add(m);
      this.propOwned.push(m.geometry, m.material);
      return m;
    };
    const lantern = (x, y, z) => {
      cyl(.09, .1, .025, '#2e2a24', x, y - .13, z);
      cyl(.08, .08, .2, '#ffd27a', x, y, z, { emissive: '#ffb345', emissiveIntensity: 1.4 });
      cyl(.07, .09, .025, '#2e2a24', x, y + .13, z);
      const hm = new se({ map: StGlowTex(), transparent: true, opacity: .8, depthWrite: false, side: qt });
      const hmG = new Pt(1.25, 1.25);
      const halo = new M(hmG, hm);
      halo.position.set(x, y, z); halo.userData.stHalo = true;
      g.add(halo); this.propOwned.push(hmG, hm);
    };
    const crate = (x, y, z, label, ry) => {
      box(1.05, .72, .72, '#7a5836', x, y + .36, z, ry || 0);
      box(1.08, .07, .75, '#5d4025', x, y + .68, z, ry || 0);
      box(1.08, .07, .75, '#5d4025', x, y + .06, z, ry || 0);
      if (label) {
        const t = StMakeCanvasTex(256, 128, (gg, w, h) => {
          gg.fillStyle = '#8b663f'; gg.fillRect(0, 0, w, h);
          gg.strokeStyle = '#3b2817'; gg.lineWidth = 6; gg.strokeRect(6, 6, w - 12, h - 12);
          gg.fillStyle = '#23170d'; gg.font = 'bold 72px SimSun, serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText(label, w / 2, h / 2 + 2);
        });
        const pm = new se({ map: t });
        const pg = new Pt(.62, .31);
        const pmesh = new M(pg, pm); pmesh.position.set(x, y + .38, z); pmesh.rotation.y = ry || 0;
        // place label on local -Z face of rotated crate
        const ang = ry || 0;
        pmesh.position.set(x + Math.sin(ang) * -.365, y + .38, z + Math.cos(ang) * -.365);
        g.add(pmesh); this.propOwned.push(t, pg, pm);
      }
    };

    if (kit === 'card_catalog') {
      // Vintage camphorwood library card-catalog cabinet: 12x8 drawer grid texture + pulled drawer #12-3-7 + iron box on top
      const cabW = 3.4, cabH = 2.12, cabD = 0.64;
      box(cabW, cabH, cabD, '#4b311d', 0, cabH / 2, 0);
      box(cabW + .1, .07, cabD + .08, '#342111', 0, cabH + .035, 0);
      box(cabW + .08, .12, cabD + .06, '#342111', 0, .06, 0);
      // Drawer face grid canvas (12 columns x 8 rows = 96 small drawers)
      const tex = StMakeCanvasTex(1024, 640, (gg, w, h) => {
        gg.fillStyle = '#593b22'; gg.fillRect(0, 0, w, h);
        const cols = 12, rows = 8, cw = (w - 40) / cols, rh = (h - 40) / rows;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const x = 20 + c * cw, y = 20 + r * rh;
          gg.fillStyle = (r * 3 + c) % 5 === 0 ? '#6a482b' : '#5e3f25';
          gg.fillRect(x + 3, y + 3, cw - 6, rh - 6);
          gg.strokeStyle = '#2d1b0d'; gg.lineWidth = 2; gg.strokeRect(x + 3, y + 3, cw - 6, rh - 6);
          // brass label holder
          gg.fillStyle = '#b89449'; gg.fillRect(x + cw / 2 - 17, y + 15, 34, 22);
          gg.fillStyle = '#efe4c4'; gg.fillRect(x + cw / 2 - 14, y + 18, 28, 16);
          // handle
          gg.fillStyle = '#c8a24e'; gg.fillRect(x + cw / 2 - 11, y + 44, 22, 6);
          // row-col tiny number
          gg.fillStyle = '#3b2714'; gg.font = '10px SimSun, serif'; gg.textAlign = 'center';
          gg.fillText((r + 1) + '-' + (c + 1), x + cw / 2, y + rh - 9);
        }
      });
      const faceM = new se({ map: tex, roughness: .78 });
      const faceG = new Pt(cabW - .1, cabH - .14);
      const face = new M(faceG, faceM); face.position.set(0, cabH / 2 + .01, cabD / 2 + .008); g.add(face);
      this.propOwned.push(tex, faceM, faceG);
      // One half-pulled open drawer sticking out near left-middle (12th row band area)
      box(.48, .22, .56, '#6b482b', -.55, 1.42, cabD / 2 + .22);
      box(.5, .04, .58, '#2c1d10', -.55, 1.55, cabD / 2 + .22);
      for (let k = 0; k < 5; k++) box(.42, .006, .2, '#efe3c4', -.55, 1.55 + k * .005, cabD / 2 + .3 + k * .015, .05 * k);
      // Iron box on top of cabinet (铁盒)
      box(.62, .26, .4, '#2c333a', .85, cabH + .2, -.04, 0, { metalness: .4, roughness: .55 });
      box(.65, .04, .43, '#3b444d', .85, cabH + .35, -.04, 0, { metalness: .45, roughness: .5 });
      box(.1, .06, .03, '#b98f3e', .85, cabH + .24, .17, 0, { metalness: .7, roughness: .3 });
      // Brass plaque on cabinet top
      box(1.3, .12, .04, '#b98f3e', 0, cabH + .11, cabD / 2 - .02, 0, { metalness: .6, roughness: .35 });
    } else if (kit === 'club_stalls') {
      // Outdoor club recruitment stalls: 3 long tables, standing signboards, overhead banner
      const labels = [['天文社 · 星图', '#284b6e'], ['戏剧社 · 明心', '#8b2e28'], ['篮球社 · 三对三', '#a85b22']];
      labels.forEach((L, i) => {
        const tx = -2.4 + i * 2.4;
        box(1.9, .76, .78, '#d8be8c', tx, .38, 0);
        box(1.94, .05, .82, '#b99b68', tx, .78, 0);
        // Signboard pole & board
        cyl(.03, .03, 1.7, '#4b3b2a', tx - .72, .85, -.42);
        cyl(.03, .03, 1.7, '#4b3b2a', tx + .72, .85, -.42);
        box(1.62, .62, .05, L[1], tx, 1.48, -.42);
        const st = StMakeCanvasTex(512, 192, (gg, w, h) => {
          gg.fillStyle = L[1]; gg.fillRect(0, 0, w, h);
          gg.strokeStyle = 'rgba(255,240,205,.7)'; gg.lineWidth = 5; gg.strokeRect(8, 8, w - 16, h - 16);
          gg.fillStyle = '#fff3d4'; gg.font = 'bold 56px SimSun, serif'; gg.textAlign = 'center'; gg.fillText(L[0], w / 2, 116);
        });
        const spm = new se({ map: st }); const spg = new Pt(1.54, .56);
        const face = new M(spg, spm); face.position.set(tx, 1.48, -.392); g.add(face);
        this.propOwned.push(st, spm, spg);
        // Flyers & folding stools
        for (let f = 0; f < 4; f++) box(.22, .008, .3, f % 2 ? '#f8f2e2' : '#efe2be', tx - .5 + f * .3, .81 + f * .003, .12, f * .3);
        box(.36, .42, .36, '#6d5136', tx + .4, .21, 1.05);
      });
      // Overhead recruitment banner on tall poles behind
      cyl(.06, .07, 4.2, '#5c3f26', -4.2, 2.1, -1.2);
      cyl(.06, .07, 4.2, '#5c3f26', 4.2, 2.1, -1.2);
      const bt = this.bannerTex('百团大战 · 明心招新', '#1e5448', '#fff3d4');
      const bg = new Pt(7.8, 1.2), bm = new L({ map: bt, side: qt, roughness: .85 });
      const ban = new M(bg, bm); ban.position.set(0, 3.62, -1.2); g.add(ban);
      this.propOwned.push(bg, bm);
    } else if (kit === 'bell_closet') {
      // Bell tower east closet: brick piers, heavy iron casket with brass bands & wax seal, gears, ropes, lantern
      const brick = '#4a3229', iron = '#23282d', brass = '#b98f3e';
      box(1.1, 3.2, .8, brick, -2.6, 1.6, -1.5);
      box(1.1, 3.2, .8, brick, 2.6, 1.6, -1.5);
      box(6.3, .5, .9, '#3c2a22', 0, 3.35, -1.5);
      // Overhead wooden beam & hanging pulley + rope
      box(5.2, .24, .28, '#3d2b1d', 0, 3.05, -.35);
      cyl(.16, .16, .06, '#2b2e32', 0, 2.82, -.35, { metalness: .5 });
      cyl(.014, .014, 1.8, '#8d7552', .13, 1.85, -.35);
      // The iron casket (铁函) on timber sleepers
      box(1.9, .14, .32, '#4c3522', 0, .07, -.32);
      box(1.9, .14, .32, '#4c3522', 0, .07, .32);
      box(1.52, .72, .78, iron, 0, .5, 0, 0, { metalness: .45, roughness: .55 });
      box(1.56, .1, .82, '#2d3339', 0, .89, 0, 0, { metalness: .5, roughness: .5 });
      for (const bx1 of [-.58, 0, .58]) box(.07, .82, .82, brass, bx1, .54, 0, 0, { metalness: .7, roughness: .3 });
      box(.14, .18, .06, brass, 0, .72, .41, 0, { metalness: .72, roughness: .28 });
      // Vermilion seal paper on casket lid edge
      box(.1, .36, .01, '#b82820', 0, .62, .412, .06);
      // Brass gear assembly on stand to right
      box(.55, .9, .55, '#3b2b20', 1.55, .45, -.45);
      for (const [r, y, z] of [[.42, 1.25, -.45], [.28, 1.62, -.45], [.2, 1.05, -.1]]) {
        cyl(r, r, .06, brass, 1.55, y, z, { metalness: .75, roughness: .28 });
      }
      // Rope coil & crates & lantern
      cyl(.42, .46, .22, '#8b7350', -1.6, .11, .35);
      cyl(.3, .32, .24, '#2b241c', -1.6, .12, .35);
      crate(-1.95, 0, -1.05, '钟阁', .18);
      lantern(.95, .22, .55);
      lantern(-.85, 1.0, -.05);
    } else if (kit === 'evidence_table') {
      // Compact desk + lamp + papers + two side crates (no tall shelf), safe on stages or rooms
      box(1.65, .75, .86, '#4b3624', bx, .375, bz);
      box(1.7, .04, .9, '#634830', bx, .77, bz);
      cyl(.08, .1, .025, '#b89344', bx - .55, .8, bz - .12, { metalness: .6, roughness: .3 });
      box(.3, .12, .2, '#1f5b3c', bx - .55, 1.08, bz - .12, 0, { emissive: '#2e8a58', emissiveIntensity: .65 });
      box(.05, .26, .05, '#b89344', bx - .55, .92, bz - .12, 0, { metalness: .6 });
      for (let i = 0; i < 5; i++) box(.2, .006, .27, i % 2 ? '#efe2bf' : '#e2cfa4', bx - .1 + i * .05, .795 + i * .006, bz + .06 + (i % 2) * .04, i * .25);
      box(.42, .06, .3, '#2d3c56', bx + .5, .815, bz - .08, -.12);
      crate(bx - 1.45, 0, bz + .35, '旧档', .25);
      crate(bx + 1.42, 0, bz + .5, '1949', -.35);
      // lamp halo
      const hm = new se({ map: StGlowTex(), transparent: true, opacity: .62, depthWrite: false, side: qt });
      const hg = new Pt(1.5, 1.5);
      const halo = new M(hg, hm); halo.position.set(bx - .55, 1.06, bz + .05); halo.userData.stHalo = true;
      g.add(halo); this.propOwned.push(hm, hg);
    } else if (kit === 'archive_1949' || kit === 'archive_modern') {
      const cz = bz, cx = bx;
      box(2.4, .82, 1.05, '#4b3624', cx, .41, cz); // desk
      box(2.45, .05, 1.1, '#634830', cx, .84, cz);
      lantern(cx - .85, 1.12, cz - .1);
      // green banker's lamp
      cyl(.11, .13, .03, '#b89344', cx + .7, .87, cz + .05, { metalness: .6, roughness: .3 });
      box(.36, .14, .24, '#1f5b3c', cx + .7, 1.16, cz + .05, 0, { emissive: '#2e8a58', emissiveIntensity: .5 });
      // letters & ledger papers on desk
      for (let i = 0; i < 6; i++) box(.22, .008, .3, i % 2 ? '#efe2bf' : '#e4d2a7', cx - .25 + i * .08, .87 + i * .007, cz + .05 + (i % 3) * .05, i * .22);
      // crates & shelves around
      crate(cx - 2.2, 0, cz - 1.3, '图书', .3);
      crate(cx - 2.0, .72, cz - 1.4, '1949', -.1);
      crate(cx + 2.3, 0, cz - 1.5, '档案', -.4);
      crate(cx + 1.8, 0, cz + 1.7, '校史', .8);
      box(3.2, 2.2, .45, '#4d3927', cx, 1.1, cz - 2.4);
      for (let i = 0; i < 8; i++) box(.32, .42, .36, i % 2 ? '#8e7d5c' : '#6f5f43', cx - 1.3 + i * .37, 1.7, cz - 2.15);
    } else if (kit === 'era49_courtyard') {
      crate(bx - 3.2, 0, bz - 2.5, '图书', .25);
      crate(bx - 2.1, 0, bz - 2.8, '理化', -.2);
      crate(bx - 2.6, .72, bz - 2.6, '捐赠', .1);
      crate(bx + 3.4, 0, bz - 2.2, '煤', .4);
      // hand cart
      box(1.7, .1, .95, '#6e4d2d', bx + .4, .62, bz - 3.2);
      const w1 = new M(new dn(.36, .04, 8, 20), new L({ color: '#2b241e', roughness: .8 })); w1.rotation.y = Math.PI / 2; w1.position.set(bx - .2, .38, bz - 3.72); g.add(w1); this.propOwned.push(w1.geometry, w1.material);
      const w2 = w1.clone(); w2.position.set(bx - .2, .38, bz - 2.68); g.add(w2); this.propOwned.push(w2.geometry, w2.material);
      box(1.1, .07, .07, '#5c3f25', bx + 1.4, .68, bz - 3.55, -.1);
      box(1.1, .07, .07, '#5c3f25', bx + 1.4, .68, bz - 2.85, .1);
      // banner between two poles
      cyl(.05, .06, 3.6, '#5b4026', bx - 3.5, 1.8, bz - 4.4);
      cyl(.05, .06, 3.6, '#5b4026', bx + 3.5, 1.8, bz - 4.4);
      const bt = this.bannerTex('教书育人  明心知往');
      const bg = new Pt(6.6, 1.03);
      const bm = new L({ map: bt, roughness: .9 });
      const banner = new M(bg, bm);
      banner.position.set(bx, 3.0, bz - 4.4);
      g.add(banner); this.propOwned.push(bg, bm);
      lantern(bx - 3.4, .2, bz - 2.4);
      lantern(bx + 3.4, .2, bz - 2.6);
    } else if (kit === 'classroom49' || kit === 'classroom_modern') {
      // Built in group-local coordinates; group origin carries world position & room rotation
      const y0 = 0;
      for (let row = 0; row < 2; row++) for (let col = -1; col <= 1; col++) {
        const dx = bx + col * 1.25, dz = bz + row * 1.45;
        box(1.05, .06, .62, kit === 'classroom49' ? '#7c5b38' : '#c59b62', dx, y0 + .75, dz);
        box(.06, .72, .06, '#4b3825', dx - .45, y0 + .36, dz - .25);
        box(.06, .72, .06, '#4b3825', dx + .45, y0 + .36, dz - .25);
        box(.06, .72, .06, '#4b3825', dx - .45, y0 + .36, dz + .25);
        box(.06, .72, .06, '#4b3825', dx + .45, y0 + .36, dz + .25);
        box(.9, .05, .32, '#694c2f', dx, y0 + .45, dz + .58);
        for (let b = 0; b < 3; b++) box(.22, .025, .3, b % 2 ? '#37527a' : '#8c3328', dx + .2, y0 + .79 + b * .025, dz + .02);
      }
      // blackboard on stand
      box(3.4, 1.4, .08, kit === 'classroom49' ? '#24312a' : '#1f3b2f', bx, y0 + 1.85, bz - 2.2);
      const tt = StMakeCanvasTex(1024, 420, (gg, w, h) => {
        gg.fillStyle = kit === 'classroom49' ? '#24312a' : '#1f3b2f'; gg.fillRect(0, 0, w, h);
        gg.fillStyle = 'rgba(245,242,230,.92)'; gg.font = 'bold 64px "KaiTi", "STKaiti", "SimSun", serif';
        gg.textAlign = 'center'; gg.fillText(kit === 'classroom49' ? '冬学夜校 · 识字明理' : '明心知往 · 力行求至', w / 2, 150);
        gg.font = '44px "KaiTi", "SimSun", serif'; gg.fillText(kit === 'classroom49' ? '人 民 当 家 作 主' : '第 十 六 周 · 期 末 复 习', w / 2, 285);
      });
      const tg = new Pt(3.3, 1.35), tm = new se({ map: tt });
      const boardFace = new M(tg, tm); boardFace.position.set(bx, y0 + 1.85, bz - 2.155); g.add(boardFace); this.propOwned.push(tt, tg, tm);
      // cast-iron stove for 1949
      if (kit === 'classroom49') {
        cyl(.34, .38, .82, '#2c2b29', bx - 2.8, y0 + .41, bz - 1.6, { roughness: .7, metalness: .3 });
        cyl(.07, .07, 2.8, '#232220', bx - 2.8, y0 + 2.1, bz - 1.6);
        box(.16, .13, .03, '#ff7b29', bx - 2.8, y0 + .35, bz - 1.24, 0, { emissive: '#ff6a1a', emissiveIntensity: 1.6 });
      }
      for (let r = 0; r < 2; r++) lantern(bx + .6, y0 + .9, bz + r * 1.45 - .15);
    }

    // Place kit group in world (inherit room local frame when built inside a shared room)
    if (R) {
      g.position.set(base.x, base.y != null ? base.y : (R.base || 0), base.z);
      g.rotation.y = R.rot ? Math.PI / 2 : 0;
    } else {
      g.position.set(base.x, base.y || 0, base.z);
    }
    this.propGroup.add(g);
    return g;
  },

  isLowTier() {
    try { return !!(recoveryMode || activeQuality === 'low' || X.quality === 'low'); } catch (e) { return false; }
  },

  /* ---------------- 世界内浮标（投影到屏幕 HTML 标记） ---------------- */
  clearMarkers() {
    for (const b of (this.beacons || [])) {
      if (b.group && b.group.parent) b.group.parent.remove(b.group);
      if (b.dispose) b.dispose();
    }
    this.beacons = [];
    if (this.markersGroup) {
      while (this.markersGroup.children.length) this.markersGroup.remove(this.markersGroup.children[0]);
    }
    const root = document.getElementById('st-world-markers');
    if (root) root.innerHTML = '';
  },

  setMarkers(list) {
    this.init();
    this.clearMarkers();
    const root = document.getElementById('st-world-markers');
    if (!root) return;
    list.forEach((m, idx) => {
      const b = this.createBeaconMesh(m.color || '#d8b56c');
      this.markersGroup.add(b.group);
      const el = document.createElement('button');
      el.className = 'st-mk' + (m.kind ? ' ' + m.kind : '');
      el.type = 'button';
      el.setAttribute('data-st-mk', m.id || String(idx));
      el.innerHTML = '<span class="st-mk-dia"><i></i></span><span class="st-mk-label">' + StEsc(m.label || '查看') + '</span>' + (m.sub ? '<span class="st-mk-sub">' + StEsc(m.sub) + '</span>' : '');
      if (m.onClick) el.addEventListener('click', ev => { ev.stopPropagation(); m.onClick(); });
      root.appendChild(el);
      const rec = Object.assign({}, m, { idx, group: b.group, ring: b.ring, dispose: b.dispose, el, x: m.x, y: m.y != null ? m.y : 1.3, z: m.z, solved: false });
      b.group.position.set(m.x, m.floorY != null ? m.floorY : (m.y != null ? m.y - 1.2 : 0), m.z);
      this.beacons.push(rec);
    });
  },

  updateMarkerPos(id, solved) {
    const b = this.beacons.find(x => (x.id || String(x.idx)) === String(id));
    if (!b) return;
    b.solved = !!solved;
    b.el.classList.toggle('solved', !!solved);
  },

  removeMarker(id) {
    const i = this.beacons.findIndex(x => (x.id || String(x.idx)) === String(id));
    if (i < 0) return;
    const b = this.beacons[i];
    if (b.group.parent) b.group.parent.remove(b.group);
    if (b.dispose) b.dispose();
    if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
    this.beacons.splice(i, 1);
  },

  createBeaconMesh(color) {
    const g = new Mt();
    const mat = new se({ color, transparent: true, opacity: .55, depthWrite: false, side: qt });
    const ringG = new Ki(0.55, 36);
    ringG.rotateX(-Math.PI / 2);
    const ring = new M(ringG, mat);
    ring.position.y = .06;
    g.add(ring);
    const beamG = new ot(.16, .34, 2.2, 16, 1, true);
    const beamM = new se({ color, transparent: true, opacity: .13, depthWrite: false, side: qt });
    const beam = new M(beamG, beamM);
    beam.position.y = 1.1;
    g.add(beam);
    const dispose = () => {
      if (g.userData.stDisposed) return;
      g.userData.stDisposed = true;
      [ringG, mat, beamG, beamM].forEach(o => { try { o.dispose(); } catch (e) {} });
    };
    return { group: g, ring, dispose };
  },

  projectToScreen(x, y, z) {
    const v = new k(x, y, z).project(Ke);
    const w = window.innerWidth, h = window.innerHeight;
    const behind = v.z > 1 || v.z < -1;
    return { x: (v.x * .5 + .5) * w, y: (-v.y * .5 + .5) * h, behind, z: v.z };
  },

  /* ---------------- 每帧更新 ---------------- */
  update(dt) {
    this.clock += dt;
    const t = this.clock;
    // Camera tween
    const tw = this.cameraTween;
    if (tw) {
      if (tw.token !== this.runToken) { this.cameraTween = null; tw.done && tw.done(); }
      else {
        tw.t += dt;
        let u = StClamp(tw.t / tw.dur, 0, 1);
        if (tw.ease === 'inout') u = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        this.cameraCur.pos.copy(tw.fromPos).lerp(tw.toPos, u);
        this.cameraCur.look.copy(tw.fromLook).lerp(tw.toLook, u);
        this.cameraCur.fov = tw.fromFov + (tw.toFov - tw.fromFov) * u;
        Ke.position.copy(this.cameraCur.pos);
        if (Math.abs(Ke.fov - this.cameraCur.fov) > .01) { Ke.fov = this.cameraCur.fov; Ke.updateProjectionMatrix(); }
        Ke.lookAt(this.cameraCur.look);
        if (tw.t >= tw.dur) { this.cameraTween = null; tw.done && tw.done(); }
      }
    } else if (nt && nt.cameraLocked) {
      if (this.camDrift) {
        this.cameraCur.pos.x += this.camDrift.vec[0] * dt; this.cameraCur.pos.y += this.camDrift.vec[1] * dt; this.cameraCur.pos.z += this.camDrift.vec[2] * dt;
        this.cameraCur.look.x += this.camDrift.look[0] * dt; this.cameraCur.look.y += this.camDrift.look[1] * dt; this.cameraCur.look.z += this.camDrift.look[2] * dt;
      }
      Ke.position.copy(this.cameraCur.pos);
      if (Math.abs(Ke.fov - this.cameraCur.fov) > .01) { Ke.fov = this.cameraCur.fov; Ke.updateProjectionMatrix(); }
      Ke.lookAt(this.cameraCur.look);
    }

    if (this.fillLight) {
      const on = !!(nt && nt.cameraLocked);
      this.fillLight.visible = on;
      if (on) {
        const nf = (typeof $t !== 'undefined' && $t && $t.night != null) ? $t.night : 0.4;
        this.fillLight.intensity = 2.6 + nf * 4.2;
        this.fillLight.position.set(Ke.position.x + 0.3, Ke.position.y + 0.5, Ke.position.z + 0.3);
      }
    }

    // Actors
    for (const [, a] of this.actors) {
      if (!a.holder.visible) continue;
      a.gestureT += dt;
      const ax = a.holder.position.x, az = a.holder.position.z;
      const camDist = Math.hypot(Ke.position.x - ax, Ke.position.z - az);
      if (a.walk) {
        const dx = a.walk.tx - ax, dz = a.walk.tz - az, d = Math.hypot(dx, dz);
        if (d < 0.06) a.walk = null;
        else {
          const step = Math.min(d, a.walk.speed * dt);
          const nx = ax + dx / d * step, nz = az + dz / d * step;
          a.holder.position.x = nx; a.holder.position.z = nz;
          const targetYaw = Math.atan2(-dx, -dz);
          let dy = targetYaw - a.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
          a.yaw += dy * Math.min(1, dt * 8);
          a.holder.rotation.y = a.yaw;
        }
      }
      // Native micro-motion with safe close-head LOD distance
      try { a.model.userData.pose && a.model.userData.pose(t + a.phase, Math.min(10, Math.max(3, camDist))); } catch (e) {}
      // Subtle walk bob
      a.model.position.y = a.walk ? Math.abs(Math.sin(t * 10.5)) * .026 : 0;
      // Custom gesture & talking overlay (applied after pose)
      const arms = a.arms, head = a.head, fs = a.fwdSign || 1, sl = a.sideSignL || 1;
      const talking = a.talkUntil > t;
      if (talking && head) head.rotation.x += Math.sin(t * 10.5) * .038 + Math.sin(t * 17) * .018;
      const wave = a.gesture === 'wave' ? 1 : 0;
      if (arms[1]) {
        const R = arms[1];
        if (a.gesture === 'wave') { R.rotation.x = fs * 2.35; R.rotation.z = -(R.userData.baseZ || 0) - .25 + Math.sin(t * 7.5) * .28; }
        else if (a.gesture === 'point' || a.gesture === 'reach') { R.rotation.x = fs * 1.32; R.rotation.z = 0; }
        else if (a.gesture === 'think') { R.rotation.x = fs * 1.55; R.rotation.z = -.25; if (head) head.rotation.x -= .08; }
        else if (a.gesture === 'cross') { R.rotation.x = fs * .85; R.rotation.y = -.55; }
        else if (a.gesture === 'hold') { R.rotation.x = fs * 1.05; }
        else if (a.gesture === 'shake') { if (head) head.rotation.y += Math.sin(t * 6) * .18; }
        else if (a.gesture === 'nod') { if (head) head.rotation.x += Math.sin(t * 5) * .14; }
        else if (a.gesture === 'bow') { if (a.body) a.body.rotation.x += Math.max(0, Math.sin(Math.min(1, a.gestureT / 1.2) * Math.PI)) * .36; }
      }
      if (arms[0] && a.gesture === 'cross') { arms[0].rotation.x = fs * .85; arms[0].rotation.y = .55; }
      if (head && talking) head.rotation.y += Math.sin(t * 2.3) * .05;
      // Slowly settle back gestures with long duration? Keep explicit gesture until changed.
    }

    for (const [, a] of this.actors) {
      if (a.holder.visible && a.holdMeshes && a.holdMeshes.length) for (const g of a.holdMeshes) this._placeProp(a, g);
    }

    // Prop halos face camera & flicker slightly
    if (this.propGroup) {
      this.propGroup.traverse(o => {
        if (o.userData && o.userData.stHalo) {
          o.quaternion.copy(Ke.quaternion);
          if (o.material) o.material.opacity = .68 + Math.sin(t * 9.3 + o.position.x * 3.1) * .1;
        }
      });
    }

    // Beacons ring pulse & screen label positions
    const vw = window.innerWidth, vh = window.innerHeight;
    for (const b of this.beacons) {
      b.ring.scale.setScalar(1 + Math.sin(t * 2.6 + b.idx) * .14);
      const p = this.projectToScreen(b.x, b.y, b.z);
      const hide = p.behind || p.x < -80 || p.x > vw + 80 || p.y < -60 || p.y > vh + 60;
      b.el.style.display = hide ? 'none' : '';
      if (!hide) {
        b.el.style.left = p.x.toFixed(1) + 'px';
        b.el.style.top = p.y.toFixed(1) + 'px';
        const dist = nt ? Math.hypot(nt.position.x - b.x, nt.position.z - b.z) : 0;
        b.el.style.opacity = dist > 55 ? '.55' : '1';
      }
    }
  },

  setLabelRendererOpacity(v) {
    try { if (B && B.labelRenderer && B.labelRenderer.domElement) B.labelRenderer.domElement.style.opacity = String(v); } catch (e) {}
  },

  cancelAsync() {
    this.runToken++;
    if (this.cameraTween) { const cb = this.cameraTween.done; this.cameraTween = null; try { cb && cb(); } catch (e) {} }
    this.camDrift = null;
  },

  cleanupAll() {
    this.cancelAsync();
    this.clearMarkers();
    this.clearProps();
    this.clearCast();
    try { for (const n of (Vr && Vr.npcs) || []) n.group.visible = true; } catch (e) {}
    try {
      for (const sys of [tf, patrol23]) if (sys) {
        for (const k of Object.keys(sys)) { const v = sys[k]; if (k !== 'userData' && v && v.isObject3D) v.visible = true; }
      }
    } catch (e) {}
    this.setTint('none');
    try { for (const [, a] of this.actors) { if (a.holder.parent) a.holder.parent.remove(a.holder); } } catch (e) {}
    this.actors.clear();
    if (this.group && this.group.parent) this.group.parent.remove(this.group);
    this.group = null; this.propGroup = null; this.markersGroup = null;
    this.fillLight = null;
    try { if (nt && !nt.isSitting) { nt.setTorchVisible && nt.setTorchVisible(false); } } catch (e) {}
    if (typeof Mi !== 'undefined' && Mi && typeof Vc === 'function') { try { Vc(); } catch (e) {} }
  }
};
