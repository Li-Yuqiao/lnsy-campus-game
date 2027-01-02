(() => {
  /* ================= 序章 · 第七十七年的来信（2026.08.30 雷雨夜） ================= */
  const N = [];
  const A = (room, lx, lz, yawLocal) => yawLocal != null ? { room, lx, lz, yawLocal } : { room, lx, lz };
  const RC = (room, c, l, fov) => ({ type: 'roomCam', room, c, l, fov: fov || 48 });
  const say = (sp, text, extra) => N.push(Object.assign({ type: 'say', sp, text }, extra || {}));
  const narr = (text, extra) => say('narr', text, extra);
  const inner = (text, extra) => say('inner', text, extra);
  const choice = (prompt, opts, extra) => N.push(Object.assign({ type: 'choice', prompt }, extra || {}, { opts }));
  const set = (fx, toast, toastKind) => N.push({ type: 'set', fx, toast, toastKind });
  const jump = to => N.push({ type: 'jump', to });
  const branch = (cond, elseTo, id) => N.push({ type: 'if', if: cond, elseTo, id });
  const label = id => N.push({ type: 'obj', text: null, id });
  const stage = extra => N.push(Object.assign({ type: 'stage' }, extra));
  const shot = extra => N.push(Object.assign({ type: 'shot' }, extra));

  N.push({
    type: 'scene', id: 'p0_start', era: 2026, eraLabel: '2026年8月30日 · 21:10', month: 8, day: 30,
    clock: '21:10', weather: 'thunder', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 48.8, z: -8.4, yaw: -Math.PI / 2 }, playerProp: 'flashlight',
    cast: [
      { id: 'gu', at: { x: 52.6, z: -16.2, yaw: 2.6 }, gesture: 'point', hold: 'folder' },
      { id: 'zhou', at: { x: 51.4, z: -14.6, yaw: -0.5 }, gesture: 'idle', hold: 'none' }
    ],
    obj: '回老礼堂侧廊旧库房，取回落在道具柜里的校报录音笔',
    cam: { pos: [44.2, 2.6, -4.2], look: [52.2, 1.5, -14.8], fov: 50 },
    subtitle: '8月30日 21:10 · 辽宁省实验中学 老礼堂西侧廊外'
  });
  N.push({
    type: 'title', id: 'p0_card', num: '序 章', title: '第七十七年的来信',
    eraLabel: '2026年8月30日 · 雷雨夜 · 距离开学还有两天', sub: '「有些信写了七十七年，不是为了等一个地址，是为了等一双肯推开门的眼睛。」', hold: 4.2
  });

  N.push({ type: 'cg', cg: 'cg_pro_rain', text: '雨是在晚自习广播结束前十分钟落下来的。到九点钟，闪电已经把老礼堂的屋脊照成了一张惨白的底片。你撑伞站在西侧廊外，看见不远处的侧门门洞里，两个人影正把几只压得扁扁的纸箱往小推车上搬。' });

  say('narr', '雷雨砸在礼堂屋面的铁皮雨棚上，声音密得像千万颗石子同时落下。手电的光柱劈开雨幕，只能照出前面五六米。');
  say('inner', '白天社团彩排借的那支旧录音笔，被遗忘在礼堂后台的道具柜里。约好明天还给沈知遥——那个校报《明心》出了名的“拼命三娘”。今晚不拿回来，明早她准能从招新人群里把我瞪穿。');
  say('inner', '刚摸到侧廊拐角，我就把手电压暗了。', { cam: { type: 'ots', a: 'zhou', b: 'me', side: 1, fov: 38 } });
  say('narr', '离侧门二十几步外的雨地里，一个穿驼色大衣的中年男人站在伞下，指间夹着份蓝色文件夹；他对面的人没打伞，白衬衫肩头全湿透了，正弯腰把最上面一只纸箱推上小推车。', { shot: 'ots' });

  stage({
    cam: { type: 'low', a: 'gu', b: 'zhou', side: 1, fov: 44 }, hold: 1.6, skippable: true,
    subtitle: '雨声盖不住他们压得极低的争执……'
  });

  say('gu', '我说过了，防潮袋双层套好。十七号之前，钟阁和特藏库那边该清的东西，一箱都不许留在原来的架子上。', { left: 'gu', mood: 'cold', shot: 'cu' });
  say('narr', '驼色大衣男人说话很斯文，金丝眼镜上蒙着一层水汽。可他说话的时候，手指头在文件夹边缘敲了三下——每一下都像在给谁定规矩。', { clearCast: false });
  say('zhou', '顾叔，总务处那边韩师傅今天已经问过一回，说库房的钥匙不在他手里……', { right: 'zhou', mood: 'serious', shot: 'mcu' });
  say('gu', '叙白。你替学校跑腿，我替你顾叔省心。钥匙在不在他手里不要紧，要紧的是，别让不相干的眼睛先看见里面的纸。', { left: 'gu', mood: 'cold', mood2: 'cold', gesture: 'point' });
  say('gu', '——小心点搬！那不是废纸，那是能压死人的账。', { mood: 'angry', shot: 'two', a: 'gu', b: 'zhou' });

  N.push({ type: 'cg', cg: 'cg_pro_rain', text: '又一道闪电劈下来，照亮了小推车最上面那只纸箱侧面的烫金徽记。我下意识往后退了半步，后背抵上一根冰凉的廊柱。' });

  choice('雨幕里，那两个人正准备锁门上车。你要怎么做？', [
    { text: '贴紧廊柱阴影，再靠近半步看清箱子和车牌', tag: '隐秘 · 细节', fx: { vars: { shadow: 2 }, flags: { pro_sneak_close: true } }, to: 'p0_close_listen' },
    { text: '不冒险凑近，绕东侧门廊先进旧库房拿录音笔', tag: '稳妥 · 坦诚', fx: { vars: { open: 1 } }, to: 'p0_detour_enter' }
  ], { id: 'p0_choice_outside' });

  label('p0_close_listen');
  shot({ cam: { pos: [50.6, 1.42, -10.6], look: [52.3, 1.15, -15.6], fov: 32 }, dur: 1.8, text: '你贴着廊柱阴影挪近了半步，雨水顺着屋檐砸在鞋尖前半寸。' });
  say('gu', '还有，钟阁侧门那把老锁，今晚开始让人巡着点。谁再来问一九四九年的纸——不管是老师还是学生——都让他先来找我顾惟庸。', { left: 'gu', mood: 'cold' });
  say('narr', '白衬衫青年没有立刻答话。他抱着空纸箱直起腰，任由雨水顺着下巴往下淌，忽然偏头朝你藏身的廊柱方向看了一眼。', { shot: { type: 'mcu', a: 'zhou', side: -1 } });
  inner('他没打伞。我隔着二十米雨幕看见他的眼神——不是无情，是一种很深的、像是被人架在火上烤的疲惫。');
  say('narr', '小推车轱辘碾过积水，塑料车牌尾号「7」在手电反光里一闪而过。纸箱封条上印着四个英文字母：W.Y. ——惟庸。', { fx: null });
  set({ flags: { saw_van_wy: true }, clues: ['c_scuff'], quiet: false }, '记住了封箱徽记与车牌尾号');
  jump('p0_goto_hall');

  label('p0_detour_enter');
  narr('我缩回伞底下，从连廊外侧绕向礼堂另一道侧门。靴底踩进积水坑，冰得脚趾一缩。');
  inner('他们搬的是公家的箱子吧……跟我一个来拿录音笔的学生有什么关系？可为什么我心里直打鼓。');
  shot({ cam: { pos: [46.0, 2.2, -19.5], look: [54.5, 3.0, -13.5], fov: 48 }, dur: 2.2, text: '礼堂外墙被暴雨洗得发黑，窗户里黑洞洞的，只有西侧那道小门虚掩着，漏出一线昏黄的光。' });

  label('p0_goto_hall');
  set({ vars: {} }, null);
  N.push({ type: 'obj', text: '穿过西侧廊雨幕，从虚掩的小门进入老礼堂侧廊库房' });
  N.push({
    type: 'goto', id: 'p0_goto_door', obj: '前往老礼堂西侧小门（跟随金色光柱）',
    steps: [
      { at: 'hall_west', text: '穿过西侧廊积水路面，抵达老礼堂西侧门廊', prompt: '推开虚掩的侧门', r: 3.2, auto: false },
      { at: { x: 53.0, z: -12.0 }, text: '走近侧门门洞，推门进馆', prompt: '进入老礼堂侧廊库房', r: 2.6, auto: false }
    ]
  });

  // Indoor side stage apron used as the old prop archive corner
  N.push({
    type: 'scene', id: 'p0_archive_in', era: 2026, eraLabel: '2026年8月30日 · 21:25', month: 8, day: 30,
    clock: '21:25', weather: 'overcast', season: '夏', tint: 'cold', torch: true,
    kit: 'evidence_table', kitAt: A('礼堂', 0, -5.45),
    playerAt: A('礼堂', -2.65, -5.2, -Math.PI / 2), playerProp: 'flashlight',
    cast: [],
    obj: '检查旧库房桌上的信封、铜校徽与地面痕迹',
    cam: RC('礼堂', [0.2, 1.72, -3.55], [0, 1.05, -5.4], 48),
    subtitle: '老礼堂 · 侧台旧道具库房（已成废弃校史杂物间）'
  });

  say('inner', '推开门就是一股陈年木头、灰尘和防潮樟脑丸混在一起的味道。外面的雷声一下子闷了，像隔了一层水。');
  say('narr', '靠台口左边摆开几张蒙灰的长桌和半人高的旧道具箱。桌上那盏绿罩台灯居然没坏，灯绳一拉，昏黄的光晕在桌面上抖开一圈。', { cam: RC('礼堂', [-2.3, 1.35, -4.75], [0.1, 1.0, -5.35], 44) });
  say('inner', '录音笔就在桌角的铁盒里。可铁盒旁边，端端正正摆着一封牛皮纸信封。');
  say('narr', '信封是被人用四折法仔细折好的，边角磨出了毛边，却被油纸包过，几乎没有受潮。最上面压着一枚拇指盖大小的黄铜校徽——不是现在学生们别在领口的那种白底珐琅校徽。', { cam: RC('礼堂', [-1.4, 1.22, -4.55], [0.2, 0.86, -5.35], 40) });
  say('inner', '风从门缝里挤进来，吹得台灯罩轻轻碰响了一下。不知道为什么，我伸出去拿录音笔的手，先落在了那封牛皮纸信封上。');

  N.push({
    type: 'investigate', id: 'p0_inv_archive', placeLabel: '礼堂侧廊旧库房 · 道具桌',
    obj: '现场取证：把信封、铜校徽和地面异常痕迹逐一查明',
    brief: '点击金色菱形浮标或右侧「取证」按钮，点完特写证物上的编号圆点',
    freeMove: true,
    spots: [
      {
        id: 'sp_env', at: A('礼堂', -0.35, -5.35), y: 1.25, label: '牛皮纸信封', sub: '收件人是“你”？', title: '一九四九年的牛皮纸信封', art: 'letter',
        desc: '信封被人摩挲过很多次，封口舌已经脆了，火漆却被人小心保留了下来。点选信封上的 3 处细节逐一记录。',
        pins: [
          { x: 45, y: 64, label: '收件人题字', clue: 'c_letter', text: '蓝黑墨水，钢笔尖写的字，笔锋清瘦挺拔：「致 七十七年后 推开这扇门的同学 启」。没有邮编，没有邮票——这封信从写完那天起，就没打算通过邮局寄出去。' },
          { x: 45, y: 50, label: '半枚倒钟火漆印', text: '封口火漆被很专业地切开过，又原样合拢。剩下的半枚纹样不是五角星，而是一口倒悬着的小钟，钟摆朝下——像是某种私人或者秘密约定的暗记。' },
          { x: 47, y: 70, label: '落款日期与潮痕', text: '右下角一行极小的字：「林知远 敬托，一九四九年十二月十七日」。1949 年 12 月 17 日——到今天，不多不少，七十七年零八个多月。信封边缘有水浸过的淡黄色晕圈，最近又被人在雨夜里动过。' }
        ]
      },
      {
        id: 'sp_badge', at: A('礼堂', 0.42, -5.4), y: 1.25, label: '桌上的铜校徽', sub: '背面有钢印', title: '一枚没有别针的 1949 铜校徽', art: 'badge',
        desc: '直径约三厘米的圆形黄铜校徽，压在手心里沉甸甸的，带着一丝不该属于这个雨夜的温度。',
        fx: { items: ['badge49'] },
        pins: [
          { x: 78, y: 56, label: '正面：五角星与书', text: '正面浮雕是一颗五角星压在翻开的书页上，书脊朝右下。手工打制的模具痕迹很明显，边缘有一点锤揲的不圆——这是建校初期小批量手工做的第一批校徽。' },
          { x: 78, y: 68, label: '背面：「明心」与 12·3·7', clue: 'c_badge49', text: '翻过来，背面没有别针，只有一圈细密的刻槽，正中刻着两个小字：「明心」。下方三个小钢印数字排列得极整齐：12 · 3 · 7。像排架号，像抽屉编号，又像三个连在一起的暗语。' }
        ]
      },
      {
        id: 'sp_scuff', at: A('礼堂', 2.5, -4.65), y: 0.55, label: '地面新拖痕与纸屑', sub: '今晚刚留下的', title: '库房地面上的新拖痕', art: 'scuff',
        desc: '手电贴着地面斜照过去，厚厚的陈年老灰里被踩出了一串新痕迹，一直通到刚才那扇小侧门。',
        fx: { flags: { saw_wy_tape: true } },
        pins: [
          { x: 53, y: 52, label: '重物拖痕与交错鞋印', clue: 'c_scuff', text: '两道平行的重物拖痕，宽度和刚才院子里小推车木箱的底托差不多宽。旁边叠着至少三种鞋印：老式胶鞋、运动鞋，还有一双鞋跟极细的皮鞋印——就在半小时以内。' },
          { x: 73, y: 75, label: '烫金胶带碎屑', text: '废纸篓倒翻在箱子后面，一截撕断的封箱胶带粘在灰里。上面烫金的四个英文字「W.Y. ARCHIVE」在斜光里发亮——惟庸文创的专用档案封箱胶。跟门外那个驼色大衣男人搬的是同一批箱子！', flag: 'saw_wy_tape_pin' }
        ]
      }
    ]
  });

  say('narr', '你把三样东西在心里过了一遍：一封写给“七十七年后推门人”的信，一枚刻着「12·3·7」的铜校徽，还有刚被人搬空的纸箱拖痕。', { playerProp: 'letter' });
  say('inner', '写信的人叫林知远。他管七十七年后的我，叫“推开这扇门的同学”。');

  N.push({
    type: 'letter', id: 'p0_letter_read', item: 'letter49',
    meta: '一九四九年十二月十七日 · 沈阳 雪 · 未寄出',
    body: '七十七年后，推开这扇门的同学：\n\n当你看见这封信的时候，我大概早就不在人世了。人活一世，跟一张纸比长短，总是输的。所以我赌一把纸的命，赌它能熬过我熬不过去的冬天，落到你手里。\n\n今天夜里下了很大的雪。白天校务维持会的人来找过我们，说时局紧，校产要清点、要封存、要统一调配。话说得都好听，可我看见他们的人往自己卡车上搬的是什么——不是给城里配给的公粮账，是我们建校时东拼西凑、老乡们一车车送来的书，还有十二吨过冬的无烟煤。\n\n我们这所学校是刚立起来的。东北的天寒地冻，孩子们从各处的屯子里、从战场上下来，连一本像样的理化课本都要七八个人轮着看。那二十箱书要是今夜被他们拉走，明年开春教室里连块黑板都填不满。\n\n所以今晚后半夜，我和沈兰、韩老实还有几个学生，要把书和煤挪进老礼堂钟阁的东夹壁。外面账册上，只能写「夜失」两个字。\n\n同学，你一定要记住：「失窃」那张纸上签的是韩老实的名字，可他不是贼。天底下有一种贼，偷的是自己的清白，去换一校人明天有书读。等我们回来查账的人走了，青红皂白要有人替他说清楚。\n\n铜校徽背面有三个数，那是找到副卷的门路。铁函就在钟阁东夹壁里。若将来有人要把它永远变成一笔糊涂账，请你替我——也替韩大爷——把它打开。\n\n纸短，风雪大。握笔的手冻得握不住，就写到这儿吧。\n愿你那边的春天，教室里有书声。',
    sign: '林知远 敬托\n一九四九年十二月十七日 子夜前', seal: '倒钟',
    fx: { vars: { conviction: 4 }, flags: { read_letter_full: true } }
  });

  say('narr', '最后一个字看完，窗外忽然静了一瞬。');
  say('narr', '远处——是礼堂上方钟阁的方向——传来了一声极沉、极远的钟声。当——。', { shot: RC('礼堂', [0, 2.2, -3.6], [0, 3.8, -6.2], 54), hold: 1.4 });
  say('inner', '嗡……！掌心里那枚铜校徽猛地烫了一下，像一块刚从灶膛里夹出来的炭！');
  say('narr', '我差点把它甩出去，可就在松手的那一刹那，耳边响起了一个陌生男人的声音。那声音隔着风雪、隔着厚厚的木头和七十七年的土，沙哑、疲惫，却字字清楚。', { mood: 'shock' });
  say('mystery', '……后来的人？……十二月十七……别让他们把铁函……', { shot: { type: 'cu', a: 'me', elev: -0.1, fov: 34 } });
  narr('钟声余音散了。库房窗外又是哗哗的大雨。手里的铜校徽慢慢凉了下来，凉得像一块普通的旧黄铜。');
  inner('钟阁的钟十年前就停了——下午彩排的时候，管音响的老师亲口说过“那口老钟早就没了钟锤”。那刚才那一声，是谁替我敲的？');

  // Han Lidong enters
  stage({
    cast: [{ id: 'han', at: A('礼堂', 0, 6.8, 0), yawLocal: 0, gesture: 'hold', hold: 'flashlight' }],
    playerAt: A('礼堂', -2.55, -5.15, 0), playerProp: 'letter',
    cam: RC('礼堂', [0, 1.7, -2.8], [0, 1.4, 4.5], 50), hold: 0.4
  });
  narr('身后侧廊的黑暗里，「咔哒」一声亮起了另一束手电光。光束压得很低，先照鞋尖，再慢慢往上抬。');
  stage({
    walk: { han: A('礼堂', 0, -3.6) }, walkSpeed: { han: 1.55 }, waitWalk: true,
    cam: RC('礼堂', [-1.6, 1.55, -2.4], [0.2, 1.4, -4.2], 46), hold: 0.5
  });
  stage({
    cast: [{ id: 'han', at: A('礼堂', 2.5, -5.2, Math.PI / 2), gesture: 'cross', hold: 'flashlight' }],
    playerAt: A('礼堂', -2.55, -5.15, -Math.PI / 2), playerProp: 'letter',
    cam: { type: 'two', a: 'me', b: 'han', side: 1, fov: 44 }
  });

  say('han', '大半夜的，雷雨。你一个学生娃，站在这堆老灰里头干什么？', { right: 'han', left: null, shot: { type: 'mcu', a: 'han', side: 1 } });
  say('inner', '完了，总务处看库房的老师傅。桌上一堆被我翻开的旧物，手里还捏着信。');

  N.push({
    type: 'choice', id: 'p0_han_first_ans', prompt: '手电光停在你脸上。你怎么回答韩立冬？',
    opts: [
      { text: '「来拿彩排录音笔的，顺手看见桌上这封信……您别误会。」', tag: '实话实说', fx: { vars: { open: 2 }, flags: { pro_polite_han: true } }, to: 'p0_han_polite' },
      { text: '「门锁本来就没锁，我只是避雨。」（先把信往袖口里拢半寸）', tag: '留一手', fx: { vars: { shadow: 2 }, flags: { pro_guarded_han: true } }, to: 'p0_han_guarded' }
    ]
  });

  label('p0_han_polite');
  say('han', '录音笔？……白天他们彩排，是把个黑匣子落这屋了。', { left: 'han', mood: 'normal', right: null, shot: { type: 'mcu', a: 'han', side: -1 } });
  say('narr', '他没往前逼，反倒把手电压得更低了些，目光越过你肩膀落在绿罩台灯下那只空了一半的铁盒上。', { playerProp: 'flashlight' });
  jump('p0_han_patrol_buzz');

  label('p0_han_guarded');
  say('han', '避雨避到台口灯底下，手里还攥着一九四九年的纸。你这雨避得挺挑啊，同学。', { left: 'han', shot: { type: 'mcu', a: 'han', side: -1 } });
  say('inner', '老头眼睛毒得很。我以为光线暗能糊弄过去，结果他连信纸年号都看清了。');

  label('p0_han_patrol_buzz');
  set({ vars: { stones: 0 } });
  say('narr', '外面走廊里忽然传来一阵皮鞋踏水的声音，由远及近。手电光从门缝底下扫进来，伴随着对讲机沙沙的电流声。', { shot: { type: 'wide', at: A('礼堂', 0, -4.5), offset: [-2, 1.4, 4.2], fov: 52 }, hold: 1.0 });
  say('mystery', '韩师傅——里面灯怎么亮着？是不是有小崽子跑进来偷电缆了？', { shot: { type: 'wide', at: A('礼堂', 0, -2), offset: [2, 2.2, 7], fov: 50 }, subtitle: '门外巡夜的保安正在朝库房这边走来！' });
  say('han', '坏了，巡夜的马牙子今晚查得勤。同学，要想不挨处分，按我说的做——等门外那道亮光晃过去的空当，把台边的旧棉门帘轻轻拉拢，一点声都别出！', { left: 'han', mood: 'worry', gesture: 'point' });
  say('inner', '韩立冬没喊保安，反而先帮我！他把我往道具箱侧面的布帘后一推，自己压着步子迎向门口。');

  N.push({
    type: 'ak', id: 'p0_ak_hide', factory: 'ch0_hide',
    onPass: 'p0_hide_ok', onFail: 'p0_hide_fail'
  });

  label('p0_hide_ok');
  say('narr', '两次拉扯都轻得像猫走过。棉门帘悄无声息地合拢，门缝最后一道手电光被切断了。', { playerProp: 'none' });
  say('mystery', '老韩，刚是不是灯亮了？', { shot: RC('礼堂', [2.2, 1.7, -3.8], [0, 1.4, -5.4], 46) });
  say('han', '我换灯绳！老线路受潮，一闪一闪的，吓得我以为短路了。你赶紧前头巡逻去，别杵这儿淋雨！', { right: 'han', mood: 'normal' });
  say('narr', '保安骂骂咧咧地跺着脚走了。脚步声彻底听不见了，韩立冬才掀开棉门帘一角，朝我点了点头。');
  set({ vars: { shadow: 1, trust: 2 }, flags: { pro_hide_clean: true } }, '配合默契 · 韩立冬对你的身手另眼相看');
  jump('p0_han_truth');

  label('p0_hide_fail');
  narr('手指钩住了门帘上的铁丝环，「当啷」一声轻响在安静的库房里格外刺耳。门外的手电光立刻停在了门口！');
  say('han', '咳——咳咳咳！', { shot: { type: 'mcu', a: 'han', side: -1 } });
  say('narr', '韩立冬重重地咳了两声，一把将门拉开大半，堵在门口：「马牙子！我点个灯你都跟个苍蝇似的闻着味来，前面车库漏水了你管不管？」');
  say('mystery', '……行行行，您老接着修，我去前头看车库。', { subtitle: '保安被韩立冬骂得没脾气，转身往车库方向去了' });
  say('narr', '韩立冬慢悠悠关上门，插好门销，回头瞪了你一眼——那眼神不像生气，倒像是看你这副笨手笨脚的样子有点想笑。');
  set({ vars: { open: 1, trust: 1 }, flags: { pro_hide_noisy: true } });
  jump('p0_han_truth');

  label('p0_han_truth');
  stage({
    cast: [{ id: 'han', at: A('礼堂', 2.5, -5.2, Math.PI / 2), gesture: 'think', hold: 'none' }],
    playerAt: A('礼堂', -2.55, -5.15, -Math.PI / 2), playerProp: 'letter',
    cam: { type: 'ots', a: 'han', b: 'me', side: 1, fov: 40 }
  });
  say('narr', '韩立冬走到桌边，没有去抢那封信。他用两根粗糙的手指捏起信封一角，借着绿罩台灯的光看了很久很久。', { shot: { type: 'mcu', a: 'han', side: -1 } });
  say('han', '林知远……是他。这笔字，瘦得跟竹枝儿似的。我认得。', { left: 'han', mood: 'worry', shot: { type: 'cu', a: 'han' } });
  say('me', '您……认识写信的人？', { right: 'me', mood: 'normal', shot: { type: 'ots', a: 'me', b: 'han', side: -1 } });
  say('han', '我没福气认得他本人。我认识的是他信里写的那个人——韩老实。那是我爹。', { mood: 'serious', gesture: 'cross' });

  inner('韩老实……一九四九年物资登记上那个“失窃”案的经手人？不对，那时候我还不知道失窃案三个字，我只看见韩立冬的手在抖。');
  say('narr', '韩立冬的袖口磨得发亮，手腕上青筋凸起。他把手伸向那枚铜校徽，指尖在离校徽半寸的地方停住了，像怕烫着自己。', { shot: RC('礼堂', [1.8, 1.28, -4.4], [0.3, 0.88, -5.35], 38) });
  say('han', '他一辈子没跟我提过一个字。我小时候在巷子里被人骂“贼娃子”，回家问他，他就拿巴掌打我，打完自己蹲灶膛门口哭。', { left: 'han', mood: 'worry', shot: { type: 'cu', a: 'han' } });
  say('han', '一九五几年厂里清理档案，把他名字划掉了，工作保住了，名声没保住。后来他临死前只说了一句：“立冬，库房里还有本账没清。”', { mood: 'worry' });

  choice('他抬起眼看向你。那枚铜校徽就躺在你们中间的桌上。你要不要现在把校徽的事也告诉他？', [
    { text: '把铜校徽翻过来给他看「12·3·7」与「明心」', tag: '坦诚 · 信任', need: { clues: ['c_badge49'] }, fx: { vars: { open: 3, trust: 3 }, flags: { told_han_badge: true } }, to: 'p0_han_badge_show' },
    { text: '把校徽悄悄收进掌心，只让他看那封信', tag: '谨慎 · 藏锋', fx: { vars: { shadow: 3 }, flags: { hid_badge_from_han: true } }, to: 'p0_han_badge_hide' }
  ], { id: 'p0_choice_badge_han' });

  label('p0_han_badge_show');
  set({ flags: {} });
  say('me', '韩师傅，还有这个。我是在信封底下发现的。您看背面——这行数字是不是找东西的门路？', { sp: 'me' });
  say('narr', '韩立冬凑近台灯，眯着眼看了那三个钢印数字。他从兜里摸出老花镜戴上，又摘下来擦了擦镜片。', { shot: { type: 'cu', a: 'han', fov: 34 } });
  say('han', '十二……三……七。老目录柜的格号。老图书馆那种樟木卡片柜子，一排一列一格那么排的。', { left: 'han', mood: 'normal' });
  say('han', '你肯把这个给我看，是没把我当外人，也没把我当贼。孩子，这校徽你先贴身收好，别交给学校任何一个人——包括校长。', { mood: 'serious', fx: null });
  set({ note: { char: 'han', text: '序章雨夜：你主动亮出铜校徽给韩立冬看，他认出背面「12·3·7」像老图书馆目录卡片柜的架位格号。' } });
  jump('p0_han_warn_line');

  label('p0_han_badge_hide');
  say('me', '信我可以给您看，别的……我也是刚来这学校，总得给自己留点底吧。', { sp: 'me' });
  say('narr', '韩立冬的手在半空停了两秒，随即收了回去，慢慢揣进自己工作服兜里。他没生气，嘴角反倒往下压了压，像是松了口气。');
  say('han', '留着心眼好。在这个学校里，太把谁当自己人，容易吃亏。我年轻的时候就是心眼少，才看我爹吃了那么大亏。', { left: 'han', mood: 'normal' });
  say('han', '不过你记住一点：今晚在这儿碰过这信封的人，不止你我两个。有人比我先翻过了那只铁盒。', { mood: 'serious' });
  jump('p0_han_warn_line');

  label('p0_han_warn_line');
  say('han', '孩子，听老头子一句劝。手里这点东西——这封信也好，你兜里藏着什么也好——先收严实了。', { left: 'han', mood: 'serious', gesture: 'point', fx: null });
  set({ clues: ['c_han_warn'], quiet: true });
  say('han', '在周副主席跟前，在方校长跟前，都先别露白。', { left: 'han', shot: { type: 'cu', a: 'han' } });
  say('me', '您是说……周叙白学长和方砚秋主任不能信？周学长不是经常帮同学说话吗？', { sp: 'me', left: null });
  say('han', '我不是说他们自己就是坏人。我是说——', { left: 'han', mood: 'worry' });
  say('han', '防他们身边站着的别人。', { left: 'han', shot: { type: 'cu', a: 'han', fov: 34 }, hold: 0 });
  say('narr', '他说这话的时候，眼睛没有看你，而是看向侧门门缝外被雨泡得发亮的操场方向。顺着他的目光，你想起刚才雨里那个没打伞的白衬衫身影。');
  say('han', '这两天该上学上学，该考试考试，什么都别问，问谁都会打草惊蛇。还有——别去碰钟阁那把锁。', { left: 'han', mood: 'serious' });
  say('me', '为什么？钟阁里到底有什么？', { sp: 'me', left: null });
  say('han', '因为钟阁那把锁，钥匙七十年前就没了。想知道门后头有啥，先弄明白你信封上那三个数到底是啥意思。等你自己想明白了，再来找我。', { left: 'han', mood: 'normal' });
  stage({
    cast: [{ id: 'han', at: A('礼堂', 0, 4.8, 0), gesture: 'idle', hold: 'flashlight' }],
    cam: RC('礼堂', [-2.4, 1.55, -4.6], [0.2, 1.4, 1.5], 48), hold: 1.8, skippable: true,
    subtitle: '韩立冬提起手电，背影慢慢没入门外的雨幕里'
  });
  say('narr', '他走到门口，脚步顿了一下，没回头。', { clearCast: true });
  say('han', '桌上的录音笔，揣兜里带走。明早别再落东西。', { left: 'han' });
  set({ flags: { got_recorder: true } }, '拿回了录音笔，也带走了一个 77 年的秘密');

  // Scene 3: Statue square after rain, Shen Zhiyao first meeting
  N.push({
    type: 'scene', id: 'p0_statue', era: 2026, eraLabel: '2026年8月30日 · 23:10', month: 8, day: 30,
    clock: '23:10', weather: 'clear', season: '夏', tint: 'cold',
    playerAt: 'statue_side', playerPose: 'idle', playerProp: 'none',
    cast: [{ id: 'shen', at: 'statue', faceTo: 'me', gesture: 'hold', hold: 'notebook' }],
    obj: '在雨后雕像广场遇见校报记者沈知遥',
    cam: { pos: [-42.5, 2.1, -10.5], look: [-37.6, 2.2, -4.5], fov: 46 },
    subtitle: '半小时后 · 雨歇 · 车向忱老校长铜像广场'
  });

  narr('雨在十点半的时候停了。云缝裂开一道口子，月光照在湿漉漉的花岗岩地砖上，反着清冷的光。');
  narr('路过车向忱老校长的铜像时，我看见铜像底座旁边蹲着一个人影，正举着手电拍一圈新搭起来的铁皮施工围挡。');
  shot({ cam: { type: 'two', a: 'me', b: 'shen', side: 1, fov: 45 }, dur: 1.6, text: '短发，酒红色格子围巾，胸前挂着一台旧胶片相机。手电咬在嘴里，手里还在本子上刷刷地记东西。' });

  say('shen', '喂，那边那个同学。你别动。', { left: 'shen', mood: 'normal' });
  say('inner', '被发现了？我下意识摸了摸内袋里的信。', { mood: 'shock' });
  say('shen', '你袖口沾的是铁锈和红曲泥灰吧？老礼堂侧门门槛下面昨晚刚刷的红丹防锈漆，还没干透。今晚学校通知那儿封闭施工，谁都进不去。', { left: 'shen', mood: 'normal', shot: { type: 'mcu', a: 'shen', side: 1 } });
  say('shen', '你一个袖子沾着红丹漆、大半夜十一点在铜像底下瞎晃的人——来，跟我解释解释？', { mood: 'smile', gesture: 'point' });

  inner('我低头一看袖口，果然蹭了一道暗红色漆印。这人眼睛是什么做的？扫描仪吗？');

  choice('面对这个咄咄逼人的短发女生，你怎么接招？', [
    { text: '「你是校报《明心》的？正好，我也想请教一个校史问题。」（反客为主）', tag: '从容 · 试探', fx: { vars: { open: 1 }, flags: { p0_shen_counter: true } }, to: 'p0_shen_counter' },
    { text: '老实承认刚去礼堂拿录音笔，顺便反问她为什么半夜在这儿', fx: { vars: { open: 2, trust: 1 }, flags: { p0_shen_honest: true } }, to: 'p0_shen_honest' }
  ], { id: 'p0_choice_shen_first' });

  label('p0_shen_counter');
  say('me', '我要是没记错，校报《明心》的沈知遥，上个月在升旗台下追着后勤主任问了二十分钟食堂油票的事。能半夜在这儿拍围挡的人，除了你应该没第二个。', { sp: 'me', right: 'shen' });
  say('narr', '女生愣了半秒，随即笑出了声，把手电从嘴里拿下来在袖口上擦了擦。', { right: 'shen', mood: 'happy' });
  say('shen', '哟，做过功课嘛。没错，我就是沈知遥，《明心》记者部负责人。既然你听过我的名头，那就好谈了——你今晚在礼堂看见了什么？', { left: 'shen', mood: 'smile' });
  jump('p0_shen_talk2');

  label('p0_shen_honest');
  say('me', '我回去拿彩排落在库房里的录音笔。倒是你，半夜十一点蹲在这儿拍铁围挡，不怕保安把你当小偷？', { sp: 'me' });
  say('shen', '我胸前挂的是记者证，兜里揣的是采访本。他们抓我之前，总得先想想明天《明心》的头版标题怎么写。', { left: 'shen', mood: 'smile' });
  say('shen', '至于你……你刚才瞳孔缩了一下，右手拇指一直在搓食指指尖。人说谎或者紧张的时候才会这么干。你在库房看见别的东西了。', { left: 'shen', mood: 'normal' });
  jump('p0_shen_talk2');

  label('p0_shen_talk2');
  say('narr', '她直起身，拍了拍牛仔裤膝盖上的灰，把酒红围巾往脖子上一绕。月光落在她肩上，也照亮了不远处铁皮围挡上贴着的蓝色工程公示牌。');
  say('shen', '看见那块牌子没有？「校史文化展陈中心改造 · 惟庸文创捐建」。八月底刚贴出来的，工期紧得反常，钱给得也痛快得反常。', { left: 'shen', mood: 'serious', shot: { type: 'wide', at: 'statue', offset: [-3, 2.2, -5], fov: 48 } });
  say('shen', '我跑了三天后勤处和校办，想问他们翻新校史馆为什么要半夜从老礼堂往外拉纸箱，方砚秋主任只回了我一句话。', { left: 'shen' });
  say('shen', '他说：「有些旧纸，翻出来除了招虫子，没有任何用处。」', { left: 'shen', mood: 'serious' });

  inner('旧纸……虫子……我怀里那封 1949 年的牛皮纸信，忽然沉得像一块砖。');
  choice('青铜像下的老校长目光沉在夜色里。面对沈知遥，你打算把今晚的事说到哪一步？', [
    { text: '告诉她你捡到一封 1949 年没落款的旧信和一把奇怪的铜片（暂不透露正文与校徽细节）', tag: '有限坦诚', fx: { vars: { open: 2, trust: 2 }, flags: { p0_told_shen_half: true } }, to: 'p0_shen_told' },
    { text: '先不说信，只问她为什么对老礼堂这么上心', tag: '保留底牌', fx: { vars: { shadow: 2 }, flags: { p0_kept_shen_secret: true } }, to: 'p0_shen_kept' }
  ], { id: 'p0_shen_decision' });

  label('p0_shen_told');
  set({ flags: { pro_shen_told_part: true } });
  say('me', '沈知遥，我要说我今晚在旧库房翻到一封几十年前的旧信，你信吗？信封上连邮票都没贴，收信人写的是「七十七年后推开这扇门的同学」。', { sp: 'me' });
  say('narr', '沈知遥脸上的调侃一点点收干净了。她往前迈了一步，酒红围巾扫过我的手背，声音压低。', { left: 'shen', mood: 'shock' });
  say('shen', '哪一年？', { left: 'shen', mood: 'serious' });
  say('me', '信我没敢全拿出来。我只告诉你，写于冬天，落款十二月。', { sp: 'me' });
  say('narr', '她盯着你看了足足五秒，然后从采访本里抽出一张对折的打印纸，递到你面前。', { shot: { type: 'mcu', a: 'shen', side: -1 } });
  say('shen', '巧了。我爸以前在校办干会计，他抽屉最底下压着一张一九四九年的旧收据复印件。小时候我翻出来玩过，上面日期也是十二月十七号。', { left: 'shen', mood: 'serious' });
  say('shen', '我不知道你这封信是真的还是谁搞的恶作剧。但我查这个捐建项目查了半个月，总算碰见一个不像被安排好的线索了。', { left: 'shen', mood: 'normal' });
  set({ vars: { bond_shen: 2, trust: 2 } });
  jump('p0_shen_end');

  label('p0_shen_kept');
  say('me', '信的事我还没弄清楚，不能随便拉人下水。你先告诉我，你为什么非跟这个惟庸文创过不去？', { sp: 'me' });
  say('narr', '沈知遥眯了眯眼，看了你一会儿，忽然把采访本合上，抱在怀里。');
  say('shen', '行，有戒心是对的。换我半夜捡到东西，也不会逢人就掏底牌。', { left: 'shen', mood: 'normal' });
  say('shen', '我为什么上心？因为惟庸文创派来谈项目的人姓顾，叫顾惟庸。十年前有人查过一笔跟这个姓顾的家族沾边的旧账，查到一半，人被调走了。', { left: 'shen', mood: 'serious' });
  say('shen', '那个人是我爸。这件事我从没在校报上写过——因为还没拿到铁证。记者的笔要是比证据跑得快，那就是害人的刀。', { left: 'shen', mood: 'serious' });
  set({ vars: { trust: 3, bond_shen: 1 }, note: { char: 'shen', text: '沈知遥父亲十年前查过一笔与顾惟庸家族沾边的旧账，查到一半被调离。她说“记者的笔要比证据慢”。' } });
  jump('p0_shen_end');

  label('p0_shen_end');
  say('shen', '后天——不对，明天周一返校，白天人多眼杂。你要是想明白那封信里写了什么，或者想查一九四九年冬天学校到底丢过什么，来高一高二教学楼三班找我。', { left: 'shen', mood: 'normal' });
  say('shen', '我叫沈知遥。坐第三排靠窗，脖子上围这条围巾的就是我。你呢，转学生？', { left: 'shen' });
  say('me', '{me}。刚转到高二三班。', { sp: 'me' });
  say('narr', '「{me}。」她念了一遍你的名字，像是怕记不住，低头在采访本边角写了两个字，随后把手电关掉，朝校门方向摆了摆手。', { gesture: 'wave' });
  say('shen', '早点回宿舍睡。对了——要是今晚有人问你去了哪儿，你就说跟我一块儿在拍星星。别跟别人提我在这拍围挡。', { left: 'shen', mood: 'smile' });
  say('narr', '酒红色的围巾拐过雕像广场拐角，很快融进了宿舍楼的灯光里。广场又只剩下你一个人。');

  shot({ cam: { pos: [-44.5, 2.3, -13.5], look: [45.0, 9.0, -14.0], fov: 40 }, dur: 3.4, text: '你回头望向校园东北方向。老礼堂的屋顶轮廓沉默地伏在夜色里，钟阁黑洞洞的窗洞像一双闭了七十七年的眼睛。' });
  say('inner', '一九四九年十二月十七日……「12 · 3 · 7」……失窃的二十箱书……还有那个没打伞、站在雨里搬箱子的白衬衫学长。');
  say('inner', '口袋里的铜校徽贴着大腿内侧，隔着布料，好像又开始一点一点地热了起来。');
  narr('【序章 · 完】　校园的一天即将开始。下一章：第 1 章《校门之内》——返校日的课堂纸条、社团整改风波与第一位对你发出警告的“熟人”。');

  StRegisterChapter({
    id: 'ch0', num: '序章', order: 0, title: '第七十七年的来信', short: '未寄出的信',
    sub: '雷雨夜，一封写于 1949 年的信被推开这扇门的人拾起。',
    desc: '8 月 30 日夜，提前返校的你回老礼堂取录音笔，却撞见深夜搬箱的人影，并在废弃库房里捡到一封 1949 年未寄出的信与一枚刻着 12·3·7 的铜校徽。',
    eraShort: '2026 · 雷雨夜', summary: '你在老礼堂侧廊库房拾得林知远写于 1949 年 12 月 17 日的信与铜校徽（背面刻着 12·3·7 和「明心」），目睹了顾惟庸与周叙白深夜搬箱。老校工韩立冬认出了笔迹，暗示那桩旧案与他的亡父韩老实有关；离开礼堂后，校报记者沈知遥在铜像下拦住了你。',
    baseline: { vars: { trust: 20, open: 0, shadow: 0, conviction: 10 }, flags: {} },
    nodes: N
  });
})();
