(() => {
  /* ================= 第 2 章 · 钟阁夜雨（2026.08.31 夜 — 9.1 凌晨） ================= */
  const N = [];
  const A = (room, lx, lz, yawLocal) => yawLocal != null ? { room, lx, lz, yawLocal } : { room, lx, lz };
  const RC = (room, c, l, fov) => ({ type: 'roomCam', room, c, l, fov: fov || 48 });
  const say = (sp, text, extra) => N.push(Object.assign({ type: 'say', sp, text }, extra || {}));
  const narr = (text, extra) => say('narr', text, extra);
  const inner = (text, extra) => say('inner', text, extra);
  const choice = (prompt, opts, extra) => N.push(Object.assign({ type: 'choice', prompt }, extra || {}, { opts }));
  const set = (fx, toast, toastKind) => N.push({ type: 'set', fx, toast, toastKind });
  const jump = to => N.push({ type: 'jump', to });
  const goIf = (cond, to, elseTo, id) => N.push(Object.assign({ type: 'if', if: cond, to, elseTo }, id ? { id } : {}));
  const label = id => N.push({ type: 'obj', text: null, id });
  const stage = extra => N.push(Object.assign({ type: 'stage' }, extra));
  const shot = extra => N.push(Object.assign({ type: 'shot' }, extra));

  const LIB_COVERS = [
    { at: A('图书馆', -3.2, 9.8), w: 1.6, d: 0.6, h: 1.85, kind: 'shelf', ry: 0 },
    { at: A('图书馆', -0.2, -4.5), w: 1.3, d: 0.45, h: 1.55, kind: 'crate', ry: Math.PI / 2 }
  ];
  function LIB_OBJS() {
    return [
      { id: 'o_power', type: 'switch', optional: true, at: A('图书馆', -8, -0.5), r: 2.7, hold: 1.2, powerSec: S => (S && S.flags && S.flags.han_trusted_with_panel) ? 32 : 24, label: '拉下西侧配电闸（可选 · 断电降低守卫视野）', prompt: '拉下配电闸让局部断电', giveText: '局部电路已断开（趁机行动！）', shortLabel: '西侧配电箱' },
      { id: 'o_order', type: 'search', at: A('图书馆', 2.0, -3.0), r: 2.5, hold: 2.0, label: '拍下特藏阅览桌上的出库单', prompt: '拍下借调出库单', giveText: '出库单已拍照取证（已收录进线索）', fx: { clues: ['c_dispatch_order'] }, shortLabel: '特藏阅览桌' },
      { id: 'o_box', type: 'search', at: A('图书馆', 0, -10.15), r: 2.6, hold: 2.2, label: '从卡片柜顶铁盒取出封条原拓', prompt: '打开柜顶铁盒取原拓', giveText: '拿到韩老实朱砂封条原拓（已收录进线索）', fx: { clues: ['c_tiehan_rubbing'] }, shortLabel: '北墙卡片柜' },
      { id: 'o_escape', type: 'escape', at: A('图书馆', 6.2, 10.3), r: 2.5, label: '从东侧安全门撤离（需先拿齐两份证物）' }
    ];
  }
  function LIB_GUARDS(S) {
    const extraZhou = S && S.flags && S.flags.ch2_told_zhou;
    const gs = [
      { id: 'g_west', path: [A('图书馆', -5.5, -5.3), A('图书馆', -5.5, 7.5)], speed: 1.6, range: 11.5, fovDeg: 64, pause: 1.8 },
      { id: 'g_loop', path: [A('图书馆', -2.5, -5.3), A('图书馆', 5.5, -5.3), A('图书馆', 5.5, -0.5), A('图书馆', -2.5, -0.5)], speed: 1.55, range: 11.0, fovDeg: 62, pause: 1.6 }
    ];
    if (extraZhou) gs.push({ id: 'g_east', path: [A('图书馆', 2.5, -8.5), A('图书馆', 2.5, 8.0)], speed: 1.75, range: 11.5, fovDeg: 66, pause: 1.2 });
    return gs;
  }

  // ==================== Act 1 图书馆抢开 12·3·7（21:05 紧接第 1 章三路线） ====================
  N.push({ type: 'title', id: 'c2_card', num: '第 2 章', title: '钟 阁 夜 雨', eraLabel: '2026年8月31日夜 · 雷雨再至 · 21:05 — 次日00:40', sub: '「距离十二点越来越近。书库里有人在找人，有人在被找。」', hold: 3.6 });

  N.push({
    type: 'scene', id: 'c2_lib_cabinet_scene', era: 2026, eraLabel: '2026年8月31日 · 21:08', month: 8, day: 31,
    clock: '21:08', weather: 'overcast', season: '夏', tint: 'cold', torch: false,
    kit: 'card_catalog', kitAt: A('图书馆', 0, -11.2),
    playerAt: A('图书馆', -1.3, -10.0, 0), playerProp: 'none',
    cast: [{ id: 'lin', at: A('图书馆', 1.5, -10.0, 0), gesture: 'hold', hold: 'none' }],
    obj: '在书库北墙的老樟木卡片柜找到第 12 排第 3 列第 7 格',
    cam: RC('图书馆', [-0.4, 1.6, -9.2], [0.2, 1.25, -11.0], 52),
    subtitle: '逸夫图书馆 · 书库北墙 · 停用二十年的老目录卡片柜'
  });

  goIf({ flag: 'ch2_told_zhou' }, 'c2_entry_zhou', 'c2_if_shen_route', 'c2_if_entry_1');
  label('c2_if_shen_route');
  goIf({ flag: 'ch2_shen_support' }, 'c2_entry_shen', 'c2_entry_solo', 'c2_if_entry_2');

  // -- Route C: told Zhou --
  label('c2_entry_zhou');
  stage({
    cast: [{ id: 'zhou', at: A('图书馆', 2.7, -10.3), gesture: 'hold', hold: 'none' }],
    cam: RC('图书馆', [-2.6, 1.55, -9.3], [0.8, 1.25, -10.6], 50)
  });
  say('zhou', '图书馆还有二十五分钟闭馆。你想找什么，我直接跟林老师打招呼，省得你像只没头苍蝇似的乱撞。', { left: 'zhou', mood: 'smile' });
  narr('他撑着收起的黑伞站在通道口，没有往里挤——看似给你让路，实际上正正好卡在能看见整排抽屉的位置。林老师看了他一眼，把袖口往上挽了挽，用身体帮你挡住半边视线。', { left: 'zhou', mood: 'polite' });
  set({ flags: { zhou_shadowing_you: true } });
  jump('c2_cab_intro_done');

  // -- Route A: Shen support --
  label('c2_entry_shen');
  stage({
    cast: [{ id: 'shen', at: A('图书馆', -2.5, -10.0), faceTo: 'lin', gesture: 'hold', hold: 'notebook' }],
    cam: RC('图书馆', [-2.6, 1.55, -9.3], [0.2, 1.25, -11.0], 50)
  });
  say('shen', '周叙白刚才带人往东门去了，我跟门卫说是来找林老师核对校报引文才绕进来的。咱们得比他快！', { left: 'shen', mood: 'serious' });
  narr('在阅览室灯火通明的书架区后面，沿着狭窄的后通道走到北墙根，一只落满灰尘的深褐色老樟木卡片柜贴墙立着。十二排小抽屉密密麻麻排成矩阵，像一整面墙的密码格子。');
  say('lin', '别碰柜子上方那盏灯，线路老化，一亮一闪的容易引注意。拿手电照着看，快点。', { left: 'lin', mood: 'worry', right: 'shen' });
  say('shen', '这就是那种老式的馆藏公务目录柜……小时候我爸带我去老图书馆，我还以为这是一面装中药的抽屉墙。', { left: 'lin', right: 'shen', mood: 'normal' });
  jump('c2_cab_intro_done');

  // -- Route B: Solo --
  label('c2_entry_solo');
  narr('你独自绕进图书馆后通道。在阅览室灯火通明的书架区后面，沿着狭窄的后通道走到北墙根，一只落满灰尘的深褐色老樟木卡片柜贴墙立着。十二排小抽屉密密麻麻排成矩阵，像一整面墙的密码格子。');
  say('lin', '别碰柜子上方那盏灯，线路老化。拿手电照着看，快点。', { left: 'lin', mood: 'worry' });
  inner('口袋里的手机轻轻震了一下。是沈知遥发来的短信：「刚才有同学说你去找了周叙白？……我不问你原因。有事随时打我电话，别一个人逞能。」');
  inner('她知道我去找过周叙白？消息传得真快。不管怎么说，先趁周叙白反应过来之前，把第 7 格打开。');

  label('c2_cab_intro_done');
  goIf({ flag: 'zhou_shadowing_you' }, 'c2_cab_zhou_block', 'c2_cab_inv_start', 'c2_if_zhou_block');

  label('c2_cab_zhou_block');
  say('zhou', '（周叙白抱着写字板站在通道口，没有再往里挤，声音不高）同学，书库后通道堆的都是废卡。你要是找自习座位，前面阅览室宽敞得很。', { left: 'zhou', mood: 'polite' });
  say('lin', '（林老师回过头，不咸不淡地挡了一句）小周啊，特藏后通道非馆员不宜久留，灰大。你要找人就在外间阅览室等，我这儿正带着学生清点废卡。', { left: 'zhou', right: 'lin', mood: 'serious' });
  narr('周叙白看了林老师两秒，微微一笑，后退半步靠在了通道拐角的书架边——人没走。你背过身去，用后背挡住抽屉那一格，开始动手。', { left: null, right: null });

  label('c2_cab_inv_start');
  N.push({
    type: 'investigate', id: 'c2_inv_cab', placeLabel: '老樟木卡片柜正面', freeMove: false,
    obj: '找准第 12 排、第 3 列、第 7 格抽屉，查明卡死原因', brief: '卡片柜从右往左还是从左往右编号？抽屉为什么纹丝不动？点选细节查看',
    cam: RC('图书馆', [0, 1.48, -10.15], [0, 1.32, -11.1], 42),
    spots: [
      {
        id: 'sp_grid_loc', at: A('图书馆', -0.4, -10.2), y: 1.3, label: '抽屉编号铭牌', title: '卡片柜的行列编号规则', art: 'card',
        pins: [
          { x: 22, y: 31, label: '柜侧铜铭牌：排自左起', text: '柜子左侧贴着一块氧化发暗的黄铜铭牌，上面刻着：「目录排号 · 自左向右顺编，每排四列抽屉；列号自左向右一、二、三、四」。原来「排」是竖列组、「列」是组内小列！' },
          { x: 42, y: 52, label: '找到第 12 排第 3 列', text: '按铭牌规则定位过去：第 12 排竖组（最右侧一组）的第 3 列抽屉、正数第 7 格——就在柜子中上偏右的那一格！你凑近一看，这一格黄铜拉手框上的灰尘比旁边几格少得多：最近有人摸过它。', flag: 'located_12_3_drawer' }
        ]
      },
      {
        id: 'sp_lock_jam', at: A('图书馆', 0.55, -10.2), y: 1.3, label: '卡死的第 7 格', title: '第 7 格抽屉的卡槽', art: 'card',
        pins: [
          { x: 46, y: 59, label: '缺口与锈死的滑轨', text: '抽屉正面的铜拉手不见了，只留下两个螺孔——林老师提前卸走的那个拉手正是装在这儿的！锁孔周围塞满了暗红色的铁锈，而抽屉下沿有一道新鲜的撬棍划痕：有人在今天傍晚也试图撬开过这一格，没撬成。', flag: 'drawer_pried_fresh' },
          { x: 55, y: 64, label: '装上铜拉手借力', text: '你从兜里取出林老师给你的铜拉手，对准那两个螺孔拧紧了自带的蝶形螺母。拉手稳稳装回了抽屉面板上——现在可以用巧劲拉它了。', flag: 'pull_installed' }
        ]
      }
    ]
  });

  narr('你把掌心贴在微凉的铜拉手上，稳了稳呼吸。老木头发出的干涩摩擦声里，藏着七十多年的秘密。');
  N.push({ type: 'ak', id: 'c2_ak_drawer', factory: 'ch2_drawer', onPass: 'c2_drawer_ok', onFail: 'c2_drawer_noisy' });

  label('c2_drawer_ok');
  narr('「咔……咯吱——」第三下巧劲送出去，老抽屉的滑轨像突然松了绑，顺着你的力道平平稳稳地滑了出来，一声多余的噪音都没发。');
  set({ vars: { open: 1, trust: 1 }, flags: { drawer_clean_open: true } });
  jump('c2_drawer_contents');

  label('c2_drawer_noisy');
  narr('最后一下你力道使猛了，老木抽屉「哐当」一声重重撞在止挡上，扬起一大片呛人的灰尘！');
  say('lin', '（林老师赶紧竖起食指「嘘——」，紧张地回头看通道口）小祖宗，轻点！……行了行了，开了就是好事，快看看里面是什么。', { left: 'lin', mood: 'worry' });
  set({ vars: { shadow: 1 } });

  label('c2_drawer_contents');
  N.push({
    type: 'investigate', id: 'c2_inv_drawer_contents', placeLabel: '第 12-3-7 格抽屉内', freeMove: false,
    obj: '清点抽屉里的档案残件：分类卡、登记副页与墨下压痕',
    brief: '逐件拍照取证，注意副页右下方那团被人用浓墨涂死的备注栏',
    cam: RC('图书馆', [0.2, 1.4, -10.05], [0.1, 1.0, -10.85], 40),
    spots: [
      {
        id: 'sp_card12', at: A('图书馆', -0.35, -10.3), y: 1.25, label: '12-3-7 分类目录卡', title: '一张没有被编目的公务副卡', art: 'card',
        pins: [
          { x: 50, y: 30, label: '档号与题名', clue: 'c_card_index', text: '卡上印着：「档号：建字·肆柒·12-3-7」「题名：十二月十七日夜调煤炭十二吨、图书二十箱事（副卷）」。不是借书目录，是一份被藏进目录柜里当索引的档案卡！' },
          { x: 54, y: 51, label: '归档位置与铅笔字', text: '「归档位置：礼堂钟阁东夹壁 · 铁函内」。下面一行极小的铅笔字：「若正卷有污，以此函为证。」——正卷被别人动过手脚、改得面目全非，所以真正干净的记录留在了铁函的副卷里！' }
        ]
      },
      {
        id: 'sp_ledger_page', at: A('图书馆', 0.3, -10.3), y: 1.25, label: '物资登记副页', title: '1949年12月17日物资登记副页', art: 'ledger',
        pins: [
          { x: 46, y: 52, label: '事由栏「失窃」二字', clue: 'c_ledger_sub', text: '调出：无烟煤十二吨、旧版图书贰拾箱。事由栏端端正正印着两个字：「失窃」。可旁边「十二吨」「贰拾箱」写得清清楚楚——小偷半夜偷煤偷书，还会替失主把吨数和箱数点清楚再拿走？' },
          { x: 15, y: 52, label: '经手人签名：韩老实', text: '「韩老实」三个字写得极慢极重，最后一竖硬生生划破了纸背，留下一道深深的裂口。写下这个名字的人当时心里憋着多大的委屈和不甘，全在这道口子上了。' },
          { x: 71, y: 38, label: '浓墨涂抹下的铅笔拓痕', clue: 'c_pen_press', text: '备注栏被毛笔蘸浓墨狠狠涂了三道，黑得发亮。你侧过身子让台灯的光贴着纸面斜斜扫过去，又抽出书包里的薄草稿纸覆在上面，用铅笔侧锋轻轻擦拭——涂墨底下的笔压凹痕一点点显了形：「非盗。奉校务维持会口谕，连夜转入礼堂钟阁夹壁封存，免遭外人查封哄抢。韩老实身代其责。」' }
        ]
      }
    ]
  });

  set({ vars: { conviction: 4 }, flags: { got_ledger_and_press: true } }, '墨下压痕复原成功：韩老实是替人顶罪护书！');
  N.push({ type: 'cg', id: 'c2_cg_archive', cg: 'cg_ch2_archive', text: '侧光下，浓墨遮不住的笔压一道道浮出纸面：「非盗……韩老实身代其责」。原来「失窃」从来不是真相，而是有人替七十七年后的清白预先交出的底稿。' });

  goIf({ flag: 'ch2_shen_support' }, 'c2_react_shen', 'c2_react_solo', 'c2_if_react_shen');
  label('c2_react_shen');
  say('shen', '「韩老实身代其责」……他爸不是小偷！那纸上的每一个字都在替韩大爷喊冤，只是被人用墨涂死了！', { left: 'shen', mood: 'shock' });
  jump('c2_ded_intro');

  label('c2_react_solo');
  inner('韩老实不是小偷。那涂黑的三道浓墨底下，每一个字的笔压都在替这个五十年代的老校工喊冤——他替谁扛了这份罪？');

  label('c2_ded_intro');
  narr('你把铜校徽、分类卡和那张写满压痕的副页并排摆在阅览桌上。一条条看似不相干的线头，正在你面前慢慢拧成一股绳。');
  N.push({
    type: 'deduce', id: 'c2_deduce_1',
    title: '把「12·3·7」与「1949 失窃案」连成一条证据链',
    brief: '依次点选两张线索卡，再点「用红线串联」。提示：想一想数字对应哪里、明面记录和压痕分别说了什么、东西最后藏在哪。（共 3 条关键推论）',
    pool: ['c_badge49', 'c_card_index', 'c_ledger_sub', 'c_pen_press', 'c_news_1949', 'c_scuff'],
    need: 3,
    pairs: [
      { a: 'c_badge49', b: 'c_card_index', t: '校徽背面的暗号就是档案索引号', text: '铜校徽背面的「12·3·7」与目录卡的档号完全吻合——写信人林知远早就把找到副卷的门路铸进了这枚随身校徽里。', hint: '都有「12、3、7」这三个数字的两张东西' },
      { a: 'c_ledger_sub', b: 'c_pen_press', t: '「失窃」是假案，韩老实是顶罪护书', text: '明面登记写「失窃」，涂墨下的压痕却写明「非盗，转入钟阁夹壁封存，韩老实身代其责」。韩老实是替转移图书煤料的人扛下了罪名。', hint: '一张明面记录，一份涂黑下显露出的真话', clue: 'c_ded_truth' },
      { a: 'c_news_1949', b: 'c_card_index', t: '翻案铁证在钟阁东夹壁的铁函里', text: '照片证明 1949 年 12 月学生们正在雪夜「抢运图书」而非遭遇盗贼；分类卡则指明了真正记录这批物资去向的副卷，存放在「礼堂钟阁东夹壁 · 铁函内」。', hint: '一张证明当天运书真相的照片，一张标明存放地点的卡片' }
    ],
    fx: { vars: { conviction: 4, trust: 2 }, flags: { deduced_card_truth: true }, note: { char: 'me', text: '用红线串起了证据链：12·3·7 是副卷索引；韩老实奉口谕护书顶罪；真正的清白记录封存在钟阁东夹壁的铁函内。' } }
  });

  // 图书馆公告夹与门房登记簿
  N.push({
    type: 'investigate', id: 'c2_inv_lib_public', placeLabel: '逸夫图书馆 · 阅览公告夹与门房', freeMove: true,
    obj: '临走前再查两处公开资料：公告夹里的合作文件与门房出入登记簿',
    brief: '在林老师锁门前，顺道核对两份公开摆放的文件——有些东西就摆在明面上，却没人细看',
    spots: [
      {
        id: 'sp_contract', at: A('图书馆', 2.5, -5.5), y: 1.3, label: '阅览公告夹·烫金意向书', sub: '惟庸文创', title: '校史档案专业托管合作意向书', art: 'contract',
        pins: [
          { x: 46, y: 44, label: '五十年托管期限', clue: 'c_gu_contract', text: '第三条第 4 款写得清清楚楚：1949—1965 年间的原始财务账册、基建文书及未刊信函，移交乙方指定机构「代为保管、修复及数字化」，托管期五十年。五十年——足够让所有记得真相的人都老死，足够让所有存根失去核对的人证！' },
          { x: 52, y: 62, label: '“未刊信函”四个字', text: '这四个字像针一样扎进你眼睛里。你内袋里那封牛皮纸信，正是一封 1949 年的「未刊信函」！按这份意向书，你手里这封信一旦上交学校，紧接着就会被移交给顾惟庸指定的机构——五十年都别想再见天日！', flag: 'realized_letter_in_contract' }
        ]
      },
      {
        id: 'sp_lib_log', at: A('图书馆', 0, 9.5), y: 1.2, label: '门房夜间出入登记簿', sub: '蓝色硬壳本', title: '图书馆夜间出入登记簿', art: 'ledger',
        pins: [
          { x: 20, y: 32, label: '昨晚（8月30日）的记录', clue: 'c_zhou_visit', text: '昨晚那一页第三行：时间 21:40 进 / 22:26 出；姓名：周叙白；事由：整理校史展陈借展清单。值班员备注栏里还有一行小字：「与小顾先生（文创公司来人）一同离馆」。' },
          { x: 44, y: 52, label: '时间对不上！', text: '21:40 进馆、22:26 离馆。而今天早上周叙白亲口对你说，他昨晚「一整晚都在学生会办公室核对奖学金名单」！出入登记簿上的签名和时间，跟他的说辞正面撞在了一起——他在撒谎。', flag: 'verified_zhou_time_lie' }
        ]
      }
    ]
  });

  // 周叙白到场施压：先让他走到书架通道口
  stage({
    playerAt: A('图书馆', -1.8, 0.2, 0), playerProp: 'none',
    walk: { zhou: A('图书馆', -1.8, -1.2) }, walkSpeed: { zhou: 1.9 }, waitWalk: true,
    cam: RC('图书馆', [-2.6, 1.7, 6.2], [-1.5, 1.35, -0.5], 50)
  });
  goIf({ flag: 'ch2_shen_support' }, 'c2_zhou_conf_with_shen', 'c2_zhou_conf_no_shen', 'c2_if_zhou_conf_shen');

  label('c2_zhou_conf_with_shen');
  stage({
    cast: [
      { id: 'zhou', at: A('图书馆', -1.8, -1.2, Math.PI), gesture: 'hold', hold: 'none' },
      { id: 'shen', at: A('图书馆', -2.8, -0.8, 0), faceTo: 'zhou', gesture: 'cross', hold: 'notebook' }
    ],
    cam: { type: 'ots', a: 'zhou', b: 'me', side: 1, fov: 40 }
  });
  jump('c2_zhou_conf_talk');

  label('c2_zhou_conf_no_shen');
  stage({
    cast: [{ id: 'zhou', at: A('图书馆', -1.8, -1.2, Math.PI), gesture: 'hold', hold: 'none' }],
    cam: { type: 'ots', a: 'zhou', b: 'me', side: 1, fov: 40 }
  });

  label('c2_zhou_conf_talk');
  say('zhou', '这么晚了还在翻目录？我还以为你只是在阅览室看会儿小说。', { left: 'zhou', mood: 'smile' });
  narr('周叙白不知什么时候站到了你身后的书架过道口，脸上挂着一贯温和的笑容。可当他看清你手里抄录的分类号时，那笑容慢慢淡了下去，像水面的油花散开之后露出底下的深色水。', { left: 'zhou', mood: 'serious', shot: { type: 'cu', a: 'zhou', fov: 36 } });
  say('zhou', '「关于十二月十七日夜调煤……」你从哪儿翻出这个号的？（他伸出手，声音依然很轻，像在哄一个不懂事的孩子）把抄来的东西给我吧。这属于未解密校史档案，私自外传，方校长知道了会开除你的。', { left: 'zhou', mood: 'polite', gesture: 'reach' });
  say('zhou', '我答应你，不计较你今晚乱翻库房的账。你是转学生，高二是很关键的一年，别为了几张发黄的废纸，把自己的前途搭进去。', { mood: 'polite' });
  set({ flags: { zhou_confronted_lib: true } });

  choice('周叙白的手停在半空，等你把东西交过去。你怎么接这句话？', [
    { text: '摊开昨夜出入登记簿问他：「你昨晚 21:40 进馆 22:26 出去，怎么说你整晚在学生会？」', tag: '证据在手 · 正面质询', need: { clues: ['c_zhou_visit'] }, needText: '持有线索「夜访登记簿」', fx: { vars: { open: 3, conviction: 2 }, flags: { confronted_zhou_with_log: true } }, to: 'c2_zhou_log' },
    { text: '拿烫金意向书问他：「五十年托管期——五十年以后谁还记得这封没刊出的信？」', tag: '切中要害 · 动摇对方', need: { clues: ['c_gu_contract'] }, needText: '持有线索「档案托管意向书」', fx: { vars: { conviction: 4 }, flags: { confronted_zhou_with_contract: true } }, to: 'c2_zhou_contract' },
    { text: '把抄录的纸页收拢进课本：「只是几张废表格，我拿回去练字折纸用。」（先不打草惊蛇）', tag: '藏锋 · 留余地', fx: { vars: { shadow: 2 } }, to: 'c2_zhou_deflect' }
  ], { id: 'c2_choice_zhou_confront' });

  label('c2_zhou_log');
  narr('你没有退，反而把蓝皮出入登记簿翻开到那一页，连带着今早他对你说过的那句话一起摊开在了借阅台上。', { shot: { type: 'two', a: 'me', b: 'zhou', side: 1, fov: 42 } });
  say('me', '21:40 进，22:26 出，值班员备注你跟小顾先生一起离馆。而你早上跟我说，你昨晚一整晚在学生会核对奖学金名单。周学长，你昨晚到底在替谁整理清单？', { left: 'zhou' });
  narr('周叙白低头看着那行签名，整整十秒钟没有说话。阅览室的挂钟「嗒、嗒」走了十下。他再抬眼时，眼睛里那层春风化雨的热络彻底收干净了。', { shot: { type: 'cu', a: 'zhou', fov: 33 } });
  say('zhou', '……对，我昨晚是去了图书馆，21:40 进去的。至于跟我一起离馆的「小顾先生」——那是顾惟庸的侄子。你连这个都查到了，我也没必要再跟你绕弯子。', { left: 'zhou', mood: 'dark' });
  say('zhou', '我告诉你我为什么去。因为昨晚从书库搬出去的那两箱子里装的是什么，只有我和顾叔心里清楚。我要是不去签字盯着，他们半夜拉走的是真账还是假账，我连拦的机会都没有！', { left: 'zhou', mood: 'serious' });
  set({ vars: { bond_zhou: -2, shadow: 2 }, flags: { zhou_admitted_lib_lie: true, zhou_claims_trying_to_save: true }, note: { char: 'zhou', text: '被你拿登记簿戳穿后，周叙白承认昨晚 21:40 确实去了图书馆，与他早上「整晚在学生会」的说辞冲突。他辩解说自己是去「盯着他们拉走的是什么」，只有他在场才有机会拦。' } });
  say('zhou', '言尽于此。离钟阁远一点。今晚上，谁让你去钟阁，你就当那个人是害你。', { left: 'zhou', mood: 'serious' });
  jump('c2_after_zhou_confront');

  label('c2_zhou_contract');
  narr('你把那份烫金意向书翻到第三条第 4 款，手指点在「托管期五十年」那一行字上，推到了他面前。', { shot: { type: 'two', a: 'me', b: 'zhou', side: -1, fov: 42 } });
  say('me', '一九四九到一九六五年的原始账册和未刊信函，一拿走就是五十年。五十年之后，写这封信的人早成灰了，守门的人也没了，「保管」和「销毁」还有什么区别？学长，你也是学生，你把学校最老的一封信送给外人锁五十年，你就真觉得这只是在搞校史馆升级？', { left: 'zhou' });
  narr('周叙白的睫毛颤了一下。他盯着那份意向书，喉结上下动了一下——那不是一个撒谎被拆穿的人的反应，那是一个人心里某个早就裂开的口子被人突然碰了一下的反应。', { shot: { type: 'mcu', a: 'zhou', side: 1 } });
  say('zhou', '……你们以为我没跟他们争过这一条？我拦了三个月，连我最不喜欢的应酬局都陪着笑脸去了，结果呢？（他的声音第一次有点哑，随即又硬生生稳住了）结果校长办公会上，一票之差。钱已经到了位，体育馆的地板和实验室的仪器全指着这笔钱。', { left: 'zhou', mood: 'worry' });
  say('zhou', '我只是一个高三的学生干部。我能做的，就是替他们把经手的单子一笔笔记下来，将来真出了事，总得有个人知道哪天夜里少了什么。', { left: 'zhou', mood: 'serious' });
  set({ vars: { conviction: 2 }, flags: { zhou_cracked_emotion: true, zhou_records_ledgers: true }, note: { char: 'zhou', text: '被你用五十年托管期追问时，周叙白情绪第一次出现裂缝。他透露校长办公会以一票之差通过了赞助，他自称在暗中记录每一笔经手的借调单。' } });
  say('zhou', '你要是真想弄明白铁函的事，我告诉你一句实话：钟阁东夹壁的门，钥匙早就不在总务处了。侧门那把巡更锁的密码，老韩头工具牌背面刻着提示。他今晚会去西廊。……信不信由你。', { left: 'zhou', mood: 'normal' });
  set({ flags: { zhou_hinted_han_plaque: true } });
  jump('c2_after_zhou_confront');

  label('c2_zhou_deflect');
  say('me', '学长你想多啦，就是几张破纸，看上面字写得好看，拿回去练字折纸船不行吗？', { sp: 'me', left: 'zhou', mood: 'smile' });
  narr('周叙白盯着你看了两秒，忽然笑了——那笑意又回到了他脸上，像刚才那点阴沉从来没出现过。', { left: 'zhou', mood: 'smile' });
  say('zhou', '行，练字好。你的字要练好了，以后班会出黑板报我第一个推荐你。', { left: 'zhou', mood: 'smile' });
  narr('他直起身，临走前很自然地拍了拍你的肩膀，手心有点凉。', { shot: { type: 'mcu', a: 'zhou', side: -1 } });
  say('zhou', '对了，老礼堂西廊那边今晚下水道返水，黑灯瞎火的。早点回宿舍休息，别往那边凑热闹。', { left: 'zhou', mood: 'polite' });
  inner('他让我别去老礼堂西廊——可他怎么知道我今晚正打算去西廊？');

  label('c2_after_zhou_confront');
  say('lin', '（墙上的闭馆预备铃响了，林老师走过来把卡片柜的抽屉推回原位）九点半了，清馆！我今天晚上什么都没看见，你们手里拿了什么我也没看见。快走，从东门走，正门这会儿围了惟庸文创送货的人。', { left: 'lin', mood: 'worry', right: null });

  // ==================== Act 3 22:00 老礼堂西侧廊 · 熟人揭晓 ====================
  N.push({
    type: 'scene', id: 'c2_alley_meet', era: 2026, eraLabel: '2026年8月31日 · 22:00', month: 8, day: 31,
    clock: '22:00', weather: 'rain', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 48.6, z: -7.5, yaw: -Math.PI / 2 }, playerProp: 'flashlight',
    cast: [],
    obj: '二十二点整，在老礼堂西侧廊见「一个熟人」',
    cam: { pos: [44.6, 2.2, -3.8], look: [50.6, 1.4, -11.5], fov: 48 },
    subtitle: '22:00 · 老礼堂西侧廊 · 雨又下大了'
  });

  narr('夜里十点，雷雨卷土重来。雨点砸在西侧廊长长的水泥地上，溅起一层白茫茫的水雾。你站在礼堂西门外台阶下的廊沿里，头顶那盏老式路灯忽然「滋滋」闪了两下，灭了。');
  inner('灯灭得太巧了——像是有人拉了这一片的电闸。');

  goIf({ flag: 'ch2_told_zhou' }, 'c2_alley_zhou_scene', 'c2_alley_check_shen', 'c2_if_alley_1');
  label('c2_alley_check_shen');
  goIf({ flag: 'ch2_shen_support' }, 'c2_alley_shen_scene', 'c2_alley_solo_scene', 'c2_if_alley_2');

  label('c2_alley_zhou_scene');
  stage({ cast: [{ id: 'zhou', at: { x: 47.2, z: -5.0, yaw: 0.8 }, gesture: 'hold', hold: 'none' }, { id: 'liu', at: { x: 45.6, z: -4.2, yaw: 0.5 }, gesture: 'cross', hold: 'none' }], cam: { pos: [44.0, 1.7, -9.5], look: [47.4, 1.4, -4.8], fov: 46 } });
  narr('一把黑伞从巷口慢慢移了过来，伞沿抬起，露出周叙白清秀却紧绷的脸。他身后还跟着被拉来壮胆的大刘——大刘提着根塑料棍子，一脸懵地看着两边。');
  say('zhou', '我就知道你今晚一定会来这儿。纸条是谁给你的？交出来，剩下的我替你处理。', { left: 'zhou', mood: 'serious' });
  say('liu', '{me}！你可别怨我啊，叙白哥说今晚这边有坏人盯上你了，非让我跟他一块儿来保护你……这雨下得，到底谁在哪儿呢？', { left: 'liu', right: 'zhou', mood: 'worry' });
  say('mystery', '他处理？他拿什么处理！二十岁的小崽子，翅膀还没长硬，就想着替人捂锅了！', { cam: { pos: [49.6, 1.6, -13.8], look: [51.4, 1.3, -11.5], fov: 44 } });
  narr('黑暗里亮起一团昏黄的灯笼光。韩立冬披着一件洗得发白的蓝帆布雨衣，手里提着一盏老铁皮马灯，踩着积水一步一步从礼堂侧门门廊的阴影里走了过来。他连看都没看大刘手里的棍子，径直站到了你和周叙白中间。', { shot: { pos: [48.2, 1.7, -14.5], look: [51.0, 1.35, -11.6], fov: 46 } });
  stage({ cast: [{ id: 'han', at: { x: 50.6, z: -10.2, yaw: 2.3 }, faceTo: 'zhou', gesture: 'hold', hold: 'lantern' }, { id: 'zhou', at: { x: 47.6, z: -6.4, yaw: -2.6 }, faceTo: 'han', gesture: 'idle', hold: 'none' }] });
  say('zhou', '韩……韩师傅。您大晚上的提灯笼来这儿干什么？', { left: 'zhou', mood: 'shock', right: 'han' });
  say('han', '小周，我看你长大的。你小时候掉学校的荷花池子里，是我拿长竹竿把你捞上来的。', { left: 'han', right: 'zhou', mood: 'serious' });
  say('han', '可今儿个我得把话搁这儿：这孩子是我让他来帮我抬锅炉房炉灰的。你要带他走，你跟我去总务处找老李当面说清楚——你敢不敢？', { left: 'han', mood: 'serious', gesture: 'point' });
  narr('周叙白捏着伞柄的手收紧了。雨顺着伞沿连成一道水帘，隔开了两个人的脸。良久，他往后退了一步。', { shot: { type: 'two', a: 'han', b: 'zhou', side: 1 } });
  say('zhou', '……锅炉房在东边。韩师傅，路别走岔了。', { left: 'zhou', mood: 'serious', shot: { type: 'mcu', a: 'zhou', side: 1 } });
  say('han', '路岔不岔，我心里有数。你回去替顾惟庸捎句话：他那箱东西，没那么好拉走。', { left: 'han', right: 'zhou', mood: 'normal' });
  narr('周叙白深深看了你一眼，带着一脸摸不着头脑的大刘转身走进雨里。大刘走出去老远还回头冲你眨了眨眼——他大概到现在也没搞明白发生了什么。');
  set({ flags: { han_stood_up_to_zhou: true, liu_saw_alley_confusion: true }, vars: { trust: 3 } });
  stage({ cast: [{ id: 'han', at: { x: 50.8, z: -11.2 }, faceTo: 'me', gesture: 'hold', hold: 'lantern' }], hideOthers: true, cam: { pos: [48.0, 1.65, -8.8], look: [50.8, 1.4, -11.2], fov: 42 } });
  jump('c2_alley_han_reveal');

  label('c2_alley_shen_scene');
  stage({ cast: [{ id: 'shen', at: { x: 47.2, z: -4.4, yaw: 0.8 }, gesture: 'wave', hold: 'notebook' }], cam: { pos: [44.8, 1.7, -8.5], look: [47.2, 1.35, -4.4], fov: 46 } });
  narr('西边廊柱后面传来两声极轻的咳嗽——是沈知遥。她穿着深色雨衣缩在门廊石柱的阴影里，远远朝你比了个大拇指，又指了指北边巷口。', { left: 'shen', mood: 'smile' });
  narr('顺着她指的方向看去，两束保安的手电光正在北边路口晃动——巡查队朝西廊这边过来了！沈知遥眼珠一转，猫腰溜到北边拐角后头，故意扯着嗓子喊了一声：');
  say('shen', '哎呀！谁在这儿泼水啊！同学你没事吧？保安叔叔！这边有个人骑车摔水坑里啦——快来帮帮忙！', { subtitle: '北边巷口传来沈知遥装出来的惊呼声' });
  narr('两束手电光立刻乱了方向，保安们一边喊「谁在那儿乱动自行车」一边朝北边拐角快步走去。沈知遥狡黠地冲你吐了吐舌头，缩回更暗的巷影里朝你比了个「小心」的手势——她把路口盯住了。');
  set({ vars: { bond_shen: 2, trust: 2 }, flags: { shen_distracted_patrol: true } });
  jump('c2_alley_solo_to_han');

  label('c2_alley_solo_scene');
  narr('风把雨吹成了斜的。你站在廊柱下，把衣领立起来挡住风，听着自己的心跳一下一下撞在肋骨上。纸条上那句「别在白天来，也别告诉周叙白」被潮气浸得发软，可上面的字在你脑海里一圈圈清晰起来。');

  label('c2_alley_solo_to_han');
  say('mystery', '西门台阶往下第三级，再往左挪两步。那儿屋檐宽，淋不着。', { cam: { pos: [48.4, 1.5, -8.8], look: [51.2, 1.2, -11.5], fov: 42 } });
  narr('你心头一凛，依言往左挪了两步。几乎就在同时，一盏压低了的马灯在门廊石柱后面的暗处亮了起来。提灯的人慢慢直起腰——深蓝色工作服，鬓角斑白，钥匙串在腰间碰出细碎的轻响。');
  stage({ cast: [{ id: 'han', at: { x: 50.8, z: -11.2 }, faceTo: 'me', gesture: 'hold', hold: 'lantern' }], cam: { pos: [48.0, 1.65, -8.8], look: [50.8, 1.4, -11.2], fov: 42 } });
  say('han', '纸条……是我托收废品的二姐塞你练习册里的。没吓着你吧？', { left: 'han', mood: 'worry' });

  label('c2_alley_han_reveal');
  goIf({ flag: 'noticed_shu_stroke' }, 'c2_han_shu_recognize', 'c2_han_shu_plain', 'c2_if_shu_stroke');
  label('c2_han_shu_plain');
  say('han', '我写字不好看，怕你看出来「熟」字那笔老往上挑的毛病，故意写得很正。结果还是没写利索。', { left: 'han', mood: 'normal' });
  jump('c2_han_shu_done');

  label('c2_han_shu_recognize');
  say('me', '我在纸条上看过那笔往上挑的「熟」字……当时就想着，是常年握扳手拧螺丝的手劲。韩师傅，我猜得对不对？', { sp: 'me', left: 'han' });
  say('han', '（韩立冬低头看了看自己粗糙开裂的右手，把手往裤缝上蹭了蹭，笑了）……你比我想的还细。这眼神，随林老师他们那辈人。', { left: 'han', mood: 'smile' });
  set({ vars: { bond_han: 2, trust: 2 } });

  label('c2_han_shu_done');
  narr('雨声哗哗。韩立冬把马灯挂在门柱一根锈铁钉上，从怀里摸出一块用旧手帕包着的东西，一层一层打开——是一块擦得发亮的铜工具牌和一张老感应卡。');
  say('han', '我本来想把这些东西带进棺材里的。可今天下午，我看见惟庸文创的人拿着电钻进了图书馆——他们要动手了，等不到冬至了。我老了，腿也慢了，连书库后门那道坎我都快迈不动了。', { left: 'han', mood: 'worry' });
  say('han', '所以写那张纸条试你一试。你明知道有险，还是来了。我爹那件事，等得起，但我们剩下的人等不起了。', { left: 'han', mood: 'serious' });

  N.push({
    type: 'investigate', id: 'c2_inv_brass_tag', freeMove: false, placeLabel: '老礼堂西侧廊 · 韩立冬工具铜牌',
    obj: '查看韩立冬递过来的工具牌背面', brief: '借着马灯的光，看清铜牌的正面与背面',
    spots: [
      {
        id: 'sp_tag', at: { x: 50.5, z: -11.4 }, y: 1.2, label: '第十七号工具铜牌', title: '总务处工具牌背面的刻字', art: 'plaque',
        fx: { flags: { got_patrol_card_hint: true } },
        pins: [
          { x: 50, y: 28, label: '正面编号：总务处第拾柒号', text: '黄铜材质，边缘被手指摸了几十年，已经润得像玉一样。正面是总务处工具编号，下方打着一个小小的「韩」字钢印——是韩老实在世时领工具登记用的旧牌。' },
          { x: 50, y: 58, label: '背面针刻小字：写信那天', clue: 'c_clock_code', text: '背面用钢针一笔一划刻着：「钟阁侧门旧锁巡更密码：写信那天，四个数。」写信那天——1949 年 12 月 17 日！取月和日，四个数字就是「1217」。', flag: 'know_code_1217' }
        ]
      }
    ]
  });

  set({ items: ['patrol_card'], flags: { know_code_1217: true } }, '记下了四位密码线索 · 获得临时巡更感应卡');

  say('han', '牌牌正面那串号你不必记，背面这行是死的。四个数——写信那天，十二月十七。你在心里念三遍：一二一七，一二一七。', { left: 'han', mood: 'serious' });
  say('han', '还有这张卡，是总务处备用巡更卡。进图书馆夜里的侧门禁能用——但我先把丑话说前头：卡一刷，值班室的电脑就出一条夜间巡更记录，顶多骗他们三分钟以为有保安例行检查。这三分钟一过，他们反应过来，今晚图书馆里值班的人就全往书库扑了。', { left: 'han', mood: 'serious' });

  goIf({ flag: 'told_han_badge' }, 'c2_han_trust_warm', 'c2_han_check_guarded', 'c2_if_han_trust');
  label('c2_han_check_guarded');
  goIf({ flag: 'hid_badge_from_han' }, 'c2_han_guarded_echo', 'c2_han_brief_next', 'c2_if_han_guarded');

  label('c2_han_trust_warm');
  say('han', '昨晚在库里，你没藏着掖着，把铜校徽翻给我看了。今儿个我也把压箱底的全给你——（他凑近你耳边，声音压到几乎听不见）进门之后西侧墙根有个配电箱，拉下来局部电路会断电二十来秒，保安的手电也照不远。这是我给你留的路，别人我连说都不说。', { left: 'han', mood: 'normal', gesture: 'point' });
  set({ flags: { han_trusted_with_panel: true }, vars: { bond_han: 2, trust: 2 } });
  jump('c2_han_brief_next');

  label('c2_han_guarded_echo');
  say('han', '昨晚你还防了我一手，没把校徽亮出来。防得对，哪有见第一面就把命交给别人的道理。但今晚你进了那扇书库门，先把自个儿全须全尾地带出来，比啥秘密都要紧。', { left: 'han', mood: 'worry' });

  label('c2_han_brief_next');
  say('han', '你要办的事我给你捋明白：今晚十一点半，顾惟庸雇的货车就要到图书馆东门，拉走三箱所谓的「旧纸品」。出库单就摊在特藏阅览桌上——你把它拍下来，将来他们就赖不掉「连夜转移公产」这四个字！', { left: 'han', mood: 'serious' });
  say('han', '第二样，北墙那只老卡片柜顶上的铁盒里，藏着我爹当年留的一张朱砂封条原拓。有了那张原拓，就能证明钟阁铁函里封的是学校公产，不是哪个人的赃物！', { left: 'han', mood: 'serious' });
  say('han', '拿齐这两样，从东边安全门撤出来，到钟阁侧廊来。侧门密码就是 1217——用铁函开门。韩大爷守了一辈子的清白，全看你今晚跑这一趟了。', { left: 'han', mood: 'serious', gesture: 'point' });

  say('inner', '【潜入要点】WASD 移动；按住 Z 或点「蹲行」放轻脚步并缩短守卫视线距离；Shift 奔跑声音大容易引注意；Q 或点战术小地图投掷石子把守卫引开；绕到守卫背后按 F 可悄悄制服（不必要，制服会破坏「幽灵」无伤纪录）；走到发光目标旁按 E 搜索或拉电闸。蓝色菱形是可选择的电闸，拉闸断电期间守卫视野大幅缩短！若被追近 1.3 米内会被当场抓住；第一次拉响警报还能甩开除尾随外的视线硬闯拿证物，第二次全馆警报就会封死出口！');
  choice('韩立冬把马灯留着给你照亮远处路口，问你怎么个走法。定下你潜入书库的策略：', [
    { text: '稳妥潜行：优先绕开视线，必要时顺道拉闸断电（推荐初次尝试）', tag: '稳扎稳打', fx: { flags: { stealth_style_careful: true } }, to: 'c2_pre_stealth_scene' },
    { text: '速战速决：趁保安视线交错的空档直接穿插拿东西', tag: '高风险 · 高收益', fx: { vars: { shadow: 2 }, flags: { stealth_style_bold: true } }, to: 'c2_pre_stealth_scene' }
  ], { id: 'c2_choice_stealth_plan' });

  // ==================== Act 4 23:05 图书馆夜潜大关卡 ====================
  N.push({
    type: 'scene', id: 'c2_pre_stealth_scene', era: 2026, eraLabel: '2026年8月31日 · 23:05', month: 8, day: 31, clock: '23:05', weather: 'rain', season: '夏', tint: 'cold', torch: false,
    playerAt: A('图书馆', 0, 10.5, 0), playerPose: 'idle', playerProp: 'none', cast: [],
    obj: '夜潜书库：拍下出库单、取出柜顶铁盒里的封条原拓，从东侧撤离',
    cam: RC('图书馆', [0, 2.0, 11.5], [0, 1.2, 2.0], 56),
    subtitle: '23:05 · 闭馆后的逸夫图书馆书库 · 只亮着安全出口的绿光'
  });
  narr('你用巡更卡刷开了侧门磁锁。「嘀——」的一声轻响在空荡的走廊里被无限放大。你把卡攥在掌心，贴着门后的阴影闪进了漆黑的阅览室。');
  inner('头顶只有「安全出口」四个字泛着幽幽的绿光。书架像一排排沉默的黑墙立在前方。远处，一束手电光正慢慢扫过书架之间的过道。');

  goIf({ flag: 'ch2_shen_support' }, 'c2_stealth_lib_scout', 'c2_stealth_lib_solo', 'c2_st_branch_if');

  N.push({
    type: 'stealth', id: 'c2_stealth_lib_scout',
    title: '夜潜书库（沈知遥外围耳机支援）：拿齐两份铁证后撤离',
    caughtTitle: '手电筒的光柱钉在了你脸上',
    caughtText: '「谁在那儿！别动——」巡夜人的喝问声在书架间炸开。耳机里传来沈知遥焦急的声音：「别跟他们硬跑！重来一次，或者改走备用路线都行，我都在外头！」',
    start: A('图书馆', 0, 10.5, 0), mapScale: 3.6, takedown: true, maxAlarms: 1, shenScout: true,
    covers: LIB_COVERS, objectives: LIB_OBJS(), guards: LIB_GUARDS,
    fx: { vars: { conviction: 2 } },
    ghostFx: { vars: { proofPower: 2, shadow: 2 }, flags: { ghost_lib_stealth: true } },
    onWin: 'c2_stealth_win', altNext: 'c2_stealth_alt_route'
  });

  N.push({
    type: 'stealth', id: 'c2_stealth_lib_solo',
    title: '夜潜书库（独闯）：拿齐两份铁证后撤离',
    caughtTitle: '手电筒的光柱钉在了你脸上',
    caughtText: '「谁在那儿！别动——」巡夜人的喝问声在书架间炸开。你不能被抓住——一旦进了保卫处，韩大爷就再等不到下一个七十七年了。',
    start: A('图书馆', 0, 10.5, 0), mapScale: 3.6, takedown: true, maxAlarms: 1, shenScout: false,
    covers: LIB_COVERS, objectives: LIB_OBJS(), guards: LIB_GUARDS,
    fx: { vars: { conviction: 2 } },
    ghostFx: { vars: { proofPower: 2, shadow: 2 }, flags: { ghost_lib_stealth: true } },
    onWin: 'c2_stealth_win', altNext: 'c2_stealth_alt_route'
  });

  // ---- Stealth outcomes ----
  label('c2_stealth_win');
  N.push({
    type: 'scene', id: 'c2_stealth_after_win_scene', era: 2026, eraLabel: '2026年8月31日 · 23:38', month: 8, day: 31, clock: '23:38', weather: 'rain', season: '夏', tint: 'cold', torch: false,
    playerAt: { x: -33.5, z: 64.5, yaw: -Math.PI / 2 }, playerProp: 'none', cast: [],
    obj: '带着出库单与朱砂原拓，赶往老礼堂钟阁侧廊',
    cam: { pos: [-28.0, 2.4, 69.5], look: [-34.5, 1.6, 63.5], fov: 48 },
    subtitle: '23:38 · 逸夫图书馆东侧小径 · 雨幕中成功脱身'
  });

  goIf({ clues: ['c_dispatch_order', 'c_tiehan_rubbing'] }, 'c2_win_got_all', 'c2_win_check_fallback', 'c2_win_check_if');
  label('c2_win_check_fallback');
  set({ clues: ['c_dispatch_order', 'c_tiehan_rubbing'] });

  label('c2_win_got_all');
  set({ flags: { lib_stealth_won: true }, vars: { trust: 2 } });
  goIf({ flag: 'ghost_lib_stealth' }, 'c2_win_ghost', 'c2_win_not_ghost', 'c2_if_ghost_win');
  label('c2_win_ghost');
  inner('从进书库到翻出来，没有惊动一个保安，没有触发一次警报。裤脚湿透了，可怀里的出库单照片和那张朱砂原拓，干得透透的。');
  jump('c2_win_meet_han');

  label('c2_win_not_ghost');
  inner('你靠在图书馆东外墙的排水管旁大口喘气，雨水顺着头发往下滴。身后书库里保安还在挨屋查灯，但你已经把最要命的两样东西带出来了。');

  label('c2_win_meet_han');
  N.push({
    type: 'scene', id: 'c2_win_han_scene', era: 2026, eraLabel: '2026年8月31日 · 23:44', clock: '23:44', weather: 'rain', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 48.2, z: -8.2, yaw: -1.6 }, playerProp: 'none',
    cast: [{ id: 'han', at: { x: 50.2, z: -10.8 }, faceTo: 'me', gesture: 'hold', hold: 'lantern' }],
    obj: '与韩立冬汇合，带着铁证赶往钟阁侧廊铁门',
    cam: { pos: [46.2, 1.8, -6.2], look: [50.0, 1.4, -10.6], fov: 46 },
    subtitle: '23:44 · 老礼堂西廊暗处'
  });
  say('han', '（廊柱下的暗处亮起一点马灯星火，韩立冬披着雨衣迎上来，声音抖得不成样子）出来了……真出来了。东西呢？', { left: 'han', mood: 'shock' });
  narr('你把手机拍下的出库单递给他看，又把那张薄如蝉翼的朱砂封条原拓放在他粗糙的掌心里。韩立冬借着手机屏幕的光看清了那八个字——「明心校产，己丑冬封」，还有落款「一九四九.十二.十七」。');
  say('han', '封条……这是铁函上那张封条的原拓！这半个倒钟印——跟你信封上的火漆是一个模子出来的！', { left: 'han', mood: 'worry' });
  say('han', '出库单上经办签的是周叙白的名，可你看这批复——「顾惟庸批：即从速办理，毋须再报校办」。学校办公会都不知道这事！他们这是要私自连夜运走公产！', { left: 'han', mood: 'angry', shot: { type: 'mcu', a: 'han', side: 1 } });
  say('han', '走！趁他们车还没掉头再来，咱从侧门进钟阁东夹壁！侧门锁密码是 1217，铁函外层那把密码挂锁，也是写信那天！', { left: 'han', gesture: 'point' });
  jump('c2_to_closet_scene');

  label('c2_stealth_alt_route');
  set({ clues: ['c_dispatch_order', 'c_pen_press'], flags: { lib_stealth_alt_used: true }, vars: { shadow: 2 } });
  N.push({
    type: 'scene', id: 'c2_alt_route_scene', era: 2026, eraLabel: '2026年8月31日 · 23:42', clock: '23:42', weather: 'rain', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 48.6, z: -10.4, yaw: -Math.PI / 2 }, playerProp: 'none',
    cast: [{ id: 'han', at: { x: 50.4, z: -12.6 }, faceTo: 'me', gesture: 'cross', hold: 'lantern' }],
    obj: '正面暴露了——韩立冬把你拉进侧廊后巷，另辟蹊径',
    cam: { pos: [45.5, 2.0, -9.0], look: [50.2, 1.4, -12.4], fov: 48 },
    subtitle: '23:42 · 图书馆正门方向人声嘈杂 · 你们避开了抓捕'
  });
  narr('就在你要被保安堵住的时候，图书馆北门忽然「哐当」一声被人推开了——韩立冬拎着一只大铁皮水桶走出来，故意把水泼在台阶上，扯着嗓子跟保安喊「我地漏堵了通下水！」趁着保安们回头去看的工夫，一只粗糙有力的大手从侧后方的暗处伸出来，一把将你拽离了手电光。');
  say('han', '命大！跑得快不如躲得巧。东西没拿全吧？别慌。', { left: 'han', mood: 'worry' });
  goIf({ flag: 'ch2_backup_letter' }, 'c2_alt_backup_note', 'c2_alt_no_backup', 'c2_if_alt_backup');
  label('c2_alt_backup_note');
  narr('你想起自己入学储物柜里还锁着信件照片的备份和定时邮件——就算最坏的情况发生，真相也不会跟着你一个人沉下去。你深吸一口气，稳住了手。');
  label('c2_alt_no_backup');
  say('han', '出库单……我今天早上打扫卫生时瞅见顾惟庸秘书扔在废纸篓里的底单，我偷偷描了一份抄在这儿了——字迹没他那秘书漂亮，但内容一字不差！', { left: 'han', gesture: 'hold' });
  narr('他从怀里掏出一张皱巴巴的作业纸，上面密密麻麻抄着提走时间「23:30」、三箱编号、周叙白的签名和顾惟庸那句「毋须再报校办」。');
  say('han', '铁盒里那张朱砂原拓咱们今晚拿不着了，卡片柜那边已经被他们盯死了。可铁函本身就在钟阁！开门密码 1217 你已经有了——直接上铁函！只要打开铁函，里面的东西就是铁证！', { left: 'han', mood: 'serious' });
  inner('少了一张封条原拓，待会儿跟外面的人对峙，手里的牌就薄了一分……但铁函就在眼前，已经没有退路了。');
  jump('c2_to_closet_scene');

  // ==================== Act 5 23:52 钟阁东夹壁外室：1217 开锁与聆忆 1949 ====================
  label('c2_to_closet_scene');
  N.push({
    type: 'scene', id: 'c2_closet_out_scene', era: 2026, eraLabel: '2026年8月31日 · 23:52', clock: '23:52', weather: 'rain', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 49.8, z: -10.2, yaw: -Math.PI / 2 }, playerProp: 'flashlight',
    cast: [{ id: 'han', at: { x: 50.6, z: -11.8, yaw: -2.2 }, gesture: 'point', hold: 'lantern' }],
    obj: '用密码 1217 打开钟阁西侧廊的老旧巡更锁',
    cam: { pos: [47.2, 1.8, -8.6], look: [51.4, 1.35, -11.5], fov: 44 },
    subtitle: '23:52 · 老礼堂西侧门廊 · 紧闭的老铁门'
  });

  narr('礼堂西侧最里的一道小铁门缩在门廊石柱侧后方的暗影里，门头上方的砖缝里嵌着一块巴掌大的旧铜牌，刻着「钟阁重地」。门把手上挂着一把四位数字拨盘的老铜锁，锁身已经绿得发乌。');
  say('han', '就是这道门。信上落款是十二月十七——月和日，四位数。你来拨，我的手气太臭，开了一辈子锁净开霉的。', { left: 'han', mood: 'worry' });

  label('c2_lock_1217_choice');
  choice('四位拨盘锁冰凉刺骨。你把手指搭在数字滚轮上——拨哪一组四位数？', [
    { text: '1 · 2 · 1 · 7（十二月十七日）', tag: '写信那天', to: 'c2_lock_opened' },
    { text: '1 · 2 · 0 · 3（试试 12 和 3）', tag: '另组数字', to: 'c2_lock_wrong1' },
    { text: '1 · 2 · 3 · 7（把 1237 直接拼一起）', tag: '柜格号', to: 'c2_lock_wrong2' }
  ], { id: 'c2_choice_1217' });

  label('c2_lock_wrong1');
  narr('你拧到底，铜锁舌发出一声干涩的「咔」，纹丝不动，没有弹开。');
  inner('写信那天。十二月十七，月份是 12，日子是 17……再试一次。');
  jump('c2_lock_1217_choice');

  label('c2_lock_wrong2');
  narr('锁身晃了晃，弹簧拨片空响了一声，门依然锁得死死的。');
  say('han', '哎，这锁认的是写信那天，不是柜子号！十二月……十七……', { left: 'han', mood: 'worry' });
  jump('c2_lock_1217_choice');

  label('c2_lock_opened');
  narr('「咔哒。」清脆得像一颗玻璃珠落进瓷盘。四位数字对齐的瞬间，绿锈斑斑的锁舌弹开了！');
  set({ flags: { opened_side_door_1217: true } });
  say('han', '开了……真开了！七十七年了，这锁头居然还认这个数！', { left: 'han', mood: 'shock' });
  narr('铁门轴发出一声低低的呻吟，一股比外面冷得多的穿堂风扑面而来。门后不是往上爬钟阁的旋梯，而是一条往礼堂深处斜下去的窄砖廊——钟阁东夹壁外室，就藏在礼堂后墙厚壁与舞台后台结构之间的夹角里。');

  N.push({
    type: 'scene', id: 'c2_closet_in_scene', era: 2026, eraLabel: '2026年8月31日 · 23:58', month: 8, day: 31, clock: '23:58', weather: 'overcast', season: '夏', tint: 'cold', torch: false,
    kit: 'bell_closet', kitAt: A('礼堂', 0, 9.2),
    playerAt: A('礼堂', -0.5, 10.2, 0), playerProp: 'none',
    cast: [{ id: 'han', at: A('礼堂', -2.0, 10.6), faceTo: 'me', gesture: 'hold', hold: 'lantern' }],
    obj: '检查东夹壁里的黑铁函，找出开启铁函的密码',
    cam: RC('礼堂', [0, 1.85, 11.3], [0, 1.05, 9.2], 52),
    subtitle: '23:58 · 钟阁东夹壁外室 · 藏了七十七年的铁函就在眼前'
  });

  narr('砖墙极厚，厚得外面滂沱的大雨声传进来只剩下一丝闷闷的低鸣。头顶是粗大的方木梁和通往钟阁方向的滑轮麻绳，一盏老马灯挂在木钩上，火苗被穿堂风吹得东倒西歪。');
  narr('而在外室正中两条旧枕木上，端端正正摆着一口长一米半的黝黑大铁函。黄铜包角在灯下泛着暗光，函盖上压着一道褪成暗褐色的朱砂封条——锁鼻上还扣着一把小小的四位密码挂锁。', { cam: RC('礼堂', [0.4, 1.35, 10.35], [0, 0.85, 9.25], 40) });
  say('han', '就是它……就是这个！我爹活着的时候给我比划过一个盒子，说是四四方方、一尺多长，边上镶铜箍——我记了六十年，总算亲眼见着了。', { left: 'han', mood: 'worry' });

  N.push({
    type: 'investigate', id: 'c2_inv_ironbox', freeMove: false, placeLabel: '钟阁东夹壁 · 黑铁函',
    obj: '比对铁函封条与密码挂锁，准备开启铁函',
    brief: '看看铁函上的封条印纹、密码锁铭牌和函身铜箍',
    cam: RC('礼堂', [0.4, 1.35, 10.35], [0, 0.85, 9.25], 40),
    spots: [
      {
        id: 'sp_ironbox', at: A('礼堂', 0, 9.2), y: 1.1, label: '铁函密码锁与封条', title: '钟阁东夹壁铁函 · 外观细节', art: 'rubbing',
        pins: [
          { x: 44, y: 32, label: '倒钟纹与火漆印严丝合缝', text: '封条右下角的倒钟纹印记，和你牛皮纸信封封口那半枚火漆残印比在一起，弧度、钟摆、外圈的麻点完全一样——出自同一方印章！把铁函封存的人，就是写信的林知远。' },
          { x: 50, y: 70, label: '密码挂锁铭牌：「启于信日」', text: '密码挂锁正面钉着一小片铜牌，刻着四个小字：「启于信日」。信的日子就是 1949 年 12 月 17 日。和侧门老锁一样，密码还是那四个数字：1217。', flag: 'saw_ironbox_plaque' }
        ]
      }
    ]
  });

  narr('你把四位密码锁的滚轮转到「1 · 2 · 1 · 7」，手指扣住锁环往上一提——');
  shot({ cam: RC('礼堂', [-1.4, 1.3, 10.5], [0, 0.88, 9.25], 34), dur: 1.2, text: '锁环弹开的轻响，像七十七年前一根绷紧的弦，终于在此刻松了下来。' });
  narr('几乎就在铁函盖子和锁环弹开的那一刹那，你内袋里的铜校徽猛地一震——紧接着一股滚烫的温度顺着布料灼进你的皮肤！');
  narr('「嗡————」头顶那根废弃多年的吊钟粗麻绳自己轻轻摆动起来，灯光眨眼暗了下去。你低头看去，铁函开启的缝隙里没有纸页，而是一片漫天飞舞的白。');

  N.push({ type: 'cg', id: 'c2_cg_clock', cg: 'cg_ch2_clock', text: '风雪扑面而来。礼堂的砖墙与座椅在风雪中褪成了土墙和木板，耳边有人用清亮的嗓音喊「绳子勒紧些！最后一箱了！」——当铜钟的余音重新响起时，你已经不在 2026 年了。' });

  // ==================== Act 6 聆忆 1949：借身雪夜，跨时空因果抉择 ====================
  N.push({
    type: 'scene', id: 'c2_echo_1949_scene', era: 1949, eraLabel: '民国三十八年 · 1949年12月17日 23:50', month: 12, day: 17,
    clock: '23:50', weather: 'snow', season: '冬', tint: 'era49',
    kit: 'era49_courtyard', kitAt: { x: 45.5, z: -8.5 },
    playerAt: { x: 48.2, z: -6.8, yaw: 0.3 }, playerPose: 'idle', playerProp: 'none',
    cast: [
      { id: 'linzy', at: { x: 47.8, z: -9.6, yaw: 0.2 }, faceTo: 'shenlan', gesture: 'hold', hold: 'letter' },
      { id: 'shenlan', at: { x: 46.2, z: -7.4, yaw: -1.2 }, faceTo: 'linzy', gesture: 'hold', hold: 'papers' },
      { id: 'stu49a', at: { x: 44.4, z: -9.5, yaw: 0.8 }, gesture: 'hold', hold: 'lantern' },
      { id: 'stu49b', at: { x: 48.6, z: -12.8, yaw: -1.6 }, gesture: 'hold', hold: 'none' }
    ],
    obj: '【1949 聆忆】弄清楚身边的青年是谁，听他们说了什么',
    cam: { pos: [40.5, 2.6, -3.6], look: [47.2, 1.4, -9.4], fov: 52 },
    subtitle: '1949年12月17日 23:50 · 老礼堂西侧门外 · 大雪'
  });

  inner('冷。刺骨的冷顺着脚底板往上钻。雪花落在手背上立刻化成水，鼻尖冻得发疼，嘴里呼出的白气一团接一团——这不是幻觉，这是真正的、七十七年前沈阳冬夜的风雪！');
  inner('我低头看自己的手：没有手机，没有袖口的红漆印，而是一双骨节粗大、冻得通红、袖口打着补丁的学生的手……我借着那天夜里站在这儿的某个人的身子，回来了。');
  say('shenlan', '林老师！沈大爷把最后一车煤送进夹壁了！现在外头就剩这几张纸——校务维持会的吉普车已经进北门了，再有五分钟就到咱们礼堂后墙！', { cam: { type: 'mcu', a: 'shenlan', fov: 38 } });
  narr('被你叫做「林知远」的青年穿着一身洗得发灰的旧长衫，鼻梁上架着圆框眼镜，左镜片裂了一道纹。他胸前别着一枚崭新的黄铜校徽——五角星压着一本翻开的书，跟你在铁函外室里捡到的那枚一模一样。', { shot: { type: 'mcu', a: 'linzy', side: 1, fov: 38 } });
  say('linzy', '快。把麻绳递给我……不对，先别抬箱子，书已经进夹壁二十箱了。剩下的是这两样——', { cam: { type: 'two', a: 'linzy', b: 'shenlan', side: 1 } });
  narr('林知远转过身，用身体替怀里两样东西挡住风雪：左手是一个蓝布面包得方方正正的大厚账本，右手是一只牛皮纸信封——信封上的题字已经写好了，正是「致七十七年后推开这扇门的同学」！', { shot: { type: 'cu', a: 'linzy', fov: 34 } });

  say('shenlan', '林老师，铁函的内衬只能垫下一样厚的！煤车进夹壁暗道的口子太窄，铁函又大又沉，最后这趟只能抬铁函进去。账本和信，总得有一个拿油纸裹了塞进棉袄里往外带！', { shot: { type: 'mcu', a: 'shenlan', side: -1, fov: 38 } });
  say('linzy', '我就是在愁这个！', { gesture: 'shake' });
  say('linzy', '铁函封进夹壁，要熬过外头这轮查封，少说几年，多则几十年才能见天日。可夹壁潮气重，账页要是烂在里头，就剩下一屋子死无对证的嘴了！可要是账本缝在人身上带出去……外头满街都在搜书搜纸，抓住缝在棉袄里的私账，那可是要出人命的！', { shot: { type: 'two', a: 'linzy', b: 'shenlan', side: 1 } });

  say('stu49b', '林先生！西墙外头吉普车停下了，有人打着手电往咱这院门照呢！', { cam: { type: 'wide', at: { x: 48.6, z: -12.8 }, offset: [-7, 3.2, 7], fov: 52 } });
  say('linzy', '（风雪里，他额角的青筋跳了起来，握信封的手指冻得连纸都捏不紧。他忽然一低头，看见你胸前——借身前你明明没有的东西——那里正闪着一点铜金色的微光）', { cam: { type: 'mcu', a: 'linzy', fov: 38 } });
  narr('他胸前大衣襟里那枚铜校徽，正隔着布料透出微弱的光。两枚校徽隔着七十七年的风雪遥遥一震——他像突然感觉到了什么，猛地抬起头看向你这个「面生得很的同学」。');
  say('linzy', '同学……你是哪个班的？奇怪，我刚才怎么好像……听见了一个很远很远的年头在响。（他把左手蓝布面的账册和右手的信封一起递到你面前，声音压得很低、很急）没时间了。替我拿个主意——账本和信，哪个封进铁函里藏到后世，哪个缝进棉衣托人带出去？', { cam: { type: 'ots', a: 'linzy', b: 'me', side: 1, fov: 38 } });

  inner('他说要藏到「后世」——他不知道站在他面前替他想主意的人，就是从铁函被打开的那一刹那回到这里来的我。他的选择不是我替他预言未来，而是我把他当年做过的选择，再亲口告诉他一次！');

  N.push({
    type: 'choice', id: 'c2_anchor_choice', prompt: '【跨时空因果锚点】你此刻在 1949 年的选择，将直接改变 2026 年铁函开启时的真实物证与人物记忆！',
    opts: [
      { text: '「把互助账册正本封进铁函！最硬的账页放进最防潮的铁函，信由我想法子带出去！」', tag: '锚点 A · 铁函存账', fx: { vars: { conviction: 4 }, flags: { ch2_anchor_account: true } }, to: 'c2_anchor_path_a' },
      { text: '「把写给未来的信原封封进铁函！最完整的信等后世的人，账册正本让沈兰姐缝进棉衣带走！」', tag: '锚点 B · 铁函存信', fx: { vars: { open: 3 }, flags: { ch2_anchor_letter: true } }, to: 'c2_anchor_path_b' }
    ]
  });

  // ---- Anchor A ----
  label('c2_anchor_path_a');
  say('linzy', '对……账是死的理，埋进地下也烂不掉理。信纸薄，缝在人身上反而更容易带出去！', { cam: { type: 'mcu', a: 'linzy', side: 1 } });
  say('linzy', '同学，劳你跟我搭把手——把这最后一箱压住暗道口子的枕木挪开，咱们好把铁函先落进东夹壁口！数着雪歇这口气，使劲！', { gesture: 'point', shot: { type: 'two', a: 'linzy', b: 'me', side: -1 } });

  N.push({ type: 'ak', id: 'c2_ak_carry_a', factory: 'ch2_carry', onPass: 'c2_carry_a_ok', onFail: 'c2_carry_a_hard' });

  label('c2_carry_a_ok');
  narr('你借来的这具身子比他想象的还有劲。咬着牙踩稳冰上每一个雪窝，跟在林知远身旁把压门枕木一把推开——通道露了出来，里面传来接应的低吼。');
  say('shenlan', '好样的！你这手劲比咱们班练体育的还稳！', { cam: { type: 'mcu', a: 'shenlan', fov: 38 } });
  set({ flags: { echo_carry_clean: true }, vars: { conviction: 2 } });
  jump('c2_seal_a');

  label('c2_carry_a_hard');
  narr('脚底在冰壳上猛地一滑，箱子重重往一边歪去！林知远闷哼一声用肩膀扛住了箱角，沈兰赶忙扔下纸摞扑过来用背顶住，三个人连滚带爬总算把枕木推开了。');
  say('linzy', '没事……没事！箱子没散，书没事就好！快，把铁函抬过来！', { cam: { type: 'mcu', a: 'linzy', fov: 38 } });
  jump('c2_seal_a');

  label('c2_seal_a');
  stage({
    playerAt: { x: 47.8, z: -7.8, yaw: 0.3 }, playerProp: 'none',
    cast: [{ id: 'linzy', at: { x: 48.0, z: -9.2 }, faceTo: 'me', gesture: 'hold', hold: 'book' }, { id: 'shenlan', at: { x: 45.6, z: -8.6 }, faceTo: 'linzy', hold: 'papers' }],
    cam: { pos: [45.2, 1.6, -6.2], look: [48.0, 1.1, -8.8], fov: 40 }
  });
  narr('铁函在雪地木架上打开了盖。林知远解开蓝布包袱皮，露出里面厚厚的毛边纸账册——封面上写着《建校互助募集与图书转运收支实录》。他把铁函里垫着的一层干油纸铺平，双手捧着那本账册，郑重地放了进去。');
  narr('你在旁边看着，忍不住伸出手，帮他把被风雪吹卷的账页边角一点点压平整、往铁函正中间推稳。');
  shot({ cam: { pos: [46.8, 1.3, -7.4], look: [48.0, 0.95, -9.0], fov: 34 }, dur: 1.8, text: '你的指尖按在账册封皮上时——左下角被你指甲轻轻掐出了一道极浅的半月形印子。' });
  say('linzy', '倒钟为记，明心作证。后世的同学，剩下那张信纸我抄一份收进防潮袋，让你替我贴身带出去……拜托了。', { cam: { type: 'mcu', a: 'linzy', fov: 36 } });
  set({ flags: { sealed_account_in_1949: true }, note: { char: 'linzy', text: '【聆忆锚点 A】在 1949 年雪夜，是你替林知远出主意把互助账册正本压进铁函，并亲手把账页边角推平——账页左下角留下了你指甲掐出的半月形压痕。' } });
  jump('c2_echo_pullback');

  // ---- Anchor B ----
  label('c2_anchor_path_b');
  say('shenlan', '对啊！信写的就是给后世的人看的！铁函在夹壁里能躲过查封，正该让这封信封进最严实的地方等他们！账本缝我衣裳里——我从小跟我娘纳鞋底缝被面，一针一线错不了！', { cam: { type: 'mcu', a: 'shenlan', fov: 38 } });
  say('linzy', '沈兰，出了这道门往泵房后墙走，老韩在前头赶煤车接应你！这份信……同学，你替我抹平封好，装进铁函。', { cam: { type: 'mcu', a: 'linzy', side: -1, fov: 38 } });

  N.push({ type: 'ak', id: 'c2_ak_carry_b', factory: 'ch2_carry', onPass: 'c2_carry_b_ok', onFail: 'c2_carry_b_hard' });

  label('c2_carry_b_ok');
  narr('你踩着雪窝把垫铁函的木架推稳，沈兰就在旁边借着灯笼光飞针走线——蓝布棉袄的内里被她拆开一道缝，油纸包好的账册塞进去，密密麻麻的针脚眨眼就把它封得严严实实。');
  say('shenlan', '好了！神仙来搜也摸不着！', { cam: { type: 'mcu', a: 'shenlan', fov: 36 } });
  set({ flags: { echo_carry_clean: true } });
  jump('c2_seal_b');

  label('c2_carry_b_hard');
  narr('雪太滑，木架在你掌下晃了一下，差点碰翻马灯。沈兰眼疾手快用胳膊肘稳住灯座，眼泪被烟熏得直打转却硬是没撒手，继续低头缝衣裳。');
  say('shenlan', '别碰灯……就剩这一点灯火了。衣裳马上缝好了！', { cam: { type: 'mcu', a: 'shenlan', fov: 38 } });
  jump('c2_seal_b');

  label('c2_seal_b');
  stage({
    playerAt: { x: 47.8, z: -7.8, yaw: 0.3 }, playerProp: 'letter',
    cast: [{ id: 'linzy', at: { x: 48.0, z: -9.2 }, faceTo: 'me', gesture: 'hold', hold: 'book' }, { id: 'shenlan', at: { x: 45.6, z: -8.6 }, faceTo: 'linzy', hold: 'papers' }],
    cam: { pos: [45.2, 1.6, -6.2], look: [48.0, 1.1, -8.8], fov: 40 }
  });
  narr('林知远从长衫内袋里又取出厚厚一叠折好的信纸——比你后来在库房捡到的那封更长、更厚，上面密密麻麻列着七个名字和一大段陈述。他把这封完整的信装进一只干净的牛皮纸大信封，用火漆封了口。');
  say('linzy', '库房那只铁盒里我另放了一封短信，怕夹壁太久找不到，总得让人先知道我们在信里说了什么。而铁函里这封，写的是全部——信里那几个名字，才是将来真正敢站出来说话的人。', { cam: { type: 'mcu', a: 'linzy', fov: 36 } });
  narr('你接过那封还带着他体温的信，双手把它平平整整地放进铁函最上层的油纸夹层里。铁函盖合拢，铜锁扣死的「咔哒」声，与七十七年后你撬开它时的声音，一模一样。');
  set({ flags: { sealed_letter_in_1949: true }, note: { char: 'linzy', text: '【聆忆锚点 B】在 1949 年雪夜，是你选择让林知远把包含七位见证人全名的完整版未寄信封进铁函，而账册正本由沈兰缝进棉袄带走。' } });

  label('c2_echo_pullback');
  stage({
    cam: { pos: [41.5, 3.6, -3.2], look: [47.8, 1.2, -9.4], fov: 48 }, hold: 2.2, skippable: true,
    subtitle: '风雪声忽然拉得很远很远……像一卷老胶片被人倒着转回了片头。'
  });
  say('linzy', '……原来是你来接它啊。（穿长衫的青年抱着铁函转过身去，雪花落满他的肩膀。他最后看了你一眼，像是隔着茫茫岁月认出了你，轻轻笑了一下）', { cam: { pos: [47.4, 1.5, -7.4], look: [48.0, 1.4, -9.4], fov: 34 } });
  shot({ cam: { pos: [46.6, 1.3, -5.8], look: [48.0, 1.5, -9.2], fov: 40 }, dur: 2.0, text: '铜钟声大作。脚下的雪地忽然化成了冰冷的水门汀地面——你猛地倒退了半步，后背撞上了礼堂夹壁冰凉的砖墙。' });

  // ==================== Act 7 回到 2026：铁函开启、因果改写证物、方砚秋雨夜现身 ====================
  N.push({
    type: 'scene', id: 'c2_return_2026', era: 2026, eraLabel: '2026年9月1日 · 00:14', month: 9, day: 1,
    clock: '00:14', weather: 'overcast', season: '夏', tint: 'cold', torch: false,
    kit: 'bell_closet', kitAt: A('礼堂', 0, 9.2),
    playerAt: A('礼堂', -0.5, 10.2, 0), playerProp: 'none',
    cast: [{ id: 'han', at: A('礼堂', -2.0, 10.6), faceTo: 'me', gesture: 'hold', hold: 'lantern' }],
    obj: '回到现实：打开铁函，看看里面此刻装的是什么',
    cam: RC('礼堂', [0, 1.85, 11.3], [0, 1.05, 9.2], 52),
    subtitle: '2026年9月1日 00:14 · 钟阁东夹壁外室 · 现实回来了'
  });

  narr('铁函的盖子「吱呀」一声彻底翻开，暗红的锈味和干燥的樟木气味扑面而来。');

  goIf({ flag: 'ch2_shen_support' }, 'c2_shen_already_with_us', 'c2_shen_rush_in', 'c2_if_shen_return');

  label('c2_shen_rush_in');
  narr('与此同时，外室门口传来急促的脚步声——沈知遥拨开湿漉漉的额发钻了进来，胸口剧烈起伏着。她到底还是不放心你一个人进西廊，甩开了跟踪的眼线一路摸了过来。');
  stage({ cast: [{ id: 'shen', at: A('礼堂', 2.0, 10.6), faceTo: 'me', gesture: 'hold', hold: 'notebook' }], cam: RC('礼堂', [1.6, 1.6, 11.1], [-0.3, 1.25, 10.1], 46) });
  say('shen', '（她一把抓住你的手腕，摸到一手冰凉的汗，眼圈一下子就红了，又强忍着没哭）你还知道开门！你进了西廊就没影了，我在外面听见保安乱跑，差点就冲进去了……这、这是什么箱子？', { left: 'shen', mood: 'worry', right: null });
  jump('c2_shen_at_casket');

  label('c2_shen_already_with_us');
  stage({ cast: [{ id: 'shen', at: A('礼堂', 2.0, 10.6), faceTo: 'me', gesture: 'hold', hold: 'notebook' }], cam: RC('礼堂', [1.6, 1.6, 11.1], [-0.3, 1.25, 10.1], 46) });
  say('shen', '{me}，你刚才站在铁函前头整整一分钟没动弹，怎么喊你都没反应……然后这箱子就自己弹开了一条缝。你脸色白得吓人——你没事吧？', { left: 'shen', mood: 'worry', right: null });
  inner('一分钟？我在那场大雪里明明过了快一个小时……原来借身回去的那段时间，在外面的现实里只过去了一分钟。');

  label('c2_shen_at_casket');
  goIf({ flag: 'lib_stealth_won' }, 'c2_shen_has_rubbing_line', 'c2_ironbox_open_label', 'c2_if_rubbing_present');
  label('c2_shen_has_rubbing_line');
  narr('沈知遥的目光落在你掏出来的朱砂封条原拓上——原拓上的倒钟纹和铁函封口残印一模一样。她掏出手机对着原拓和铁函各拍了一张高清特写。');
  set({ flags: { shen_has_rubbing_photo: true }, vars: { trust: 3 } });
  say('shen', '封条原拓……有了这个，铁函里的东西性质就彻底变了：这是学校正式封存的公产档案，不是谁家的私人赃物！', { left: 'shen', mood: 'serious' });

  label('c2_ironbox_open_label');
  narr('三个人围拢在铁函旁。马灯的光凑得很近，铁函内部最上层的油纸包里，安安静静躺着一样东西——');
  goIf({ flag: 'ch2_anchor_account' }, 'c2_2026_anchor_a', 'c2_2026_anchor_b', 'c2_anchor_branch_if');

  // ---- 2026 Result A: Account page present (changed history!) ----
  label('c2_2026_anchor_a');
  narr('那不是你在序章库房里读到的那封单薄的信——那是一本完好无损、封皮干燥的蓝布面账册！《建校互助募集与图书转运收支实录》！', { cam: RC('礼堂', [-1.4, 1.3, 10.5], [0, 0.85, 9.25], 36) });
  set({ vars: { proofPower: 3 }, flags: { ironbox_has_account: true } }, '【历史已改变】铁函里出现了互助账册正本！');

  N.push({
    type: 'investigate', id: 'c2_inv_account', freeMove: false, placeLabel: '2026 铁函开启 · 跨时空因果证物',
    obj: '查验这本因你在 1949 年推了一把而完好存世的账册正本',
    brief: '核对账目骑缝章、互助明细，以及……左下角一道不该出现在这里的指痕',
    cam: RC('礼堂', [-1.4, 1.3, 10.5], [0, 0.85, 9.25], 36),
    spots: [
      {
        id: 'sp_acc_page', at: A('礼堂', 0, 9.2), y: 1.15, label: '蓝布面正本账册', title: '互助募集与图书转运收支正本', art: 'ledger',
        pins: [
          { x: 20, y: 26, label: '账页完好 · 无一滴火烧痕', clue: 'c_anchor_receipt', text: '纸页干燥平整，没有虫蛀，也没有火燎过的痕迹——韩立冬的父亲韩老实临终前坚持说「正本被我塞进灶膛烧了」，可此刻它就完好地躺在铁函里！' },
          { x: 34, y: 44, label: '每一笔捐助都盖着骑缝章', text: '十二月三日，东郊六屯捐大白菜三千斤折款；十二月九日，市联营书局捐理化课本八十册；十二月十四日，校工互助会凑煤款……每一笔收入去向都记得清清楚楚，页脚压着「校务维持会」红彤彤的骑缝章——学校物资从来没有亏空！' },
          { x: 64, y: 62, label: '左下角那道半月形指甲掐痕', text: '你把账册侧过来对着马灯看：封皮左下角，有一道极浅极细的半月形指甲印——就在刚才 1949 年的大雪里，你亲手帮林知远把它推进铁函时，用指尖掐出来的那道印子。', flag: 'saw_own_fingernail_mark' }
        ]
      }
    ]
  });

  say('han', '（韩立冬的手抖得像秋风里的树叶，他捧着那本蓝布面账册，老泪一滴接一滴砸在雨衣前襟上）我爹……我爹说他亲手烧了……他背了一辈子的贼名，到死都说账没了是他烧的，是他对不起书……怎么在这儿啊？它怎么在这儿啊！', { left: 'han', mood: 'worry', cam: { type: 'mcu', a: 'han', fov: 38 } });
  narr('你看着账册左下角那道只有自己才认得的指甲印，沉默地把手掌伸开给韩立冬和沈知遥看——你的食指指甲缝边，还留着一点没擦净的、1949 年那本账册的蓝布靛青染痕。');
  say('me', '韩师傅……因为刚才我回去过一趟。一九四九年十二月十七号晚上十一点五十，老礼堂西门外。林知远让我替他拿主意，我选的就是把这本正本账放进铁函。还有这道印子——是我亲手把它推进去的时候掐出来的。', { left: 'shen', right: 'han' });
  narr('狭小的砖室里静得能听见灯芯燃烧的噼啪声。韩立冬先是愣着，接着看着你指尖那一点靛青的颜色，浑浊的眼泪毫无预兆地涌了出来。', { cam: RC('礼堂', [1.6, 1.6, 11.1], [-1.2, 1.2, 10.2], 46) });
  say('shen', '……那封库房里已经写好的信还在，可铁函里多了一本账——不是从别的地方找出来的，是历史本身因为你刚才那一下，变了一个模样。', { left: 'shen', mood: 'shock' });
  narr('韩立冬忽然退后半步，对着你——一个比他小了六十多岁的学生——深深弯下腰，鞠了一个九十度的躬。');
  stage({ cast: [{ id: 'han', at: A('礼堂', -2.0, 10.6), faceTo: 'me', gesture: 'bow' }], hold: 1.4, cam: RC('礼堂', [-1.4, 1.3, 10.5], [-1.9, 1.1, 10.6], 38) });
  say('han', '我替我爹，谢谢你……他下辈子不用再背那个名儿了。', { left: 'han', mood: 'worry' });
  set({ clues: ['c_1949_echo'], vars: { trust: 5, bond_han: 5, conviction: 5 }, flags: { han_bowed_to_you: true, proof_ironbox_solid: true }, note: { char: 'han', text: '铁函里出现了完好无损的互助账册正本（你的跨时空锚点所致），韩立冬泪流满面，向你深深鞠躬道谢。' } });
  jump('c2_fang_rain_out');

  // ---- 2026 Result B: Second complete letter present ----
  label('c2_2026_anchor_b');
  narr('油纸包里是一封火漆完好、从未被拆开过的牛皮纸大信封！信封正面没有字，只有封口一枚鲜红完整的倒钟火漆印——而你所知的库房里那一封，封口火漆早就被切开过！', { cam: RC('礼堂', [-1.4, 1.3, 10.5], [0, 0.85, 9.25], 36) });
  set({ flags: { ironbox_has_second_letter: true } }, '【历史已改变】铁函里出现了一封火漆完好的第二封信！');

  N.push({
    type: 'letter', id: 'c2_letter_second_read',
    meta: '封于铁函 · 火漆倒钟纹未启 · 林知远绝笔后补录',
    body: '后世同学：\n\n若你能拆开这只火漆完好的信封，说明你手上的印符与封条对上了，也说明你推开了那道门。\n\n库房铁盒里我另留了一封短信，是怕铁函太重太深，寻常人找不着。若你连这一封都打开了，我不瞒你：当夜在场见证的，共有七人——林知远（我）、沈兰（学生自治会）、韩老实（总务处校工）、顾承业（校务维持会文书，昨夜他偷偷给我们递了封门的时辰）、方叔平（校务处会计见习，账目底稿是他冒死誊给我们的）、赵济舟（训导处教员）、周立群（工友夜校教师）。\n\n我们七个人里，有人后来在城里挨过整，有人改名换姓活到九十年代。名字里排在第四个的顾承业，本是被派来封库的人，可他是咱们学校自己教出来的第一届毕业生，他看着那些书装车，手抖得系不上绳，半夜偷跑来给我们送了铁函的铅封。\n\n将来若有人借「失窃」二字侵吞公产、抹黑韩老实，请把这七个名字亮出来。人证或许都不在了，但纸上的名字比枪口硬。纸比人长寿，就是因为总有人肯信它。',
    sign: '林知远 谨记\n一九四九年十二月十七日 铁函封函前', seal: '倒钟',
    clue: 'c_letter_second', btn: '把这封从未拆启的信小心收好',
    fx: { flags: { read_second_letter: true, knows_seven_names: true }, vars: { conviction: 5 }, clues: ['c_1949_echo'] }
  });

  say('shen', '（沈知遥把信接过去，一个字一个字往下读。读到第四个名字「顾承业」时，她的手猛地抖了一下；再往下读到「方叔平」三个字，她的呼吸都停住了）', { left: 'shen', mood: 'shock', cam: { type: 'mcu', a: 'shen', fov: 38 } });
  say('shen', '顾承业……顾惟庸在校史馆筹备展板上提过他家族的一位长辈，名字只写「顾公」，说是建国初为学校立过「功」、保过一批器材的功臣！原来他当年是被派去封库的「校务维持会」的人——他是偷偷把铅封送给了林知远他们！', { left: 'shen', mood: 'serious' });
  say('shen', '还有方叔平……{me}，下午我在校长室外的荣誉墙履历栏里看到过方主任填的父亲名字——就叫方叔平！方砚秋，是方叔平的儿子！', { left: 'shen', mood: 'shock' });
  say('me', '而且这封信和库房里那封不一样——它是封在铁函里、火漆没破的原信。刚才在雪里，林知远本想把账册放进铁函，是我让他把这一封完整的信放进铁函。', { sp: 'me' });
  narr('沈知遥抬起头，眼泪毫无预兆地掉下来一颗，砸在牛皮纸信封外的塑封膜上（她赶忙用手背擦掉，没敢碰到信纸本身）。');
  say('shen', '我不知道该怎么问你在雪里经历了什么……可是一想到我爸，一想到这十年我们家人过年都抬不起头……{me}，我爸查了十年没找着的那笔原始账目的由头，这封信里全对上了！', { left: 'shen', mood: 'worry' });
  set({ vars: { bond_shen: 5, trust: 5, open: 2, proofPower: 3 }, flags: { knows_gu_and_fang_fathers: true, proof_ironbox_solid: true }, note: { char: 'shen', text: '铁函里出现了你封入的完整第二封信：揭示七位见证人姓名——其中包括顾惟庸家族长辈「顾承业」（暗助护书者）与方砚秋之父「方叔平」（冒死誊账者）。沈知遥读罢落泪。' } });

  // ==================== 方砚秋雨夜现身 ====================
  label('c2_fang_rain_out');
  N.push({
    type: 'scene', id: 'c2_fang_rain_scene', era: 2026, eraLabel: '2026年9月1日 · 00:28', month: 9, day: 1,
    clock: '00:28', weather: 'rain', season: '夏', tint: 'cold', torch: true,
    playerAt: { x: 49.8, z: -11.2, yaw: 0.4 }, playerProp: 'none',
    cast: [
      { id: 'fang', at: { x: 48.8, z: -6.2, yaw: 0 }, gesture: 'idle', hold: 'none' },
      { id: 'shen', at: { x: 49.7, z: -12.4, yaw: 0.2 }, faceTo: 'fang', gesture: 'hold', hold: 'notebook' },
      { id: 'han', at: { x: 48.0, z: -13.0, yaw: 0.1 }, faceTo: 'fang', gesture: 'hold', hold: 'lantern' }
    ],
    obj: '方砚秋独自站在雨里——他没有带保安',
    cam: { pos: [52.4, 1.8, -14.8], look: [49.0, 1.5, -6.8], fov: 44 },
    subtitle: '00:28 · 老礼堂西侧廊外 · 雨夜对峙'
  });

  stage({
    walk: { fang: { x: 49.2, z: -8.4 } }, walkSpeed: { fang: 1.2 }, waitWalk: true,
    cam: { pos: [52.2, 1.6, -14.2], look: [49.2, 1.45, -8.4], fov: 40 }
  });
  stage({
    cast: [
      { id: 'fang', at: { x: 49.2, z: -8.4, yaw: 0 }, faceTo: 'me', gesture: 'idle', hold: 'none' },
      { id: 'shen', at: { x: 49.7, z: -12.4, yaw: 0.2 }, faceTo: 'fang', hold: 'notebook' },
      { id: 'han', at: { x: 48.0, z: -13.0, yaw: 0.1 }, faceTo: 'fang', hold: 'lantern' }
    ],
    cam: { type: 'ots', a: 'fang', b: 'me', side: 1, fov: 42 }
  });

  narr('侧门外的雨水里，一双黑皮鞋停在了台阶下面。手电光直直打过来，刺得你睁不开眼。光柱后面的人慢慢把电筒压低，雨水顺着他的头发和眼镜片往下淌——方砚秋。他没有穿雨衣，也没有打伞，就一个人站在大雨里。');
  say('shen', '方主任……', { left: 'shen', mood: 'worry' });
  narr('沈知遥下意识举起了相机，镜头对准方砚秋，手指扣在快门上，手心全是汗。');
  say('fang', '把相机放下。我要是想抓你们，刚才在门外跟保卫处打电话的时候你们就跑不掉了。', { left: 'fang', mood: 'serious', shot: { type: 'mcu', a: 'fang', side: -1 } });
  say('han', '方主任。这大半夜的，您也睡不着？', { left: 'han', right: 'fang', mood: 'serious' });
  say('fang', '（方砚秋没有答韩立冬，他的目光死死锁在你怀里的信封和铜校徽上，往前迈了一步，台阶上的积水被他踩得溅起来）给我看。', { left: 'fang', shot: { type: 'cu', a: 'fang', fov: 34 } });
  say('fang', '周叙白十一点半给我打电话，说你手里拿着一封写于一九四九年十二月的信，说有人夜里进了钟阁。我从宿舍赶过来，西廊这条路上的脚印……通向这道门。', { left: 'fang', mood: 'serious' });

  choice('方砚秋站在三步外的雨里，没有伸手来抢。把证据亮给他看，还是按韩立冬叮嘱的那样死攥着防着他？', [
    { text: '迎着他的目光把铁函里的东西递过去：「方主任，您看完再决定是不是要没收。」', tag: '信任博弈 · 亮证给方砚秋', fx: { vars: { open: 3, trust: 2 }, flags: { showed_ironbox_to_fang: true } }, to: 'c2_fang_show' },
    { text: '把东西收回怀里，后退半步：「方主任，韩师傅让我别相信任何人。」', tag: '谨慎防身 · 保留底牌', fx: { vars: { shadow: 3, proofPower: 1 }, flags: { kept_evidence_from_fang: true } }, to: 'c2_fang_guarded' }
  ], { id: 'c2_choice_fang' });

  label('c2_fang_show');
  narr('你把铁函里的信和夹着照片的账页记录递到他面前，往前推了半步。方砚秋伸出两只已经湿透的手，接得很慢、很轻，像在接一件一碰就碎的瓷器。', { cam: { type: 'two', a: 'me', b: 'fang', side: 1, fov: 42 } });
  narr('雨打在纸页上，他低着头看了很久。闪电照亮他的侧脸——你第一次发现，这位全校最严厉的教导主任鬓角竟然白了一大半，眼角的皱纹深得像刀刻的一样。', { shot: { type: 'cu', a: 'fang', fov: 32 } });
  say('fang', '「非盗……身代其责」……（他念出这几个字的时候，声音哑得像砂纸磨过木头。他摘下眼镜，用湿透的袖口擦了擦镜片上的雨水）方叔平……刚才那封信里要是有那七个名字，排在第五个的方叔平，是我父亲。', { left: 'fang', mood: 'serious' });
  say('narr', '韩立冬手里的马灯剧烈晃了一下。你胸口像被人重重擂了一拳。');
  say('fang', '他活着的时候，最忌讳人提一九四九年冬天。他临死前拉着我的手说：「我对不起老韩，当年那副卷该我再誊一份藏起来的，我没敢。」', { left: 'fang', mood: 'sad' });
  say('fang', '我这几年推社团整改、推校史馆翻新，外头人都说我方砚秋拿学校的地皮和房子换政绩、换赞助。我不辩。可有一点——我不想等我闭眼睛的时候，跟我爸一样，欠这学校的账到死都不敢看。', { left: 'fang', mood: 'serious' });
  set({ flags: { fang_trust_seeded: true, fang_father_revealed: true }, vars: { bond_fang: 4, trust: 4 }, clues: ['c_fang_word'] });
  jump('c2_fang_terms');

  label('c2_fang_guarded');
  narr('你退后半步，把铁函里的东西往怀里拢了拢。沈知遥站在你旁边，握着相机的手没松，也没放下。韩立冬提着马灯横挪了半步，挡在你们侧前方。');
  say('me', '方主任，韩师傅让我别把东西随便给人看。对不住，今天我不能给您看。', { left: 'fang' });
  narr('方砚秋的手电光停在你脸上。雨声里，他忽然低低地笑了一声——笑得很短，带着一点说不出的疲惫和自嘲。', { shot: { type: 'mcu', a: 'fang', side: 1 } });
  say('fang', '韩立冬教你防我……他防得没错。这所学校里，确实轮不到你们孩子轻易信任何一个大人。', { left: 'fang', mood: 'normal' });
  say('fang', '他大概没告诉你，我父亲叫方叔平。一九四九年十二月十七号夜里，他是校务处誊账的见习会计——如果那铁函里留着当年经手人的名字，那七个该在名单上的人里头，有他一个。', { left: 'fang', mood: 'serious' });
  narr('沈知遥倒吸了一口冷气。你也猛地抬起了头。', { cam: { type: 'two', a: 'fang', b: 'shen', side: 1, fov: 42 } });
  say('fang', '他一辈子就活在那一页纸的影子里。行了，你们不愿意给我看，我不抢。', { left: 'fang', mood: 'normal' });
  set({ flags: { fang_father_revealed: true, fang_kept_distance: true }, vars: { trust: 1 }, clues: ['c_fang_word'] });

  label('c2_fang_terms');
  say('fang', '都听清楚。今晚的事，在我这儿先压二十四小时。明天我照常查宿舍、查自习，谁迟到谁违纪我照样扣分——规矩归规矩。', { left: 'fang', mood: 'serious', gesture: 'cross' });
  say('fang', '但那辆停在北门外的货车，今晚已经调头走了——我刚从北门过来，让门卫王师傅把校园门禁改成十二点落锁了。你们手里的东西，在没弄到能让所有老校友都认账的铁证之前，别交给校史展陈筹备组，也别现在发到网上去。', { left: 'fang', mood: 'serious' });
  say('fang', '顾惟庸的人最擅长的就是把真纸说成假纸。你们要赢他，光靠一封信不够，得让他自己把当年那句假话亲口吐出来。', { left: 'fang', mood: 'normal', shot: { type: 'cu', a: 'fang', fov: 34 } });
  set({ flags: { fang_24h_truce: true, gate_locked_midnight: true } });
  narr('方砚秋说完，重新把眼镜戴上，转身走进雨里。走了两步他停住，没回头。');
  say('fang', '回去把湿衣服换下来。今晚我没来过这儿，你们也没见过我。', { left: 'fang' });

  // ==================== 尾声远景：顾惟庸车灯 ====================
  N.push({
    type: 'scene', id: 'c2_end_car', era: 2026, eraLabel: '2026年9月1日 · 00:40', month: 9, day: 1,
    clock: '00:40', weather: 'rain', season: '夏', tint: 'cold', torch: false,
    playerAt: { x: 44.8, z: -9.0, yaw: -Math.PI / 2 }, playerProp: 'none',
    cast: [
      { id: 'gu', at: { x: 61.8, z: -4.8, yaw: -1.4 }, gesture: 'cross', hold: 'folder' },
      { id: 'zhou', at: { x: 59.8, z: -4.2, yaw: -1.4 }, gesture: 'hold', hold: 'folder' }
    ],
    obj: '雨幕尽头，那辆黑色轿车的车灯亮了',
    cam: { pos: [46.8, 1.9, -11.2], look: [61.0, 1.6, -4.6], fov: 34 },
    subtitle: '00:40 · 远处校园甬道车灯刺破雨幕'
  });

  narr('你们刚走出西廊，远处校园东甬道上一辆黑色轿车的大灯忽然亮了，两柱雪白的光穿过雨帘，笔直地扫过老礼堂湿漉漉的外墙。');
  narr('车门开了，一把黑伞撑开，驼色大衣的轮廓站在伞下，没有往礼堂里走一步，只是远远地朝钟阁的方向看了一眼。雨幕太大，你看不清顾惟庸的表情，却能看清他抬手看了一眼手表——然后他转身上了车。');
  narr('黑色轿车调转车头，尾灯像两颗暗红的血点，慢慢消失在雨夜里。周叙白没有上车，他收伞站在原地，隔着半个校园的雷雨远远望着你们。', { cam: { pos: [47.0, 3.2, -12.0], look: [60.5, 1.3, -4.4], fov: 38 } });
  inner('他看表的动作不是着急走——他是在确认「那批货今晚运不出去了」，然后立刻决定换一个更大的局。');
  say('shen', '（沈知遥把湿透的酒红围巾从衣领里抽出来拧了一把水，忽然笑了，眼睛在雨夜里亮得惊人）{me}，明天见报不行，但咱们的校报不是只有纸——《明心》还有个公众号，还有校史讲解团的公开日。', { left: 'shen', mood: 'normal' });
  say('shen', '顾惟庸下周要办一场「校史焕新捐赠仪式」，到时候全校老校友、市领导、媒体都会来。他要体体面面地把这批旧纸送进托管库，那咱们就把一九四九年十二月十七号那天到底发生了什么，当着所有人的面讲出来。', { left: 'shen', mood: 'serious' });
  inner('铜校徽在我掌心里安安静静地躺着。七十七年前它封住了一本账或一封信；七十七年后，我们手里已经攥着打开这盘死局的钥匙了。');
  narr('【第 2 章 · 完】　敬请期待后续批次：第 3 章《雪落 1949》——铜校徽再次共鸣，你将第一次真正走进 1949 年建校初期的完整群像，认识林知远、沈兰与那个被派来封库的青年顾承业。');

  StRegisterChapter({
    id: 'ch2', num: '第 2 章', order: 2, title: '钟阁夜雨', short: '钟阁夜雨',
    sub: '解开 12·3·7，夜潜书库，推开铁函里的 1949 风雪。',
    desc: '借铜校徽上的数字找到目录柜副页与墨下压痕，红线串联起韩老实的冤案；在图书馆和周叙白正面交锋，于 22:00 西廊接头揭晓神秘熟人韩立冬；夜潜书库夺取出库单与朱砂原拓，用密码 1217 开启铁函，借身 1949 雪夜完成第一次「跨时空因果」锚点抉择！',
    eraShort: '2026 · 雷雨夜潜', summary: '你解开 12·3·7 卡片柜谜题，查明韩老实是奉命顶罪护书；周叙白图书馆施压暴露了他 21:40 出入图书馆的谎言与内心的裂缝；22:00 西廊神秘「熟人」正是老校工韩立冬，他交给你密码提示与巡更卡。你夜潜书库取得（或经韩立冬补救获得）23:30 出库单，并用 1217 打开钟阁铁函——铜校徽将你借身送回 1949 年 12 月 17 日雪夜，你替林知远做出的选择直接改写了 2026 年铁函中的物证。归来后方砚秋独自雨夜现身，透露其父方叔平正是当年七位见证人之一，并给了你们 24 小时停战窗口；而顾惟庸在远处车灯下盯着钟阁，暗局才刚开始。',
    baseline: {
      vars: { trust: 26, open: 2, shadow: 2, conviction: 18, proofPower: 0 },
      clues: ['c_letter', 'c_badge49', 'c_han_warn', 'c_scuff', 'c_paper_club', 'c_news_1949'],
      items: ['badge49', 'letter49', 'card_key'],
      flags: { read_letter_full: true, has_press_pass: true, ch2_shen_support: true }
    },
    nodes: N
  });
})();
