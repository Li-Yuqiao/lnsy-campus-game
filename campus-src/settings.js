const fields45=[
 ['guardDiff','保安难度','0,1,2','轻松,普通,困难'],
 ['first','第一人称灵敏度 %','40,60,80,100,120,150,180'],['third','第三人称灵敏度 %','40,60,80,100,120,150,180'],
 ['shake','战斗镜头晃动 %','0,25,50,75,100'],['slow','击杀慢动作 %','0,25,50,75,100'],['rumble','手柄震动 %','0,25,50,75,100'],
 ['guns','战斗音量 %','0,25,50,75,100'],['amb','环境音量 %','0,25,50,75,100'],['music','音乐音量 %','0,25,50,75,100'],
 ['dynamic','移动时自适应分辨率'],
 ['res','渲染比例','70,85,100,115'],['cap','帧率上限','0,60,90,120,144','不限,60,90,120,144'],
 ['shadow','阴影','-1,0,1024,2048,4096','跟随预设,关闭,1024,2048,4096'],
 ['tex','电影档贴图','0,1,2,4','自动,基础,优先 2K,优先 4K'],
 ['distance','远景细节','0.65,1,1.25','近,标准,远'],['green','植被密度','0.5,0.8,1','稀疏,适中,完整'],
 ['auto','自动调节'],['reflect','水面和积水反射'],['taa','电影档 · 时间抗锯齿'],['ssr','电影档 · 雨后屏幕空间反射'],['stats','性能和网络数据'],['voice','本地语音校园广播'],['extra','校园生活和近景细节']
];
const opt45={guardDiff:1,first:100,third:100,shake:75,slow:100,rumble:100,guns:100,amb:100,music:100,dynamic:true,res:100,cap:0,shadow:-1,tex:0,distance:1,green:1,auto:true,reflect:true,taa:false,ssr:false,stats:false,voice:false,extra:true};
try{const saved=JSON.parse(localStorage.getItem('campus.options45')||'{}');for(const [key,,values] of fields45)if(values?typeof saved[key]==='number'&&values.split(',').includes(String(saved[key])):typeof saved[key]==='boolean')opt45[key]=saved[key]}catch{}
let next45=0,room45=null,panel45=null,version45=0;
let combatBus46=null,motionScale46=1,fastUntil46=0,resizeAt46=0;
function gunOutput46(ctx){
 if(!combatBus46||combatBus46.context!==ctx){
  combatBus46=ctx.createGain();combatBus46.gain.value=opt45.guns/100;combatBus46.connect(ctx.destination)
 }
 return combatBus46
}
function refreshMix46(){
 for(const [bus,key] of [[combatBus46,'guns'],[Je?.music46,'music'],[Je?.amb46,'amb']])if(bus?.context?.state!=='closed'&&bus)bus.gain.setTargetAtTime(opt45[key]/100,bus.context.currentTime,.025)
}
function releaseHD45(){
 hdEpoch45++;hdTask23=null;
 const old=[...hdPhotos23.values()];hdPhotos23.clear();hdMean23.clear();
 if(hdApplied23)applyHD23();else syncPomTex23();
 for(const tex of old)tex.dispose();
}
