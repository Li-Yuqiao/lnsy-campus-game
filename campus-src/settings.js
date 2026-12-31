const fields45=[
 ['res','渲染比例','70,85,100,115'],['cap','帧率上限','0,60,90,120,144','不限,60,90,120,144'],
 ['shadow','阴影','-1,0,1024,2048,4096','跟随预设,关闭,1024,2048,4096'],
 ['tex','电影档贴图','0,1,2,4','自动,基础,优先 2K,优先 4K'],
 ['distance','远景细节','0.65,1,1.25','近,标准,远'],['green','植被密度','0.5,0.8,1','稀疏,适中,完整'],
 ['auto','自动调节'],['reflect','水面和积水反射'],['taa','电影档 · 时间抗锯齿'],['ssr','电影档 · 雨后屏幕空间反射'],['stats','性能和网络数据'],['voice','本地语音校园广播'],['extra','校园生活和近景细节']
];
const opt45={res:100,cap:0,shadow:-1,tex:0,distance:1,green:1,auto:true,reflect:true,taa:false,ssr:false,stats:false,voice:false,extra:true};
try{const saved=JSON.parse(localStorage.getItem('campus.options45')||'{}');for(const [key,,values] of fields45)if(values?typeof saved[key]==='number'&&values.split(',').includes(String(saved[key])):typeof saved[key]==='boolean')opt45[key]=saved[key]}catch{}
let next45=0,room45=null,panel45=null,version45=0;
function releaseHD45(){
 hdEpoch45++;hdTask23=null;
 const old=[...hdPhotos23.values()];hdPhotos23.clear();hdMean23.clear();
 if(hdApplied23)applyHD23();
 for(const tex of old)tex.dispose();
}
