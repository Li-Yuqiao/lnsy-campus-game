(() => {
  /* ================= 第 1 章 · 校门之内（2026.08.31 周一 返校日） ================= */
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

  // ---------- Act 1 清晨校门：方尺子、周叙白与整改公告 ----------
  N.push({
    type: 'scene', id: 'c1_open', era: 2026, eraLabel: '2026年8月31日 · 07:20', month: 8, day: 31,
    clock: '07:20', weather: 'clear', season: '夏', tint: 'none',
    playerAt: 'gate_in', playerPose: 'idle', playerProp: 'none',
    cast: [
      { id: 'fang', at: { x: -90.2, z: 3.2, yaw: -1.4 }, gesture: 'cross', hold: 'folder' },
      { id: 'wang', at: { x: -91.2, z: -2.4, yaw: 1.2 }, gesture: 'idle', hold: 'none' },
      { id: 'zhou', at: { x: -87.4, z: 4.6, yaw: -1.2 }, gesture: 'hold', hold: 'clipboard' }
    ],
    obj: '返校报到日：去高一高二教学楼三班集合',
    cam: { pos: [-84.5, 2.5, 8.5], look: [-90.2, 1.8, 1.5], fov: 48 },
    subtitle: '8月31日 星期一 07:20 · 辽宁省实验中学校门 · 暑期返校周'
  });
  N.push({ type: 'title', id: 'c1_card', num: '第 1 章', title: '校 门 之 内', eraLabel: '2026年8月31日 · 返校日 · 晴', sub: '「规矩是尺，量是别人，还是量自己？」', hold: 3.8 });
  N.push({ type: 'cg', cg: 'cg_ch1_gate', text: '一夜暴雨把香樟叶子洗得发亮。返校周的校门口却比下雨天还肃杀——教导主任方砚秋亲自站在门岗外，鼻梁上架着细框眼镜，手里拿着一叠考勤表，人称“方尺子”。' });

  say('narr', '校门口排队的同学把衣领抻了又抻。方砚秋说话声音不高，却一字一句砸得很实：「校牌戴正。头发按学校规定理好，不要拿“特长生”三个字当挡箭牌。」');
  say('wang', '方主任，这大早上的，孩子们大包小包拎着，先让他们进门喘口气呗。', { left: 'wang', mood: 'normal' });
  say('fang', '王师傅，开门放行是你的职责，仪容仪表是我的职责。各守各的规矩，门里头才不乱。', { left: 'fang', mood: 'serious', right: 'wang', shot: { type: 'two', a: 'fang', b: 'wang', side: 1 } });

  say('narr', '你背着包刚走到闸机边，方砚秋的目光就扫到了你脸上——很陌生的一张脸。', { shot: { type: 'ots', a: 'fang', b: 'me', side: 1 } });
  say('fang', '你。哪个班的？校牌呢？', { left: 'fang', mood: 'normal', right: null });
  say('me', '高二三班，昨天刚办完转学手续……校牌说要今天班主任那儿领。', { sp: 'me' });
  say('fang', '转学来的？叫什么，哪个学校转过来的——', { left: 'fang', mood: 'serious' });
  say('zhou', '方主任！这位同学我知道，是苏老师托我带的迎新新生。姓名和学籍号我昨晚就在学生会备案核过了。', { left: 'zhou', mood: 'smile', shot: { type: 'two', a: 'zhou', b: 'fang', side: 1 } });

  narr('白衬衫，领口干净得像没沾过一粒灰。周叙白——昨晚那个站在雨里、没打伞的青年。他今天笑起来如沐春风，仿佛昨晚在侧门雨地里跟人争箱子的人根本不是他。');
  say('fang', '（方砚秋看了周叙白一眼，镜片后的目光停了半秒。）学生会连迎新都管到校门口来了？', { left: 'fang', mood: 'normal', right: 'zhou' });
  say('zhou', '您忙您的，苏老师刚才还在办公室念叨您呢。这位同学，跟我走吧——对了，社团招新预报名今天开始，别错过公告栏的时间。', { right: 'zhou', mood: 'polite' });
  say('narr', '方砚秋收回目光，只淡淡说了句「下不为例」，又低头翻他的考勤表去了。');

  say('zhou', '（他转身替你拉开侧面的通道，声音温和）没吓着你吧？方主任就这脾气，对事不对人。昨天夜里你没淋着吧？', { left: 'zhou', mood: 'smile', right: null, shot: { type: 'ots', a: 'zhou', b: 'me', side: -1 } });
  say('inner', '他问我昨天夜里没淋着吧。他知道我昨晚在雨里？还是随口一句寒暄？');
  choice('周叙白正低头看你，笑容无可挑剔。你怎么答？', [
    { text: '「昨晚雨大，我早早回宿舍了。」（暂时不让他知道自己去了礼堂）', tag: '隐藏行踪', fx: { vars: { shadow: 2 }, flags: { c1_lied_zhou_about_night: true } }, to: 'c1_zhou_lie' },
    { text: '「昨晚去过一趟礼堂取东西，雨太大了。」（看他反应）', tag: '反试探', fx: { vars: { open: 2 }, flags: { c1_admitted_hall_to_zhou: true } }, to: 'c1_zhou_truth' }
  ], { id: 'c1_choice_zhou_morning' });

  label('c1_zhou_lie');
  say('zhou', '那就好，沈阳这秋雨一下起来跟倒下来似的。回宿舍就把湿衣服换了，别感冒。', { left: 'zhou', mood: 'smile' });
  say('narr', '他的目光在你袖口停了不到半秒——昨晚那道暗红色的红丹漆印，早上出门前你已经用湿纸巾擦过了，只剩很浅的一道印子。他像只是随便扫了一眼，笑着转身走了。');
  say('inner', '是我太敏感了吗？为什么他刚才眼睛盯了我袖口一下。');

  label('c1_zhou_truth');
  say('narr', '周叙白脸上的笑意没有变，连嘴角的弧度都没抖一下，只有握在写字板上的手指轻轻收紧了那么一下。');
  say('zhou', '礼堂？昨晚库房那边跳闸了，线都老化了，没吓着你吧。那地方乱得很，堆的都是没人要的破纸烂木头，下回取东西白天找总务处开门。', { left: 'zhou', mood: 'smile' });
  say('me', '学长昨晚也在那边吗？我好像……听见有人在搬箱子。', { sp: 'me' });
  say('zhou', '我？没有啊。', { mood: 'normal', fx: null });
  say('zhou', '我昨晚一整晚都在学生会办公室核对奖学金名单，核对到十点半呢。是不是雨太大你看花眼了？快上课了，快去吧。', { left: 'zhou', mood: 'smile', gesture: 'wave' });
  set({ flags: { zhou_said_studying_last_night: true }, note: { char: 'zhou', text: '周叙白早上亲口说：他昨晚“一整晚都在学生会办公室核对奖学金名单”。' } });
  inner('他说“一整晚都在学生会办公室核对奖学金名单”。这句话我记住了。');

  label('c1_gate_bulletin');
  narr('周叙白朝教学楼方向去了。走出十几步，我忽然想起他刚才特意提了一句“别错过公告栏”。');
  say('inner', '公告栏在校门内侧左边。既然顺路，去看一眼再进班也来得及。');

  N.push({ type: 'goto', id: 'c1_goto_bulletin', obj: '走到校园公告栏前看看新贴的通知', steps: [{ at: 'bulletin', text: '走到校门内侧公告栏前', prompt: '查看公告栏通知', r: 3.4, auto: false }] });

  N.push({
    type: 'scene', id: 'c1_bulletin_scene', era: 2026, eraLabel: '2026年8月31日 · 07:35', clock: '07:35', weather: 'clear', season: '夏',
    freeMove: false, playerAt: { x: -94.4, z: 4.4, yaw: 0.4 }, cast: [],
    obj: '查看公告栏上的社团整改通知与旁边夹着的工程回执',
    cam: { pos: [-93.2, 1.95, 7.6], look: [-95.4, 1.55, 5.2], fov: 44 },
    subtitle: '校园公告栏 · 晨露未干'
  });

  N.push({
    type: 'investigate', id: 'c1_inv_bulletin', placeLabel: '校门内侧公告栏', freeMove: false,
    obj: '细看公告栏上新贴的通知与夹在角落的回执单',
    brief: '公告栏玻璃框里有一张盖红章的新通知，左下角还塞着半张没撕干净的工程回执',
    cam: { pos: [-94.2, 1.8, 6.9], look: [-95.5, 1.55, 5.2], fov: 40 },
    spots: [
      {
        id: 'sp_club_notice', at: 'bulletin', y: 1.5, label: '社团整改通知（红章）', title: '社团活动室统筹使用通知', art: 'paper',
        pins: [
          { x: 42, y: 38, label: '两周整改红线', clue: 'c_paper_club', text: '「两周整改期内正式在册成员不足十二人，或未能提交完整汇报演出方案的社团，暂停活动资格。」落款方砚秋，红章三天前就盖了。话剧社、天文社、戏剧社这学期都刚刚够十二人的线——全都悬在刀尖上。' },
          { x: 58, y: 52, label: '第三条“配合展陈升级”', text: '第三条写明收回活动室是为了「配合校史文化展陈中心升级改造」。社团楼明明离惟庸文创捐建的新馆工地还有一段距离，为什么收活动室要跟校史展陈绑在一起？' },
          { x: 80, y: 84, label: '右下角工程回执残角', flag: 'saw_wy_bulletin_stub', text: '通知右下角压着半张订在一起的出门回执，只露出半行字：「惟庸文创（车牌尾号 7）设备进场登记 · 昨夜 20:55」。落款时间和昨夜的货车对得上——设备进场，那半夜运走的是设备还是旧纸？' }
        ]
      }
    ]
  });

  branch({ flag: 'saw_van_wy' }, 'c1_bulletin_no_van');
  say('inner', '车牌尾号 7！还有那个 W.Y. 的徽记——昨晚在雨里搬箱子的那家「惟庸文创」，今天早上名字就端端正正贴在公告栏上。');
  set({ vars: { conviction: 3 }, flags: { van_matched_bulletin: true } }, '两条线索连上了：惟庸文创昨夜就在搬箱');
  jump('c1_wang_choice');

  label('c1_bulletin_no_van');
  say('inner', '昨夜 20:55 设备进场……时间就在我去礼堂之前不久。这里面说的“配合校史展陈升级”，跟收社团活动室到底有什么关系？');

  label('c1_wang_choice');
  say('wang', '（王师傅不知什么时候溜达到公告栏这边来锁侧门，端着个搪瓷缸子）同学，看啥呢这么入神？方主任那纸告示有啥好研究的，趁早去班里领新书是正事。', { sp: 'wang', left: 'wang', mood: 'normal' });

  choice('离早自习还有几分钟。要不要趁机跟门卫王师傅多聊两句？', [
    { text: '陪王师傅聊两分钟，问问他是不是在这干了很多年', tag: '可选 · 校门旧事', fx: { vars: { open: 1 } }, to: 'c1_wang_story' },
    { text: '谢过师傅，先去高一高二教学楼三班报到', fx: { vars: {} }, to: 'c1_goto_classroom' }
  ], { id: 'c1_choice_wang_optional' });

  label('c1_wang_story');
  say('wang', '哎哟，我哪是在这干很多年——我爹在这儿看了大半辈子大门！五几年那会儿他就站这门口，冬天棉帽子压得低低的，一根红缨枪似的木棍往门房一靠。', { left: 'wang', mood: 'smile' });
  say('me', '王师傅，您父亲那辈……是不是认识一个老校工，叫韩老实？', { sp: 'me' });
  narr('王师傅端缸子的手一顿，吹茶叶沫子的热气停在了嘴边。他左右看了看，把值班室小窗户打开一条缝，从抽屉最底层摸出一本油布封皮的小册子，飞快翻开其中一页给你看了一眼，又塞了回去。');
  say('wang', '我爹活着的时候在执勤本背面写过这么几句话。他跟我说过一回：“韩大爷那人实诚，外头人冤枉他，咱门房心里得有杆秤。”得嘞，赶紧上课去，这话出了这门我可没说过！', { left: 'wang', mood: 'serious' });
  set({ clues: ['c_gate_log'], vars: { bond_wang: 2, trust: 1 } });

  label('c1_goto_classroom');
  N.push({ type: 'obj', text: '前往高一高二教学楼高二三班（跟随金色光柱）' });
  N.push({
    type: 'goto', id: 'c1_goto_class', obj: '去高一高二教学楼三班参加早自习',
    steps: [
      { at: 'statue', text: '沿车向忱铜像前的中轴大道往教学区走', prompt: '穿过雕像广场', r: 4.2, auto: true },
      { at: 'teaching_door', text: '到达高一高二教学楼前，上楼梯进高二三班', prompt: '进入高二三班教室', r: 3.5, auto: false }
    ]
  });

  // ---------- Act 2 教室风波：随堂抢答与纸条接力 ----------
  N.push({
    type: 'scene', id: 'c1_classroom_scene', era: 2026, eraLabel: '2026年8月31日 · 07:50', clock: '07:50', weather: 'clear', season: '夏',
    playerAt: A('高一高二教学楼', 0.5, -3.5, 0), playerProp: 'book',
    cast: [
      { id: 'fang', at: A('高一高二教学楼', -0.5, -4.8, Math.PI), gesture: 'cross', hold: 'folder' },
      { id: 'shen', at: A('高一高二教学楼', -4, -3.0, -Math.PI / 2), gesture: 'hold', hold: 'notebook' },
      { id: 'yu', at: A('高一高二教学楼', 4, -3.0, Math.PI / 2), gesture: 'idle', hold: 'papers' }
    ],
    obj: '应对方砚秋的早自习随堂抽查',
    cam: RC('高一高二教学楼', [3.4, 1.7, -2.2], [-0.3, 1.4, -4.6], 48),
    subtitle: '高一高二教学楼 · 高二（3）班教室 · 早自习前'
  });

  say('narr', '教室前门一推开，扑面就是粉笔灰和木头课桌被晒热的气味。后墙黑板报写着「欢迎新同学」，讲台背后的绿黑板上留着暑假前没擦干净的三角函数公式。');
  say('shen', '（酒红围巾在第三排靠窗那边朝你招手，压低嗓子）这儿！班主任排座位把你排我斜后方了，以后传纸条离我近点啊。', { left: 'shen', mood: 'smile', right: null });
  say('narr', '你刚走到座位旁，教室后门的脚步声就停了。方砚秋夹着考勤表站在讲台上，像一座移动的黑板擦。', { shot: RC('高一高二教学楼', [-2.2, 1.5, -2.5], [-0.3, 1.4, -4.8], 46) });
  say('fang', '都安静。暑期返校摸底，不讲新课。下面点三个人到讲台前，答对的去领新书，答错的把昨天发的安全责任书抄一遍。', { left: 'fang', mood: 'serious', left_clear: false, shot: { type: 'mcu', a: 'fang', side: 1 } });
  say('fang', '{me}。还有沈知遥——把你脖子上的围巾摘了，教室不是走秀的台子。', { left: 'fang', mood: 'serious' });
  say('shen', '（沈知遥撇撇嘴把围巾摘下来叠好搭在椅背上，路过你身边时飞快塞了一张对折的小纸条到你课本底下）', { left: 'shen', mood: 'smile', shot: { type: 'mcu', a: 'shen', side: -1 } });
  narr('纸条上只有一行又急又漂亮的字：「昨晚库房的信上是不是写了十二月？方尺子后窗视野死角只有三秒——帮我掩护一下，我要问前排小雨借昨天的采访记录！」');

  N.push({ type: 'cg', cg: 'cg_ch1_class', text: '粉笔在黑板上敲出笃笃的响声，方砚秋忽然停笔回头。沈知遥的纸条正从你指尖滑向斜前方——教室里的空气在那一瞬间绷成了一根弦。' });

  N.push({
    type: 'ak', id: 'c1_ak_class', factory: 'ch1_class',
    onPass: 'c1_class_pass', onFail: 'c1_class_fail'
  });

  label('c1_class_pass');
  say('narr', '三道题你答得又快又稳。方砚秋眼镜片上反着窗光，原本紧绷的下颌线松开了少许。就在他转身写板书的空当，纸条精准地滑到了前桌，又稳稳换了回来。');
  say('fang', '……函数最小值是负一，不是三。光速三个亿米每秒，你这基础比咱班有些老油条扎实。回座吧，新书去前排领。', { left: 'fang', mood: 'smile' });
  say('shen', '（回到座位后，她用笔帽轻轻碰了碰你的后背，把抄好的采访记录推过来一角，上面加了一行小字）「可以啊新同桌，脑子快，手也稳。放学哪儿都别去，等我。」', { left: 'shen', mood: 'happy', right: null });
  set({ vars: { bond_shen: 3, trust: 2 }, flags: { class_showed_skill: true }, note: { char: 'shen', text: '早自习突击抽查与纸条风波中，你临危不乱答对了随堂问题，沈知遥觉得你“脑子快，手也稳”。' } });
  jump('c1_after_class');

  label('c1_class_fail');
  narr('纸条刚滑出去一半，一只红笔稳稳地按在了纸角上。方砚秋不知什么时候已经站在了你桌边。');
  say('fang', '手挺巧啊。我看看写的什么——「昨晚库房的信」？', { left: 'fang', mood: 'angry', shot: { type: 'cu', a: 'fang', fov: 36 } });
  narr('方砚秋的脸色猛地变了。那不是抓学生违纪的生气——他捏着纸条的指节突然泛白，眼神里闪过一丝极深的惊惧和烦躁，随即硬生生压了回去。');
  say('fang', '……什么东西都敢写在纸上！没收了。沈知遥，你也别装了。你俩都给我精神点。', { left: 'fang', mood: 'serious', shot: { type: 'two', a: 'fang', b: 'shen', side: 1 } });
  stage({ walk: { fang: A('高一高二教学楼', 0, -4.8) }, cam: RC('高一高二教学楼', [3.2, 1.6, -2.0], [0, 1.4, -4.8], 48), hold: 0.6 });
  say('narr', '方砚秋把纸条对折塞进了自己的上衣口袋——不是讲台上的废纸篓，是他贴身的口袋里。', { left: null });
  set({ flags: { fang_took_note: true, fang_warned_early: true }, vars: { conviction: 2 }, note: { char: 'fang', text: '方砚秋没收了写着「昨晚库房的信」的纸条，脸色骤变。他没有交给政教处，而是把纸条塞进了自己贴身的口袋。' } });
  say('shen', '（下课后沈知遥凑过来，又气又纳闷地小声嘀咕）坏了，我纸条上也就写了六个字跟库房沾边，他紧张得跟丢了公章似的……{me}，你昨晚到底在库房看见啥了？', { left: 'shen', mood: 'worry' });
  jump('c1_after_class');

  label('c1_after_class');
  say('narr', '上午第一节下课铃一响，沈知遥抓起采访本就拉你往外走，一直走到教学楼后头的社团招新林荫道才松开手。', { left: null, right: null });

  // ---------- Act 3 社团招新救场（帮小雨分拣，引出三站走访） ----------
  N.push({
    type: 'scene', id: 'c1_stalls', era: 2026, eraLabel: '2026年8月31日 · 12:10', clock: '12:10', weather: 'clear', season: '夏', tint: 'warm',
    kit: 'club_stalls', kitAt: { x: 38.0, z: 51.0 },
    playerAt: { x: 38.0, z: 54.2, yaw: 0 }, playerProp: 'none',
    cast: [
      { id: 'shen', at: { x: 35.8, z: 53.6, yaw: -1.4, }, gesture: 'cross', hold: 'notebook' },
      { id: 'yu', at: { x: 39.8, z: 53.2, yaw: -1.7 }, gesture: 'hold', hold: 'papers' }
    ],
    obj: '帮社团联干事小雨整理好被风吹乱的招新报名表',
    cam: { pos: [34.2, 2.4, 57.6], look: [38.2, 1.5, 52.0], fov: 48 },
    subtitle: '午间 12:10 · 林荫道社团预招新摊位'
  });

  narr('长桌上铺着崭新的桌布，三块社牌立得整整齐齐——「天文社」「戏剧社」「篮球社」，头顶横幅写着「百团大战 · 明心招新」。可桌底下纸箱里的报名表全乱成了一锅粥。');
  say('yu', '我的亲娘嘞，一阵妖风把三个箱子的表吹混了！下午两点方主任要来查各社正式在册人数，少一张表我们就少一个人头啊！', { left: 'yu', mood: 'worry', gesture: 'shake' });
  say('shen', '小雨，你慢点说，什么人头不人头的？', { left: 'shen', mood: 'normal', right: 'yu' });
  say('yu', '你还不知道呐？方主任那张整改通知！两周内正式成员不够十二个、交不出汇报演出方案的社团，活动室全部收回，说是给校史展陈中心腾地方！', { left: 'yu', mood: 'worry' });
  say('yu', '全学校最悬的就是戏剧社！他们老社长毕业走了，这回初高中学弟学妹报上来差仨人，正到处求人救场呢——结果今早他们灯光师陆青梧又递了退社申请！', { left: 'yu', mood: 'serious' });

  say('shen', '陆青梧？物理竞赛那个年级前三的陆青梧？他在话剧社干了两年灯光音效，怎么偏偏这时候退社？', { left: 'shen', mood: 'serious' });
  say('yu', '谁说不是呢！他那张退社单字写得歪歪扭扭，手都在抖——哎哟你们先别问了，先帮我把这堆表归归类行不行！', { left: 'yu', mood: 'worry', gesture: 'point' });

  N.push({
    type: 'ak', id: 'c1_ak_club_sort', factory: 'ch1_club_sort',
    onPass: 'c1_sort_pass', onFail: 'c1_sort_fail'
  });

  label('c1_sort_pass');
  narr('你手脚麻利地把学科、体育、文艺和志愿服务四类表分得清清楚楚，贴好标签按人头捆扎好。小雨看着桌上码得整整齐齐的四摞表，感动得差点给你鞠一躬。');
  say('yu', '神了！两分钟全给我理顺了！{me}同学，你真是我们社团联的救命恩人！', { left: 'yu', mood: 'happy', right: null, gesture: 'wave' });
  set({ vars: { bond_yu: 3, trust: 2 }, flags: { yu_grateful: true } });
  jump('c1_yu_clue');

  label('c1_sort_fail');
  narr('你正把几张天文社的表往文艺栏里放，小雨急得直跺脚，沈知遥看不下去撸起袖子也加入进来，三个人手忙脚乱了十分钟总算在查岗前把表归齐。');
  say('yu', '好歹是赶在两点前弄完了……谢啦谢啦，你这份心意我记下了！', { left: 'yu', mood: 'smile', right: null });
  set({ vars: { bond_yu: 1 }, flags: { yu_helped_messy: true } });
  jump('c1_yu_clue');

  label('c1_yu_clue');
  say('yu', '对了，你们不是记者吗？我偷偷跟你们说个事——', { left: 'yu', mood: 'serious', shot: { type: 'two', a: 'yu', b: 'shen', side: 1 } });
  say('yu', '昨天傍晚方主任带惟庸文创的人来社团楼量房子，拿卷尺量的根本不是校史馆工地，是戏剧社隔壁那间老排练厅！那屋子窄得很，放展柜都嫌小，他们拿红外线测距仪测了半天，连墙皮厚都记下来了。', { left: 'yu', mood: 'worry' });
  say('inner', '连墙皮厚度都记下来……那根本不是量展柜，是在量一堵墙或者一条通道的进深！');
  set({ vars: { conviction: 2 }, flags: { yu_measured_wall: true }, note: { char: 'yu', text: '小雨看见方主任带惟庸文创的人拿测距仪测量戏剧社隔壁老排练厅的墙厚与进深，不像量展柜，倒像在看夹层或通道。' } });
  say('narr', '小雨抱着分好的报名表去展台前点名了。沈知遥望着社团楼方向，手指在采访本上轻轻敲着。');

  say('shen', '好了，现在线头凑成三股了，可全都缠在一起。我下午得留在校报办公室把惟庸文创的工商资料和捐建合同公开信息扒一遍——他们家三年前在邻市也搞过一次“校史馆托管”。', { left: 'shen', mood: 'serious', right: null });
  say('shen', '分头行动吧。你去替我们跑三趟“人肉采访”，把活人嘴里的真话带回来：', { left: 'shen' });
  say('shen', '第一，去篮球场找陆青梧。大刘——篮球队那个大嗓门学长——跟他一个宿舍，今天肯定拉着他练球散心。看看陆青梧为什么退社。', { left: 'shen', shot: { type: 'mcu', a: 'shen', side: 1 } });
  say('shen', '第二，去食堂找陈姐。学校里没有陈姐不知道的事，尤其关于总务处韩立冬的。你就说窗口三号的热心同学，嘴甜点。', { left: 'shen' });
  say('shen', '第三，要是傍晩前还来得及，去明心湖畔钓台找宋大爷。他是我姥爷的老棋友，在湖边坐了二十年，知道很多老辈人才记得的旧事。', { left: 'shen' });
  say('shen', '傍晚六点半，咱们在明心湖畔老地方碰头汇总！手机充好电——对了，这个你拿着。', { left: 'shen', gesture: 'hold' });
  say('narr', '她把校报的一张蓝色临时采访证塞进你手里。塑封壳边缘磨得发白，上面印着《明心》两个字。');
  set({ vars: { bond_shen: 1, trust: 2 }, flags: { has_press_pass: true } }, '获得《明心》临时采访证 · 出发走访三条线索线');

  // ---------- Act 4 三站走访：球场 / 食堂 / 湖畔 ----------
  N.push({
    type: 'goto', id: 'c1_goto_court', obj: '第一站：去室外篮球场找陆青梧和大刘',
    steps: [{ at: 'hoop', text: '穿过校园主干道，前往室外篮球场（跟随金色光柱）', prompt: '走进篮球场边', r: 4.0, auto: false }]
  });

  N.push({
    type: 'scene', id: 'c1_court', era: 2026, eraLabel: '2026年8月31日 · 15:10', clock: '15:10', weather: 'clear', season: '夏', tint: 'warm',
    playerAt: { x: 42.4, z: 109.6, yaw: -1.2 }, playerProp: 'none',
    cast: [
      { id: 'liu', at: { x: 44.8, z: 108.2, yaw: 1.3 }, gesture: 'hold', hold: 'ball' },
      { id: 'lu', at: { x: 46.5, z: 110.6, yaw: -2.4 }, gesture: 'cross', hold: 'book' }
    ],
    obj: '了解陆青梧突然退出话剧社的原因',
    cam: { pos: [39.8, 2.2, 113.4], look: [45.4, 1.5, 108.8], fov: 47 },
    subtitle: '下午 15:10 · 室外篮球场 · 陆青梧与大刘'
  });

  narr('篮球砸在塑胶地面上「砰、砰、砰」地响，却少了一股子酣畅淋漓的劲儿。大刘——高三校队的主力中锋——一个人站在罚球线上，投了七八个球，进了三个，每丢一个就重重捶一下自己胸口。');
  say('liu', '废！真他娘的废！空位都投不进去，上场让人家防得跟孙子似的！', { left: 'liu', mood: 'serious', gesture: 'point' });
  say('lu', '（看台边的台阶上，一个戴细框眼镜的男生抱着深蓝色错题集，拉链拉到下巴底下，头也不抬地翻了一页）你手腕发力太僵，肘外翻。投一千个也是错的。', { left: 'lu', mood: 'normal', right: 'liu', shot: { type: 'two', a: 'lu', b: 'liu', side: 1 } });
  say('liu', '陆青梧！你小子损我是不是？有这嘴皮子功夫，你把话剧社的灯好好打着不行吗？人家小半年排练就等你那束追光，你说退就退！', { left: 'liu', mood: 'angry', gesture: 'point' });
  say('lu', '我说了我退社跟你们没关系。名额满了，灯光组三个人，少我一个不少。', { left: 'lu', mood: 'serious', shot: { type: 'mcu', a: 'lu', side: 1 } });
  say('liu', '放屁！你们话剧社灯光组就你一个能熬夜调灯控台的！（他转头看见站在场边的你，眼睛一亮）欸！新面孔！校服拉链拉这么高，是不是刚转来三班那个？', { left: 'liu', mood: 'smile', right: null });

  say('me', '我是{me}，沈知遥让我……', { sp: 'me' });
  say('liu', '得，又是校报来采访的！别拿录音笔录我骂人啊！', { left: 'liu', mood: 'smile', gesture: 'wave' });
  say('liu', '这样，是兄弟就给咱校队帮个忙——陆青梧这小子非说我罚球丢人是给学校丢脸，你来替我罚三个！你投进了，就证明不是我这位置没人行，是他乌鸦嘴！', { left: 'liu', gesture: 'point' });
  say('lu', '（陆青梧终于抬起头，细框眼镜后面的眼睛眨了眨，小声叹了口气）……大刘，你这什么歪理。', { left: 'lu', mood: 'smile', right: 'liu' });

  N.push({
    type: 'ak', id: 'c1_ak_hoop', factory: 'ch1_hoop',
    onPass: 'c1_hoop_pass', onFail: 'c1_hoop_fail'
  });

  label('c1_hoop_pass');
  say('narr', '最后一球空心入网，篮球擦过篮网发出一声清脆的「唰」。大刘愣了两秒，冲过来一巴掌拍在你肩上，差点把你拍进地板缝里。');
  say('liu', '好球！好家伙，隐藏的高手啊！看见没陆青梧，人家转学生刚来第一天，罚球都比你稳！', { left: 'liu', mood: 'happy', gesture: 'wave' });
  say('narr', '陆青梧没接大刘的话，他嘴角微微弯了一下——那是你今天第一次看见他笑。可那笑意只维持了一秒，他低头收拾错题集的时候，一张折叠的打印纸从书里滑了出来，落在水泥台阶上。', { left: 'lu', mood: 'smile', right: null });
  set({ vars: { bond_lu: 3, bond_liu: 3, trust: 2 }, flags: { lu_impressed_by_hoop: true } });
  jump('c1_hoop_clue');

  label('c1_hoop_fail');
  narr('第三个罚球磕在篮筐前沿弹了出来。大刘拍着大腿直乐，笑到一半又有点不好意思地挠挠头——连他都看出来，今天这球根本不在你手气上。');
  say('lu', '（陆青梧合上错题集站起来，捡起球单手掂了掂，随手一推——篮球划出一道干净利落的弧线，空心落袋）手腕别僵。谢谢你来凑这个热闹。', { left: 'lu', mood: 'smile', right: 'liu' });
  narr('他弯腰把球传给大刘时，一本翻得太旧的错题集里滑出一张折叠的打印纸，飘落在水泥台阶上。');
  set({ vars: { bond_lu: 1, bond_liu: 1 } });
  jump('c1_hoop_clue');

  label('c1_hoop_clue');
  narr('你帮他把纸捡起来。最上面印着一行黑体字：「全国中学生物理竞赛（辽宁赛区）校级选拔集训安排」。');
  say('narr', '本该印着「指导教师」姓名的那一栏，被白色涂改液厚厚地涂了两层。纸页折起来的时候，你在阳光下看见了涂改液下面一笔一划顶出的凸起——左边是个「厂」字头，右下像个「页」字。', { shot: { type: 'cu', a: 'lu', fov: 38 } });
  set({ clues: ['c_lu_list'], flags: { lu_sheet_found: true } });
  say('lu', '（他伸手把那张纸从你手里抽走，塞回错题集最里层，声音一下子冷了下来）别看。看了你也帮不上忙。', { left: 'lu', mood: 'serious', right: null });
  say('me', '指导教师姓顾？陆青梧，你退社是因为这个集训名额，还是因为校史馆改造？', { sp: 'me' });
  say('narr', '陆青梧整个人都僵住了。大刘也愣住：「什么顾？什么校史馆？陆青梧你小子有事瞒我？」', { shot: { type: 'wide', at: { x: 44.6, z: 109.4 }, offset: [4, 2.2, 5], fov: 48 } });
  say('lu', '……跟你没关系。', { left: 'lu', mood: 'angry' });
  say('lu', '（他抓起书包快步往看台外走了几步，脚步又慢下来，背对着你停了足足五秒）……昨晚十点半多，我从科技楼出来透气。我亲眼看见学生会副主席周叙白往老礼堂那边走。他走得很急，没打手电。', { mood: 'worry' });
  say('lu', '还有，顾惟庸是他们家那一支的长辈，这是事实。但我退社不是因为我想巴结谁——是因为我不想让别人觉得，我陆青梧是靠改名单、走后门才进的集训队！', { left: 'lu', mood: 'hurt', shot: { type: 'ots', a: 'lu', b: 'me', side: 1 } });
  narr('说完他头也不回地朝科技楼方向走了。大刘挠着头站在原地，半天憋出一句：「这书念多了的人，心事咋跟咱篮筐似的，绕来绕去呢。」');
  set({ flags: { lu_saw_zhou_hall: true, lu_refused_gu_favor: true }, note: { char: 'lu', text: '陆青梧集训名单的指导教师栏被涂改，隐约是“顾”字。他坚决否认靠关系，透露昨晚十点半在科技楼外亲眼看见周叙白急匆匆去了老礼堂。' }, vars: { conviction: 3 } });

  choice('球场线索先记下了。接下来去第二站——食堂找陈姐？（如果还想再劝陆青梧两句也可以留步）', [
    { text: '去食堂找陈姐打听韩立冬的旧事（主线继续）', to: 'c1_goto_canteen' },
    { text: '追上去告诉陆青梧：「纸上的名字可以涂掉，本事涂不掉」', tag: '可选 · 鼓励陆青梧', fx: { vars: { open: 2 }, flags: { encouraged_lu: true } }, to: 'c1_lu_encourage' }
  ], { id: 'c1_choice_after_lu' });

  label('c1_lu_encourage');
  say('narr', '你喊住前面的背影。陆青梧回过头，镜片上有一点午后晃动的光斑。', { left: 'lu', right: null });
  say('me', '纸上的名字别人想涂就涂，可你调过的灯光、做过的题，长在你自己身上，谁涂得掉？话剧社灯光组真缺人，你那句“少一个不少”要是真心话，就不会手抖了。', { sp: 'me' });
  say('lu', '……你这人，怎么跟沈知遥似的，说话专往人软肋上扎。', { left: 'lu', mood: 'worry' });
  say('lu', '（他低下头用鞋尖蹭了蹭地面）退社申请在话剧社桌上压着，我还没交给方主任……我再想想吧。', { mood: 'serious' });
  set({ vars: { bond_lu: 3 }, flags: { lu_reconsider_quit: true }, note: { char: 'lu', text: '你劝陆青梧“本事涂不掉”。他承认退社申请其实还没交到方主任手里，说“我再想想”。' } });
  jump('c1_goto_canteen');

  label('c1_goto_canteen');
  N.push({
    type: 'goto', id: 'c1_go_canteen_step', obj: '第二站：前往生活服务中心（食堂）',
    steps: [{ at: 'canteen_front', text: '前往校园南侧生活服务中心，从北门进入食堂', prompt: '走进食堂大厅', r: 4.0, auto: false }]
  });

  N.push({
    type: 'scene', id: 'c1_canteen', era: 2026, eraLabel: '2026年8月31日 · 16:05', clock: '16:05', weather: 'clear', season: '夏',
    playerAt: A('食堂', -2, -5.5, 0), playerProp: 'none',
    cast: [{ id: 'chen', at: A('食堂', -2, -7, Math.PI), gesture: 'hold', hold: 'none' }],
    obj: '向食堂陈姐打听韩立冬与韩家的旧事',
    cam: RC('食堂', [-4.6, 1.5, -6.0], [-2, 1.35, -7.1], 45),
    subtitle: '下午 16:05 · 生活服务中心窗口间 · 陈姐'
  });

  narr('下午四点，食堂刚过最忙的那阵，空气里还飘着炖菜和米饭的热乎气。三号窗口上亮着灯箱，一个系着红格子围裙的爽快女人正拿抹布擦不锈钢台面。');
  say('chen', '哟，这会儿来吃饭？早了点吧！来，过来尝勺刚出锅的土豆烧肉——哎，看你脸生，新来的小老师还是学生？', { left: 'chen', mood: 'smile' });
  say('me', '陈姐好，我是高二三班刚转来的学生。沈知遥说您这窗口最暖和，让我来跟您打听个人。', { sp: 'me' });
  say('chen', '（陈姐笑得眼睛眯成一条缝，转身从保温桶里捞出来一枚热乎乎的茶叶蛋，用纸巾包了塞进你手里）哎哟，沈家那丫头，打小就嘴甜！说吧，打听谁？校长我也认识！', { left: 'chen', mood: 'smile', gesture: 'wave' });
  say('me', '总务处的韩立冬，韩师傅。', { sp: 'me' });

  narr('陈姐脸上的笑没有收，可手上擦台子的抹布停住了。她抬头往食堂门口看了看，又探头看了看后厨，接着一把将你拉到窗口旁边的空档里。', { shot: RC('食堂', [-4.2, 1.4, -5.2], [-2, 1.35, -6.8], 40) });
  say('chen', '你打听韩立冬干啥？那老头儿一年到头攒不下三句话，跟谁都是一句“知道了”就完事儿。', { left: 'chen', mood: 'worry', right: null });
  set({ clues: ['c_canteen_rumor'], quiet: true });
  say('chen', '他那个人啊……我婆婆那辈人还在的时候跟我说过：他爹韩大爷五几年背过一口天大的黑锅，背了一辈子，到死都没喊过一声冤。', { left: 'chen', mood: 'serious' });
  say('chen', '还有一桩怪事。韩立冬这人抠门抠到家了，冬天宿舍暖气不热他都舍不得烧煤，可每年冬至前后那几天，他准往老礼堂库房里钻！拎着抹布、桐油和小毛刷，一进去就是一晚上，还不许别人帮忙擦。', { left: 'chen', mood: 'normal' });

  choice('陈姐说到这儿压低了声音。你想从哪句话往下追？', [
    { text: '「冬至擦库房……他是不是在擦一件舍不得扔的老物件？」（追问物）', fx: { vars: { open: 1 } }, to: 'c1_chen_obj' },
    { text: '「他爹当年到底背了什么黑锅？跟丢东西有关吗？」（直接问案）', fx: { vars: { conviction: 2 } }, to: 'c1_chen_case' }
  ], { id: 'c1_chen_choice' });

  label('c1_chen_obj');
  say('chen', '像！太像了！有一年我夜里加班蒸馒头，路过礼堂外头，透过玻璃看见他在那儿拿桐油擦一个铁箱子似的玩意儿，边擦边掉眼泪。我当时吓一大跳，他还求我千万别跟人说。', { left: 'chen', mood: 'worry' });
  jump('c1_chen_bag');

  label('c1_chen_case');
  say('chen', '丢了啥我不知道，我就知道那年头丢的不是金子银子——要是金子银子，你韩大爷那样的犟种犯不上拿命护。我婆婆说，那年丢的是“看得见字儿的东西”。', { left: 'chen', mood: 'serious' });
  jump('c1_chen_bag');

  label('c1_chen_bag');
  say('chen', '还有一件事，昨晚刚发生的，我琢磨一晚上了——', { left: 'chen', mood: 'serious', gesture: 'point' });
  say('chen', '昨儿晚上十点差五分，食堂都快锁门了，韩立冬来打了一碗白菜豆腐汤，还问我借了个装米的旧布口袋。我问他大半夜装啥，他说“装点废铜烂铁交上去”。', { left: 'chen', mood: 'normal' });
  say('chen', '废铜烂铁装布口袋能装吗？那布袋子坠得他肩膀都歪了，走出食堂门的时候，我瞅着里面方方正正、硬邦邦的——像是一摞书！', { left: 'chen', mood: 'worry' });
  say('inner', '布口袋……硬邦邦、方方正正的一摞……昨晚九点多在礼堂外撞见他之前，韩立冬已经从库房拿走了一摞书！他昨天晚上就在转移东西！');
  set({ flags: { han_bag_of_books: true }, vars: { conviction: 3, bond_chen: 2 }, note: { char: 'chen', text: '昨晚21:55左右韩立冬找陈姐借了装米布口袋，说装废铜烂铁，陈姐却看出袋子里像是一摞硬邦邦的书。他还每年冬至偷偷用桐油擦拭老库房的一件铁箱。' } });

  say('chen', '还有啊，今儿中午惟庸文创的人订了三十多份盒饭送去礼堂工地。我收单子的时候扫了一眼，留的联系电话人名是——「周叙白」。签字领饭的是个戴白手套的小伙子，叫送饭的喊他“小顾先生的人”。', { left: 'chen', mood: 'normal' });
  inner('周叙白留的电话，小顾先生的人领饭。周叙白和顾惟庸之间，绝不止是“学生帮捐赠方跑腿”那么简单。');

  // ---------- Act 5 明心湖畔：老宋 + 沈知遥黄昏深谈 ----------
  N.push({
    type: 'goto', id: 'c1_go_lake_step', obj: '第三站：去明心湖畔钓台找老宋，然后与沈知遥碰头',
    steps: [{ at: 'lake', text: '前往明心湖畔的老钓台（跟随金色光柱，沿路有林荫）', prompt: '走向湖边钓友', r: 4.0, auto: false }]
  });

  N.push({
    type: 'scene', id: 'c1_lake_old', era: 2026, eraLabel: '2026年8月31日 · 17:40', clock: '17:40', weather: 'clear', season: '夏', tint: 'warm',
    playerAt: { x: -48.2, z: -38.2, yaw: 2.2 }, playerProp: 'none',
    cast: [{ id: 'song', at: { x: -50.2, z: -40.6, yaw: -0.7 }, gesture: 'hold', hold: 'none' }],
    obj: '在明心湖畔拜访老钓友宋大爷',
    cam: { pos: [-45.0, 2.1, -35.2], look: [-50.0, 1.3, -40.2], fov: 48 },
    subtitle: '傍晚 17:40 · 明心湖畔 · 晚霞把水面染成了铜色'
  });

  narr('夕阳把湖心亭的影子拉得很长。水面上浮漂一动不动，戴鸭舌帽的老钓友坐在马扎上，手里捏着一截卷烟却没点，任夕阳照着他满脸的皱纹。');
  say('song', '小娃娃，脚轻点。鱼不惊，话才听得清。', { left: 'song', mood: 'normal' });
  say('me', '宋大爷好，沈知遥让我来跟您坐坐。', { sp: 'me' });
  say('song', '沈兰家的重外孙女？哦不，沈家那丫头的闺女儿——我就知道那丫头搁哪儿都坐不住，非得拉几个小的替她跑腿。坐。', { left: 'song', mood: 'smile' });

  inner('沈兰……？！刚才他顺口念出的这个名字——那封信里写到的、和林知远一起在雪夜转移书的女学生，就叫沈兰！他说“沈兰家的重外孙女”又改口说是“沈家那丫头”……不对，他心里想岔了一层辈分，可他随口喊出的第一个名字，就是沈兰！');
  set({ flags: { heard_shenlan_from_song: true }, vars: { conviction: 2 }, note: { char: 'song', text: '老宋听说你姓沈（沈知遥的朋友）时，脱口而出的第一个名字竟是「沈兰」——那正是1949年信里和林知远一起护书的女学生的名字！' } });

  choice('老宋笑而不语，往湖里撒了一小把酒米。天色还没黑透，要不要坐下来听他讲一段湖底下的旧事？', [
    { text: '蹲下来陪他看一会儿浮漂，请他讲讲湖底打捞上来的老物件', tag: '可选 · 湖底铁牌', fx: { vars: { open: 1, bond_song: 2 } }, to: 'c1_song_story' },
    { text: '时间不早，直接问他昨晚上有没有看见什么人来湖边', to: 'c1_song_ask_night' }
  ], { id: 'c1_song_choice' });

  label('c1_song_story');
  narr('你在湖边的青石上坐下来。浮漂在晚霞里轻轻点了一下，又一沉。老宋没提竿，任由那条鱼拖着线慢慢游。');
  say('song', '五几年清湖底淤泥，我跟我爹拉网，从烂泥里拖出来过半截铸铁牌子。铁牌子上一股子湖腥味，上头就剩一个“校”字看得清，旁边还有半个圆钟的圈儿。', { left: 'song', mood: 'serious' });
  say('song', '我爹拿袖子擦了擦，刚想看看后头刻的啥，岸上就来了两个人，穿四个兜的中山装，拿麻袋一套就把牌子抬车上拉走了，连我们拉网人的名字都没登记。', { left: 'song' });
  say('song', '后来我懂了——那湖底当年扔过东西。不止扔过，还有人怕它再漂上来。', { left: 'song', mood: 'serious', shot: { type: 'mcu', a: 'song', side: 1 } });
  set({ clues: ['c_song_lake'] });

  label('c1_song_ask_night');
  say('song', '你问昨晚？昨晚下那么大雨，我收了竿正往回走，瞅见湖畔西头的水沟旁边，有个人打着手电烧纸。', { left: 'song', mood: 'serious' });
  say('song', '雨那么大，纸烧不透，他把烧了一半的纸塞进塑料袋里了。风一刮，有一片湿纸角粘在我鱼桶外头上——我拿回去晾干了，字儿就剩俩：「名单」。', { left: 'song' });
  set({ flags: { rain_burning_papers: true }, vars: { conviction: 2 }, note: { char: 'song', text: '老宋称昨晚雨中看见有人在湖畔西沟烧纸，纸没烧透被塞进塑料袋，残留湿纸角上隐约写着「名单」二字。' } });
  say('narr', '老宋提起鱼竿，慢慢收线，像是刚才那段话只是随口说给湖水听的。');
  say('song', '去吧，小娃娃。沈家那丫头在亭子那边等你小半天了，再不去，她那双高跟鞋能把石板路跺穿喽。', { left: 'song', mood: 'smile' });

  // Sunset pavilion with Shen Zhiyao — emotional + intel exchange
  N.push({
    type: 'scene', id: 'c1_pavilion_shen', era: 2026, eraLabel: '2026年8月31日 · 18:30', clock: '18:30', weather: 'clear', season: '夏', tint: 'warm',
    playerAt: 'pavilion', playerProp: 'none',
    cast: [{ id: 'shen', at: { x: -45.0, z: -36.0, yaw: 0.8 }, faceTo: 'me', gesture: 'hold', hold: 'notebook' }],
    obj: '与沈知遥交换今天查到的所有线索',
    cam: { pos: [-49.4, 2.2, -32.8], look: [-45.6, 1.6, -36.4], fov: 45 },
    subtitle: '黄昏 18:30 · 明心亭畔 · 情报汇总'
  });

  say('narr', '沈知遥正站在亭边的石栏杆旁，晚霞给她的短发镀了一层金边。她脚边放着一摞从校报资料室翻出来的牛皮纸档案夹。');
  say('shen', '你可算来了。我这边查到一个硬的——惟庸文创这家文化公司注册时间是三年前，可它的控股股东是外地一家文化基金会，基金会的理事长姓顾，叫顾承恩。顾惟庸就是他亲弟弟。', { left: 'shen', mood: 'serious' });
  say('shen', '他们根本不是纯粹的校外热心企业家。他们专门在全国各地收有老校史的学校，打着“免费建数字校史馆”的旗号签托管协议，把建校初期的原始信札和账本拿走——三年后拿出来拍卖或者做高价展览的都有！', { left: 'shen', mood: 'serious', shot: { type: 'mcu', a: 'shen', side: 1 } });

  branch({ flag: 'lu_sheet_found' }, 'c1_shen_lu_done');
  say('shen', '等等，你刚才说陆青梧掉了一张集训单？指导教师那一栏涂掉了，下面是「顾」字？', { left: 'shen', mood: 'shock' });
  say('shen', '陆青梧那个人我熟，他宁可去食堂刷碗都不肯欠别人人情。如果这张集训单的“指导教师”真跟顾家挂钩，那就说得通他为什么宁愿退出话剧社也要躲开了……不对，他又为什么会被写进顾家的推荐名单里？', { left: 'shen', mood: 'worry' });
  label('c1_shen_lu_done');
  branch({ clues: ['c_canteen_rumor'] }, 'c1_shen_chen_done');
  say('shen', '韩立冬每年冬至去擦老库房……我外婆以前住总务处家属院，她说过韩老实去世后每年冬至都有人替韩家烧纸，原来是他自己从来没忘过。', { left: 'shen', mood: 'sad' });
  label('c1_shen_chen_done');

  label('c1_shen_bridge');
  narr('天色一点点暗下来，远处教学楼的晚自习铃声响了第一遍。湖风把沈知遥的酒红围巾吹起来一角，她没有像平时那样马上接住话茬。');
  say('shen', '{me}，我跟你说说我爸的事吧。说完你别笑话我。', { left: 'shen', mood: 'worry' });
  say('narr', '她把采访本翻到最后一页——那一页密密麻麻抄的全是日期和金额，纸张边缘被她翻得起了毛边。', { shot: { type: 'mcu', a: 'shen', side: -1 } });
  say('shen', '我爸以前是校办厂的会计。十年前，学校有一笔“校史馆修缮专款”，账面上走的是正常修缮，可他发现同一天有三张连号的发票，收款方开的是两家不同的皮包公司。', { left: 'shen', mood: 'serious' });
  say('shen', '他没把账本交上去，只把手抄的复核底稿先给了一位他信得过的副职看，想私下核对清楚再报……结果第三天，校办厂说他“账目复核失误造成重大纰漏”，把他调去了郊区仓库当保管员。', { left: 'shen', mood: 'sad' });
  say('shen', '那副职当天就把他的底稿退回来了，说“老沈，听我一句劝，这事到此为止，不然你工作都保不住”。', { left: 'shen', mood: 'worry', shot: { type: 'cu', a: 'shen', fov: 36 } });
  say('shen', '后来我爸常跟我说一句话：账不会说谎，人才会。可他后半句从来没说出口——我替他补上：所以人要是想捂住账，第一步就是先捂住会计的嘴。', { left: 'shen', mood: 'serious' });

  choice('湖风吹着，她把心底最深的一块旧疤翻给了你。现在，你愿不愿意把那封 1949 年的信给她看？', [
    { text: '把未寄信和铜校徽都拿给她，告诉她：「这次我不会让账和人都被捂住。」', tag: '完全坦诚 · 深羁绊', fx: { vars: { open: 4, trust: 5 }, clues: ['c_shen_trust'], flags: { shared_letter_with_shen: true } }, to: 'c1_shen_full_trust' },
    { text: '先不拿出信原件，只说你会跟她一起查这桩旧案（保留物证安全）', tag: '谨慎守护 · 留后手', fx: { vars: { shadow: 3, bond_shen: 1, trust: 1 }, flags: { kept_letter_from_shen: true } }, to: 'c1_shen_keep_safe' }
  ], { id: 'c1_choice_shen_deep' });

  label('c1_shen_full_trust');
  say('narr', '你从校服内袋里取出那个用油纸包了一道的牛皮纸信封，轻轻放在她掌心，又把铜校徽放在信封旁边。', { propPlayer: 'letter', shot: { type: 'two', a: 'me', b: 'shen', side: 1, fov: 42 } });
  say('shen', '（她一个字一个字读完那封信，读得很慢，久到湖面上的晚霞从橘红褪成了深蓝。抬起头时，她眼眶有一点红，却被她笑着眨掉了）', { left: 'shen', mood: 'worry' });
  say('shen', '“天底下有一种贼，偷的是自己的清白，去换一校人明天有书读”……林知远这写的哪是韩大爷一个人啊。', { left: 'shen', mood: 'normal', shot: { type: 'cu', a: 'shen' } });
  say('shen', '好。这封信我记住了，每一个字都记住了。我跟你立个约：从今往后，查到的证据先互通，遇到危险谁都不许一个人硬逞英雄。', { left: 'shen', mood: 'serious', gesture: 'hold' });
  set({ vars: { bond_shen: 4 }, flags: { pact_with_shen: true } }, '你们之间有了一个「证据互通、不许独闯」的约定');
  jump('c1_lib_plan');

  label('c1_shen_keep_safe');
  say('me', '信我锁在很稳妥的地方了。不是信不过你——这封信是韩老实唯一的翻案凭据，多一个人经手就多一分风险。我答应你，我会跟你一起查下去，绝不半途而废。', { sp: 'me' });
  say('narr', '沈知遥看了你两秒，点了点头，把酒红围巾重新绕紧了一圈。', { left: 'shen', mood: 'normal' });
  say('shen', '行。保护原件是对的，比我刚才光想着看一眼周全。但有一条——线索推论咱们得同步，你不许一个人偷偷往危险地方跑。', { left: 'shen', mood: 'serious' });

  label('c1_lib_plan');
  say('shen', '铜校徽上刻的是「12 · 3 · 7」。图书馆、老档案室、校史展陈筹备处——今晚还能去的只有逸夫图书馆。林老师守馆二十多年，全学校最懂老编号的人就是他。', { left: 'shen', mood: 'normal' });
  say('shen', '我去图书馆查《明心》创刊初期的合订本，看看一九四九年十二月学校到底发生过什么大事。你也一起来——不过林老师脾气怪，老报纸不外借，咱们得讲究策略。', { left: 'shen' });

  N.push({
    type: 'goto', id: 'c1_go_lib_step', obj: '与沈知遥一同前往逸夫图书馆查老校报',
    steps: [{ at: 'library', text: '穿过傍晚的校园，前往逸夫图书馆（跟随金色光柱）', prompt: '进入图书馆查阅报刊', r: 4.0, auto: false }]
  });

  // ---------- Act 6 图书馆报刊检索：林老师、索引速查与照片特写 ----------
  N.push({
    type: 'scene', id: 'c1_lib', era: 2026, eraLabel: '2026年8月31日 · 19:05', clock: '19:05', weather: 'overcast', season: '夏', tint: 'cold', torch: false,
    playerAt: A('图书馆', -2, -5.5, 0), playerProp: 'none',
    cast: [
      { id: 'lin', at: A('图书馆', -2, -4, Math.PI), gesture: 'hold', hold: 'book' },
      { id: 'shen', at: A('图书馆', 2, -5.5, -Math.PI / 2), gesture: 'cross', hold: 'notebook' }
    ],
    obj: '请图书馆林老师帮忙查找 1949 年的《明心》校报合订本',
    cam: RC('图书馆', [-5.4, 1.6, -5.5], [-1.8, 1.4, -4.2], 46),
    subtitle: '晚上 19:05 · 逸夫图书馆阅览室'
  });

  narr('图书馆的日光灯把高高的书架照出一道道深长的影子。书香混着旧纸张特有的微酸气味扑面而来。一个穿灰蓝开衫、戴细框眼镜的男老师正站在老书架前，用软毛刷轻轻扫去书脊上的浮灰。');
  say('lin', '找书在检索机上查号，说话小点声。那边靠窗的位置还有空座。', { left: 'lin', mood: 'normal', hold: 'book' });
  say('shen', '林老师，我们不是来借畅销书的。我们想查一九四九年十二月的老校报《明心》。', { left: 'lin', right: 'shen', shot: { type: 'two', a: 'lin', b: 'shen', side: 1 } });
  say('lin', '（毛刷停在了半空，他推了推眼镜，转过身来，隔着镜片打量你们俩）一九四九年？那时候的报纸不叫《明心》——一九四九年十月才正式定刊名叫《明心》，十二月那几期更是印得粗糙，油印的字都花了。你们找它做什么？', { left: 'lin', mood: 'serious', right: null });

  choice('林老师语气平淡，目光却很锐利。怎么开口才能让他愿意打开特藏柜？', [
    { text: '「林老师，我在校史展上看到一个‘冬夜失窃’的说法，想查证当年的原始报纸。」', fx: { vars: { open: 2 } }, to: 'c1_lin_ask1' },
    { text: '「我们听说一位叫韩老实的老校工当年被冤枉了，报纸里可能留过他的名字。」', tag: '触动旧事', fx: { vars: { trust: 2 }, flags: { lin_heard_han_name: true } }, to: 'c1_lin_ask2' },
    { text: '出示《明心》临时采访证：「校报想为即将翻新的校史馆写一组真实的建校故事。」', need: { flag: 'has_press_pass' }, needText: '持有《明心》采访证', fx: { vars: { bond_lin: 2 } }, to: 'c1_lin_ask3' }
  ], { id: 'c1_choice_lin_ask' });

  label('c1_lin_ask1');
  say('lin', '校史展陈筹备处给你们的选题？他们也翻旧报纸？', { left: 'lin', mood: 'serious' });
  say('me', '不是他们给我们的选题，是我自己想弄明白。', { sp: 'me' });
  jump('c1_lin_test');

  label('c1_lin_ask2');
  say('lin', '（林老师手里的软毛刷慢慢放了下来，他镜片后面的目光软了一点，又有点复杂的伤感）韩老实……都多少年了，现在的学生还能记得这个姓。', { left: 'lin', mood: 'worry' });
  say('lin', '行，就为了你还知道“韩老实”这三个字，我不把你们当捣乱的小孩打发了。', { left: 'lin', mood: 'normal' });
  jump('c1_lin_test');

  label('c1_lin_ask3');
  say('lin', '（他接过采访证看了一眼，又看了看沈知遥）沈丫头，你写稿子火气太大，上次写食堂那篇，陈姐拿着报纸来找我念叨了一礼拜。不过……写建校史，是该比写食堂多下点笨功夫。', { left: 'lin', mood: 'smile' });
  jump('c1_lin_test');

  label('c1_lin_test');
  say('lin', '规矩不能坏。1949 年的合订本不进外借库，锁在特藏柜里，纸脆得一碰就掉渣。但我可以给你们开一次门——老规矩，考考你们找报纸的索引功夫。', { left: 'lin', mood: 'normal', right: null });
  say('lin', '索引台就在那边。题目都不难，民国纪年、架位分类——你要是连哪一年对应哪一号都算不明白，借给你也是糟蹋老纸。十分钟，找出正确的合订本册号。', { left: 'lin', mood: 'serious' });

  N.push({
    type: 'ak', id: 'c1_ak_archive', factory: 'ch1_archive',
    onPass: 'c1_archive_pass', onFail: 'c1_archive_fail'
  });

  label('c1_archive_pass');
  narr('你在卡片目录前几乎没有迟疑：民国三十八年，1949 年 12 月，《明心》创刊号段，架号 旧报·创字第 1 函。当你把写着册号的纸条递给林老师时，他眼底掠过一丝真切的高兴。');
  say('lin', '不错，对答如流。这年头会自己换算民国纪年的学生，十个里挑不出一个。跟我来。', { left: 'lin', mood: 'smile', right: null });
  set({ vars: { bond_lin: 3, trust: 2 }, flags: { lin_impressed_by_index: true } });
  jump('c1_photo_show');

  label('c1_archive_fail');
  narr('索引卡上的繁体字和民国小字缩写看得人眼睛发花，你算错了两回架号。林老师在旁边看着，最后还是伸手从「旧报·创字第 1 函」那一格里抽出索引卡，轻轻放在了你面前。');
  say('lin', '心急吃不了热豆腐。民国三十八年是 1949 年，记住了。册号是这一册——跟我来吧，下回查资料前先把心气沉下来。', { left: 'lin', mood: 'normal', right: null });
  set({ vars: { open: 1 } });
  jump('c1_photo_show');

  label('c1_photo_show');
  stage({
    playerAt: A('图书馆', 1.5, -5.5, Math.PI), playerProp: 'none',
    cast: [{ id: 'lin', at: A('图书馆', 1.5, -3.5, 0), gesture: 'hold', hold: 'book' }, { id: 'shen', at: A('图书馆', 2.6, -4.5, -2.2), gesture: 'hold', hold: 'notebook' }],
    cam: RC('图书馆', [-1.2, 1.55, -3.2], [1.5, 1.3, -4.5], 46)
  });
  say('narr', '林老师从库房深处抱出一册用蓝布函套装着的厚合订本，小心翼翼地放在阅览桌上，又戴上棉布手套翻开最前头几页。', { shot: RC('图书馆', [-0.6, 1.38, -3.1], [1.5, 0.95, -4.3], 42) });
  say('narr', '油印的《明心》创刊初期校报，纸张发黄，有些字重影得厉害。翻到十二月那一页，林老师的手停了停——两张对折的翻拍照片从夹缝里滑了出来，落在桌面上。');
  say('lin', '咦？这不是我夹在这儿的那张吗……不对，我没夹在这册里。', { left: 'lin', mood: 'worry', shot: RC('图书馆', [2.6, 1.3, -3.0], [1.5, 0.9, -4.3], 38) });
  say('inner', '林老师脸色变了。他守了二十多年的特藏册子，里面夹了一张他自己都不知道是谁放进去的照片！');

  N.push({
    type: 'investigate', id: 'c1_inv_photo', placeLabel: '《明心》1949 年 12 月合订本 · 夹页照片',
    freeMove: false, obj: '鉴定这张夹在 1949 年合订本里的翻拍照片', brief: '仔细检查黑白照片的画面细节与背面字迹',
    spots: [
      {
        id: 'sp_photo', at: A('图书馆', 1.5, -4.3), label: '雪夜抬箱黑白照片', title: '雪夜抢运图书的翻拍照片', art: 'photo',
        pins: [
          { x: 34, y: 60, label: '雪地里抬箱的学生们', clue: 'c_news_1949', text: '照片里十几个穿棉袄的学生踩着厚雪，合力抬着两只大木箱往前走，箱沿隐约露出“图书”二字。人群里一个扎两条麻花辫的女生步子迈得最大——她的蓝布衫和周围灰棉袄不一样。' },
          { x: 42, y: 40, label: '后排青年胸前的校徽', text: '画面后排靠左站着一个穿长衫、戴圆框眼镜的青年，他没有上手抬箱，而是侧着身用肩膀替前面的学生挡着木箱的一角。他的胸前别着一枚亮闪闪的小圆片——借着台灯角度放大看，正是一颗五角星压在一本书上的黄铜校徽！' },
          { x: 52, y: 78, label: '照片下缘与背面题记', text: '照片背面用蓝墨水写着一行小字：「民国三十八年冬，十二月中，抢运图书留影」。民国三十八年，正是 1949 年。所谓“失窃案”发生的那几天，学校在正大光明地「抢运图书」——而且拍照片的人，显然就在现场！' }
        ],
        clue: 'c_news_1949'
      }
    ]
  });

  say('shen', '林知远……后排那个人胸前的校徽，跟你捡到的这枚一模一样！', { left: 'shen', mood: 'shock', right: 'lin', shot: { type: 'two', a: 'shen', b: 'lin', side: 1 } });
  say('lin', '你们在说什么校徽？还有——这封信是谁写的？', { left: 'lin', mood: 'serious', right: null });

  say('narr', '沈知遥把信的事跟林老师简述了一遍。你听她把话说完，郑重地从内袋取出那枚温热的铜校徽，放在了林老师的借阅台上。');
  say('me', '林老师，写信的老师叫林知远。他把信压在铜校徽底下，背面刻着「明心」两个字，还有三个数字：12 · 3 · 7。', { sp: 'me' });
  say('lin', '（林老师拿起校徽翻过来只看了一眼，呼吸猛地停了半拍。他摘下眼镜用手帕慢慢擦着镜片，擦了很长时间，手在轻轻发抖）', { left: 'lin', mood: 'worry', shot: RC('图书馆', [2.4, 1.45, -3.2], [1.5, 1.3, -4.5], 38) });
  say('lin', '十二、三、七……原来就是它！孩子，你们听好——上个月方主任让我整理书库西头那只老樟木卡片柜，点名要清掉的，就是第 12 排、第 3 列、第 7 格抽屉！');
  set({ flags: { lin_on_team: true, lin_told_missing_page: true, card_cabinet_target: true }, vars: { conviction: 4 } });

  label('c1_lin_1237');
  say('shen', '（沈知遥倒吸一口凉气，凑近半步）……又是方砚秋！他为什么要专门盯着一个旧抽屉？里面是什么？', { left: 'shen', mood: 'shock', right: 'lin' });
  say('shen', '烧毁？！您烧了吗？', { left: 'shen', right: 'lin', mood: 'shock' });
  say('lin', '我说电钻一响整排卡榫都得裂，得拿工具泡油慢慢弄，把他糊弄过去了。可我还没来得及打开，今晚上方主任又打电话来，说周叙白会带惟庸文创的人过去处理那张卡。', { left: 'lin', mood: 'worry' });
  say('lin', '（他从兜里掏出一把很小的黄铜拉手和半截润滑松香，放在桌上推给你们）老柜子的铜拉手早上被我提前卸下来了。没有它，光靠手抠，今晚谁也拉不开第 7 格——除非带个力气巧的人。', { left: 'lin', mood: 'normal' });
  set({ items: ['card_key'], flags: { lin_gave_drawer_pull: true, card_cabinet_target: true }, vars: { bond_lin: 2 } }, '获得老目录柜铜拉手 · 林老师告知卡片柜危在旦夕');
  say('narr', '窗外忽然响起一声闷雷。天边的云层压得很低，像一大块吸饱了雨水的灰布，正慢慢往校园这边盖过来。');
  say('lin', '要下雨了。我九点半准时锁阅览室门，规矩不能破。你们有事抓紧时间办。', { left: 'lin', mood: 'normal' });

  // ---------- Act 7 晚自习后教室：课本里的警告纸条与章末重大抉择 ----------
  N.push({
    type: 'goto', id: 'c1_go_class_night', obj: '晚自习前返回高二三班教室拿练习册',
    steps: [{ at: 'teaching_door', text: '雨云压城，趁雨还没落下来赶回高一高二教学楼', prompt: '回到高二三班教室', r: 3.5, auto: false }]
  });

  N.push({
    type: 'scene', id: 'c1_class_night', era: 2026, eraLabel: '2026年8月31日 · 20:40', clock: '20:40', weather: 'overcast', season: '夏', tint: 'cold', torch: false,
    playerAt: A('高一高二教学楼', -4, -1, Math.PI), playerProp: 'none', cast: [],
    obj: '翻开课桌里的练习册——里面似乎夹着什么东西',
    cam: RC('高一高二教学楼', [-6.4, 1.55, 1.8], [-3.6, 1.0, -1.2], 46),
    subtitle: '20:40 · 晚自习铃响后 · 空了大半的教室一角'
  });

  narr('晚自习上课铃刚打过，走廊里安静下来。你中午把数学练习册落在了课桌斗里，趁着值班老师还没巡查过来，摸黑开了一盏靠窗的日光灯回教室取。');
  narr('练习册一抽出来，一张对折成四方块的横格纸便签从书页中间滑落到水泥地面上，打着旋儿，停在了你的鞋尖前。');
  inner('这不是我的纸。早上我把练习册收进桌斗的时候，里面绝对没有这张纸。');

  N.push({
    type: 'investigate', id: 'c1_inv_warn', freeMove: false, placeLabel: '高二三班 · 你的课桌旁',
    obj: '检查这张不知谁塞进你课本的纸条', brief: '看清内容，也留意写字的人无意间留下的笔迹习惯',
    cam: RC('高一高二教学楼', [-5.5, 1.6, -1.5], [-4, 0.3, -1.0], 44),
    spots: [
      {
        id: 'sp_warn', at: A('高一高二教学楼', -4, -1.2), y: 0.5, label: '夹在课本里的便签', title: '匿名的警告纸条', art: 'note',
        pins: [
          { x: 38, y: 28, label: '纸条上的邀约', clue: 'c_warn_note', text: '「想知道 1949 年冬天到底丢了什么，今晚二十二点以后，一个人去老礼堂西侧廊。」「别在白天来，也别告诉周叙白。」今晚二十二点——就是不到一个小时以后！' },
          { x: 62, y: 50, label: '刻意写正的「熟」字', flag: 'noticed_shu_stroke', text: '整篇字都写得方方正正、横平竖直，像是故意模仿印体字，想隐藏自己的笔迹。可最后落款「一个熟人」的「熟」字，右下角那一捺没收住，习惯性地往上挑了一下——写完这四字的人，平时写字很用力、落笔很快，而且不是个爱拽文的学生。' }
        ]
      }
    ]
  });

  branch({ flag: 'noticed_shu_stroke' }, 'c1_warn_stroke_after');
  inner('那一挑……我在哪儿见过这条字？想不起来，可那一下往上挑的力道，不像个文弱的学生，倒像常年干粗活、握扳手拧惯了劲儿的手。');
  label('c1_warn_stroke_after');
  narr('窗外一声闷雷滚过，雨点终于砸了下来，噼里啪啦打在玻璃上，眨眼就连成了一片白茫茫的水帘。今晚的第二场雷雨，说来就来。');
  say('inner', '纸条让我二十二点以后去老礼堂西侧廊，还说别告诉周叙白。可到底是请我去的人真想给我真相，还是有人在张网等我钻进去？');

  choice('距离二十二点只剩一个多小时。这个局，你打算怎么破？（此选择将直接决定第 2 章开局的同伴与守卫态势）', [
    { text: '找沈知遥搭伴：她在外围望风接应，你进西廊赴约（两人联手，风险共担）', tag: '同伴路线 · 沈知遥支援', fx: { vars: { trust: 3 }, flags: { ch2_shen_support: true } }, to: 'c1_prep_shen' },
    { text: '严守纸条要求独自赴约，但先把信和校徽拍照备份锁进储物柜（留后手防身）', tag: '独狼路线 · 证据备份', fx: { vars: { shadow: 3 }, flags: { ch2_solo: true, ch2_backup_letter: true } }, to: 'c1_prep_solo' },
    { text: '反其道而行：把警告纸条拿给周叙白看，看学生会到底站在哪一边', tag: '险棋路线 · 试探周叙白', fx: { vars: { open: 3 }, flags: { ch2_told_zhou: true } }, to: 'c1_prep_zhou' }
  ], { id: 'c1_choice_route_prep' });

  label('c1_prep_shen');
  say('narr', '你立刻给沈知遥发了消息。五分钟后，她撑着一把深色雨伞出现在教学楼门厅，看见你手里的纸条时，眉毛一下子竖了起来。');
  say('shen', '「一个熟人」？……你今天下午在湖畔答应过我什么？遇到事互通，不许一个人硬闯！幸亏你没真傻乎乎地打算一个人去。', { left: 'shen', mood: 'angry' });
  N.push({ type: 'if', if: { flag: 'kept_letter_from_shen' }, to: 'c1_prep_shen_kept_note', elseTo: 'c1_prep_shen_warm' });

  label('c1_prep_shen_kept_note');
  say('shen', '虽然我有点纳闷，连信都不肯给我看的人，怎么这会儿倒肯叫我了……算了，你能叫我，说明你信我这个人。我跟你去！', { left: 'shen', mood: 'normal' });
  jump('c1_prep_shen_next');

  label('c1_prep_shen_warm');
  say('shen', '这就对了。说好了证据互通，谁也不许单飞。老礼堂西侧廊我熟，那边廊柱粗，躲在暗处谁不拿强光手电近照都看不见。你在明处接头，我在西边廊柱后头替你盯着路口——谁敢堵你，我先按快门闪他一脸光！', { left: 'shen', mood: 'serious' });
  say('shen', '还有，我把相机闪光灯电池新换了一块。走，趁雨还没下疯，咱们先去趟图书馆查完 12·3·7 再过去！', { left: 'shen', mood: 'smile' });

  label('c1_prep_shen_next');
  set({ vars: { bond_shen: 2 }, note: { char: 'shen', text: '拿到匿名警告纸条后，你选择让沈知遥在外围接应，两人决定先去图书馆解开「12·3·7」，再去老礼堂西侧廊赴约。' } });
  jump('c1_ch_end_shot');

  label('c1_prep_solo');
  say('narr', '纸条上写「一个人去」。这四个字像一道警戒线——对方既然特意挑明要见你单独一个人，说明人多反而会吓跑他，或者触怒某个不能见光的人。');
  say('inner', '但“一个人去”不等于“赤手空拳去送死”。');
  narr('你用手机把信纸的正反面、铜校徽的两面全都拍了下来，连同原件分两处锁进了教学楼一楼带密码的旧储物柜——信原件贴身带着副本和铜校徽出门，同时设置了定时发送给沈知遥的定时邮件。');
  say('inner', '如果二十三点前我没有取消定时，这封信的照片就会自动发到沈知遥邮箱里。谁都别想让我悄无声息地消失。');
  set({ note: { char: 'me', text: '你选择独自赴约，但把信件拍照备份并设定了发给沈知遥的定时邮件——第 2 章若被围困，这将是你反制的底牌之一。' } });
  jump('c1_ch_end_shot');

  label('c1_prep_zhou');
  say('narr', '「也别告诉周叙白。」纸条上的这句话在你脑子里绕了两圈，反而激起了你的疑心——写信的人为什么独独点名提防周叙白？是因为周叙白坏，还是因为周叙白知道得太多，会坏了写信人的局？');
  say('narr', '你在学生会办公室门口找到了还没下班的周叙白。他正在整理一摞奖助学金表格，台灯把他的侧脸照得很温和。');
  say('zhou', '哟，这么晚还没回宿舍？怎么脸色不太好。', { left: 'zhou', mood: 'smile' });
  narr('你把那张匿名纸条放在了他桌上。周叙白低头看了一眼，脸上的笑容只维持了一瞬，就像被风吹灭的火柴头，倏地熄灭了。', { shot: { type: 'cu', a: 'zhou', fov: 35 } });
  say('zhou', '……老礼堂西侧廊，二十二点。', { left: 'zhou', mood: 'serious' });
  say('zhou', '你这人……真是不知道该说你胆大，还是该说你实诚。别人写纸条让你别告诉我，你转手就送到我桌上了。', { left: 'zhou', mood: 'normal' });
  say('me', '因为我想知道，学长看到这张纸条的第一反应是担心我的安全，还是担心有人抢了你的秘密。', { sp: 'me' });
  say('zhou', '（他站起来，慢慢绕过办公桌走到你面前，目光坦坦荡荡地看着你）都有。我的担心，还轮不到别人替我写成纸条。', { left: 'zhou', mood: 'serious', gesture: 'cross' });
  say('zhou', '这么办：先跟我去趟图书馆，把你白天没查明白的东西查一查。至于二十二点那个局——我陪你走一趟。有我在，他们不敢把你怎么样。', { left: 'zhou', mood: 'polite' });
  set({ note: { char: 'zhou', text: '你把匿名警告纸条直接拿给了周叙白。他神色骤变，随即提出先陪你查图书馆的线索，再陪你去二十二点的约会——他究竟是在保护你，还是想盯紧你？' } });
  jump('c1_ch_end_shot');

  label('c1_ch_end_shot');
  shot({ cam: { pos: [28.0, 3.2, 72.0], look: [58.0, 12.0, -14.0], fov: 42 }, dur: 3.6, text: '雨点斜斜地砸在教学楼的玻璃幕窗上。远处老礼堂钟阁的黑影立在闪电里，像一口倒扣在大地上的钟。今夜才刚刚开始。' });
  narr('【第 1 章 · 完】　接下来的第 2 章《钟阁夜雨》将紧接今夜：解开「12 · 3 · 7」的秘密、夜潜书库寻找铁函铁证，并在钟阁侧廊第一次真正推开 1949 年的风雪。');

  StRegisterChapter({
    id: 'ch1', num: '第 1 章', order: 1, title: '校门之内', short: '校门之内',
    sub: '返校日的秩序、社团的存亡、一张张被涂改的名字。',
    desc: '清晨方砚秋亲自把守校门，周叙白笑着试探你的昨夜行踪；随堂纸条风波、社团整改危机、球场集训单涂改与食堂旧闻层层展开，黄昏湖畔沈知遥向你敞开了父亲的旧案。',
    eraShort: '2026 · 返校日', summary: '你在返校日见识了方砚秋的铁面与周叙白不动声色的试探，拿到了社团整改通知；帮小雨分拣招新表、与陆青梧罚篮切磋得到涂改指导教师姓「顾」的集训单、从食堂陈姐处得知韩立冬冬至擦库与昨夜用布口袋装书；黄昏湖畔沈知遥向你讲述了父亲十年前查账被调离的往事。夜里在图书馆林老师帮助下找到雪夜抬箱照片，林老师点破铜校徽上的 12·3·7 正是老目录柜格号，并给了你提前卸下的铜拉手；晚自习前，你在课本里发现了一张邀你二十二点去老礼堂西侧廊的匿名纸条。',
    baseline: {
      vars: { trust: 24, open: 0, shadow: 0, conviction: 14 },
      clues: ['c_letter', 'c_badge49', 'c_han_warn'],
      items: ['badge49', 'letter49'],
      flags: { read_letter_full: true, got_recorder: true }
    },
    nodes: N
  });
})();
