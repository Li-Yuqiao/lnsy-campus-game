/* ======================= 剧情模式数据层与公共工具 ======================= */
const ST_KEY = 'lnsyzx.campus.story.v1';
const ST_META_KEY = 'lnsyzx.campus.story.meta.v1';
const ST_SLOT_KEY = n => 'lnsyzx.campus.story.slot' + n + '.v1';
const ST_RESUME_KEY = 'lnsyzx.campus.story.resume';
const ST_VER = 1;

const StEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const StClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const StDeep = o => JSON.parse(JSON.stringify(o));
const StFmtTime = sec => { const m = Math.floor((sec || 0) / 60); return m >= 60 ? Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分' : m + ' 分钟'; };
const StFmtDate = ts => { const d = new Date(ts || Date.now()); const p = n => String(n).padStart(2, '0'); return `${d.getMonth() + 1}月${d.getDate()}日 ${p(d.getHours())}:${p(d.getMinutes())}`; };
const StNormText = s => String(s == null ? '' : s).replace(/\{me\}/g, (window.__stState && window.__stState.heroName) || '林澈');

const ST_SVG = {
  book: '<svg viewBox="0 0 24 24"><path d="M4 4h7v16H4zM13 4h7v16h-7zM8 8h.01M17 8h.01"/></svg>',
  clue: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M5 3h12l4 4v14H3V3zM7 3v6h10V3M7 21v-7h10v7"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M12 2l8 14H4z" fill="#f2d17e" stroke="#5c3e14" stroke-width="1.2"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="22" height="22" style="stroke:#8f826a;fill:none;stroke-width:1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
};

const ST_CHARS = {
  me: { name: '林澈', role: '高二学生 · 刚转入实验班', color: '#4f6d95', me: true, moods: {}, bio: '你。开学前一周提前返校熟悉校园，却在一个雷雨夜捡到了一封七十七年前未寄出的信。' },
  narr: { name: '', role: '', color: '#c2a05c', narr: true, moods: {} },
  inner: { name: '', role: '', color: '#6d8db5', inner: true, moods: {} },
  mystery: { name: '？？？', role: '风雪中传来的声音', color: '#9fb3c8', silhouette: true, moods: {} },
  shen: {
    name: '沈知遥', role: '高二（3）班 · 《明心》校报记者', color: '#8e3b46',
    bio: '校报《明心》最锋利的笔杆子。短发、酒红格围巾、永远抱着一本牛皮纸采访本。说话快，心思更快，认定的事十头牛拉不回。唯独提到她父亲十年前查过的那笔旧账时，会突然沉默。',
    mx: { id: 'club', female: true, variant: 1, style: 1, skin: '#eccbb2', npc: false }, acc: ['scarf'], hold: 'notebook',
    moods: { normal: 'shen_base', smile: 'shen_base', happy: 'shen_base', serious: 'shen_2', worry: 'shen_2', sad: 'shen_2', shock: 'shen_2', angry: 'shen_2' }
  },
  lu: {
    name: '陆青梧', role: '高二 · 物理竞赛集训队', color: '#5b6d8c',
    bio: '物理竞赛班的尖子，细框眼镜，拉链永远拉到最上面，抱着一本深蓝色错题集。原本在话剧社管灯光音效，最近突然递了退社申请。关于“集训题外泄”的传闻里，总有人把他的名字挂在嘴边。',
    mx: { id: 'hoop', female: false, variant: 0, style: 2, glasses: true, skin: '#e8c8b0', npc: false }, hold: 'book',
    moods: { normal: 'lu_base', smile: 'lu_base', serious: 'lu_base', sad: 'lu_2', hurt: 'lu_2', worry: 'lu_2', shock: 'lu_2', angry: 'lu_2' }
  },
  zhou: {
    name: '周叙白', role: '高三 · 学生会副主席', color: '#4a5d52',
    bio: '老师眼里最稳重的学生干部，白衬衫领口永远干净，负责对接校史馆改造的学生志愿工作。笑起来让人如沐春风，可你偶尔会撞见那笑意在一瞬间收得干干净净。',
    mx: { id: 'hoop', female: false, variant: 0, style: 0, skin: '#e8c6ac', npc: false }, hold: 'clipboard',
    moods: { normal: 'zhou_base', smile: 'zhou_base', polite: 'zhou_base', happy: 'zhou_base', serious: 'zhou_2', worry: 'zhou_2', shock: 'zhou_2', angry: 'zhou_2', dark: 'zhou_2' }
  },
  yu: {
    name: '小雨', role: '高二 · 社团联干事', color: '#3f704d',
    bio: '社团联出了名的热心肠，马尾辫一甩能跑遍半个校园。今年手里攥着十几家社团的生死名单，嘴上风风火火，夜里却在办公室偷偷哭。',
    mx: Object.assign({ npc: true, female: true, variant: 1, style: 1 }, (typeof zs !== 'undefined' ? zs.club : { id: 'club' })), hold: 'papers',
    moods: { normal: 'yu_base', smile: 'yu_base', happy: 'yu_base', serious: 'yu_base', worry: 'yu_base' }
  },
  liu: {
    name: '大刘', role: '高三 · 篮球校队主力', color: '#a8642c',
    bio: '操场上的大嗓门学长，球打得好，人也仗义。总说“球场上输了大不了下场再来，做人别认怂”。最近却因为主力位置和大伙儿闹了别扭。',
    mx: Object.assign({ npc: false, id: 'hoop', variant: 0, style: 0 }, (typeof zs !== 'undefined' ? zs.hoop : {})), hold: 'ball',
    moods: { normal: 'liu_base', smile: 'liu_base', happy: 'liu_base', serious: 'liu_base', angry: 'liu_base', worry: 'liu_base' }
  },
  lin: {
    name: '林老师', role: '逸夫图书馆管理员', color: '#4b5f70',
    bio: '在逸夫图书馆守了二十多年的男老师，灰蓝开衫、细框眼镜，身上有旧纸张和樟木箱的味道。记得每一本老书的编号，也记得很多学校里没人再提起的名字。',
    mx: Object.assign({ npc: true }, (typeof zs !== 'undefined' ? zs.library : { id: 'library', glasses: true })), hold: 'book',
    moods: { normal: 'lin_base', smile: 'lin_base', serious: 'lin_base', worry: 'lin_base' }
  },
  wang: {
    name: '王师傅', role: '校门门卫', color: '#3a536e',
    bio: '校门卫的王师傅，一口地道的沈阳话，天冷了总提醒学生拉拉链。他父亲是五十年代学校的老门卫，所以王师傅对校门里的一草一木都有股子看护自家院子的执拗。',
    mx: Object.assign({ npc: true }, (typeof zs !== 'undefined' ? zs.gate : { id: 'gate', hat: 'guard' })), hold: 'none',
    moods: { normal: 'wang_base', smile: 'wang_base', serious: 'wang_base' }
  },
  chen: {
    name: '陈姐', role: '生活服务中心食堂阿姨', color: '#9c4c3f',
    bio: '食堂窗口最响亮的吆喝声，打菜手从来不抖。谁的饭盒里爱多浇一勺肉汁她都记得，学校里的风吹草动也最先在食堂窗口传开。',
    mx: Object.assign({ npc: true }, (typeof zs !== 'undefined' ? zs.canteen : { id: 'canteen' })), hold: 'none',
    moods: { normal: 'chen_base', smile: 'chen_base', serious: 'chen_base', worry: 'chen_base' }
  },
  song: {
    name: '老宋', role: '湖畔钓友', color: '#576b48',
    bio: '常在校园水景边一坐一下午的老钓友，鸭舌帽压得低低的。看水比看人准，说话慢悠悠，可每句都像鱼漂沉下去之前那一下轻点。',
    mx: Object.assign({ npc: true }, (typeof zs !== 'undefined' ? zs.lake : { id: 'lake' })), hold: 'none',
    moods: { normal: 'song_base', smile: 'song_base', serious: 'song_base' }
  },
  fang: {
    name: '方砚秋', role: '副校长 · 教导主任', color: '#3b414c',
    bio: '全校学生背后叫他“方尺子”，规矩量人从不带偏差。正铁腕推进社团整改和校史馆翻新。只是最近有人看见他办公室的灯亮到凌晨两点，烟灰缸里的烟头堆成了小山。',
    mx: { id: 'fang', color: '#2e333c', trouser: '#23262d', skin: '#d6b292', npc: true, variant: 3, style: 2, glasses: true }, hold: 'folder',
    moods: { normal: 'fang_base', serious: 'fang_base', angry: 'fang_base', smile: 'fang_base', sad: 'fang_base' }
  },
  han: {
    name: '韩立冬', role: '总务处老校工', color: '#3f5468',
    bio: '管钥匙、修水管、看锅炉的老校工，话少得像每个字都要省着用。他父亲韩老实是1949年就在学校干活的老校工——也是当年“冬夜失窃案”档案上签了名的那个人。',
    mx: { id: 'han', color: '#26374a', trouser: '#22303f', skin: '#cfa17e', npc: true, variant: 4, style: 0 }, acc: ['keys'], hold: 'none',
    moods: { normal: 'han_base', serious: 'han_base', worry: 'han_base', smile: 'han_base', shock: 'han_base', angry: 'han_base' }
  },
  gu: {
    name: '顾惟庸', role: '惟庸文创集团董事长', color: '#7c5a38',
    bio: '从沈阳走出去的企业家，如今以杰出校友家属与捐赠方代表的身份回校洽谈校史馆托管。驼色羊绒大衣、金丝眼镜、皮手套，笑容无懈可击，每一个条件却都算到了骨头里。',
    mx: { id: 'gu', color: '#3b3530', trouser: '#2a2724', skin: '#d8b89c', npc: true, variant: 2, style: 0 }, hold: 'folder',
    moods: { normal: 'gu_base', smile: 'gu_base', polite: 'gu_base', serious: 'gu_2', cold: 'gu_2', angry: 'gu_2' }
  },
  linzy: {
    name: '林知远', role: '一九四九年 · 建校青年教师', color: '#8d7449',
    bio: '七十七年前那封信的写信人。在1949年冬天的建校名册上，他的名字排在教师栏第三位，笔迹清瘦挺拔。新月派诗集与《识字课本》他都能讲，可到了雪夜里扛书箱的时候，他比谁都肯把麻绳往自己肩上勒。',
    mx: { id: 'linzy', color: '#3b444f', trouser: '#2b323b', skin: '#d7b295', npc: true, variant: 0, style: 2, glasses: true }, acc: ['robe'], hold: 'book',
    moods: { normal: 'linzy_base', smile: 'linzy_base', happy: 'linzy_base', polite: 'linzy_base', serious: 'linzy_2', worry: 'linzy_2', sad: 'linzy_2', shock: 'linzy_2', angry: 'linzy_2' }
  },
  shenlan: {
    name: '沈兰', role: '一九四九年 · 学生自治会干事', color: '#486b96',
    bio: '1949年建校初期的女学生自治会干事，蓝布衫、黑裙子、两条麻花辫，跑起来像一阵风。嗓音清亮，胆子比天还大。她说「钟一响，别怕，钟是替好人敲的」，后来把这句话留给了身边的人。',
    mx: { id: 'club', female: true, variant: 1, style: 1, skin: '#e9c6ac', npc: false, periodGirl: true }, acc: ['skirt49', 'braids'], hold: 'papers',
    moods: { normal: 'shenlan_base', smile: 'shenlan_base', happy: 'shenlan_base', serious: 'shenlan_2', worry: 'shenlan_2', sad: 'shenlan_2', shock: 'shenlan_2', angry: 'shenlan_2' }
  },
  gucy: {
    name: '顾承业', role: '1949年 · 校务维持会文书 / 本校早期毕业生', color: '#6b5b4c',
    bio: '二十二岁，刚出校门又被留在维持会誊写文书的青年。胸袋别着一支钢笔，手里总攥着封条或公文。心里有一杆还没歪透的秤，却生在一个逼他把秤砣交出去的年月。',
    mx: { id: 'linzy', color: '#2d3138', trouser: '#22252b', skin: '#dcb69a', npc: true, variant: 2, style: 0, glasses: false }, hold: 'folder',
    moods: { normal: 'gucy_base', serious: 'gucy_base', polite: 'gucy_base', worry: 'gucy_2', shock: 'gucy_2', sad: 'gucy_2', guilty: 'gucy_2' }
  },
  hanls: {
    name: '韩老实', role: '1949年 · 总务处校工', color: '#5a4a3a',
    bio: '韩立冬的父亲。1949年三十来岁的总务处校工，粗布棉袄、马灯、一把用了十几年的老虎钳。话比儿子还少，修锁抬箱从不惜力。他信一句死理：「学校的物件，一针一线都是大伙凑的。」',
    mx: { id: 'han', color: '#2c3d52', trouser: '#263241', skin: '#c99f80', npc: true, variant: 3, style: 0 }, hold: 'lantern',
    moods: { normal: 'hanls_base', smile: 'hanls_base', serious: 'hanls_base', worry: 'hanls_2', sad: 'hanls_2', angry: 'hanls_2', shock: 'hanls_2' }
  },
  zhousy: {
    name: '小周学妹', role: '1949年 · 一年级新生 / 自治会小义工', color: '#7c93ad',
    bio: '十五岁的童花头学妹，书包带子老是从棉袄肩上滑下来。胆子不大，却把自治会派的每一趟腿都跑得认认真真。沈兰总喜欢揉揉她脑袋喊她「淑云」。',
    mx: { id: 'club', female: true, variant: 1, style: 1, skin: '#eccab2', npc: false, periodGirl: true }, acc: ['skirt49'], hold: 'book', moods: {}
  },
  stu49a: {
    name: '抬箱的男生', role: '一九四九年 · 学生自治会', color: '#6c82a0',
    mx: { id: 'hoop', female: false, variant: 0, style: 1, color: '#3f5675', trouser: '#2c3a4d', skin: '#e0bda1', npc: false }, hold: 'none', moods: {}
  },
  stu49b: {
    name: '扎头巾的女生', role: '一九四九年 · 学生自治会', color: '#7d91ab',
    mx: { id: 'club', female: true, variant: 1, style: 0, skin: '#e7c5aa', npc: false }, acc: ['skirt49'], hold: 'none', moods: {}
  }
};

const ST_CLUES = {
  c_letter: { title: '未寄出的信', tag: '核心物证', place: '礼堂侧廊旧库房', desc: '1949年12月17日写好却未寄出的信。信封上写着“致七十七年后推开这扇门的同学”，落款林知远。', body: '牛皮纸信封已经脆得发黄，却被人用极仔细的手法折过四折。信封正面没有邮票，只用蓝黑墨水写着一行字：\n\n「致 七十七年后 推开这扇门的同学 启」\n\n右下角小字：林知远 敬托，一九四九年十二月十七日。\n\n封口残留半枚暗红火漆，纹样不是校徽，而是一口倒悬的小钟。' },
  c_badge49: { title: '1949 铜校徽', tag: '关键信物', place: '礼堂侧廊旧库房', desc: '建校首批手工打制的铜校徽，背面刻着「明心」二字与数字「12 · 3 · 7」。校徽材质温热，靠近老建筑时似乎有极轻的震颤。', body: '直径约三厘米的圆形黄铜校徽，正面是五角星与一本翻开的书。背面没有别针，只有一圈细密的刻槽，正中刻两个小字：明心。\n\n下方打着三个小小的钢印数字：\n12 · 3 · 7\n\n像某种架位、抽屉，或者更老式的密码。' },
  c_scuff: { title: '库房新拖痕', tag: '现场痕迹', place: '礼堂侧廊旧库房', desc: '库房地面有刚拖过几只沉重木箱的痕迹，一直延伸到侧门；废纸篓里有印着“惟庸文创”字样的封箱胶带碎屑。', body: '地面陈年的灰尘被人踩出几串交错脚印，朝向西侧小门。\n\n几只空纸箱已经被压扁，上面印的却不是学校总务处的标记，而是烫金的一个小徽记与四个英文小字「W.Y. ARCHIVE」——惟庸档案。\n\n捐赠方的周转箱，为什么会半夜出现在废弃校史库房？' },
  c_han_warn: { title: '韩立冬的提醒', tag: '人物证词', place: '礼堂侧廊门口', desc: '老校工韩立冬撞见你拿着信，却没有上报。他只说了一句：“别在周副主席和方校长面前露白。”', body: '他提着手电筒站在门口，光束压得很低，没有照你的脸。\n\n「这孩子，手脚麻利点。」\n\n「手里那点东西，在周副主席跟前，在方校长跟前，都先收好。」\n\n「不是防他们自己——是防他们身边站着的别人。」' },
  c_paper_club: { title: '社团整改通知', tag: '公告文件', place: '校园公告栏', desc: '方砚秋签发的社团整改通知：两周内成员不足12人或未办汇报演出的社团收回活动室，“配合校史馆展陈升级”。', body: '公告第三条写明：\n\n为配合校史文化展陈中心升级改造，自下周起收回部分闲置活动室统筹使用。凡在两周整改期内正式在册成员不足十二人，或未能提交完整汇报演出方案的社团，暂停活动资格。\n\n落款：方砚秋。日期是三天前——可有人看见，惟庸文创的人上周就来量过话剧社隔壁那间屋子了。' },
  c_news_1949: { title: '《明心》合订本老照片', tag: '校史图像', place: '林荫道报栏/图书馆', desc: '校报早期合订本里夹着一张翻拍照片：1949年冬，学生们在雪中抬着木箱，后排一位青年教师胸前别着铜校徽。', body: '黑白照片边角已经卷起。\n\n画面里十几个穿着棉袄、蓝布衫的学生踩着厚雪，合力抬着四只捆着麻绳的大木箱，箱子上隐约写着“图书”二字。\n\n照片背面有一行蓝墨水字：「民国三十八年冬，十二月中，抢运图书留影。」\n\n换算成公元纪年——正是1949年12月！' },
  c_canteen_rumor: { title: '食堂里的旧闻', tag: '人物证词', place: '生活服务中心', desc: '陈姐说韩立冬每年冬至都一个人去老库房擦灰，从不让人搭手；她婆婆那辈人说，韩大爷当年是被冤枉的。', body: '陈姐往你碗里多添了一勺米饭，左右看了看才压低声音：\n\n「韩立冬那人，一年到头不吭声，就每年冬至前后那几天，准往老库房里钻，拎着抹布和桐油。」\n\n「我婆婆活着的时候说过，说他爹韩大爷五几年背了黑锅，一辈子没喊过冤，就把账偷偷记下来了。」' },
  c_warn_note: { title: '课本里的警告纸条', tag: '匿名纸条', place: '高一高二教学楼', desc: '晚自习前夹在课本里的一张便签：“想知道1949年冬天丢的是什么，别在白天去老礼堂钟阁。”', body: '纸张是从普通横格本上撕下来的，边缘撕得很整齐。\n\n「想知道 1949 年冬天到底丢了什么，今晚二十二点以后，一个人去老礼堂西侧廊。」\n「别在白天来，也别告诉周叙白。」\n\n落款只有四个字：「一个熟人」。字迹刻意写得方方正正，可“熟”字最后一捺还是习惯性地往上挑。' },
  c_shen_trust: { title: '沈知遥的家事', tag: '羁绊秘密', place: '明心湖畔', desc: '你向沈知遥坦白了信的事。她告诉你：她父亲十年前曾是校办厂会计，查过一笔“校史修缮款”的旧账，后来被迫调离。', body: '沈知遥把采访本翻到最后一页，上面密密麻麻抄着一串十几年前的日期。\n\n「我爸那时候总跟我说一句话：账不会说谎，人才会。」\n\n「他后来不做会计了。不是我爸算错了账，是他算得太清楚了。」\n\n她第一次没有用记者那种调侃的语气说话。你点了点头，把信封往她那边推了半寸。' },
  c_lu_list: { title: '被涂改的集训名单', tag: '旁支疑点', place: '篮球场边', desc: '陆青梧掉在地上的集训通知单，指导教师一栏被人用涂改液厚厚盖住了。', body: '集训名单纸张很新，抬头印着“全国中学生物理竞赛（辽宁赛区）校级选拔集训安排”。\n\n本该印着指导教师姓名的位置，被人用白色涂改液涂了两层，对着光能看出下面笔画的凸起——像是一个“顾”字，又像不是。\n\n陆青梧发现你看见了，只是把纸折起来塞进兜里：“别看。看了你也帮不上忙。”' },
  c_card_index: { title: '12-3-7 目录卡片', tag: '索引线索', place: '逸夫图书馆', desc: '老樟木卡片柜第12排第3列第7格里，藏着一张1949年的分类卡：“煤与图书夜调·副卷——存礼堂钟阁夹壁柜”。', body: '卡片已经脆得像秋天的落叶，打孔边缘磨出了毛边。\n\n宋体字印刷栏内填着蓝黑墨水：\n档号：建字 · 肆柒 · 12-3-7\n题名：关于十二月十七日夜调煤炭十二吨、图书二十箱事（副卷）\n归档位置：礼堂钟阁东夹壁 · 铁函内\n\n下面另有一行极小的铅笔字：「若正卷有污，以此函为证。」' },
  c_ledger_sub: { title: '1949 物资登记副页', tag: '核心档案', place: '逸夫图书馆卡片柜', desc: '1949年12月17日的登记副页：煤十二吨、图书二十箱“夜失”，经手人签名「韩老实」，备注栏被浓墨涂黑。', body: '「一九四九年十二月十七日 夜」\n\n调出项：无烟煤 十二吨；旧版图书 贰拾箱（中学理化、国文、算学）。\n事由栏填的是两个字：「失窃」。\n经手人签名：韩老实。三个字写得极慢，最后一竖几乎划破了纸。\n\n最下面的备注栏被人用毛笔蘸着浓墨重重涂了三道，纸背都透黑了。可你把纸斜对着窗户光一照——涂墨底下，横竖撇捺的压痕还在。' },
  c_pen_press: { title: '墨下压痕', tag: '痕迹鉴定', place: '逸夫图书馆卡片柜', desc: '侧光斜照副页涂黑处，压痕显出「非盗 · 转入钟阁夹壁，避查抄」几个字的笔势。', body: '把薄纸覆在副页背面轻轻用铅笔侧锋擦过，涂墨处的凹痕一点点显了出来：\n\n「非盗。奉校务维持会口谕，连夜转入礼堂钟阁夹壁封存，免遭外人查封哄抢。韩老实身代其责。」\n\n韩老实不是小偷。他是把罪名扛在自己身上，好让那些书和煤在最乱的时候能活下来的那个人。' },
  c_zhou_visit: { title: '夜访登记簿', tag: '时间矛盾', place: '图书馆门房', desc: '图书馆夜间出入登记簿显示：昨晚21:40周叙白进过图书馆，与他说“整晚在学生会办公室”对不上。', body: '蓝皮硬壳登记簿，纸页被翻得起了毛边。\n\n昨天那一页第三行：\n时间：21:40 进 / 22:26 出\n姓名：周叙白\n事由：整理校史展陈借展清单\n签名旁的值班员备注：「与小顾先生（文创公司来人）一同离馆」。\n\n而今天下午他亲口对你说，他昨晚“一直在学生会办公室核对奖学金名单”。' },
  c_gu_contract: { title: '档案托管意向书', tag: '商业文件', place: '图书馆阅览公告夹', desc: '惟庸文创的赞助条件之一：1949—1965年间原始账册与信函移交其指定机构“专业托管”五十年。', body: '烫金封皮的意向书打印得很精美。\n\n第三条第4款：\n「为求史料保存之专业性与安全性，一九四九年至一九六五年间本校之原始财务账册、基建文书及未刊信函，由乙方（惟庸文创文化发展有限公司）指定之档案托管机构代为保管、修复及数字化，托管期五十年。」\n\n第五十年到期之后呢？五十年足够让所有记得这件事的人都老去了。' },
  c_clock_code: { title: '钟阁侧门巡更码', tag: '门锁线索', place: '老礼堂西侧廊', desc: '韩立冬工具牌背面刻着「钟阁侧门应急巡更：一九四九·十二月十七」，对应四位数字密码 1217。', body: '工具房的铁皮挂钩背面，贴着一块被手摸得发亮的铜牌。\n\n正面是总务处工具编号，背面用钢针刻着一行小字：\n「钟阁侧门旧锁巡更密码：写信那天，四个数。」\n\n写信那天——1949年12月17日。取月和日：1217。' },
  c_ded_truth: { title: '推论：七十七年前的调包', tag: '推理结论', place: '线索推理板', desc: '1949年12月17日的“失窃案”实为紧急藏护图书煤料；韩老实替人扛罪；顾惟庸要毁掉的是能证明当年账目清白的铁函。', body: '七十七年前，林知远与韩老实、沈兰那群学生，在12月17日雪夜把二十箱书与煤转移进了礼堂钟阁的夹壁。\n\n为了应付第二天查账的人，他们报了一个“夜失”的假案。韩老实作为经手人把“失窃”责任揽到自己身上，真正的原始账册和互助账本被锁进了铁函。\n\n林知远写下那封信，是想告诉七十七年后的人：真相就在钟阁。\n\n七十七年后的今天，顾惟庸要把它永远变成一笔说不清的糊涂账。' },
  c_1949_echo: { title: '聆忆：第一次跨时空锚点', tag: '时空回响', place: '老礼堂钟阁侧廊', desc: '铜校徽发烫的十几秒里，你听见了1949年的风雪，并亲手替林知远做了一个安放信件或账页的选择。', body: '那不是梦。\n\n掌心里的校徽烫得像刚从火里拿出来，耳朵里的钟声一声比一声慢，周围的黑暗忽然变成了漫天大雪。你看见一个穿长衫的青年背影蹲在木梁前，手里举着半本蓝布面账册。\n\n他没有回头看你，却像早知道你会来。\n\n「后来的人……麻烦你，替我记个地方。」' },
  c_dispatch_order: { title: '23:00 临时借调出库单', tag: '出库凭证', place: '逸夫图书馆特藏阅览桌', desc: '惟庸文创今晚23:30以「防潮转运」为由提走钟阁与特藏库三箱旧纸品，经办签名周叙白，时间与他声称在学生会开会冲突。', body: '油印借调单还带着复印机的热度。\n\n事由：库藏旧纸品防潮提前转运（三箱，编号 WY-01 / 02 / 03）\n提走时间：今晚 23:30\n经办签字：周叙白（校史展陈学生志愿组）\n审批备注：顾惟庸先生批「即从速办理，毋须再报校办」。\n\n签名墨迹未干。而他一小时前还在电话里说，自己今晚一步也没离开学生会办公室。' },
  c_tiehan_rubbing: { title: '铁函封条朱砂原拓', tag: '铁证 · 跨时空', place: '逸夫图书馆卡片柜顶铁盒', desc: '韩老实藏在卡片柜顶铁盒里的朱砂封条原拓，印有「明心校产 · 己丑冬封」与倒钟纹，与来信火漆同源。', body: '薄如蝉翼的宣纸，朱砂印泥历经七十七年依然暗红。\n\n印文分两行：\n「明心校产」\n「己丑冬封」（己丑年冬，即一九四九年十二月；右下角另有钢笔小字「一九四九.十二.十七」）\n\n正中央是半枚倒悬小钟的纹章——与牛皮纸信封上火漆的残印，分毫不差。\n\n这证明铁函里的东西不是失窃的赃物，而是用学校正式封条封存起来的公产。' },
  c_anchor_receipt: { title: '铁函上层的账页', tag: '跨时空因果', place: '钟阁东夹壁铁函', desc: '【因你在1949年雪夜替林知远把互助账册正本压进铁函最上层而改变的历史】铁函开启时，这本原应在1949年被烧毁的正本账页完好地躺在最上面。', body: '蓝布面账册的封皮干燥、平整，没有一丝水汽。\n\n翻开第一页：「一九四九年冬 · 建校互助募集与图书转运收支实录」。每一笔捐款、每一车煤炭、每一箱书的去向都记得清清楚楚，底下盖着校务维持会的骑缝章——所谓「亏空与失窃」，在这本正本面前根本子虚乌有。\n\n韩立冬的手抖得厉害。他低声说：「我爹咽气前拉着我的手，说正本那一册当年让他亲手塞进灶膛烧了，他后悔了一辈子……它怎么会在铁函里？」\n\n只有你知道，就在刚才那场雪里，是你的手替林知远把它推回了铁函的最上层。' },
  c_letter_second: { title: '铁函里的第二封信', tag: '跨时空因果', place: '钟阁东夹壁铁函', desc: '【因你在1949年雪夜让林知远把完整书信封进铁函而改变的历史】一封比序章那封更完整、从未拆封的信，写明了当夜在场的全部见证人姓名。', body: '信封火漆完好，倒钟纹印清晰得像昨天刚按上去。\n\n信里写道：「知后世诸君若得此函，当知今夜在场者七人：林知远、沈兰、韩老实、顾承业、方叔平、赵济舟、周立群。书与煤非一人之私，乃全校师生自筹互助之物。后来若有借『失窃』二字攀咬忠良、私吞校产者，持此信对质——愿我身后之人，个个腰杆笔直。」\n\n信末那七个名字里，有一个姓沈的老校友，后来在沈阳一所中学当了一辈子物理老师——他的孙女，叫沈兰；而他当年的学生里，有一位的儿子，正是沈知遥的祖父辈亲属；另有一个名字「顾承业」，正是顾惟庸家族这一支的上一辈。' },
  c_fang_word: { title: '方砚秋雨夜的话', tag: '人物证词', place: '老礼堂钟阁侧廊外', desc: '方砚秋深夜独自撞见你打开铁函，却没有叫保安。他只说「公家的东西，再破也是公家的」。', body: '雨水顺着他的镜框往下滴。\n\n他没有伸手抢那封信，也没有掏手机打电话，只是盯着你掌心里的铜校徽看了很久。\n\n「1949年12月17号……我父亲那年刚进校务处打杂。他这辈子就跟我讲过一句学校的老话：公家的东西，再破也是公家的。」\n\n「回去睡觉。今晚我没来过这儿，你也没见过我。」' },
  c_gate_log: { title: '老门卫执勤簿残页', tag: '年代手记', place: '校门门卫室窗口', desc: '王师傅父亲留下的五十年代执勤簿里夹着一句话：「小韩替学校挨了一回冤，别冤枉好人。」', body: '蓝色油布封皮的执勤簿，纸页发脆。\n\n1953年11月4日那一页背面，老门卫用歪歪扭扭的毛笔字补了一段：\n「今日韩老实来交库房钥匙，手冻得裂口子。外头人都说他是贼，我看不是。那天夜里校门口过车，是我给他抬的杠子，车上装的全是书。小韩替学校挨了一回冤，别冤枉好人。」' },
  c_song_lake: { title: '湖畔铁牌旧事', tag: '口述传闻', place: '明心湖畔', desc: '老钓友宋大爷说五十年代清淤时从湖泥里捞过一块半截铁牌，牌上有个「校」字和半个钟形。', body: '老宋把鱼漂提出水面，换了个饵才慢慢开口。\n\n「五几年清湖底淤泥，我跟我爹来拉网。泥里拖上来半截铸铁牌子，上头刻着字，就剩个『校』字清楚，边上还有半个钟的圈儿。后来呢？后来管事的来了两个人，用麻袋一套就拉走了，连登记本都没让写。」\n\n「有些沉在水底的东西，比沉在纸里的更难烂。」' },

  // ==================== 第 3 章《雪落 1949》 ====================
  c_brief_dec9: { title: '《建校工作简报》残页', tag: '双函之秘', place: '逸夫图书馆特藏室', desc: '1949年12月9日简报夹层里的铅笔批注：「铁函非止一函；十二·九子夜，先封一函于藏书楼地基，留一函待后日」。', body: '半张油印简报，纸边被火燎掉了一角。\n\n主文是建校筹备处汇报图书清点和校舍接收的套话，唯独右侧空白处有一行用 HB 铅笔写下、又被手指蹭淡的小字：\n\n「铁函非止一函。十二·九子夜，先封一函于藏书楼北基；十二·十七再封一函于钟阁。二函相证，缺一不可。」\n\n也就是说，我们在老礼堂铁函里找到的，只是「第二函」。还有一只更早封存、从没在任何失窃记录里出现过的「第一函」。' },
  c_cadastral_extract: { title: '地契另册抽条', tag: '1949 原始文书', place: '1949 · 建国初备课室', desc: '1949年12月8日，校舍地契与平面原图被人以「另册呈核」为由从公产总清册中抽走，经办批条署名顾鸿章。', body: '一张夹在副册脊缝里的窄纸条，纸质比清册新得多：\n\n「奉维持会管事谕：本埠北陵区校舍地契三纸、礼堂及藏书楼原平面墨线图一份，另册提出呈核，不计入移交公物总簿。」\n\n右下角毛笔签名：「顾鸿章」。\n\n沈知遥后来在 2026 年用铅笔描过这个名字——顾惟庸在家族校史展板上写的先祖名讳，正是「先考顾公讳鸿章」。原来七十七年前第一个伸手抽走地契的人，是顾惟庸的父亲。' },
  c_fang7_handwriting: { title: '带横杠的「7」', tag: '笔迹特征', place: '1949 · 建国初备课室', desc: '副册誊抄人写数字「7」时中间必加一道短横、作废处不涂黑而画双圈——典型会计方叔平的防伪书写习惯。', body: '副册上每一笔数字都写得极瘦极挺，唯独数字「7」中间多一道小横杠；写错的字不用墨团涂死，而是工工整整画上一个双圈，旁边再落一个小小的「叔」字花押。\n\n林知远在旁边批了一句：「叔平此习，防人添笔改数。七字加杠，双圈作废，后世银行亦沿用此法。」\n\n这是方叔平的字。七十七年后，要证明一本账是谁写的，有时候不靠签名，靠一个数字中间那道横杠。' },
  c_lamp_rafter_mark: { title: '房梁油灯熏痕', tag: '空间记忆', place: '1949 · 藏书楼内', desc: '你在 1949 年烘干浸水名单时记住的藏书楼梁架：北跨第三根松木大梁下有一道分叉烟炱痕，其上方有检修暗格。', body: '你替沈兰把湿名单举到油灯上方烘的时候，抬头看见了那根梁。\n\n藏书楼北跨第三根松木大梁，靠近烟囱烟道的位置被熏出一道「人」字形的分叉黑痕，黑痕上方的封檐板颜色比别处浅一圈——那里有一块可以推开的检修盖板。\n\n一九四九年你看过的地方，到了二〇二六年，还在原处。' },
  c_brick_key_spot: { title: '后墙第三块松砖', tag: '跨时空藏处', place: '1949 · 藏书楼后巷', desc: '你在 1949 年雪夜里亲眼看见顾承业把一枚小铜钥匙塞进藏书楼后墙根第三块松动的青砖后面。', body: '顾承业左右看了三遍巷子，蹲在积雪里，用指尖抠开后墙根从下往上数第三块、从左往右数第二块青砖。\n\n砖后面是个用旧棉絮塞着的浅洞。他把一把黄铜小钥匙用油纸裹了三层塞进去，又把砖推回原位。\n\n七十七年的雨雪冻融，足够让砖缝里的棉絮烂掉，也足够让一把黄铜钥匙在黑暗里安安静静地等一个人来。' },
  c_cadastral_no: { title: '地契另册档号', tag: '1949 夜潜所得', place: '1949 · 藏书楼书架间', desc: '在 1949 年藏书楼抄下的另册封脊编号：「建地字 · 己丑 · 第柒号」，注明「正本存校务处铁柜，副本另置」。', body: '蓝色布面薄册子的书脊上贴着白纸条：\n\n「建地字 · 己丑 · 第柒号」\n「校舍地权与地基图说（另册）」\n\n扉页下方盖着蓝戳：「正本存校务处铁柜，副本另置」。正是这本册子，后来既不在移交清单里，也不在失窃清单里——它像凭空蒸发了一样，被人抹掉了存在过的痕迹。' },
  c_tin_box_note: { title: '饼干铁盒粉笔字', tag: '人物细节', place: '1949 · 藏书楼夹层', desc: '韩老实在夹层铁盒盖上用粉笔写了三个小字「留后生」，盒内除了备用钥匙还有一把齿纹特殊的扁钥匙。', body: '铁盒是当年洋饼干盒改的杂物匣，盖上用白色粉笔画了一个倒过来的钟，旁边三个不太工整的粉笔字：「留后生」。\n\n盒里除了藏书楼旧门锁的备用钥匙，还有一把扁平的、只有两道齿的小铁钥匙——韩老实说，那是开地基暗沟砖龛外挡板的。' },
  c_gu49_confession: { title: '顾承业的铅笔忏悔字', tag: '跨时空因果 · A', place: '2026 · 藏书楼后墙铁盒', desc: '【因你在 1949 年劝顾承业为自己留一条退路】铁盒里多出一页他当年夹进棉衣夹层又悄悄抽出的铅笔字据，承认了另册抽条与伪清册调换的内情。', body: '一张被汗浸得发软的毛边纸，折痕处几乎磨断：\n\n「余顾承业，今夜所为，非不知愧。另册抽条、地契不入公簿、伪清册充数诸事，皆奉顾鸿章管事之命，余手书副册留证，不敢毁，亦不敢献。若异日此纸重见天日，愿后人知当日维持会中，尚有未泯良心之人，亦有不得不低头之人。己丑腊月初，顾承业书。」\n\n在他本来的人生里，这页纸该跟着他进棺材，或者烂在他家箱底。因为你那晚在雪里对他说了一句话，他把它留在了砖后。' },
  c_wax_seal_rubbing: { title: '蜡纸骑缝正印拓', tag: '跨时空因果 · B', place: '2026 · 藏书楼后墙铁盒', desc: '【因你在 1949 年教顾承业在盖章时垫一张薄蜡纸】印章在蜡纸上留下了最清晰、未经任何事后填补的第一道正印章纹，与伪清册上的翻盖印截然不同。', body: '半张半透明薄蜡纸，上面一枚深红色的骑缝正印章纹清晰得像刚刚盖下——连印泥里细微的朱砂颗粒和印石左下角那一点崩缺都纤毫毕现。\n\n顾承业当年按着你说的话，把这张蜡纸垫在了真副册封皮底下盖章。他把蜡纸和真副册拆开后，将蜡纸塞进了一只铁盒。\n\n七十七年后，伪清册上那个翻盖了三次的模糊印章在这张蜡纸面前无所遁形。纸会撒谎，印泥第一次落纸的样子不会。' },
  c_brick_verse: { title: '校徽背面的浮刻', tag: '时空回响', place: '2026 · 逸夫图书馆', desc: '聆忆结束后，铜校徽背面「12·3·7」下方多出一道极浅的刻痕，侧光下显出「北基第三砖」四个小字。', body: '不是谁新刻上去的——铜面上的包浆严丝合缝，像是七十七年前就刻好、只是一直看不见，直到这次聆忆结束才浮出来。\n\n四个极细的小字：「北基 · 三砖」。\n\n下面还有一个更淡的数字「三」——对应的不是后墙根第三块砖，而是北侧排水暗沟台阶下的第三层砖。' },
  c_fang_1953_note: { title: '1953 年方叔平复查纸条', tag: '年代证物', place: '2026 · 藏书楼后墙松砖铁盒', desc: '1953年11月4日，方叔平曾按线索回来查过藏书楼藏处，留下了「不敢擅动，留待公断」的字条，与老门卫执勤簿同一天。', body: '牛皮纸烟盒拆开的硬卡纸上，用蓝黑钢笔写着工整的小楷，那个「7」字中间依旧带着一道小横杠：\n\n「己丑冬事，余亦经手人之一。今复查北墙藏处，外锁未启，内证犹存。然时局方定，余一介微员，不敢擅启公函以招祸，亦不忍毁之。将此钥原样封回，留待后来者公断。\n\n方叔平 谨识\n一九五三年十一月四日」\n\n一九五三年十一月四日——正是老门卫王师傅父亲在执勤簿上写下「小韩替学校挨了一回冤」的同一天！' },
  c_ded_two_caskets: { title: '推论：两只铁函，互为表里', tag: '推理结论', place: '线索推理板', desc: '1949年共封存两只铁函：12月9日藏书楼北基「第一函」（藏地权与权属底稿），12月17日钟阁「第二函」（藏清白账证与信函）。', body: '12月9日封进藏书楼北基的「第一函」，装的是顾鸿章最怕被人找到的地权与移交原始凭证；12月17日封进钟阁夹壁的「第二函」，装的是证明韩老实与师生清白的账证与见证信。\n\n两函分开藏，是因为林知远他们料到：万一一处被搜走，另一处还能替自己作证。\n\n而铜校徽背面「12·3·7」与「北基三砖」，就是把这两处藏处重新串起来的钥匙。' },

  // ==================== 第 4 章《幕布后的墙》 ====================
  c_club_merge: { title: '活动室清退合并评估表', tag: '提前清场证据', place: '社团联合办公室公示窗', desc: '戏剧社、航模社等五间活动室清退批复模板完全相同，签发日期比顾惟庸公开提出捐赠仪式还早十一天。', body: '表格右下角印着机打编号，日期栏清一色是同一日——比全校第一次听说「校史焕新捐赠仪式」这个名目的日子，早了整整十一天。\n\n批复理由栏一字不差，连标点都一样：「经现场实测，房屋结构老化，且无保留使用必要，配合校史文化展陈中心升级改造统一收回。」\n\n先有人决定要拆这些屋子，后有人补办了「整改」的纸。' },
  c_lu_original_form: { title: '集训名单派遣底联', tag: '反转线索', place: '物理教研室档案夹', desc: '集训名单未涂改的底联显示：原指导教师栏写的是「刘鹤年（本校物理教师）」，被改成外聘「惟庸物理工作室」；所谓「顾」字实为「刘」的连笔草写。', body: '压在教研室点名册底下的第一联底单，没有人用涂改液动过。\n\n指导教师栏蓝黑钢笔写着三个字：「刘鹤年」。\n\n在后来的正式名单上，「刘鹤年」三个字被涂改液盖掉，换成了打印体「外聘专家指导（惟庸物理工作室）」。陆青梧之前对着光看涂改液底下的笔画，把草写的「刘」和批注栏露出的半个字看成了「顾」。\n\n不是某个姓氏在名单上，而是一间挂着教育名头的商业工作室，要换掉学校真正的老师。而底单上代签「知悉」两个字的，是周叙白。' },
  c_repair_secret_ledger: { title: '修缮暗账与借据抄本', tag: '历史铁证', place: '老排练厅墙内夹层', desc: '五十年代校工互助会秘密抄录的修缮暗账：礼堂西侧私挖储藏窖导致地基空鼓，工程款虚报；老排练厅隔墙被人为加厚掩洞。', body: '一本小学生横格本大小的薄册子，封面用毛笔写着「匠人工账 · 勿外传」。\n\n里面一笔一笔记得清清楚楚：\n「五四年三月，西廊下挖窖二丈深，图纸上无此窖。砖工老耿问，管事骂回。」\n「五四年六月，报洋灰（水泥）四十吨，实到二十二吨。差额折款记外账。」\n\n最后一页解释了老排练厅墙为什么厚得反常：「隔墙原为一尺，五八年为遮西窖暗道通风口，外垒砖夹墙，厚二尺八。夹层内留校工互助会手抄账一册，后人见此册，知墙非无故厚也。」\n\n第1章方主任带人拿测距仪量的墙厚，原来厚在这里！' },
  c_addr_89: { title: '黄河南大街 89 号租单残角', tag: '关键地址', place: '老排练厅墙内夹层', desc: '夹在修缮暗账里的一张旧仓库租赁单残角，地址写着「黄河南大街 89 号」，角落盖着一枚早期「惟庸兴业」字样的旧戳。', body: '一张发脆的薄棉纸，只剩右上角三分之一：\n\n「……仓库租赁契约（副联）」\n「座落：本市黄河南大街 89 号（原北货栈后院砖库）」\n「租期：自一九八九年……」\n\n右下角的骑缝章只剩两个字，笔锋是隶意的老宋体：「惟庸」。\n\n一九八九年、黄河南大街 89 号、惟庸——这间私挖的地窖当年运出去的东西，后来去了哪里？这个地址是一条直通旧库的线。' },
  c_shenlan_diary: { title: '沈兰 1958 年日记残页', tag: '迟到九年的话', place: '老排练厅墙内夹层', desc: '沈兰1958年回校想见韩老实被阻拦，把誊抄的《护书人名簿》藏进排练厅夹层，写下「等一个肯为不相干的人掉眼泪的孩子」。', body: '蓝黑钢笔字，比1949年的字迹沉稳了许多，纸角有水渍洇开的痕迹。\n\n「一九五八年十一月，回校。想去总务后院看韩大叔，守门的换了人，问我找谁，我说找一位姓韩的老校工。那人说：『贼还有什么好看的？』\n\n我在门外站了半个钟头，没敢报名字。韩大叔替我、替书、替这所学校背了九年黑锅，我连进去说一句『我信你』都不敢。\n\n我把当年大家凑钱凑书的名簿重新抄了一份，连书签一起封在这墙里。不寄出去了，这年头揣着别人的名字太险。将来若有一个肯为不相干的人名字掉眼泪的孩子找到这里，这册名字，就交给这个孩子。」' },
  c_roster_names: { title: '《护书人名簿》', tag: '群像名录', place: '老排练厅墙内夹层', desc: '沈兰手抄的建校互助人名与捐献明细册，扉页有林知远题签，末页夹着一张「赠淑云学妹」的小书签。', body: '册子不厚，密密麻麻记了四十七个人名：捐白菜的工友、捐旧课本的学生、把陪嫁银镯子折成煤钱的校工家属、誊写账目的方叔平、守夜抬箱的韩老实。\n\n扉页是林知远清瘦挺拔的字：「书有价，人心无价。——己丑冬护书同志录」。\n\n翻到最后一页，一张裁成细长条的牛皮纸书签滑了出来。正面写着一行娟秀的小楷：「赠淑云学妹：书会旧，人会老，这句话你替学姐记着——钟一响，别怕，钟是替好人敲的。」' },
  c_fang_inkstone: { title: '方叔平旧砚与私章', tag: '方砚秋的秘密', place: '方砚秋办公室', desc: '方砚秋锁在抽屉深处的旧端砚底刻「叔平」，以及他未走展陈中心流程、直接用自己的私章批下的礼堂使用许可。', body: '砚台是极普通的一方老端砚，边角磕掉了一小块，砚底刻着一个极小的「叔平」。\n\n方砚秋把它拿在手里摩挲了很久，又把它原样放回绒布里锁进抽屉。然后他拉过一张没有抬头的便笺，写下「准戏剧社今晚使用老礼堂舞台一小时」，落款没有写「教导主任方砚秋」，而是盖了一枚私刻的小章——方。\n\n「别经过筹备组，别经过展陈中心。」他说，「就用我这枚章。」' },
  c_grandma_card: { title: '外婆的旧借书卡', tag: '外婆的遗物', place: '沈知遥随身珍藏', desc: '沈知遥一直随身塑封带着一张外婆遗物里的老借书卡，借书人「周淑云」，背面写着「钟一响，别怕」。', body: '一张只有掌心一半大的泛黄卡片，被沈知遥用透明塑封膜仔细封着，边角都磨圆了。\n\n正面印着老式的借书栏：\n书名：《呐喊》\n借书人：周淑云\n班级：一年丙班\n日期：一九四九年十一月\n\n背面是铅笔写的歪歪扭扭的四个字：「别怕，钟响。」——像小孩子学大人说话。\n\n沈知遥说：「我外婆走的时候糊里糊涂的，手里就攥着这张卡。我把它塑封了带在身上十几年，一直想不通她为什么记了一辈子一句话。」' },
  c_gu_forgery_plan: { title: '「赝品」鉴定局', tag: '反派下一步', place: '老礼堂侧门散场处', desc: '周叙白透露顾惟庸不打算抢证据，而是要在捐赠仪式上请「专家」当众把原始纸品鉴定成现代仿造，并出示一枚仿刻的倒钟印模。', body: '散场后的雨棚下，周叙白脸色苍白，声音压得很低。\n\n「他要换打法了。你们今晚把这事在台上唱出来，他明天就能请电视台的人来。」\n\n「他办公室保险柜里有一枚新刻的黄铜印模，倒钟纹，比真的还精致。还有一沓做旧的纸和一盒老印泥。下周捐赠仪式上，他会请一位省里来的鉴定师当场『验明正身』，说你手里的信和账都是学生恶作剧做旧的赝品。」\n\n「纸是真的，他说纸是假的。你们得先找到能证明纸和印从哪来的硬东西——比如那枚真的印模，或者没被动过的原封印泥。」' },

  // 共用：跨章可用线索
  c_lu_encouraged_note: { title: '陆青梧擦掉的泪痕', tag: '人物成长', place: '排练厅后台', desc: '陆青梧第一次没有躲开别人的目光，主动把被撕碎的物理竞赛报名表一点点拼好，决定留下来考自己的试、查自己的账。', body: '拼起来的报名表上还有透明胶带的痕迹。陆青梧用铅笔在背面写了一行字：「我的位子不是谁赏的，是我一道题一道题做出来的。」\n\n他把纸折好递给沈知遥：「如果校报要写一篇关于『名单』的报道，把我的名字写上去。」' }
};

const ST_ITEMS = {
  badge49: { name: '1949 旧铜校徽', desc: '背面刻着「明心」与「12·3·7」，温热微沉。' },
  letter49: { name: '1949 未寄信', desc: '牛皮纸信封与半张残信，火漆印是倒钟纹。' },
  card_key: { name: '老目录柜铜拉手', desc: '12排3列7格抽屉被卡死，铜拉手勉强能借力拉开。' },
  patrol_card: { name: '临时巡更卡', desc: '韩立冬工具柜上的备用巡更感应卡，刷卡时会留下一条巡检记录。' },
  key_1949_brass: { name: '1949 小铜钥匙', desc: '从藏书楼后墙铁盒里取出的老挂锁钥匙，齿痕对应藏书楼北基旧暗沟铁栅锁。' },
  hall_pass_1h: { name: '礼堂舞台一小时许可', desc: '方砚秋亲笔批条，盖他私人印章「方」，不经过展陈中心系统。' },
  bookmark_shuyun: { name: '「赠淑云」书签', desc: '夹在《护书人名簿》末页的细长牛皮纸书签，写着「赠淑云学妹」与那句关于钟的话。' }
};

function StCharDef(sp) {
  if (sp === 'me') return Object.assign({}, ST_CHARS.me, { name: (window.__stState && window.__stState.heroName) || ST_CHARS.me.name });
  if (sp === 'inner') return Object.assign({}, ST_CHARS.inner, { name: (window.__stState && window.__stState.heroName) || '我' });
  return ST_CHARS[sp] || { name: sp || '', role: '', color: '#c2a05c', moods: {} };
}
function StPortraitUrl(sp, mood) {
  const c = ST_CHARS[sp];
  if (!c || !c.moods) return '';
  const k = c.moods[mood || 'normal'] || c.moods.normal;
  return (k && ST_ASSETS[k]) || '';
}
function StVar(S, k, dflt = 0) { return typeof S.vars[k] === 'number' ? S.vars[k] : dflt; }
function StBond(S, id) { return StVar(S, 'bond_' + id, 0); }

function StCond(S, c) {
  if (!c) return true;
  if (typeof c === 'function') { try { return !!c(S); } catch (e) { return false; } }
  if (typeof c !== 'object') return !!c;
  if (c.flag && !S.flags[c.flag]) return false;
  if (c.flagNot && S.flags[c.flagNot]) return false;
  if (c.flagsAll && !c.flagsAll.every(f => !!S.flags[f])) return false;
  if (c.clues && !c.clues.every(k => S.clues.includes(k))) return false;
  if (c.noClues && c.noClues.some(k => S.clues.includes(k))) return false;
  if (c.items && !c.items.every(k => S.items.includes(k))) return false;
  if (c.vars) {
    for (const k of Object.keys(c.vars)) {
      const rule = c.vars[k], v = StVar(S, k, 0);
      if (typeof rule === 'number') { if (v !== rule) return false; }
      else {
        if (rule.min != null && v < rule.min) return false;
        if (rule.max != null && v > rule.max) return false;
        if (rule.eq != null && v !== rule.eq) return false;
      }
    }
  }
  if (c.bond) { for (const k of Object.keys(c.bond)) { const b = StBond(S, k), r = c.bond[k]; if (r.min != null && b < r.min) return false; if (r.max != null && b > r.max) return false; } }
  if (c.nodeOk) { try { if (!c.nodeOk(S)) return false; } catch (e) { return false; } }
  return true;
}

function StFx(S, fx, collectToast) {
  const out = { clues: [], vars: [], flags: [] };
  if (!fx) return out;
  if (typeof fx === 'function') { fx(S, out); return out; }
  if (fx.set) for (const k of Object.keys(fx.set)) S.vars[k] = fx.set[k];
  if (fx.vars) for (const k of Object.keys(fx.vars)) {
    const d = fx.vars[k];
    S.vars[k] = StClamp(StVar(S, k, 0) + d, -99, 999);
    if (d !== 0) out.vars.push({ k, d });
  }
  if (fx.flags) for (const k of Object.keys(fx.flags)) S.flags[k] = fx.flags[k];
  if (fx.clues) for (const id of (Array.isArray(fx.clues) ? fx.clues : [fx.clues])) {
    if (ST_CLUES[id] && !S.clues.includes(id)) { S.clues.push(id); out.clues.push(id); }
  }
  if (fx.loseClues) S.clues = S.clues.filter(x => !(Array.isArray(fx.loseClues) ? fx.loseClues : [fx.loseClues]).includes(x));
  if (fx.items) for (const id of (Array.isArray(fx.items) ? fx.items : [fx.items])) {
    if (ST_ITEMS[id] && !S.items.includes(id)) S.items.push(id);
  }
  if (fx.loseItems) S.items = S.items.filter(x => !(Array.isArray(fx.loseItems) ? fx.loseItems : [fx.loseItems]).includes(x));
  if (fx.deduce) {
    const arr = Array.isArray(fx.deduce) ? fx.deduce : [fx.deduce];
    for (const d of arr) if (d && d.t && !S.deductions.some(x => x.t === d.t)) S.deductions.push({ t: d.t, d: d.d || '' });
  }
  if (fx.note) {
    const list = Array.isArray(fx.note) ? fx.note : [fx.note];
    for (const n of list) if (n && n.char && n.text) {
      const Sref = S; Sref.notes = Sref.notes || {};
      (Sref.notes[n.char] = Sref.notes[n.char] || []).push(n.text);
      out.metaNote = out.metaNote || [];
      out.metaNote.push(n);
    }
  }
  if (collectToast) collectToast(out);
  return out;
}
