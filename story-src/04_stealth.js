/* ======================= 3D 校园潜入引擎（现代/1949 通用） ======================= */
const STStealth = {
  active: false,
  cfg: null,
  group: null,
  owned: [],
  guards: [],
  objectives: [],
  lootedIds: {},
  projectiles: [],
  ripples: [],
  powerOffT: 0,
  distractCd: 0,
  actionObj: null,
  alarms: 0,
  knockouts: 0,
  retries: 0,
  caught: false,
  finished: false,
  onDone: null,
  assistBoost: false,
  hudEl: null,
  promptEl: null,
  mapCanvas: null,
  guardBadges: [],
  clock: 0,
  roomLock: null,

  sfx(n) { try { Je && Je.sfx && Je.sfx(n); } catch (e) {} },

  own(o) { this.owned.push(o); return o; },
  groundY(x, z) {
    try {
      const r = (typeof indoorRoom48 === 'function') ? indoorRoom48(x, z, 0) : null;
      if (r && r.base != null) return r.base;
    } catch (e) {}
    return 0;
  },

  start(node, onDone) {
    STWorld.init();
    this.stopInternal();
    this.active = true;
    this.finished = false;
    this.caught = false;
    this.cfg = node;
    this.onDone = onDone;
    this.lootedIds = {};
    this.alarms = 0; this.knockouts = 0; this.retries = 0;
    this.powerOffT = 0; this.distractCd = 0; this.actionObj = null;
    this.assistBoost = false;
    this.clock = 0;
    this.group = new Mt();
    STWorld.group.add(this.group);

    const startLoc = STWorld.loc(node.start || { x: -92.9, z: -1 });
    this.roomLock = (typeof indoorRoom48 === 'function') ? indoorRoom48(startLoc.x, startLoc.z, 0) : null;
    STWorld.releasePlayer(true);
    nt.place(startLoc.x, startLoc.z, node.start && node.start[2] != null ? node.start[2] : startLoc.yaw);
    nt.viewMode = 1; nt.cameraLocked = false; nt.enabled = true; nt.pitch = -0.2;
    try { nt.updateCamera(0.016); } catch (e) {}
    try { if (typeof Mi !== 'undefined' && Mi && typeof Vc === 'function') Vc(); nt.setTorchVisible(false); } catch (e) {}
    try { B.paused = false; B.photoOpen = false; } catch (e) {}

    this._coverPolys = [];
    this._scoutT = 0;

    // Custom cover props (block movement, LOS and appear on minimap)
    const coversSpec = typeof node.covers === 'function' ? node.covers(STR && STR.S) : node.covers;
    if (Array.isArray(coversSpec) && coversSpec.length) {
      this.coverGroup = new Mt();
      this.group.add(this.coverGroup);
      for (const c of coversSpec) {
        const cp = c.at ? STWorld.loc(c.at) : { x: c.x, z: c.z, y: this.groundY(c.x, c.z) };
        const fy = cp.y != null ? cp.y : this.groundY(cp.x, cp.z);
        const w = c.w || 1.8, d = c.d || 0.65, h = c.h || (c.kind === 'crate' ? 1.35 : 2.15);
        const kind = c.kind || 'shelf';
        const gCover = new Mt();
        gCover.position.set(cp.x, fy, cp.z);
        gCover.rotation.y = c.ry || 0;
        const mainCol = kind === 'board' ? (c.color || '#5a2026') : kind === 'crate' ? '#6e4f31' : '#5b3f27';
        const bodyM = this.own(new L({ color: mainCol, roughness: .85 }));
        const boxM = new M(this.own(new N(w, h, d)), bodyM);
        boxM.position.y = h / 2; boxM.castShadow = true; boxM.receiveShadow = true;
        gCover.add(boxM);
        if (kind !== 'board') {
          // Shelf horizontal planks so it visibly reads as a bookcase/rack
          const trimM = this.own(new L({ color: '#3c2818', roughness: .9 }));
          for (let sh = 0.45; sh < h; sh += 0.48) {
            const plank = new M(this.own(new N(w + .04, .04, d + .04)), trimM);
            plank.position.y = sh; gCover.add(plank);
          }
          if (kind === 'shelf') {
            for (let sh = 0.48; sh < h - .1; sh += 0.48) {
              const bM = this.own(new L({ color: [0x7d3b32, 0x2e4b6e, 0xc8a45a, 0x3e6558][Math.floor(sh * 10) % 4], roughness: .85 }));
              const books = new M(this.own(new N(w - .14, .3, d - .12)), bM);
              books.position.y = sh - .1; gCover.add(books);
            }
          }
        } else {
          // Canvas poster on backdrop flat
          const tex = StMakeCanvasTex(512, 256, (gg, ww, hh) => {
            gg.fillStyle = c.color || '#5a2026'; gg.fillRect(0, 0, ww, hh);
            gg.strokeStyle = 'rgba(235,206,145,.65)'; gg.lineWidth = 6; gg.strokeRect(12, 12, ww - 24, hh - 24);
            gg.fillStyle = '#f3dfb0'; gg.font = 'bold 52px SimSun, serif'; gg.textAlign = 'center'; gg.fillText(c.text || '校史展陈 · 备展', ww / 2, 142);
          });
          this.own(tex);
          const pm = this.own(new se({ map: tex }));
          const face = new M(this.own(new Pt(w * .92, h * .42)), pm);
          face.position.set(0, h * .62, d / 2 + .012); gCover.add(face);
          const face2 = face.clone(); face2.position.z = -d / 2 - .012; face2.rotation.y = Math.PI; gCover.add(face2);
        }
        this.coverGroup.add(gCover);
        // Register 2D polygon collider in Oe.colliders tagged with room id so Ji, hasLOS and minimap all agree
        const pts = [];
        const hw = w / 2, hd = d / 2, cs = Math.cos(c.ry || 0), sn = Math.sin(c.ry || 0);
        for (const [ox, oz] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) {
          pts.push([cp.x + ox * cs + oz * sn, cp.z - ox * sn + oz * cs]);
        }
        pts[4] = [pts[0][0], pts[0][1]];
        const rm = (typeof indoorRoom48 === 'function') ? indoorRoom48(cp.x, cp.z, 0.5) : null;
        if (rm) pts.indoor48 = rm.id;
        pts._stCover = true;
        try { Oe.colliders.push(pts); this._coverPolys.push(pts); } catch (e) {}
      }
    }

    // Objectives
    const objSpec = typeof node.objectives === 'function' ? node.objectives(STR && STR.S) : (node.objectives || []);
    this.objectives = (objSpec || []).map(o => Object.assign({ r: 2.5, hold: 1.6, done: false, progress: 0, granted: false }, o, (() => { const p = STWorld.loc(o.at || [o.x, o.z]); return { x: p.x, z: p.z }; })()));
    for (const o of this.objectives) {
      const b = STWorld.createBeaconMesh(o.type === 'escape' ? '#83d69b' : o.type === 'switch' ? '#82c7f2' : '#e8c46b');
      b.group.position.set(o.x, this.groundY(o.x, o.z), o.z);
      this.group.add(b.group);
      o.beacon = b.group;
      o._beaconDispose = b.dispose;
    }

    // Guards
    this._resolvedGuards = (typeof node.guards === 'function' ? node.guards(STR && STR.S) : node.guards) || [];
    this._resolvedGuards.forEach((g, i) => this.spawnGuard(g, i));

    this.buildHud();
    STWorld.setLabelRendererOpacity('0');
    this.setBanner(node.title || '夜间潜入');
  },

  isLow() { try { return !!(recoveryMode || activeQuality === 'low' || X.quality === 'low'); } catch (e) { return false; } },

  spawnGuard(g, idx) {
    const holder = new Mt();
    const is49 = !!this.cfg.era1949;
    let model;
    try {
      model = Mx(is49
        ? { id: 'st_patrol49_' + idx, color: g.color || '#2c2e33', trouser: '#232427', skin: '#cfa888', npc: true, variant: idx % 2 ? 4 : 3, style: 0 }
        : { id: 'st_guard_' + idx, hat: 'guard', color: '#283342', skin: '#d2ae90', npc: true, variant: idx % 2 ? 4 : 3, style: 2 });
    } catch (e) { model = new Mt(); }
    holder.add(model);
    // Cloth cap for 1949 / lantern or flashlight in hand
    const body = model.children[0];
    const arms = body ? body.children.filter(c => c.userData && c.userData.grip) : [];
    let fwdSign = 1;
    if (arms[1]) {
      const a = arms[1], origX = a.rotation.x;
      holder.position.set(0, 0, 0); holder.rotation.y = 0; holder.updateMatrixWorld(true);
      a.rotation.x = origX + 0.5; holder.updateMatrixWorld(true);
      const pPlus = new k(); a.userData.grip.getWorldPosition(pPlus);
      a.rotation.x = origX - 0.5; holder.updateMatrixWorld(true);
      const pMinus = new k(); a.userData.grip.getWorldPosition(pMinus);
      a.rotation.x = origX;
      fwdSign = pPlus.z < pMinus.z ? 1 : -1;
    }
    if (is49) {
      if (arms[1] && arms[1].userData.grip) {
        const lMesh = new M(this.own(new ot(.035, .035, .11, 10)), this.own(new L({ color: '#ffd27a', emissive: '#ffb345', emissiveIntensity: 1.4 })));
        lMesh.position.set(0, -.29, -.04);
        arms[1].userData.grip.add(lMesh);
      }
    } else if (arms[1] && arms[1].userData.grip) {
      const fl = new M(new ot(.02, .024, .17, 10).rotateX(Math.PI / 2), new L({ color: '#2b3036', metalness: .5, roughness: .4 }));
      fl.position.set(0, -.275, -.07);
      arms[1].userData.grip.add(fl);
      this.own(fl.geometry); this.own(fl.material);
    }
    // High-tier flashlight SpotLight from guard (low tier skips for perf; ground cone always drawn)
    let spot = null;
    if (!is49 && !this.isLow() && !this.cfg.noFlashSpot && typeof Xu === 'function') {
      try {
        spot = new Xu('#fff1cf', 8, 18, 0.42, 0.65, 1.5);
        spot.position.set(0, 1.45, -0.2);
        holder.add(spot);
        holder.add(spot.target);
        spot.target.position.set(0, 0.1, -6);
      } catch (e) { spot = null; }
    }

    const path = (g.path || [[g.x || 0, g.z || 0]]).map(p => { const l = STWorld.loc(p); const s = STWorld.freeXZ(l.x, l.z, 0.38); return [s.x, s.z]; });
    const p0 = path[0];
    const p1 = path[1] || [p0[0], p0[1] - 4];
    const gx = g.x != null ? g.x : p0[0], gz = g.z != null ? g.z : p0[1];
    holder.position.set(gx, this.groundY(gx, gz), gz);
    this.group.add(holder);

    const fovDeg = g.fovDeg || 68, fov = fovDeg * Math.PI / 180, range = g.range || 12.5;
    const coneG = this.own(new Ki(range, 30, Math.PI / 2 - fov / 2, fov).rotateX(-Math.PI / 2));
    const coneM = this.own(new se({ color: '#e8c466', transparent: true, opacity: .22, depthWrite: false, side: qt }));
    const cone = new M(coneG, coneM);
    cone.position.set(gx, this.groundY(gx, gz) + 0.05, gz);
    this.group.add(cone);

    const badge = document.createElement('div');
    badge.style.cssText = 'position:absolute;left:0;top:0;transform:translate(-50%,-100%);font-weight:800;font-size:17px;padding:2px 8px;border-radius:12px;background:rgba(20,18,14,.85);border:1px solid rgba(220,190,110,.5);pointer-events:none;display:none;z-index:11';
    (document.getElementById('st-layer') || document.body).appendChild(badge);

    const gr = {
      idx, id: g.id || ('g' + idx), holder, model, arms, spot, cone, coneM, badge,
      path, wpIdx: path.length > 1 ? 1 : 0,
      x: gx, z: gz, yaw: Math.atan2(-(p1[0] - gx), -(p1[1] - gz)), targetYaw: 0,
      state: 'patrol', sus: 0, waitT: g.pause || 1.5, baseYaw: 0,
      tx: gx, tz: gz, stunT: 0, searchT: 0, lostT: 0, scanBase: 0,
      speed: g.speed || 1.85, runSpeed: g.runSpeed || 3.8,
      range, fov, pause: g.pause != null ? g.pause : 1.6,
      room: (typeof indoorRoom48 === 'function') ? indoorRoom48(gx, gz, 0) : null,
      fwdSign, animT: Math.random() * 10
    };
    holder.rotation.y = gr.yaw;
    this.guards.push(gr);
  },

  /* ---------------- 视线与碰撞工具 ---------------- */
  segCross(ax, ay, bx, by, cx, cy, dx, dy) {
    const d1 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    const d2 = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
    const d3 = (dx - cx) * (ay - cy) - (dy - cy) * (ax - cx);
    const d4 = (dx - cx) * (by - cy) - (dy - cy) * (bx - cx);
    return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
  },

  hasLOS(x1, z1, x2, z2, room) {
    const minX = Math.min(x1, x2) - 0.3, maxX = Math.max(x1, x2) + 0.3;
    const minZ = Math.min(z1, z2) - 0.3, maxZ = Math.max(z1, z2) + 0.3;
    const rId = room ? room.id : null;
    try {
      for (const l of (Oe.colliders || [])) {
        if (l.indoor48 && l.indoor48 !== rId) continue;
        if (!l.indoor48 && rId) {
          // outdoor walls block vision into indoor rooms too
        }
        const b = l.bounds19;
        if (b && (maxX < b[0] || minX > b[2] || maxZ < b[1] || minZ > b[3])) continue;
        for (let i = 0; i < l.length; i++) {
          const p = l[i], q = l[(i + 1) % l.length];
          if (!p || !q) continue;
          if (this.segCross(x1, z1, x2, z2, p[0], p[1], q[0], q[1])) return false;
        }
      }
    } catch (e) {}
    return true;
  },

  playerCrouching() {
    try { return nt.crouchAmt > 0.42 || nt.touchCrouch === true; } catch (e) { return false; }
  },

  playerMoving() {
    try { return nt.keys && (nt.keys.has('KeyW') || nt.keys.has('KeyA') || nt.keys.has('KeyS') || nt.keys.has('KeyD') || nt.keys.has('ArrowUp') || nt.keys.has('ArrowDown')); } catch (e) { return false; }
  },

  playerRunning() {
    if (!this.playerMoving()) return false;
    try { return nt.keys.has('ShiftLeft') || nt.keys.has('ShiftRight'); } catch (e) { return false; }
  },

  guardCanSeePlayer(g) {
    const px = nt.position.x, pz = nt.position.z;
    const pRoom = (typeof indoorRoom48 === 'function') ? indoorRoom48(px, pz, 0) : null;
    if (pRoom !== g.room) return false;
    const dx = px - g.x, dz = pz - g.z, dist = Math.hypot(dx, dz);
    let range = g.range * (this.powerOffT > 0 ? 0.56 : 1);
    if (this.playerCrouching()) range *= 0.72;
    if (dist > range || dist < 0.001) return false;
    const ang = Math.atan2(-dx, -dz);
    const diff = Math.abs(Math.atan2(Math.sin(ang - g.yaw), Math.cos(ang - g.yaw)));
    if (diff > g.fov / 2) return false;
    return this.hasLOS(g.x, g.z, px, pz, g.room);
  },

  hearNoise(x, z, radius, strong) {
    const srcRoom = (typeof indoorRoom48 === 'function') ? indoorRoom48(x, z, 0) : null;
    let heard = 0;
    for (const g of this.guards) {
      if (g.state === 'stun' || g.state === 'chase') continue;
      if (g.room !== srcRoom) continue;
      const d = Math.hypot(g.x - x, g.z - z);
      if (d <= radius && this.hasLOS(g.x, g.z, x, z, g.room) || d <= radius * 0.5) {
        g.state = 'suspect'; g.tx = x; g.tz = z; g.waitT = 0;
        g.sus = Math.max(g.sus, strong ? 58 : 36);
        heard++;
      }
    }
    return heard;
  },

  spawnRipple(x, z, maxR, color) {
    const g = this.own(new Ki(maxR, 32).rotateX(-Math.PI / 2));
    const m = this.own(new se({ color: color || '#f2cf78', transparent: true, opacity: .32, depthWrite: false, side: qt }));
    const mesh = new M(g, m);
    mesh.position.set(x, this.groundY(x, z) + 0.07, z);
    this.group.add(mesh);
    this.ripples.push({ mesh, t: 0, dur: 1.2 });
  },

  throwStoneTo(tx, tz) {
    if (!this.active || this.caught || this.finished) return false;
    if (this.distractCd > 0) return false;
    const p = STWorld.freeXZ(tx, tz, 0.2);
    const sx = nt.position.x, sz = nt.position.z;
    // Clamp throw distance to 20m
    const dx = p.x - sx, dz = p.z - sz, d = Math.hypot(dx, dz);
    let ex = p.x, ez = p.z;
    if (d > 20) { ex = sx + dx / d * 20; ez = sz + dz / d * 20; const s2 = STWorld.freeXZ(ex, ez, 0.2); ex = s2.x; ez = s2.z; }
    const mesh = new M(this.own(new Vt(.07, 8, 6)), this.own(new L({ color: '#b8b2a4', roughness: .8 })));
    mesh.position.set(sx, this.groundY(sx, sz) + 1.2, sz);
    this.group.add(mesh);
    const flightT = 0.85;
    this.projectiles.push({ mesh, sx, sz, ex, ez, t: 0, dur: flightT, vx0: sx, vy0: 1.4, vz0: sz, vx: ex, vy: 0, vz: ez });
    this.distractCd = 2.5;
    this.sfx('click');
    this.syncHudBtns();
    return true;
  },

  throwStoneForward() {
    const yaw = nt.yaw || 0;
    return this.throwStoneTo(nt.position.x - Math.sin(yaw) * 9.5, nt.position.z - Math.cos(yaw) * 9.5);
  },

  nearestTakedownGuard() {
    for (const g of this.guards) {
      if (g.state === 'stun' || g.state === 'chase') continue;
      const dx = nt.position.x - g.x, dz = nt.position.z - g.z, d = Math.hypot(dx, dz);
      if (d > 1.65) continue;
      // Player must be behind guard (guard facing away from player)
      const toPlayerYaw = Math.atan2(-dx, -dz);
      const diff = Math.abs(Math.atan2(Math.sin(toPlayerYaw - g.yaw), Math.cos(toPlayerYaw - g.yaw)));
      if (diff > Math.PI * 0.55 && this.hasLOS(g.x, g.z, nt.position.x, nt.position.z, g.room)) return g;
    }
    return null;
  },

  tryTakedown() {
    if (!this.active || this.caught || this.finished) return false;
    if (this.cfg.takedown === false) { STR && STR.toast && STR.toast('本段剧情不宜惊动守卫，请用绕行或引开'); return false; }
    const g = this.nearestTakedownGuard();
    if (!g) return false;
    g.state = 'stun'; g.stunT = 36; g.sus = 0;
    this.knockouts++;
    this.sfx('whoosh');
    this.spawnRipple(g.x, g.z, 3, '#9fc4e8');
    if (this.actionObj && !this.actionObj.done) { /* keep */ }
    this.syncHudBtns();
    return true;
  },

  nearestObjective() {
    const px = nt.position.x, pz = nt.position.z;
    let best = null, bd = 1e9;
    for (const o of this.objectives) {
      if (o.done || o.type === 'escape') continue;
      const d = Math.hypot(px - o.x, pz - o.z);
      if (d < o.r && d < bd) { best = o; bd = d; }
    }
    return best;
  },

  onKeyE() {
    if (!this.active || this.caught || this.finished) return;
    if (this.actionObj) { this.actionObj = null; return; }
    const o = this.nearestObjective();
    if (!o) return;
    this.actionObj = o;
    o.progress = o.progress || 0;
    this.sfx('click');
  },

  completeObjective(o) {
    o.done = true; o.progress = 0;
    this.actionObj = null;
    o.beacon.visible = false;
    this.sfx('ok');
    if (o.type === 'switch') {
      const ps = typeof o.powerSec === 'function' ? o.powerSec(STR && STR.S) : o.powerSec;
      this.powerOffT = ps || 20;
      this.toastHud('局部电路已断开：守卫手电与视线大幅受限 ' + Math.round(this.powerOffT) + ' 秒');
    } else {
      this.toastHud((o.giveText || ('已取得：' + o.label)) + '（失败重试不会丢失）');
    }
    if (o.fx && STR && STR.S) {
      if (STR && STR.applyFx) STR.applyFx(o.fx);
      o.granted = true;
      STSave.saveMain(STR.S);
    }
    if (o.type !== 'switch') this.lootedIds[o.id] = true;
    this.renderTasks();
  },

  allCoreDone() {
    return this.objectives.every(o => o.type === 'escape' || o.optional || o.done);
  },

  setBanner(txt) {
    const el = this.hudEl && this.hudEl.querySelector('.st-st-obj-line');
    if (el) el.textContent = txt || this.cfg.title || '';
  },

  toastHud(msg) {
    if (STR) STR.toast(msg, 'clue', 3000);
  },

  buildHud() {
    const layer = document.getElementById('st-layer');
    if (!layer) return;
    const old = document.getElementById('st-stealth-hud'); if (old) old.remove();
    const hud = document.createElement('div');
    hud.id = 'st-stealth-hud';
    hud.className = 'st-stealth-hud';
    hud.innerHTML = `
      <div class="st-st-top">
        <div class="st-alert-pill" id="st-alert-pill"><span id="st-alert-dot">●</span><span id="st-alert-txt">隐蔽中 · 未被发现</span></div>
        <div class="st-sus-bar"><i id="st-sus-fill"></i></div>
      </div>
      <div class="st-st-tasks">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#c9ad6c;letter-spacing:.1em"><span>潜入目标</span><span id="st-st-alarm-cnt">警报 0</span></div>
        <div class="st-st-obj-line" style="margin-top:5px;font-weight:700;color:#f5ead0">${StEsc(this.cfg.title || '')}</div>
        <div id="st-st-task-rows"></div>
        <div id="st-st-power" style="margin-top:7px;font-size:11.5px;color:#82c7f2"></div>
      </div>
      <canvas class="st-st-minimap" id="st-st-minimap" width="208" height="208" title="点击地图位置投掷石子引开（20米内）"></canvas>
      <div class="st-prompt" id="st-stealth-prompt" style="bottom:32px">
        <div class="st-prompt-main" id="st-stealth-prompt-main" style="display:none"></div>
        <div class="st-prompt-hint" id="st-stealth-hint-line">WASD 移动 · Z 蹲下 · Shift 奔跑（噪音大） · 右键拖动转视角</div>
      </div>
      <div class="st-st-btns">
        <button class="st-st-btn" type="button" data-st-st="stone"><span class="st-keycap">Q</span><span id="st-stone-txt">投石引开</span></button>
        <button class="st-st-btn" type="button" data-st-st="takedown"><span class="st-keycap">F</span><span>背后制服</span></button>
        <button class="st-st-btn" type="button" data-st-st="crouch"><span class="st-keycap">Z</span><span>蹲行开关</span></button>
        <button class="st-st-btn" type="button" data-st-st="act"><span class="st-keycap">E</span><span>互动</span></button>
      </div>
      <div id="st-st-progress" style="position:absolute;left:50%;bottom:104px;transform:translateX(-50%);display:none;background:rgba(20,17,12,.92);border:1px solid #d5b36c;padding:9px 18px;border-radius:6px;font-size:13px;color:#f4e6c8;min-width:240px;text-align:center"></div>
    `;
    layer.appendChild(hud);
    this.hudEl = hud;
    this.promptEl = hud.querySelector('#st-stealth-prompt-main');
    this.mapCanvas = hud.querySelector('#st-st-minimap');
    hud.querySelectorAll('[data-st-st]').forEach(b => {
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        const k = b.getAttribute('data-st-st');
        if (k === 'stone') this.throwStoneForward();
        else if (k === 'takedown') this.tryTakedown();
        else if (k === 'act') this.onKeyE();
        else if (k === 'crouch') this.toggleCrouch();
      });
    });
    this.mapCanvas.addEventListener('click', ev => {
      ev.stopPropagation();
      const r = this.mapCanvas.getBoundingClientRect();
      const scale = this.cfg.mapScale || 3.8;
      const dx = (ev.clientX - (r.left + r.width / 2)) / scale, dz = (ev.clientY - (r.top + r.height / 2)) / scale;
      this.throwStoneTo(nt.position.x + dx, nt.position.z + dz);
    });
    this.renderTasks();
  },

  toggleCrouch() {
    try {
      nt.touchCrouch = !nt.touchCrouch;
      const b = this.hudEl && this.hudEl.querySelector('[data-st-st="crouch"]');
      if (b) b.classList.toggle('on', !!nt.touchCrouch);
    } catch (e) {}
  },

  renderTasks() {
    if (!this.hudEl) return;
    const box = this.hudEl.querySelector('#st-st-task-rows');
    if (!box) return;
    box.innerHTML = this.objectives.map(o => `<div class="t-row ${o.done ? 'done' : ''}"><span>${o.done ? '✓' : '◇'}</span><span>${StEsc(o.label || '')}${o.optional && !o.done ? '（可选）' : ''}</span></div>`).join('');
    const ac = this.hudEl.querySelector('#st-st-alarm-cnt');
    if (ac) ac.textContent = '警报 ' + this.alarms;
  },

  syncHudBtns() {
    if (!this.hudEl) return;
    const st = this.hudEl.querySelector('#st-stone-txt');
    if (st) st.textContent = this.distractCd > 0 ? ('冷却 ' + this.distractCd.toFixed(1) + 's') : '投石引开';
  },

  moveGuard(g, tx, tz, spd, dt) {
    const dx = tx - g.x, dz = tz - g.z, d = Math.hypot(dx, dz);
    if (d < 0.05) return true;
    const step = Math.min(d, spd * dt);
    let nx = g.x + dx / d * step, nz = g.z + dz / d * step;
    const blocked = (x, z) => {
      try { if (Oe.isWater && Oe.isWater(x, z)) return true; } catch (e) {}
      try { if (typeof Ji === 'function' && Oe.colliders && Ji(x, z, 0.36, Oe.colliders).hit) return true; } catch (e) {}
      if (typeof indoorRoom48 === 'function') {
        const r = indoorRoom48(x, z, -0.05);
        const rid = r ? r.id : null, want = g.room ? g.room.id : null;
        if (rid !== want) return true;
      }
      return false;
    };
    if (blocked(nx, nz)) {
      if (!blocked(nx, g.z)) { nz = g.z; }
      else if (!blocked(g.x, nz)) { nx = g.x; }
      else {
        // Try angled detour
        for (const a of [0.7, -0.7, 1.3, -1.3, 2.1]) {
          const ang = Math.atan2(dz, dx) + a;
          const cx = g.x + Math.cos(ang) * step * 1.4, cz = g.z + Math.sin(ang) * step * 1.4;
          if (!blocked(cx, cz)) { nx = cx; nz = cz; break; }
        }
      }
    }
    g.x = nx; g.z = nz;
    const targetYaw = Math.atan2(-dx, -dz);
    let dy = targetYaw - g.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    g.yaw += dy * Math.min(1, dt * 6.5);
    return Math.hypot(tx - g.x, tz - g.z) < 0.35;
  },

  update(dt) {
    if (!this.active || this.finished) return;
    this.clock += dt;
    if (this.distractCd > 0) { this.distractCd = Math.max(0, this.distractCd - dt); if (Math.floor(this.clock * 10) % 2 === 0) this.syncHudBtns(); }
    if (this.powerOffT > 0) {
      this.powerOffT = Math.max(0, this.powerOffT - dt);
      const pw = this.hudEl && this.hudEl.querySelector('#st-st-power');
      if (pw) pw.textContent = this.powerOffT > 0 ? ('● 局部断电中：剩余 ' + this.powerOffT.toFixed(0) + ' 秒') : '';
    }

    // Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.t += dt;
      const u = StClamp(p.t / p.dur, 0, 1);
      const x = p.sx + (p.ex - p.sx) * u, z = p.sz + (p.ez - p.sz) * u;
      const y = 1.3 + Math.sin(u * Math.PI) * 3.2 * (1 - u * .4) - u * 1.25;
      p.mesh.position.set(x, this.groundY(x, z) + Math.max(0.06, y), z);
      if (u >= 1) {
        this.group.remove(p.mesh);
        this.spawnRipple(p.ex, p.ez, 9, '#e8cf8c');
        this.sfx('coin');
        this.hearNoise(p.ex, p.ez, 15.5, true);
        this.projectiles.splice(i, 1);
      }
    }
    // Ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i]; r.t += dt;
      const u = r.t / r.dur;
      r.mesh.scale.setScalar(.25 + u * .9);
      r.mesh.material.opacity = Math.max(0, .34 * (1 - u));
      if (u >= 1) { this.group.remove(r.mesh); this.ripples.splice(i, 1); }
    }

    if (this.caught) { this.drawMinimap(); this.updateBadges(); return; }

    const px = nt.position.x, pz = nt.position.z;
    const moving = this.playerMoving(), running = this.playerRunning(), crouch = this.playerCrouching();
    const noiseR = running ? 12.5 : (moving ? (crouch ? 2.2 : 6.2) : 0);
    if (noiseR > 3 && Math.floor((this.clock - dt) * 1.2) !== Math.floor(this.clock * 1.2)) {
      this.spawnRipple(px, pz, noiseR, running ? '#e8a76b' : '#d8d2c0');
      this.hearNoise(px, pz, noiseR, running);
    }

    // Objectives progress & escape
    if (this.actionObj) {
      const o = this.actionObj;
      const d = Math.hypot(px - o.x, pz - o.z);
      if (o.done || d > o.r + 0.9) { this.actionObj = null; }
      else {
        o.progress += dt;
        const prog = this.hudEl.querySelector('#st-st-progress');
        if (prog) { prog.style.display = 'block'; prog.innerHTML = StEsc(o.label) + '<div style="height:5px;background:rgba(255,255,255,.14);margin-top:6px;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;background:#e6c477;width:' + Math.min(100, o.progress / (o.hold || 1.6) * 100).toFixed(0) + '%"></i></div>'; }
        if (o.progress >= (o.hold || 1.6)) { if (prog) prog.style.display = 'none'; this.completeObjective(o); }
      }
    }
    if (!this.actionObj) { const prog = this.hudEl.querySelector('#st-st-progress'); if (prog) prog.style.display = 'none'; }
    for (const o of this.objectives) if (o.type === 'escape' && o.beacon) o.beacon.visible = !o.done && this.allCoreDone();

    if (this.allCoreDone()) {
      for (const o of this.objectives) if (o.type === 'escape' && !o.done) {
        if (Math.hypot(px - o.x, pz - o.z) < (o.r || 3.0)) {
          o.done = true;
          this.win();
          return;
        }
      }
    }

    // Optional ally field-intel pings (e.g. Shen Zhiyao scouting outside)
    if (this.cfg.shenScout) {
      this._scoutT += dt;
      if (this._scoutT >= 18) {
        this._scoutT = 0;
        const targetObj = this.objectives.find(o => !o.done && o.type !== 'escape' && !o.optional);
        let nearG = null, nd = 1e9;
        for (const g of this.guards) {
          if (g.state === 'stun') continue;
          const d = targetObj ? Math.hypot(g.x - targetObj.x, g.z - targetObj.z) : Math.hypot(g.x - px, g.z - pz);
          if (d < nd) { nd = d; nearG = g; }
        }
        if (nearG && targetObj) {
          const msg = nearG.state === 'chase' ? '知遥（耳机）：被人咬上了！别往主过道跑，钻书架巷子绕开他！'
            : nd < 5.5 ? `知遥（耳机）：${targetObj.shortLabel || '目标点'}附近有人守着手电！先蹲进旁边两排书架中间。`
            : `知遥（耳机）：${targetObj.shortLabel || '目标点'}附近暂时没人盯着，趁现在过去按 E！`;
          this.toastHud(msg);
        }
      }
    }

    // Guards AI
    let maxSus = 0, anyChase = false, anySuspect = false;
    for (const g of this.guards) {
      g.animT += dt;
      if (g.state === 'stun') {
        g.stunT -= dt;
        g.holder.rotation.z = .18;
        g.model.position.y = -0.32; // kneeling posture approximation
        if (g.stunT <= 0) {
          g.holder.rotation.z = 0; g.model.position.y = 0;
          g.state = 'search'; g.searchT = 7; g.sus = 45; g.tx = g.x + Math.sin(g.yaw) * -2; g.tz = g.z + Math.cos(g.yaw) * -2;
        }
      } else {
        g.holder.rotation.z = 0; g.model.position.y = 0;
        const canSee = this.guardCanSeePlayer(g);
        const dist = Math.hypot(px - g.x, pz - g.z);
        if (canSee) {
          g.lostT = 0;
          const sens = (this.cfg.sens || 1) * (this.assistBoost || STSave.meta.settings.assist ? 0.52 : 1);
          const effR = g.range * (this.powerOffT > 0 ? .56 : 1) * (crouch ? .72 : 1);
          const closeness = StClamp(1.25 - dist / Math.max(1, effR), 0.2, 1.25);
          g.sus += dt * 52 * closeness * sens * (crouch ? .8 : 1);
          if (g.sus >= 100 && g.state !== 'chase') {
            g.sus = 100; g.state = 'chase';
            this.alarms++;
            this.sfx('ring');
            this.renderTasks();
            if (this.cfg.maxAlarms && this.alarms > this.cfg.maxAlarms) { this.triggerCaught('警报拉响，退路被封死了。'); return; }
          } else if (g.sus >= 34 && g.state === 'patrol') {
            g.state = 'suspect'; g.tx = px; g.tz = pz; g.waitT = 0;
          } else if (g.state === 'suspect') {
            g.tx = px; g.tz = pz;
          }
        } else {
          g.sus -= dt * (g.state === 'chase' ? 12 : g.state === 'search' ? 4.5 : 9);
          g.sus = Math.max(0, g.sus);
        }

        if (g.state === 'patrol') {
          if (g.waitT > 0) {
            g.waitT -= dt;
            g.yaw = g.baseYaw + Math.sin(g.animT * 1.3) * .52;
          } else {
            const wp = g.path[g.wpIdx];
            if (this.moveGuard(g, wp[0], wp[1], g.speed, dt)) {
              g.wpIdx = (g.wpIdx + 1) % g.path.length;
              g.waitT = g.pause;
              g.baseYaw = g.yaw;
            }
          }
        } else if (g.state === 'suspect') {
          anySuspect = true;
          const reached = this.moveGuard(g, g.tx, g.tz, g.speed * 1.22, dt);
          if (reached) {
            g.waitT += dt;
            g.yaw = g.baseYaw + Math.sin(g.animT * 2) * .8;
            if (g.waitT > 4.6) { g.state = 'return'; g.waitT = 0; }
          } else { g.baseYaw = g.yaw; g.waitT = 0; }
        } else if (g.state === 'return') {
          let bestI = 0, bestD = 1e9;
          g.path.forEach((p, i) => { const d = Math.hypot(g.x - p[0], g.z - p[1]); if (d < bestD) { bestD = d; bestI = i; } });
          if (this.moveGuard(g, g.path[bestI][0], g.path[bestI][1], g.speed, dt)) { g.wpIdx = (bestI + 1) % g.path.length; g.state = 'patrol'; g.sus = 0; g.waitT = 1.2; g.baseYaw = g.yaw; }
        } else if (g.state === 'chase') {
          anyChase = true;
          if (canSee) { g.tx = px; g.tz = pz; g.lastX = px; g.lastZ = pz; }
          const targetX = canSee ? px : (g.lastX != null ? g.lastX : g.tx), targetZ = canSee ? pz : (g.lastZ != null ? g.lastZ : g.tz);
          this.moveGuard(g, targetX, targetZ, g.runSpeed, dt);
          if (dist < 1.32 && this.hasLOS(g.x, g.z, px, pz, g.room)) {
            this.triggerCaught(this.cfg.caughtText || '手电光柱直直照在你脸上，脚步声停在了一米之内。');
            return;
          }
          if (!canSee) {
            g.lostT += dt;
            if (g.lostT > 3.6 && Math.hypot(g.x - targetX, g.z - targetZ) < 2.0) { g.state = 'search'; g.searchT = 11; g.sus = 60; }
          }
        } else if (g.state === 'search') {
          anySuspect = true;
          g.searchT -= dt;
          if (this.moveGuard(g, g.tx, g.tz, g.speed * 1.35, dt)) {
            const ang = Math.random() * Math.PI * 2;
            const nx = g.x + Math.cos(ang) * 3.5, nz = g.z + Math.sin(ang) * 3.5;
            const fp = STWorld.freeXZ(nx, nz, 0.4);
            g.tx = fp.x; g.tz = fp.z;
          }
          if (g.searchT <= 0 || g.sus <= 3) { g.state = 'return'; g.sus = 10; }
        }

        // Catch-up safety for player colliding with non-chase suspicious guard? Only chase catches (fair & fun).
      }

      // Update visuals
      g.holder.position.x = g.x; g.holder.position.z = g.z;
      g.holder.position.y = this.groundY(g.x, g.z);
      g.holder.rotation.y = g.yaw;
      try { g.model.userData.pose && g.model.userData.pose(g.animT, 8); } catch (e) {}
      if (g.state === 'stun') { g.model.position.y = -0.32; g.holder.rotation.z = 0.12; }
      if (g.arms && g.arms[1] && g.state !== 'stun') g.arms[1].rotation.x = (g.fwdSign || 1) * 0.85;
      g.cone.position.set(g.x, this.groundY(g.x, g.z) + 0.055, g.z);
      g.cone.rotation.y = g.yaw;
      const rangeScale = (this.powerOffT > 0 ? 0.56 : 1) * (g.state === 'chase' ? 1.15 : 1);
      g.cone.scale.set(rangeScale, 1, rangeScale);
      if (g.state === 'stun') { g.coneM.color.set('#7a8694'); g.coneM.opacity = .05; }
      else if (g.state === 'chase') { g.coneM.color.set('#e83f2d'); g.coneM.opacity = .38; }
      else if (g.state === 'suspect' || g.state === 'search' || g.sus > 28) { g.coneM.color.set('#f09938'); g.coneM.opacity = .3; }
      else { g.coneM.color.set('#e8c466'); g.coneM.opacity = this.powerOffT > 0 ? .13 : .22; }

      maxSus = Math.max(maxSus, g.sus);
    }

    // HUD status pill
    const pill = this.hudEl.querySelector('#st-alert-pill'), txt = this.hudEl.querySelector('#st-alert-txt'), fill = this.hudEl.querySelector('#st-sus-fill');
    if (pill) {
      pill.classList.toggle('danger', anyChase);
      pill.classList.toggle('warn', !anyChase && (anySuspect || maxSus > 18));
      txt.textContent = anyChase ? '行踪暴露！甩开追兵，躲进室内或绕开视线' : (maxSus > 55 ? '高度怀疑！快离开手电照射范围' : (anySuspect || maxSus > 18 ? '守卫起疑，正在查看声源' : '隐蔽中 · 未被发现'));
    }
    if (fill) fill.style.width = Math.min(100, maxSus).toFixed(0) + '%';

    // Interaction prompt
    const nearObj = this.nearestObjective(), td = this.nearestTakedownGuard();
    if (this.promptEl) {
      if (nearObj) {
        this.promptEl.style.display = '';
        this.promptEl.innerHTML = '<span class="st-keycap">E</span><span>' + StEsc(nearObj.prompt || nearObj.label || '操作') + '</span>';
      } else if (td && this.cfg.takedown !== false) {
        this.promptEl.style.display = '';
        this.promptEl.innerHTML = '<span class="st-keycap">F</span><span>从背后悄悄制服</span>';
      } else if (this.allCoreDone() && this.objectives.some(o => o.type === 'escape')) {
        const ex = this.objectives.find(o => o.type === 'escape');
        this.promptEl.style.display = '';
        this.promptEl.innerHTML = '<span style="color:#9fe0b0">前往撤离点：' + StEsc(ex.label || '离开') + '（' + Math.round(Math.hypot(px - ex.x, pz - ex.z)) + '米）</span>';
      } else this.promptEl.style.display = 'none';
    }

    this.drawMinimap();
    this.updateBadges();
  },

  updateBadges() {
    for (const g of this.guards) {
      if (!g.badge) continue;
      if (g.state === 'patrol' && g.sus < 12) { g.badge.style.display = 'none'; continue; }
      const p = STWorld.projectToScreen(g.x, 2.2, g.z);
      if (p.behind || p.x < 0 || p.x > window.innerWidth || p.y < 0 || p.y > window.innerHeight) { g.badge.style.display = 'none'; continue; }
      g.badge.style.display = 'block';
      g.badge.style.left = p.x.toFixed(1) + 'px'; g.badge.style.top = p.y.toFixed(1) + 'px';
      if (g.state === 'stun') { g.badge.textContent = '✦ 昏迷'; g.badge.style.color = '#a9d0f5'; }
      else if (g.state === 'chase') { g.badge.textContent = '！'; g.badge.style.color = '#ff6b58'; }
      else { g.badge.textContent = '？'; g.badge.style.color = '#f5cb6b'; }
    }
  },

  drawMinimap() {
    const cv = this.mapCanvas;
    if (!cv || !nt) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const scale = this.cfg.mapScale || 3.8;
    const px = nt.position.x, pz = nt.position.z;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(12,16,20,.94)'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-px, -pz);

    // Walls / building outlines (indoor draws room furniture & cover colliders)
    ctx.lineWidth = 1.4 / scale;
    ctx.strokeStyle = 'rgba(140,155,175,.5)';
    const rNow = (typeof indoorRoom48 === 'function') ? indoorRoom48(px, pz, 0.5) : null;
    for (const l of (Oe.colliders || [])) {
      if (!l.length) continue;
      if (rNow) { if (l.indoor48 !== rNow.id) continue; }
      else if (l.indoor48) continue;
      ctx.beginPath();
      ctx.moveTo(l[0][0], l[0][1]);
      for (let i = 1; i < l.length; i++) ctx.lineTo(l[i][0], l[i][1]);
      ctx.closePath();
      ctx.strokeStyle = l._stCover ? 'rgba(226,186,108,.85)' : 'rgba(140,155,175,.45)';
      ctx.stroke();
    }
    // Indoor room outline if player inside (accurate world48 corners for rotated rooms)
    if (rNow && typeof world48 === 'function') {
      ctx.strokeStyle = 'rgba(180,195,215,.85)';
      ctx.lineWidth = 2.2 / scale;
      const c1 = world48(rNow, -9, -12), c2 = world48(rNow, 9, 12);
      const minX = Math.min(c1.x, c2.x), maxX = Math.max(c1.x, c2.x), minZ = Math.min(c1.z, c2.z), maxZ = Math.max(c1.z, c2.z);
      ctx.strokeRect(minX, minZ, maxX - minX, maxZ - minZ);
    }

    // Vision cones on map
    for (const g of this.guards) {
      ctx.beginPath();
      ctx.moveTo(g.x, g.z);
      for (let i = 0; i <= 14; i++) {
        const a = g.yaw - g.fov / 2 + g.fov * (i / 14);
        ctx.lineTo(g.x - Math.sin(a) * g.range, g.z - Math.cos(a) * g.range);
      }
      ctx.closePath();
      ctx.fillStyle = g.state === 'chase' ? 'rgba(232,63,45,.25)' : g.state === 'stun' ? 'rgba(120,140,160,.06)' : 'rgba(232,196,102,.18)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(g.x, g.z, 0.65, 0, Math.PI * 2);
      ctx.fillStyle = g.state === 'chase' ? '#ff5b45' : g.state === 'stun' ? '#7c93ad' : '#e8c466';
      ctx.fill();
    }

    // Objective diamonds
    for (const o of this.objectives) {
      if (o.done || (o.type === 'escape' && !this.allCoreDone())) continue;
      ctx.save();
      ctx.translate(o.x, o.z);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = o.type === 'escape' ? '#83d69b' : o.type === 'switch' ? '#82c7f2' : '#f2cf78';
      const s = 1.5;
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    }

    // Player arrow
    const fx = -Math.sin(nt.yaw || 0), fz = -Math.cos(nt.yaw || 0);
    ctx.beginPath();
    ctx.moveTo(fx * 2.1, fz * 2.1);
    ctx.lineTo(-fz * 1.2 - fx * 1.3, fx * 1.2 - fz * 1.3);
    ctx.lineTo(fz * 1.2 - fx * 1.3, -fx * 1.2 - fz * 1.3);
    ctx.closePath();
    ctx.fillStyle = '#8fd2ff'; ctx.fill();
    ctx.restore();

    // Compass & north label
    ctx.fillStyle = '#cbb078'; ctx.font = '10px sans-serif';
    ctx.fillText(this.cfg.era1949 ? '1949 夜巡图' : '战术小地图 · 点图投石', 8, 14);
  },

  triggerCaught(text) {
    if (this.caught || this.finished) return;
    this.caught = true;
    this.alarms++;
    this.actionObj = null;
    try { nt.enabled = false; nt.resetInput(); } catch (e) {}
    this.sfx('ring');
    const layer = document.getElementById('st-layer');
    if (!layer) return;
    const ov = document.createElement('div');
    ov.className = 'st-caught-overlay';
    ov.id = 'st-caught-overlay';
    const hasAlt = !!this.cfg.altNext;
    ov.innerHTML = `<div class="st-caught-card">
      <div style="font-size:12px;letter-spacing:.3em;color:#e59b87;margin-bottom:8px">行 踪 暴 露</div>
      <h3 style="margin:0 0 12px;font-size:22px;letter-spacing:.1em;color:#fff2e2">${StEsc(this.cfg.caughtTitle || '被巡夜的手电逮了个正着')}</h3>
      <p style="font-size:13.5px;line-height:1.85;color:#d9cbb4;margin:0 0 22px">${StEsc(text || '')}</p>
      <div style="display:flex;flex-direction:column;gap:9px">
        <button class="st-btn primary" type="button" data-st-retry="1">从潜入起点重来（保留已搜线索）</button>
        <button class="st-btn gold" type="button" data-st-retry="assist">开启「辅助模式」降低守卫敏感度再试</button>
        ${hasAlt ? `<button class="st-btn dark-ghost" type="button" data-st-retry="alt">放弃硬闯，改走另一条路（剧情分歧）</button>` : ''}
      </div>
    </div>`;
    layer.appendChild(ov);
    ov.querySelectorAll('[data-st-retry]').forEach(b => b.addEventListener('click', ev => {
      ev.stopPropagation();
      const mode = b.getAttribute('data-st-retry');
      if (mode === 'alt') {
        const cb = this.onDone;
        this.stopInternal();
        cb && cb({ win: false, route: 'alt', pct: 45, alarms: this.alarms });
      } else {
        if (mode === 'assist') this.assistBoost = true;
        this.retry();
      }
    }));
  },

  retry() {
    this.retries++;
    const ov = document.getElementById('st-caught-overlay');
    if (ov) ov.remove();
    // Remove guard meshes & cones cleanly then re-spawn from cfg
    for (const g of this.guards) {
      if (g.holder.parent) g.holder.parent.remove(g.holder);
      if (g.cone.parent) g.cone.parent.remove(g.cone);
      if (g.badge && g.badge.parentNode) g.badge.parentNode.removeChild(g.badge);
    }
    this.guards = [];
    for (const o of this.objectives) {
      o.done = !!this.lootedIds[o.id];
      o.progress = 0;
      if (o.beacon) o.beacon.visible = !o.done;
    }
    this.powerOffT = 0; this.actionObj = null; this.caught = false;
    this.projectiles.forEach(p => { if (p.mesh.parent) p.mesh.parent.remove(p.mesh); });
    this.projectiles = [];
    this.renderTasks();
    (this._resolvedGuards || this.cfg.guards || []).forEach((g, i) => this.spawnGuard(g, i));
    const startLoc = STWorld.loc(this.cfg.start || { x: -92.9, z: -1 });
    STWorld.releasePlayer(true);
    nt.place(startLoc.x, startLoc.z, this.cfg.start && this.cfg.start[2] != null ? this.cfg.start[2] : startLoc.yaw);
    nt.viewMode = 1; nt.cameraLocked = false; nt.enabled = true; nt.pitch = -0.2;
    try { nt.updateCamera(0.016); } catch (e) {}
    this.sfx('enter');
  },

  win() {
    if (this.finished) return;
    const r = { win: true, ghost: this.alarms === 0 && this.knockouts === 0, clean: this.alarms === 0, alarms: this.alarms, retries: this.retries, knockouts: this.knockouts, pct: StClamp(100 - this.alarms * 24 - this.knockouts * 6 - this.retries * 10, 30, 100) };
    const cb = this.onDone;
    this.stopInternal();
    cb && cb(r);
  },

  stopInternal() {
    this.active = false;
    for (const g of this.guards) {
      if (g.badge && g.badge.parentNode) g.badge.parentNode.removeChild(g.badge);
    }
    if (this._coverPolys && this._coverPolys.length && Oe && Oe.colliders) {
      for (const p of this._coverPolys) {
        const idx = Oe.colliders.indexOf(p);
        if (idx >= 0) Oe.colliders.splice(idx, 1);
      }
    }
    this._coverPolys = [];
    if (this.objectives) {
      for (const o of this.objectives) if (o && o._beaconDispose) { try { o._beaconDispose(); } catch (e) {} }
    }
    if (this.group && this.group.parent) this.group.parent.remove(this.group);
    for (const o of this.owned) { try { o.dispose && o.dispose(); } catch (e) {} }
    this.owned = [];
    this.group = null;
    this.guards = []; this.projectiles = []; this.ripples = [];
    const hud = document.getElementById('st-stealth-hud'); if (hud) hud.remove();
    const ov = document.getElementById('st-caught-overlay'); if (ov) ov.remove();
  },

  state() {
    return {
      active: this.active, caught: this.caught, finished: this.finished, alarms: this.alarms, retries: this.retries,
      powerOffT: +this.powerOffT.toFixed(2),
      player: nt ? { x: +nt.position.x.toFixed(2), z: +nt.position.z.toFixed(2), crouch: this.playerCrouching() } : null,
      guards: this.guards.map(g => ({ id: g.id, x: +g.x.toFixed(2), z: +g.z.toFixed(2), yaw: +g.yaw.toFixed(2), state: g.state, sus: Math.round(g.sus), range: g.range, fovDeg: Math.round(g.fov * 180 / Math.PI) })),
      objectives: this.objectives.map(o => ({ id: o.id, label: o.label, type: o.type, x: +o.x.toFixed(2), z: +o.z.toFixed(2), done: o.done })),
      allCoreDone: this.allCoreDone()
    };
  }
};
