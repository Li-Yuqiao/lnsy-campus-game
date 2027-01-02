/* ======================= 剧情玩法：探索导航、取证特写、推理板、小游戏桥接 ======================= */
const STArtifacts = {
  paperBg(g, w, h, c1, c2) {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, c1 || '#efe2c0'); gr.addColorStop(1, c2 || '#d7c294');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.shadowBlur = 0; g.shadowOffsetX = 0; g.shadowOffsetY = 0; g.shadowColor = 'rgba(0,0,0,0)';
    for (let i = 0; i < 1400; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1, y = (Math.sin(i * 78.233) * 12345.6789) % 1;
      g.fillStyle = i % 2 ? 'rgba(120,85,35,.05)' : 'rgba(255,250,235,.08)';
      g.fillRect(Math.abs(x) * w, Math.abs(y) * h, 2, 2);
    }
  },
  draw(cv, kind) {
    const w = 640, h = 420;
    cv.width = w * 2; cv.height = h * 2;
    const g = cv.getContext('2d');
    g.save();
    g.scale(2, 2);
    g.fillStyle = '#1e1913'; g.fillRect(0, 0, w, h);
    if (kind === 'letter' || kind === 'badge' || kind === 'seal') {
      // Wooden desk backdrop
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f2318'); gr.addColorStop(1, '#1c140d');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) { g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, y, w, 2); }
      // Lamp glow pool
      const rg = g.createRadialGradient(w * .45, h * .48, 20, w * .45, h * .48, 330);
      rg.addColorStop(0, 'rgba(255,214,135,.32)'); rg.addColorStop(1, 'rgba(255,214,135,0)');
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
      // Envelope
      g.save(); g.translate(285, 222); g.rotate(-0.08);
      g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 26; g.shadowOffsetY = 12;
      g.fillStyle = '#d7bd86'; g.fillRect(-155, -95, 310, 190);
      g.shadowBlur = 0; g.shadowOffsetY = 0;
      g.strokeStyle = 'rgba(110,80,35,.5)'; g.lineWidth = 2; g.strokeRect(-155, -95, 310, 190);
      g.beginPath(); g.moveTo(-155, -95); g.lineTo(0, 12); g.lineTo(155, -95); g.stroke();
      g.fillStyle = '#2f3d56'; g.font = 'bold 21px "KaiTi", "STKaiti", "SimSun", serif'; g.textAlign = 'center';
      g.fillText('致 七十七年后 推开这扇门的同学', 0, 38);
      g.font = '16px "KaiTi", "SimSun", serif';
      g.fillText('林知远 敬托 · 一九四九年十二月十七日', 12, 72);
      // Wax seal half
      g.fillStyle = '#9a2920'; g.beginPath(); g.arc(0, 8, 21, -0.4, Math.PI * 1.25); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,210,180,.35)'; g.beginPath(); g.arc(0, 8, 13, 0, Math.PI * 2); g.stroke();
      g.restore();
      // Bronze badge beside envelope
      g.save(); g.translate(502, 250);
      const bg = g.createRadialGradient(-12, -14, 4, 0, 0, 48);
      bg.addColorStop(0, '#f2d589'); bg.addColorStop(.55, '#b88b39'); bg.addColorStop(1, '#6d4c19');
      g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
      g.fillStyle = bg; g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fill();
      g.shadowBlur = 0; g.shadowOffsetY = 0;
      g.strokeStyle = '#5d3f12'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 38, 0, Math.PI * 2); g.stroke();
      // star
      g.fillStyle = '#8c6420';
      g.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 10 : 24, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.closePath(); g.fill();
      g.fillStyle = '#4b3310'; g.font = 'bold 13px SimSun, serif'; g.textAlign = 'center';
      g.fillText('12 · 3 · 7', 0, 35);
      g.restore();
    } else if (kind === 'scuff') {
      // Dusty dark wood floor with fresh crate drag marks, overlapping boot prints and gold-foil tape scrap
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2e251c'); gr.addColorStop(1, '#1a1510');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 46) {
        g.fillStyle = y % 92 ? 'rgba(120,92,60,.14)' : 'rgba(80,58,36,.16)'; g.fillRect(0, y, w, 44);
        g.strokeStyle = 'rgba(10,8,5,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      // Dust film layer with dragged clean trails
      g.fillStyle = 'rgba(168,152,124,.13)'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(22,17,11,.65)'; g.lineWidth = 16; g.lineCap = 'round';
      for (const off of [-22, 26]) {
        g.beginPath(); g.moveTo(130, 330 + off); g.bezierCurveTo(250, 280 + off, 360, 210 + off, 540, 120 + off); g.stroke();
      }
      // Boot prints crossing
      const boots = [[170, 250, .4], [225, 215, .35], [280, 268, .55], [330, 180, .3], [410, 165, .5], [455, 110, .45]];
      for (const [bx, by, a] of boots) {
        g.save(); g.translate(bx, by); g.rotate(a); g.fillStyle = 'rgba(34,26,18,.72)';
        g.beginPath(); g.ellipse(0, 0, 13, 25, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(70,56,40,.45)'; for (let k = -14; k <= 14; k += 7) g.fillRect(-9, k, 18, 3);
        g.restore();
      }
      // Gold-foil packing tape scrap with W.Y. ARCHIVE print
      g.save(); g.translate(465, 315); g.rotate(0.22);
      g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
      g.fillStyle = '#d6b66c'; g.fillRect(-78, -24, 156, 48);
      g.shadowBlur = 0; g.shadowOffsetY = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.strokeStyle = '#7c5c20'; g.lineWidth = 2; g.strokeRect(-78, -24, 156, 48);
      g.fillStyle = '#3d2a0c'; g.font = 'bold 20px Georgia, serif'; g.textAlign = 'center'; g.fillText('W.Y. ARCHIVE', 0, 7);
      g.restore();
    } else if (kind === 'card') {
      // 3x5 vintage library catalog card on dark wood card-catalog drawer surface
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#4c3522'); gr.addColorStop(1, '#2b1d12');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.save(); g.translate(66, 58); g.rotate(-0.025);
      g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 24; g.shadowOffsetY = 10;
      this.paperBg(g, 512, 290, '#f4ead0', '#e4d3aa');
      g.shadowBlur = 0; g.shadowOffsetY = 0; g.shadowColor = 'rgba(0,0,0,0)';
      g.fillStyle = 'rgba(255,250,235,.45)'; g.fillRect(0, 0, 512, 290);
      // Red top rule + blue horizontal rules
      g.strokeStyle = '#b2463c'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 64); g.lineTo(512, 64); g.stroke();
      g.strokeStyle = 'rgba(70,105,150,.32)'; g.lineWidth = 1;
      for (let y = 100; y < 275; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
      // Punch hole bottom center
      g.fillStyle = '#332215'; g.beginPath(); g.arc(256, 268, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#8b3329'; g.font = 'bold 16px SimSun, serif';
      g.fillText('辽宁省实验中学图书馆 · 公务目录', 22, 32);
      g.fillStyle = '#2d3547'; g.font = 'bold 22px "KaiTi", SimSun, serif';
      g.fillText('档号：建字·肆柒·12-3-7', 24, 92);
      g.font = '19px "KaiTi", SimSun, serif';
      g.fillText('题名：十二月十七日夜调煤十二吨、', 24, 134);
      g.fillText('　　　图书二十箱事（副卷）', 24, 168);
      g.fillText('归档：礼堂钟阁东夹壁 · 铁函内', 24, 212);
      g.fillStyle = '#4a5568'; g.font = '15px "KaiTi", SimSun, serif';
      g.fillText('铅笔小字：若正卷有污，以此函为证。', 240, 246);
      g.restore();
    } else if (kind === 'dispatch') {
      this.paperBg(g, w, h, '#f6f4ec', '#e6e2d4');
      g.fillStyle = '#1e2633'; g.textAlign = 'center'; g.font = 'bold 25px SimSun, serif';
      g.fillText('惟庸文创 · 库藏物资临时借调出库单', w / 2, 56);
      g.font = '14px SimSun, serif'; g.fillText('编号 WY-2026-0906-夜 · 紧急转运联', w / 2, 84);
      g.textAlign = 'left'; g.strokeStyle = '#555'; g.lineWidth = 1.5;
      g.strokeRect(46, 108, 548, 236);
      for (let y = 148; y <= 306; y += 40) { g.beginPath(); g.moveTo(46, y); g.lineTo(594, y); g.stroke(); }
      g.beginPath(); g.moveTo(170, 108); g.lineTo(170, 344); g.stroke();
      g.font = '16px SimSun, serif';
      const rows = [['事由', '库藏旧纸品防潮提前转运（三箱）'], ['提走时间', '今晚 23:30（车已在校外候命）'], ['经办签字', '周叙白（校史展陈学生志愿组）'], ['审批', '顾惟庸批：即从速，毋须再报校办']];
      rows.forEach((r, i) => { g.fillStyle = '#555'; g.fillText(r[0], 62, 134 + i * 40); g.fillStyle = '#1b2432'; g.fillText(r[1], 186, 134 + i * 40); });
      g.font = 'bold 22px "KaiTi", SimSun, serif'; g.fillStyle = '#1b2a4a'; g.fillText('周叙白', 248, 268);
      // Red urgent stamp
      g.save(); g.translate(512, 300); g.rotate(-0.2); g.strokeStyle = 'rgba(190,42,32,.85)'; g.lineWidth = 4; g.strokeRect(-58, -28, 116, 56); g.fillStyle = 'rgba(190,42,32,.85)'; g.font = 'bold 20px SimSun, serif'; g.textAlign = 'center'; g.fillText('加急即办', 0, 7); g.restore();
    } else if (kind === 'rubbing') {
      g.fillStyle = '#2d251b'; g.fillRect(0, 0, w, h);
      g.save(); g.translate(110, 36); g.rotate(-0.01);
      this.paperBg(g, 420, 348, '#f8f3e4', '#ece2c8');
      g.fillStyle = 'rgba(255,252,244,.5)'; g.fillRect(0, 0, 420, 348);
      // Vermilion seal paste block & seal text
      g.fillStyle = 'rgba(176,40,32,.86)'; g.fillRect(42, 44, 336, 196);
      g.strokeStyle = 'rgba(248,240,220,.9)'; g.lineWidth = 6; g.strokeRect(54, 56, 312, 172);
      g.fillStyle = '#f7eedc'; g.font = 'bold 56px "KaiTi", SimSun, serif'; g.textAlign = 'center';
      g.fillText('明心校产', 210, 134);
      g.font = 'bold 46px "KaiTi", SimSun, serif'; g.fillText('己丑冬封', 210, 206);
      // Inverted bell seal emblem in corner
      g.strokeStyle = 'rgba(248,240,220,.92)'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(342, 174); g.lineTo(366, 174); g.lineTo(372, 196); g.lineTo(336, 196); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(344, 202); g.lineTo(364, 202); g.stroke();
      g.fillStyle = '#2b2f3a'; g.font = '20px "KaiTi", SimSun, serif';
      g.fillText('钢笔小字：一九四九.十二.十七', 42, 286);
      g.fillText('朱砂原拓 · 边缘铃有倒钟纹火漆对戳', 42, 320);
      g.restore();
    } else if (kind === 'ledger') {
      this.paperBg(g, w, h, '#efe3c4', '#d9c69a');
      g.save(); g.translate(58, 38); g.rotate(-0.015);
      g.fillStyle = 'rgba(255,250,235,.4)'; g.fillRect(-8, -8, 540, 340);
      g.strokeStyle = 'rgba(120,90,50,.35)';
      for (let y = 36; y < 310; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(516, y); g.stroke(); }
      g.beginPath(); g.moveTo(150, 0); g.lineTo(150, 310); g.moveTo(360, 0); g.lineTo(360, 310); g.stroke();
      g.fillStyle = '#2f3b50'; g.font = 'bold 20px "KaiTi", SimSun, serif';
      g.fillText('一九四九年十二月十七日 · 夜', 12, 28);
      g.font = '18px "KaiTi", SimSun, serif';
      g.fillText('调出：无烟煤 十二吨 / 图书贰拾箱', 10, 82);
      g.fillText('经手人签名：韩老实', 10, 180);
      g.fillText('事由：', 168, 180);
      g.fillText('失 窃', 235, 180);
      // Heavy ink blot over notes column
      g.fillStyle = '#191512';
      for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(400 + Math.sin(i) * 8, 60 + i * 22, 52 + (i % 3) * 9, 15, .05, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#6b5638'; g.font = '13px SimSun, serif';
      g.fillText('备注栏（被浓墨涂抹 · 可点击左下区域侧光细查压痕）', 0, 330);
      g.restore();
    } else if (kind === 'photo') {
      // Sepia archival photograph of students carrying crates in snow
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a9a08d'); gr.addColorStop(.55, '#d8d1bf'); gr.addColorStop(1, '#7d7565');
      g.fillStyle = '#efe8d8'; g.fillRect(40, 22, w - 80, h - 44);
      g.fillStyle = gr; g.fillRect(62, 44, w - 124, h - 88);
      // distant school wall
      g.fillStyle = '#6f695d'; g.fillRect(62, 150, w - 124, 85);
      // snow ground
      g.fillStyle = '#e5dfd1'; g.fillRect(62, 235, w - 124, 95);
      // crates & carriers silhouettes
      const figures = [[140, 0], [205, 1], [290, 1], [355, 0], [435, 1], [500, 0]];
      for (const f of figures) {
        const fx = f[0], fy = 235;
        g.fillStyle = f[1] ? '#3d3a34' : '#514c43';
        g.beginPath(); g.arc(fx, fy - 74, 12, 0, Math.PI * 2); g.fill();
        g.fillRect(fx - 13, fy - 62, 26, 42);
        g.fillRect(fx - 11, fy - 22, 8, 26); g.fillRect(fx + 3, fy - 22, 8, 26);
      }
      g.fillStyle = '#8b7452'; g.fillRect(155, 185, 90, 46); g.fillRect(300, 182, 92, 48);
      g.strokeStyle = '#2f2b25'; g.lineWidth = 2; g.strokeRect(155, 185, 90, 46); g.strokeRect(300, 182, 92, 48);
      // young teacher in back with lapel pin
      g.fillStyle = '#2d2c28'; g.fillRect(262, 136, 24, 50); g.beginPath(); g.arc(274, 126, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c8a95c'; g.beginPath(); g.arc(269, 150, 3.4, 0, Math.PI * 2); g.fill();
      // snow specks & scratches
      for (let i = 0; i < 320; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.25 + (i % 5) * 0.1) + ')'; g.fillRect((i * 73) % (w - 130) + 65, (i * 37) % (h - 95) + 45, 2, 2); }
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(110, 40); g.lineTo(190, h - 40); g.stroke();
    } else if (kind === 'note' || kind === 'paper') {
      this.paperBg(g, w, h, '#f7f1de', '#e7dcc0');
      g.strokeStyle = 'rgba(110,130,160,.28)';
      for (let y = 68; y < h - 30; y += 36) { g.beginPath(); g.moveTo(40, y); g.lineTo(w - 40, y); g.stroke(); }
      g.fillStyle = '#252c3a'; g.font = '23px "KaiTi", "STKaiti", "SimSun", serif';
      const lines = kind === 'note'
        ? ['想知道 1949 年冬天到底丢了什么，', '今晚二十二点以后，一个人去老礼堂西侧廊。', '别在白天来，也别告诉周叙白。', '', '—— 一个熟人']
        : ['公告栏 · 社团活动室统筹使用通知', '两周整改期内，正式在册成员不足十二人，', '或未能提交汇报演出方案的社团，暂停活动。', '配合校史文化展陈中心升级改造……'];
      lines.forEach((t, i) => g.fillText(t, 58, 104 + i * 58));
      if (kind === 'paper') {
        g.strokeStyle = '#9c3327'; g.lineWidth = 3; g.beginPath(); g.arc(w - 105, h - 78, 38, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#9c3327'; g.font = 'bold 16px SimSun, serif'; g.textAlign = 'center'; g.fillText('教务处', w - 105, h - 72);
      }
    } else if (kind === 'contract') {
      g.fillStyle = '#263a33'; g.fillRect(70, 18, w - 140, h - 36);
      g.strokeStyle = '#c7a457'; g.lineWidth = 3; g.strokeRect(86, 32, w - 172, h - 68); g.strokeRect(93, 39, w - 186, h - 82);
      g.fillStyle = '#d8bc76'; g.font = 'bold 26px "Songti SC", SimSun, serif'; g.textAlign = 'center';
      g.fillText('校史档案专业托管合作意向书', w / 2, 96);
      g.font = '16px SimSun, serif'; g.textAlign = 'left';
      ['第三条 · 关于原始档案之保存与归属', '', '一九四九年至一九六五年间本校原始财务账册、', '基建文书及未刊信函，由乙方指定机构代为', '保管、修复及数字化，托管期限五十年。', '', '甲方：辽宁省实验中学（拟）', '乙方：惟庸文创文化发展有限公司'].forEach((t, i) => g.fillText(t, 112, 142 + i * 30));
    } else {
      // plaque / brass tag / generic artifact
      const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#3b2f1d'); bg.addColorStop(1, '#1e1710');
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.save(); g.translate(w / 2, h / 2); g.rotate(-0.04);
      const m = g.createLinearGradient(-190, -100, 190, 100); m.addColorStop(0, '#d8b667'); m.addColorStop(.5, '#b28d3e'); m.addColorStop(1, '#7f5f24');
      g.fillStyle = m; g.fillRect(-195, -110, 390, 220);
      g.strokeStyle = '#4c3513'; g.lineWidth = 4; g.strokeRect(-183, -98, 366, 196);
      g.fillStyle = '#33220c'; g.textAlign = 'center';
      g.font = 'bold 24px SimSun, serif'; g.fillText('总务处工具 · 第拾柒号', 0, -44);
      g.font = 'bold 32px SimSun, serif'; g.fillText('钟阁侧门旧锁巡更密码', 0, 10);
      g.font = 'bold 24px SimSun, serif'; g.fillText('写信那天，四个数', 0, 62);
      g.restore();
    }
    g.restore();
  }
};

const ST_AK_FACTORIES = {
  // 第一章：随堂测验与纸条风波（两阶段）
  ch1_class: () => ({
    key: 'story_ch1_class', kind: 'campaign', customKind: 'story_ch1_class',
    eyebrow: '高一高二教学楼 · 随堂插曲', title: '突击提问与纸条接力',
    desc: '方砚秋的巡查脚步刚走到后窗，沈知遥把一张写着问题的纸条推到了你桌角。先用脑子答对随堂提问，再在巡查转身的一瞬间把纸条安全传给前桌的小雨！',
    campIntro: '两阶段连贯挑战：学科抢答 + 巡查间隙的节奏传递。纸短情长，别被抓现行。',
    skills: { slow: 1, hint: 1 }, passScore: 40, paper: true, sealText: '课堂<br>小考',
    stages: [
      {
        kind: 'pick', short: '随堂抢答', title: '第一节 · 黑板前的突击提问', tag: '知识检定',
        items: [
          AkMkQ('函数 f(x)=x²-4x+3 的最小值是多少？', '-1', ['0', '3', '2'], '配方得 (x-2)²-1，最小值为 -1。'),
          AkMkQ('校训「明心知往，力行求至」中「力行」强调的是什么？', '亲身实践、踏实去做', ['只背书不行动', '追求名次第一', '照搬他人经验'], '「力行」出自力行求至，重在实践笃行。'),
          AkMkQ('光在真空中的传播速度约为多少？', '3×10⁸ m/s', ['3×10⁶ m/s', '340 m/s', '3×10⁵ m/s'], '真空中光速约为每秒 30 万千米。')
        ], limit: 16, descShort: '三道随堂小题，稳住心态就能拿下。'
      },
      {
        kind: 'timing', short: '纸条接力', title: '第二节 · 巡查间隙传纸条', tag: '节奏时机',
        rounds: 3, zone: .3, speed: .9, labels: ['后窗脚步声远了，把纸条递向前桌', '讲台粉笔声响起，趁机送到小雨手里', '方主任转身写板书，最后一下归位课本'],
        btnLabel: '趁现在递出（空格 / 点击）', descShort: '光标进入金色区间时按下空格或点击按钮。'
      }
    ]
  }),

  // 第一章：帮小雨整理社团招新材料（分类归档）
  ch1_club_sort: () => ({
    key: 'story_ch1_sort', kind: 'sort',
    eyebrow: '社团招新摊位 · 分拣报名表', title: '百团大战报名分拣台',
    desc: '风吹乱了三张报名表和一堆社团资料。按学科社团、体育社团、文艺社团、志愿服务四类归好，帮小雨把招新摊位撑起来。',
    passScore: 40, paper: true, sealText: '社团<br>招新',
    groups: [
      { name: '学科益智', items: [{ label: '天文观测社 · 星图组', tip: '天文属于科学探索类' }, { label: '物理实验社 · 电学组', tip: '物理实验属于学科类' }, { label: '数学建模社 · 算法组', tip: '数学建模属于学科益智类' }] },
      { name: '体育运动', items: [{ label: '篮球社 · 三对三', tip: '篮球属于体育' }, { label: '田径社 · 短跑组', tip: '田径属于体育' }, { label: '羽毛球社 · 双打组', tip: '羽毛球属于体育' }] },
      { name: '文艺创作', items: [{ label: '戏剧社 · 台词组', tip: '戏剧属于文艺创作' }, { label: '广播站 · 播音组', tip: '广播播音属于文艺' }, { label: '校报《明心》· 摄影组', tip: '摄影采编属于文艺创作' }] },
      { name: '志愿实践', items: [{ label: '图书馆义工 · 上架组', tip: '图书整理属于志愿服务' }, { label: '校园讲解团 · 接待组', tip: '讲解接待属于志愿实践' }] }
    ], count: 8, limit: 70
  }),

  // 第一章：帮大刘找回罚球手感（三罚篮 · 节奏与蓄力）
  ch1_hoop: () => ({
    key: 'story_ch1_hoop', kind: 'campaign', customKind: 'story_ch1_hoop',
    eyebrow: '室外篮球场 · 夕阳热身', title: '大刘的三记罚篮约定',
    desc: '大刘最近比赛总在罚球线上掉链子，嘴上说着不在乎，手心全是汗。先找准出手时机，再稳住三记罚球的力道。',
    campIntro: '第一阶段找准起跳节奏（2 次），第二阶段蓄力罚球进筐（3 次）。',
    skills: { slow: 1, hint: 1 }, passScore: 38, paper: false, sealText: '球场<br>切磋',
    stages: [
      { kind: 'timing', short: '起跳节奏', title: '找准出手点 · 手腕压腕时机', tag: '热身', rounds: 2, zone: .32, speed: .95, labels: ['屈膝、举球、视线对准篮筐后沿', '手腕柔和下压，像把球送进篮筐怀里'], btnLabel: '在此刻出手（空格 / 点击）', backdrop: 'wood', descShort: '光标进入金色区间时按下出手。' },
      { kind: 'charge', short: '三罚进筐', title: '三记罚篮 · 力道控制', tag: '罚球线', rounds: 3, zone: .26, speed: .95, labels: ['第一罚：呼吸放平', '第二罚：别想比分，只想篮筐', '第三罚：全校都在看，手别抖'], btnLabel: '按住蓄力 · 到金色区松开', descShort: '按住空格或蓄力键，金色区间松开。' }
    ]
  }),

  // 第二章：老目录卡片柜铜拉手修复（机械时机+巧劲）
  ch2_drawer: () => ({
    key: 'story_ch2_drawer', kind: 'timing',
    eyebrow: '逸夫图书馆 · 老樟木目录柜', title: '第 12 排 · 第 3 列 · 第 7 格',
    desc: '七十多年的老抽屉滑轨锈住了，蛮力拉只会卡死。在巧劲点上连续拉动三下，听木头松动的声音。',
    passScore: 35, paper: true, sealText: '目录<br>寻档',
    rounds: 3, zone: .32, speed: .86,
    labels: ['对准第 12 排：轻推半寸让滑轨吃油', '对准第 3 列：左右微晃卸开木榫涩劲', '第 7 格抽屉：顺势稳稳拉开'],
    btnLabel: '顺势拉动抽屉（空格 / 点击）'
  }),

  // 序章：巡查手电扫过库房走廊，屏息拉好布帘（入门教学级 2 轮时机）
  ch0_hide: () => ({
    key: 'story_ch0_hide', kind: 'timing',
    eyebrow: '礼堂侧廊旧库房 · 门外脚步声', title: '屏住呼吸 · 拉好旧布帘',
    desc: '门外的手电光正顺着门缝扫进来。等脚步声停在那半秒的间隙里，轻轻把旧棉门帘拉拢——别碰响挂钩。',
    passScore: 35, paper: false, sealText: '屏息<br>藏身', skills: { slow: 1, hint: 1 },
    rounds: 2, zone: .38, speed: .72,
    labels: ['第一道手电光扫到门缝了——看准空隙拉拢布帘', '脚步声在门口停住了——屏住呼吸稳住最后一寸'],
    btnLabel: '轻轻拉拢布帘（空格 / 点击）', resultMsg: r => r.ok ? '布帘悄无声息地合拢了，手电光停了两秒，慢慢移向别处。' : '挂钩轻轻磕响了一下！幸亏老韩头咳嗽一声把巡逻引开了。'
  }),

  // 第一章：报刊合订本索引速查（阅读理解型检索检定）
  ch1_archive: () => ({
    key: 'story_ch1_archive', kind: 'pick',
    eyebrow: '逸夫图书馆 · 报刊索引台', title: '《明心》老报纸索书号速查',
    desc: '林老师只给你十分钟自己找：在索引卡片与合订本标签里辨认年份、民国纪年与栏目分类，找出 1949 年冬天的那一册。',
    passScore: 40, paper: true, sealText: '索引<br>速查', skills: { slow: 1, hint: 1 },
    okFn: st => (st.correct || 0) >= 2,
    items: [
      AkMkQ('1949 年对应的民国纪年是哪一年？', '民国三十八年', ['民国三十六年', '民国三十九年', '民国三十七年'], '1912 年为民国元年：1912+38-1 = 1949，故为民国三十八年。'),
      AkMkQ('要找创刊初期的校报合订本，最应该优先翻哪一类索书号？', '报纸期刊合订本架（馆藏最早年份区）', ['现刊报纸当日架', '文学小说 I 类新书区', '学生失物招领栏'], '创刊初期资料属于过期报刊合订本，按年份升序排在合订本架最早区。'),
      AkMkQ('合订本标签写「民38.9—38.12 补配缺期」，最准确的理解是？', '民国 38 年 9 月至 12 月的合订本，部分缺期后补', ['1949 年 12 月出版的一本期刊', '民国 38 年到民国 39 年共两年', '第 38 页至第 12 页的残本'], '民国纪年简写「民38.9—38.12」指 1949 年 9 月至 12 月区间。')
    ], limit: 20, fbFast: true
  }),

  // 第二章（聆忆）：1949 雪夜抬箱协力（蓄力稳住重心 + 节奏落脚）
  ch2_carry: () => ({
    key: 'story_ch2_carry', kind: 'campaign', customKind: 'story_ch2_carry',
    eyebrow: '一九四九年十二月十七日 · 风雪礼堂外', title: '二十箱书 · 雪夜最后一趟',
    desc: '风雪迷眼，棉鞋踩在冰碴上直打滑。和林知远、沈兰抬稳最后一箱理化图书：先找准落脚节奏，再稳住手上的劲把木箱抬上门阶。',
    campIntro: '两阶段：雪地里踩稳脚步（节奏）→ 齐声发力抬箱上门阶（蓄力停在金色区间）。',
    skills: { slow: 1, hint: 2 }, passScore: 35, paper: false, sealText: '雪夜<br>护书',
    stages: [
      { kind: 'timing', short: '雪地踏步', title: '第一节 · 冰上稳步', tag: '脚步节奏', rounds: 3, zone: .34, speed: .9, labels: ['左脚踩进前人的雪窝，别踩碎冰壳', '箱子往左沉了，往右稳半步', '看见台阶了，最后一步踩实'], btnLabel: '在此落脚（空格 / 点击）', descShort: '光标进入金色区间时按下，踩稳雪地脚步。' },
      { kind: 'charge', short: '合力抬箱', title: '第二节 · 一鼓作气抬上门阶', tag: '协力发力', rounds: 2, zone: .3, speed: .8, labels: ['「一二三——起！」力道到金区就松', '最后一下，把书箱稳稳放上台面！'], btnLabel: '按住蓄力 · 到金色区松开', descShort: '按住空格或蓄力键，进入金色区间松开。' }
    ]
  }),

  // 第二章：被撕开的登记副页按时间逻辑复原（排序拼页）
  ch2_ledger_order: () => ({
    key: 'story_ch2_order', kind: 'order',
    eyebrow: '档案修复 · 残页复原', title: '一九四九年十二月的四笔记录',
    desc: '撕成四条的登记残页混在了一起。按事情发生的先后逻辑把它们拼回正确顺序。',
    passScore: 45, paper: true, sealText: '残页<br>复原',
    prompt: '按因果先后点选纸条，把 1949 年 12 月的这四笔事拼完整',
    tiles: [
      '① 12月15日：校务维持会密令封存校外暂借的理化图书',
      '② 12月16日夜：韩老实奉命登记十二吨煤与二十箱书“调出”',
      '③ 12月17日雪夜：学生自治会连夜抬箱转入礼堂钟阁夹壁',
      '④ 12月17日深夜：林知远在未寄出的信封上写下落款日期'
    ],
    hint: '先奉命登记调拨，再连夜转移封存，最后写信落款（注意日期先后）'
  })
};

const STPlay = {
  mode: null,
  onDone: null,
  node: null,
  gotoSteps: [],
  gotoIdx: 0,
  invState: null,
  dedState: null,
  akRunning: false,

  hideExploreHud() {
    const h = document.getElementById('st-explore-hud'); if (h) h.remove();
    STWorld.clearMarkers();
    const ar = document.getElementById('st-dir-arrow'); if (ar) ar.remove();
    STWorld.setLabelRendererOpacity('0');
  },

  /* ---------------- 自由探索前往目标（支持多站点） ---------------- */
  sfx(n) { try { if (typeof Je !== 'undefined' && Je && Je.sfx) Je.sfx(n); } catch (e) {} },

  startGoto(node, done) {
    this.mode = 'goto';
    this.node = node;
    this.onDone = done;
    this.gotoSteps = (node.steps || [{ at: node.at || node.target, text: node.text || node.obj, prompt: node.prompt, r: node.r, auto: node.auto }]).map(s => Object.assign({ r: 3.2 }, s));
    this.gotoIdx = 0;
    STWorld.releasePlayer(node.thirdPerson !== false);
    this.buildExploreHud(node);
    this.enterGotoStep();
  },

  buildExploreHud(node) {
    const layer = document.getElementById('st-layer');
    if (!layer) return;
    const old = document.getElementById('st-explore-hud'); if (old) old.remove();
    const hud = document.createElement('div');
    hud.id = 'st-explore-hud';
    hud.className = 'st-hud';
    hud.innerHTML = `
      <div class="st-hud-top">
        <div class="st-chap-badge"><b id="st-exp-chap">${StEsc(STR && STR.S ? (STR.chapterTitle() || '') : '')}</b><span id="st-exp-era">${StEsc((STSave.meta && STR.S && STR.S.eraLabel) || '')}</span></div>
        <div class="st-obj-card">
          <div class="st-obj-tag"><span>当前目标 · OBJECTIVE</span><span id="st-exp-step-n">1/${this.gotoSteps.length}</span></div>
          <div class="st-obj-text" id="st-exp-obj-txt"></div>
          <div class="st-obj-dist" id="st-exp-dist"></div>
        </div>
      </div>
      <div class="st-quick" id="st-exp-quick"></div>
      <div class="st-prompt" id="st-exp-prompt" style="display:none">
        <div class="st-prompt-main" id="st-exp-prompt-main"></div>
        <div class="st-prompt-hint">WASD 移动 · 按住鼠标右键拖动转视角（或点画面锁定鼠标 · Esc 解锁） · Shift 奔跑</div>
      </div>
      <div class="st-dir-arrow" id="st-dir-arrow" style="display:none">${ST_SVG.arrow}</div>
    `;
    layer.appendChild(hud);
    if (STR && STR.fillQuickBar) STR.fillQuickBar(hud.querySelector('#st-exp-quick'));
  },

  enterGotoStep() {
    const s = this.gotoSteps[this.gotoIdx];
    if (!s) { this.finishGoto(); return; }
    const p = STWorld.loc(s.at || s.target || s.poi && { poi: s.poi } || { x: s.x, z: s.z });
    s._x = p.x; s._z = p.z;
    const mk = [{ id: 'goto', x: p.x, z: p.z, y: (p.y || 0) + 1.7, floorY: p.y || 0, label: s.prompt || s.label || '前往此处', sub: '目标地点', kind: 'obj', onClick: () => {
      const d = nt ? Math.hypot(nt.position.x - p.x, nt.position.z - p.z) : 999;
      if (d <= (s.r + 0.4)) this.completeGotoStep();
      else STR && STR.toast('目标距离约 ' + Math.round(d) + ' 米 · 靠近光柱后按 E 或点击浮标', '', 2200);
    } }];
    STWorld.setMarkers(mk);
    STWorld.setLabelRendererOpacity('0');
    const hud = document.getElementById('st-explore-hud');
    if (hud) {
      hud.querySelector('#st-exp-step-n').textContent = (this.gotoIdx + 1) + '/' + this.gotoSteps.length;
      hud.querySelector('#st-exp-obj-txt').textContent = StNormText(s.text || s.label || this.node.text || '前往目标地点');
      hud.querySelector('#st-exp-dist').textContent = (p.label ? '位置：' + p.label + ' · ' : '') + '跟着场地中的金色光柱与菱形浮标走';
    }
    this.sfx('bell');
  },

  updateGoto() {
    const s = this.gotoSteps[this.gotoIdx];
    if (!s || !nt) return;
    const d = Math.hypot(nt.position.x - s._x, nt.position.z - s._z);
    const hud = document.getElementById('st-explore-hud');
    const distEl = hud && hud.querySelector('#st-exp-dist');
    if (distEl) distEl.textContent = `距离目标 ${d.toFixed(1)} 米 · ${d <= s.r ? '已到达，可以互动' : '沿金色光柱方向前进'}`;
    const pr = document.getElementById('st-exp-prompt');
    if (pr) {
      if (d <= s.r) {
        pr.style.display = 'flex';
        const pm = document.getElementById('st-exp-prompt-main');
        if (pm) pm.innerHTML = `<span class="st-keycap">E</span><span>${StEsc(s.prompt || '调查 / 交谈')}</span>`;
      } else pr.style.display = 'none';
    }
    // Off-screen indicator
    const ar = document.getElementById('st-dir-arrow');
    if (ar) {
      const p = STWorld.projectToScreen(s._x, 1.8, s._z);
      const vw = window.innerWidth, vh = window.innerHeight;
      const onScreen = !p.behind && p.x > 60 && p.x < vw - 60 && p.y > 60 && p.y < vh - 60;
      if (onScreen || d <= s.r) ar.style.display = 'none';
      else {
        ar.style.display = 'flex';
        let vx = p.x - vw / 2, vy = p.y - vh / 2;
        if (p.behind) { vx = -vx; vy = -vy; }
        const ang = Math.atan2(vx, -vy);
        const rx = Math.min(vw * .34, 280), ry = Math.min(vh * .26, 170);
        const cx = vw / 2 + Math.sin(ang) * rx, cy = vh * .48 - Math.cos(ang) * ry;
        ar.style.left = (cx - 27) + 'px'; ar.style.top = (cy - 27) + 'px';
        ar.style.transform = `rotate(${(ang * 180 / Math.PI).toFixed(1)}deg)`;
      }
    }
    if (d <= s.r && s.auto) this.completeGotoStep();
  },

  onKeyE() {
    if (this.mode === 'goto') {
      const s = this.gotoSteps[this.gotoIdx];
      if (s && nt && Math.hypot(nt.position.x - s._x, nt.position.z - s._z) <= (s.r + 0.4)) this.completeGotoStep();
    } else if (this.mode === 'investigate' && this.invState) {
      // nearest unsolved marker within reach
      const inv = this.invState;
      let best = null, bd = 5.5;
      for (const sp of inv.spots) {
        if (sp.solved) continue;
        const d = Math.hypot(nt.position.x - sp._x, nt.position.z - sp._z);
        if (d < bd) { best = sp; bd = d; }
      }
      if (best) this.openEvidence(best.id);
    }
  },

  completeGotoStep() {
    if (this.mode !== 'goto') return;
    const s = this.gotoSteps[this.gotoIdx];
    if (s && s.fx && STR && STR.applyFx) STR.applyFx(s.fx);
    this.gotoIdx++;
    this.sfx('ok');
    if (this.gotoIdx >= this.gotoSteps.length) this.finishGoto();
    else this.enterGotoStep();
  },

  finishGoto() {
    const cb = this.onDone;
    this.mode = null; this.onDone = null;
    this.hideExploreHud();
    STWorld.holdPlayerStill();
    cb && cb({ reached: true });
  },

  /* ---------------- 取证调查：世界热点 + 证物特写卡内热点 ---------------- */
  startInvestigate(node, done) {
    this.mode = 'investigate';
    this.node = node;
    this.onDone = done;
    if (node.freeMove === false) {
      STWorld.holdPlayerStill();
      if (node.cam) STWorld.setShot(node.cam, node.camDur || 1.2);
    } else {
      STWorld.releasePlayer(true);
    }
    const spots = (node.spots || []).map((sp, i) => {
      const p = sp.at ? STWorld.loc(sp.at) : { x: sp.x, z: sp.z };
      const id = sp.id || ('sp' + i);
      const flagKey = 'sp_done_' + (node._id || '') + '_' + id;
      const doneFlag = !!(STR && STR.S && STR.S.flags[flagKey]);
      const pins = sp.pins && sp.pins.length ? sp.pins : [{ label: sp.label, text: sp.desc, clue: sp.clue }];
      const pinsFound = pins.map(pn => doneFlag || !!(pn.clue && STR && STR.S && STR.S.clues.includes(pn.clue)));
      const solved = doneFlag || pinsFound.every(Boolean);
      return Object.assign({}, sp, { _flagKey: flagKey, _idx: i, id, _x: p.x, _z: p.z, _fy: p.y || 0, y: sp.y != null ? sp.y + (p.y || 0) : 1.35 + (p.y || 0), solved, pinsFound });
    });
    this.invState = { spots, activeCard: null, foundClues: 0 };
    const layer = document.getElementById('st-layer');
    const old = document.getElementById('st-explore-hud'); if (old) old.remove();
    const hud = document.createElement('div');
    hud.id = 'st-explore-hud';
    hud.className = 'st-hud';
    hud.innerHTML = `
      <div class="st-hud-top">
        <div class="st-chap-badge"><b>现场调查 · INVESTIGATE</b><span>${StEsc(node.placeLabel || '')}</span></div>
        <div class="st-obj-card">
          <div class="st-obj-tag"><span>调查目标</span><span id="st-inv-count">0/${spots.length}</span></div>
          <div class="st-obj-text">${StEsc(StNormText(node.brief || node.text || '找出所有可疑之处'))}</div>
          <div class="st-obj-dist">点击场景中的金色菱形或右侧条目查看证物细节</div>
        </div>
      </div>
      <div class="st-quick" id="st-exp-quick"></div>
      <div style="position:absolute;top:240px;right:20px;width:min(300px,34vw);display:flex;flex-direction:column;gap:7px;pointer-events:auto" id="st-inv-list"></div>
      <div class="st-prompt"><div class="st-prompt-hint" id="st-inv-hint">${node.freeMove === false ? '点击发光的证物点位进行检查 · 全部查明后继续' : 'WASD 走近调查或点击浮标 · E 检查最近的证物'}</div></div>
    `;
    layer.appendChild(hud);
    if (STR && STR.fillQuickBar) STR.fillQuickBar(hud.querySelector('#st-exp-quick'));

    this.renderInvMarkers();
    this.renderInvList();
  },

  renderInvMarkers() {
    const inv = this.invState; if (!inv) return;
    STWorld.setMarkers(inv.spots.map(sp => ({
      id: sp.id, x: sp._x, z: sp._z, y: sp.y, floorY: sp._fy,
      label: (sp.solved ? '✓ ' : '') + (sp.label || '证物'),
      sub: sp.solved ? '已取证' : (sp.sub || '点击取证'),
      kind: sp.solved ? 'solved' : '',
      onClick: () => this.openEvidence(sp.id)
    })));
    inv.spots.forEach(sp => STWorld.updateMarkerPos(sp.id, sp.solved));
  },

  renderInvList() {
    const inv = this.invState; if (!inv) return;
    const box = document.getElementById('st-inv-list');
    const cnt = document.getElementById('st-inv-count');
    const solvedN = inv.spots.filter(s => s.solved).length;
    inv.spots.forEach(s => { if (s.solved && s._flagKey && STR && STR.S) STR.S.flags[s._flagKey] = true; });
    if (cnt) cnt.textContent = `${solvedN}/${inv.spots.length}`;
    if (box) {
      box.innerHTML = '';
      inv.spots.forEach(sp => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'st-qbtn';
        b.style.cssText = 'justify-content:space-between;background:rgba(28,23,17,.9);padding:9px 12px';
        b.setAttribute('data-st-spot-btn', sp.id);
        b.innerHTML = `<span>${sp.solved ? '✓ ' : '◇ '}${StEsc(sp.label || '证物')}</span><span style="color:#d5b36c;font-size:11px">${sp.solved ? '已查明' : '取证'}</span>`;
        b.addEventListener('click', ev => { ev.stopPropagation(); this.openEvidence(sp.id); });
        box.appendChild(b);
      });
    }
    if (solvedN >= inv.spots.length) {
      const hint = document.getElementById('st-inv-hint');
      if (hint) hint.textContent = '全部证物已查明，正在整理思路…';
      const node = this.node, done = this.onDone;
      this.mode = null; this.onDone = null; this.invState = null;
      setTimeout(() => {
        this.hideExploreHud();
        document.querySelectorAll('.st-ev-modal').forEach(m => m.remove());
        STWorld.holdPlayerStill();
        done && done({ solved: solvedN, clues: STR ? STR.S.clues.length : 0 });
      }, 950);
    }
  },

  openEvidence(spotId) {
    const inv = this.invState;
    if (!inv) return;
    const sp = inv.spots.find(s => s.id === spotId);
    if (!sp || sp.modalOpen) return;
    sp.modalOpen = true;
    inv.activeCard = sp;
    this.sfx('click');

    const mask = document.createElement('div');
    mask.className = 'st-modal-mask st-ev-modal';
    mask.style.zIndex = '66';
    const pins = sp.pins && sp.pins.length ? sp.pins : [{ x: 50, y: 50, label: sp.label || '证物细节', text: sp.desc || '仔细观察，似乎藏着线索。', clue: sp.clue }];
    mask.innerHTML = `
      <div class="st-modal" style="width:min(980px,95vw)">
        <div class="st-modal-head">
          <div class="st-modal-title">证物特写 · ${StEsc(sp.title || sp.label)}<small>点击证物上的编号圆点逐一放大取证</small></div>
          <button class="st-modal-close" type="button" data-ev-close>×</button>
        </div>
        <div class="st-modal-body">
          <div class="st-evidence-grid">
            <div class="st-ev-canvas-wrap">
              <canvas></canvas>
              ${pins.map((p, i) => `<button class="st-ev-hot ${sp.pinsFound[i] ? 'found' : ''}" type="button" data-ev-pin="${i}" style="left:${p.x}%;top:${p.y}%">${sp.pinsFound[i] ? '✓' : (i + 1)}</button>`).join('')}
            </div>
            <div>
              <div class="st-ev-detail" id="st-ev-detail-${sp.id}"></div>
              <div class="st-ev-spot-list">
                ${pins.map((p, i) => `<button class="st-ev-spot-btn ${sp.pinsFound[i] ? 'found' : ''}" type="button" data-ev-side="${i}"><span>${i + 1}. ${StEsc(p.label || '细节')}</span><span>${sp.pinsFound[i] ? '已记录' : '查看'}</span></button>`).join('')}
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px">
            <span style="font-size:12px;color:#7a674b">新发现的线索会自动写入「手记 · 线索档案」并触发右上角收录提示</span>
            <button class="st-btn ${sp.solved ? 'primary' : 'ghost'}" type="button" data-ev-close>${sp.solved ? '收好证物记录' : '暂时收起（稍后再看）'}</button>
          </div>
        </div>
      </div>`;
    document.getElementById('st-layer').appendChild(mask);
    STArtifacts.draw(mask.querySelector('canvas'), sp.art || 'paper');

    const detailBox = mask.querySelector('.st-ev-detail');
    const updateDetail = (html) => { detailBox.innerHTML = html; };
    const allPinsFound = () => sp.pinsFound.every(Boolean);

    const inspectPin = (i) => {
      const p = pins[i];
      if (!p) return;
      const firstTime = !sp.pinsFound[i];
      sp.pinsFound[i] = true;
      const btn = mask.querySelector(`[data-ev-pin="${i}"]`);
      if (btn) { btn.classList.add('found'); btn.textContent = '✓'; }
      const sbtn = mask.querySelector(`[data-ev-side="${i}"]`);
      if (sbtn) { sbtn.classList.add('found'); sbtn.innerHTML = `<span>${i + 1}. ${StEsc(p.label || '细节')}</span><span>已记录</span>`; }
      let html = `<div style="font-weight:700;color:#8e2b21;margin-bottom:6px">${StEsc(p.label || '细节')}</div><div>${StEsc(StNormText(p.text || ''))}</div>`;
      if (p.clue) {
        if (STR && STR.grantClue) STR.grantClue(p.clue);
        html += `<div style="margin-top:8px;font-size:12px;color:#2f6b48;font-weight:700">已收录线索：${StEsc(ST_CLUES[p.clue] ? ST_CLUES[p.clue].title : p.clue)}</div>`;
      }
      if (p.flag && STR && STR.S) STR.S.flags[p.flag] = p.flagVal != null ? p.flagVal : true;
      updateDetail(html);
      this.sfx('ok');
      if (allPinsFound() && !sp.solved) {
        sp.solved = true;
        if (sp.fx && STR && STR.applyFx) STR.applyFx(sp.fx);
        if (sp.clue && !pins.some(p => p.clue === sp.clue) && STR) STR.grantClue(sp.clue);
        if (sp._flagKey && STR && STR.S) STR.S.flags[sp._flagKey] = true;
        STSave.saveMain(STR.S);
        STWorld.updateMarkerPos(sp.id, true);
        this.sfx('award');
        setTimeout(() => {
          if (!sp.modalOpen) return;
          const closeBtn = mask.querySelector('[data-ev-close].st-btn');
          if (closeBtn) { closeBtn.textContent = '已查明全部细节 · 收好证物'; closeBtn.classList.remove('ghost'); closeBtn.classList.add('primary'); }
          detailBox.insertAdjacentHTML('beforeend', '<div style="margin-top:10px;padding:8px 10px;background:rgba(84,130,95,.14);border-radius:4px;color:#2f5d3d;font-weight:700;font-size:12.5px">✓ 这件证物的关键信息已全部记录</div>');
        }, 250);
      }
      this.renderInvList();
      STWorld.updateMarkerPos(sp.id, sp.solved);
    };

    // Render initial summary of already found pins
    const foundTexts = pins.map((p, i) => sp.pinsFound[i] ? `<div style="margin-bottom:8px"><b style="color:#8e2b21">${i + 1}. ${StEsc(p.label || '细节')}</b><br>${StEsc(StNormText(p.text || ''))}</div>` : '').join('');
    updateDetail(foundTexts || `<div style="color:#5f4f39">${StEsc(StNormText(sp.desc || '这件证物上有几处值得细看的地方，点击左侧证物上的编号圆点逐一检查。'))}</div>`);

    mask.querySelectorAll('[data-ev-pin]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); inspectPin(+b.getAttribute('data-ev-pin')); }));
    mask.querySelectorAll('[data-ev-side]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); inspectPin(+b.getAttribute('data-ev-side')); }));
    mask.querySelectorAll('[data-ev-close]').forEach(b => b.addEventListener('click', ev => {
      ev.stopPropagation();
      sp.modalOpen = false;
      mask.remove();
      STSave.saveMain(STR.S);
    }));
  },

  closeTopEvidence() {
    const m = document.querySelector('.st-ev-modal');
    if (!m) return false;
    const inv = this.invState;
    if (inv) inv.spots.forEach(s => { s.modalOpen = false; });
    m.remove();
    return true;
  },

  /* ---------------- 线索红线推理板 ---------------- */
  startDeduce(node, done) {
    this.mode = 'deduce';
    this.node = node; this.onDone = done;
    STWorld.holdPlayerStill();
    STWorld.holdPlayerStill();
    // Ensure pool clues available so deduction never soft-locks (unless node.noAutoGrant)
    const S = STR.S;
    if (!node.noAutoGrant) (node.pool || []).forEach(c => { if (STR && !S.clues.includes(c)) STR.grantClue(c); });
    const poolIds = (node.pool || []).filter(id => node.noAutoGrant ? S.clues.includes(id) : true);
    const need = Math.min(typeof node.need === 'function' ? node.need(S) : (node.need || (node.pairs || []).length), Math.max(1, Math.floor(poolIds.length / 2)));
    const solvedPairs = [];
    let sel = [], wrong = 0;
    // restore already solved flags if returning
    (node.pairs || []).forEach((p, pi) => { if (p.flag && S.flags[p.flag]) solvedPairs.push(pi); });

    const layer = document.getElementById('st-layer');
    const mask = document.createElement('div');
    mask.className = 'st-modal-mask';
    mask.style.zIndex = '64';
    mask.id = 'st-deduce-modal';
    mask.innerHTML = `
      <div class="st-modal dark" style="width:min(1020px,96vw)">
        <div class="st-modal-head">
          <div class="st-modal-title" style="color:#f3dfb0">线索推理板<small>${StEsc(node.title || '把看似无关的两条线索用红线连起来')}</small></div>
          <span style="font-size:12px;color:#c7b28a" id="st-ded-prog"></span>
        </div>
        <div class="st-modal-body">
          <div style="font-size:13.5px;color:#d8cbb2;line-height:1.75;margin-bottom:12px">${StEsc(StNormText(node.brief || '依次点选两张线索卡，再点击「用红线串联」。当所有关键推论成立后，推理即可完成。'))}</div>
          <div class="st-deduce-wrap">
            <div class="st-corkboard" id="st-corkboard">
              <svg class="st-strings" id="st-ded-svg"></svg>
              <div class="st-clue-grid">
                ${poolIds.map(id => { const c = ST_CLUES[id]; return `<button class="st-clue-pin" type="button" data-ded-clue="${StEsc(id)}" data-idx-key="${StEsc(id)}"><div class="cp-tag">${StEsc(c ? c.tag : '线索')}</div><div class="cp-t">${StEsc(c ? c.title : id)}</div><div class="cp-d">${StEsc(c ? c.desc.slice(0, 48) + (c.desc.length > 48 ? '…' : '') : '')}</div></button>`; }).join('')}
              </div>
            </div>
            <div id="st-ded-found"></div>
            <div id="st-ded-fb" style="min-height:24px;font-size:13px;color:#e8c97f"></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:14px">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="st-btn dark-ghost" type="button" id="st-ded-clear">清空选择</button>
              <button class="st-btn gold" type="button" id="st-ded-hint">思路提示</button>
            </div>
            <div style="display:flex;gap:9px;flex-wrap:wrap">
              <button class="st-btn primary" type="button" id="st-ded-link">用红线串联</button>
              <button class="st-btn" type="button" id="st-ded-next" disabled>带着结论继续</button>
            </div>
          </div>
        </div>
      </div>`;
    layer.appendChild(mask);

    const refreshFound = () => {
      mask.querySelector('#st-ded-prog').textContent = `已确立推论 ${solvedPairs.length} / ${need}`;
      mask.querySelector('#st-ded-found').innerHTML = solvedPairs.map(pi => {
        const p = node.pairs[pi];
        return `<div class="st-deduce-found"><b style="color:#9c3327">推论 · ${StEsc(p.t || (ST_CLUES[p.a] && ST_CLUES[p.a].title) || '新结论')}</b>　${StEsc(StNormText(p.text || ''))}</div>`;
      }).join('');
      const nextBtn = mask.querySelector('#st-ded-next');
      nextBtn.disabled = solvedPairs.length < need;
      nextBtn.textContent = solvedPairs.length >= need ? '带着结论继续 →' : `还需 ${need - solvedPairs.length} 条关键推论`;
      drawStrings();
    };

    const drawStrings = () => {
      const board = mask.querySelector('#st-corkboard'), svg = mask.querySelector('#st-ded-svg');
      if (!board || !svg) return;
      const br = board.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
      let html = '';
      const centerOf = (id) => {
        const el = board.querySelector(`[data-ded-clue="${id}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - br.left + r.width / 2, y: r.top - br.top + 8 };
      };
      solvedPairs.forEach(pi => {
        const p = node.pairs[pi], a = centerOf(p.a), b = centerOf(p.b);
        if (a && b) html += `<path d="M${a.x},${a.y} Q${(a.x + b.x) / 2},${Math.max(a.y, b.y) + 42} ${b.x},${b.y}" stroke="rgba(205,54,40,.92)" stroke-width="2.6" fill="none" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))"/><circle cx="${a.x}" cy="${a.y}" r="4.5" fill="#c7372a"/><circle cx="${b.x}" cy="${b.y}" r="4.5" fill="#c7372a"/>`;
      });
      if (sel.length === 1) {
        const a = centerOf(sel[0]);
        if (a) html += `<circle cx="${a.x}" cy="${a.y}" r="7" fill="none" stroke="#f2d17e" stroke-width="2"/>`;
      }
      svg.innerHTML = html;
    };

    const pickCard = id => {
      const i = sel.indexOf(id);
      if (i >= 0) sel.splice(i, 1);
      else { if (sel.length >= 2) sel.shift(); sel.push(id); }
      mask.querySelectorAll('[data-ded-clue]').forEach(el => el.classList.toggle('sel', sel.includes(el.getAttribute('data-ded-clue'))));
      drawStrings();
      this.sfx('click');
    };

    const tryLink = () => {
      const fb = mask.querySelector('#st-ded-fb');
      if (sel.length < 2) { fb.textContent = '请先点选两张不同的线索卡（或直接点击卡片下方提示查看线索详情）。'; return; }
      const foundIdx = (node.pairs || []).findIndex(p => sel.includes(p.a) && sel.includes(p.b) && !(solvedPairs.includes((node.pairs || []).indexOf(p))));
      if (foundIdx >= 0 && !solvedPairs.includes(foundIdx)) {
        const p = node.pairs[foundIdx];
        solvedPairs.push(foundIdx);
        sel = [];
        mask.querySelectorAll('[data-ded-clue]').forEach(el => el.classList.remove('sel'));
        if (p.flag) S.flags[p.flag] = true;
        if (p.clue) this.addDedClue(p.clue);
        if (STR && STR.applyFx) STR.applyFx(p.fx || {});
        if (!S.deductions.some(x => x.t === (p.t || '推理结论'))) S.deductions.push({ t: p.t || '推理结论', d: p.text || '' });
        fb.style.color = '#9ed8ae';
        fb.textContent = '✓ 红线对上了！' + (p.t ? '「' + p.t + '」' : '新的推论成立');
        this.sfx('award');
        STSave.saveMain(S);
        refreshFound();
      } else {
        // Already solved pair?
        const already = (node.pairs || []).some((p, pi) => solvedPairs.includes(pi) && sel.includes(p.a) && sel.includes(p.b));
        wrong++;
        fb.style.color = already ? '#d9c8a5' : '#f0a494';
        fb.textContent = already ? '这两条线索已经用红线连过了，找找还没连上的其他组合。' : (wrong >= 2 ? '这两处暂时串不到一起。小提示：注意日期、地点或「同一件事在不同人嘴里说法不同」的地方。' : '这两条线之间还缺一环，换个角度再试试（可点「思路提示」）。');
        this.sfx('click');
      }
    };

    mask.querySelectorAll('[data-ded-clue]').forEach(el => {
      el.addEventListener('click', ev => { ev.stopPropagation(); pickCard(el.getAttribute('data-ded-clue')); });
      el.addEventListener('dblclick', ev => { ev.stopPropagation(); });
    });
    mask.querySelector('#st-ded-clear').addEventListener('click', () => { sel = []; mask.querySelectorAll('.st-clue-pin').forEach(e => e.classList.remove('sel')); drawStrings(); });
    mask.querySelector('#st-ded-link').addEventListener('click', tryLink);
    mask.querySelector('#st-ded-hint').addEventListener('click', () => {
      const idx = (node.pairs || []).findIndex((p, pi) => !solvedPairs.includes(pi));
      const fb = mask.querySelector('#st-ded-fb');
      if (idx >= 0) {
        const p = node.pairs[idx];
        sel = [p.a, p.b];
        mask.querySelectorAll('[data-ded-clue]').forEach(el => el.classList.toggle('sel', sel.includes(el.getAttribute('data-ded-clue'))));
        drawStrings();
        fb.style.color = '#e8c97f';
        fb.textContent = (p.hint ? '思路：' + p.hint + ' —— ' : '思路：') + '已为你圈出两张可能相关的卡片，点击「用红线串联」验证。';
        this.sfx('click');
      } else fb.textContent = '所有关键推论都已找出！点击右下角「带着结论继续」。';
    });
    mask.querySelector('#st-ded-next').addEventListener('click', () => {
      if (solvedPairs.length < need) return;
      mask.remove();
      this.mode = null; this.onDone = null;
      this.sfx('ok');
      STSave.saveMain(S);
      done && done({ solved: solvedPairs.length, wrong });
    });
    refreshFound();
  },

  addDedClue(id) {
    if (STR && STR.grantClue) STR.grantClue(id);
  },

  /* ---------------- 信纸阅读器 ---------------- */
  showLetter(node, done) {
    this.mode = 'letter'; this.node = node; this.onDone = done;
    STWorld.holdPlayerStill();
    const layer = document.getElementById('st-layer');
    const mask = document.createElement('div');
    mask.className = 'st-modal-mask';
    mask.style.zIndex = '66';
    mask.id = 'st-letter-mask';
    mask.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;max-height:94vh">
        <div class="st-letter-paper" id="st-letter-scroll">
          ${node.meta ? `<div class="st-letter-meta">${StEsc(StNormText(node.meta))}</div>` : ''}
          <div class="st-letter-body">${StEsc(StNormText(node.body || ''))}</div>
          ${node.sign ? `<div class="st-letter-sign">${StEsc(StNormText(node.sign)).replace(/\n/g, '<br>')}${node.seal ? `<div class="st-letter-seal">${StEsc(node.seal).replace('<br>', '')}</div>` : ''}</div>` : ''}
        </div>
        <div class="st-letter-actions">
          <button class="st-btn primary" type="button" id="st-letter-ok">${StEsc(node.btn || '把信仔细收进内袋')}</button>
        </div>
      </div>`;
    layer.appendChild(mask);
    if (node.clue && STR) STR.grantClue(node.clue);
    if (node.item && STR && !STR.S.items.includes(node.item)) STR.S.items.push(node.item);
    const close = () => {
      if (!document.body.contains(mask)) return;
      mask.remove();
      this.mode = null; this.onDone = null;
      this.sfx('ok');
      STSave.saveMain(STR.S);
      done && done({ read: true });
    };
    mask.querySelector('#st-letter-ok').addEventListener('click', close);
    mask.addEventListener('click', ev => { if (ev.target === mask && node.freeClose) close(); });
    this._letterClose = close;
  },

  /* ---------------- ActivityKit 小游戏桥接 ---------------- */
  runAK(node, done) {
    this.mode = 'ak';
    const layer = document.getElementById('st-layer');
    const hadLb = layer && layer.classList.contains('letterbox');
    if (layer) {
      layer.classList.remove('letterbox');
      ['#st-dlg-wrap', '#st-choices', '.st-stage-portraits', '#st-explore-hud', '#st-stealth-hud'].forEach(sel => layer.querySelectorAll(sel).forEach(el => { el.style.visibility = 'hidden'; }));
    }
    STWorld.holdPlayerStill();
    STWorld.setLabelRendererOpacity('0');
    const assist = STSave.meta.settings.assist;
    const rawCfg = typeof node.cfg === 'function' ? node.cfg(STR.S) : (typeof node.factory === 'string' && ST_AK_FACTORIES[node.factory] ? ST_AK_FACTORIES[node.factory]() : node.cfg);
    const cfg = Object.assign({}, rawCfg || {});
    if (!cfg.key) cfg.key = 'story_game';
    if (cfg.key.indexOf('story_') !== 0) cfg.key = 'story_' + cfg.key;
    if (assist) cfg.passScore = 0;

    let attempts = 0;
    const tok = STR ? STR.runToken : 0;
    const cleanupVis = () => {
      if (!layer) return;
      if (hadLb) layer.classList.add('letterbox');
      ['#st-dlg-wrap', '#st-choices', '.st-stage-portraits'].forEach(sel => layer.querySelectorAll(sel).forEach(el => { el.style.visibility = ''; }));
    };

    const launch = () => {
      attempts++;
      const opened = AkOpen(cfg, r => {
        cleanupVis();
        if (r == null) {
          // Esc inside AK
          if (assist || node.skippable) {
            const res = { ok: assist ? true : false, skipped: true, pct: 0, stars: 0 };
            if (STR && STR.S) { STR.S.flags.lastGamePct = 0; STR.S.flags['ak_' + cfg.key + '_pct'] = 0; STSave.saveMain(STR.S); }
            this.mode = null;
            STR && STR.toast('已按辅助设置跳过本段小游戏', '', 2400);
            done && done(res);
          } else {
            STR && STR.toast('本段关卡是剧情必经环节：再试一次（如想跳过可在设置开启「剧情辅助模式」）', '', 3600);
            setTimeout(() => { if (!STR || STR.runToken === tok) { this.mode = 'ak'; launch(); } }, 420);
          }
          return;
        }
        const passVal = node.pass != null ? node.pass : (rawCfg && rawCfg.passScore != null ? rawCfg.passScore : (cfg.passScore != null ? cfg.passScore : 40));
        const ok = assist ? true : (r.ok != null && (r.pct == null || node.pass == null) ? !!r.ok : ((r.pct != null ? r.pct : (r.ok ? 100 : 0)) >= passVal));
        const dispPct = r.pct != null ? Math.round(r.pct) : (r.kind === 'pick' && r.total ? Math.round(100 * (r.correct || 0) / r.total) : (ok ? Math.max(60, Math.round(100 - (r.errors || 0) * 15)) : Math.max(15, 55 - (r.miss || 0) * 12)));
        if (STR && STR.S) {
          STR.S.flags.lastGamePct = dispPct;
          STR.S.flags['ak_' + cfg.key + '_pct'] = dispPct;
          STR.S.flags['ak_' + cfg.key + '_ok'] = ok;
          STSave.saveMain(STR.S);
        }
        this.mode = null;
        done && done({ ok, pct: dispPct, stars: r.stars || 0, skipped: false, r });
      });
      if (!opened && attempts < 6) setTimeout(launch, 400);
      else if (!opened) { cleanupVis(); this.mode = null; done && done({ ok: true, pct: 60, skipped: true }); }
    };
    launch();
  },

  update(dt) {
    if (this.mode === 'goto') this.updateGoto();
  },

  cleanup() {
    this.mode = null; this.onDone = null; this.invState = null;
    this.hideExploreHud();
    document.querySelectorAll('.st-ev-modal, #st-deduce-modal, #st-letter-mask').forEach(m => m.remove());
  }
};
