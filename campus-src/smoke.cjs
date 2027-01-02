// Offline smoke tests with mock DOM, audio, timing, images and renderer. No network calls.
const fs=require('fs'),html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').replaceAll('\r\n','\n')
const world=JSON.parse(html.split('window.__CAMPUS_WORLD__=')[1].split('</script>')[0].trim().replace(/;$/,''))
const fn=()=>{},stub=new Proxy(fn,{get(t,k){if(k===Symbol.toPrimitive)return ()=>0;if(k===Symbol.iterator)return function*(){};if(k==='then')return;return stub},apply(){return stub}})
function element(){return new Proxy({style:{setProperty:fn,removeProperty:fn},classList:stub,dataset:{},children:Array.from({length:14},()=>new Proxy({style:{setProperty:fn,removeProperty:fn},classList:stub,dataset:{}},{get:(t,k)=>t[k]??stub})),width:1,height:1,innerHTML:'',textContent:'',value:'',getContext:()=>ctx,querySelectorAll:()=>[],querySelector:()=>element(),getAttribute:()=>null,relList:{supports:()=>true}}, {get:(o,k)=>k in o?o[k]:stub})}
const ctx=new Proxy({measureText:()=>({width:85}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]??stub})
const els={};global.window=global;global.__CAMPUS_WORLD__=world;global.location=new URL('https://example.invalid/?debug&t=2')
Object.assign(global,{innerWidth:1000,innerHeight:650,devicePixelRatio:1,localStorage:{getItem:()=>null,setItem:fn},matchMedia:()=>({matches:false}),requestAnimationFrame:cb=>{if(cb.name!=='yf')queueMicrotask(()=>cb(10))},addEventListener:fn,removeEventListener:fn,document:{createElement:element,createElementNS:element,body:element(),head:element(),documentElement:element(),addEventListener:fn,querySelectorAll:()=>[],querySelector:()=>element(),getElementById:id=>els[id]??=element()},Image:class{constructor(){this.width=this.naturalWidth=512;this.height=this.naturalHeight=512;this.complete=true}decode(){return Promise.resolve()}},fetch:async()=>{throw Error("offline")},setTimeout:(cb)=>{queueMicrotask(cb);return 1},setInterval:()=>1,history:stub,HTMLElement:class{},HTMLCanvasElement:class{},getComputedStyle:()=>stub})
global.mockRenderer=new Proxy({shadowMap:{},capabilities:{maxTextureSize:4096,getMaxAnisotropy:()=>4},extensions:{has:()=>false},getContext:()=>({getExtension:()=>null}),getRenderTarget:()=>null,domElement:element(),getPixelRatio:()=>1},{get:(o,k)=>o[k]??stub})
let code=html.split('<script type="module">')[1].split('</script>')[0].replace(/const renderer=new O2\(\{canvas:Di,.*?\}\);/,'const renderer=mockRenderer;').replace('Yx();\n','await Yx();\n')
code=code.replace('return {update,overlay,hand,release,mounted26,','return {probe48:{block,pvAimHit,cpAimHit},update,overlay,hand,release,mounted26,');
code+='\nif(!va)throw Error("boot failed");console.log("loaded",hn.children.length,Vn.birds.length,tf.people.length);$e=true;nt.enabled=true;let tmTest39=performance.now()+2000;for(let w of ["clear","rain","snow","thunder","fog","overcast"]){Oe.setSeason("夏");$t.setWeather(w,true);for(let i=0;i<10;i++){nt.viewMode=i%2;lockedDelta34(nt,{movementX:15,movementY:i===2?-1300:2},.0022,.0022);renderCampusFrame(tmTest39+=34);if(!Number.isFinite(Ke.position.x+Ke.position.y+Ke.position.z+nt.pitch)||Math.abs(nt.pitch)>1)throw Error("camera")}console.log(w,tf.people.filter(p=>!p.away37).length,Ke.position.toArray(),air38.rain.value)}'

code+='\n'+String.raw`
{
 // The facade detail batch must contain roof equipment only: no downspouts, clamps or ground outlets.
 const roofNames=['\u79d1\u6280\u697c','\u9ad8\u4e00\u9ad8\u4e8c\u6559\u5b66\u697c','\u9ad8\u4e09\u6559\u5b66\u697c','\u56fe\u4e66\u9986'];
 const roofMin=Math.min(...Oe.data.buildings.filter(b=>roofNames.includes(b.name)).map(b=>b.height));
 if(!Number.isFinite(roofMin)||!Oe.facade46?.length)throw Error('missing preserved roof detail');
 for(const mesh of Oe.facade46){
  const pos=mesh.geometry.attributes.position;
  for(let i=0;i<pos.count;i++)if(pos.getY(i)<roofMin-.01)throw Error('unexpected wall plumbing geometry');
 }
 console.log('PASS exterior details contain roof geometry only',Oe.facade46.length);
}
`;
code+='\n'+String.raw`
{
 const check=(b,label)=>{if(!b)throw Error(label)};
 const walkIn=r=>{
  const p=doorPoint48(r.anchor,1.4);nt.enabled=true;nt.place(p.x,p.z,r.anchor.yaw);nt.keys.add('KeyW');
  for(let i=0;i<130&&!indoorRoom48(nt.position.x,nt.position.z);i++)advancePlayer19(nt,.018);
  const result=indoorRoom48(nt.position.x,nt.position.z)===r;nt.resetInput();return result
 };
 const walkOut=r=>{
  const p=world48(r,0,10.05);nt.enabled=true;nt.place(p.x,p.z,r.yaw+Math.PI);nt.keys.add('KeyW');
  for(let i=0;i<130&&indoorRoom48(nt.position.x,nt.position.z)===r;i++)advancePlayer19(nt,.018);
  const result=!indoorRoom48(nt.position.x,nt.position.z);nt.resetInput();return result
 };
 Object.defineProperty(B,'paused',{value:false,configurable:true});Object.defineProperty(B,'photoOpen',{value:false,configurable:true});
 check(sharedRooms48.length===7,'seven shared physical rooms');
 for(const r of sharedRooms48){
  check(indoorRoom48(r.spawn.x,r.spawn.z)===r,'spawn location');
  check(!Ji(r.spawn.x,r.spawn.z,.28,Oe.colliders).hit,'walkable shared spawn '+r.id);
  check(!indoorRoom48(r.anchor.x,r.anchor.z)&&clear23(r.anchor.x,r.anchor.z),'valid exterior doorway '+r.id);
  if(r.name.includes('教学楼')||r.name==='科技楼'){
   check(r.root.children.some(m=>m.name==='teaching-wing-50'),'detailed interior '+r.name);
   function route(x,z,dx,dz,n){
    for(let i=0;i<=n;i++){
     const p=world48(r,x+i*dx,z+i*dz);
     check(!Ji(p.x,p.z,.42,Oe.colliders).hit,'blocked '+[r.name,x+i*dx,z+i*dz])
    }
   }
   route(0,10.5,0,-.1,208);
   if(r.name.includes('教学楼'))for(const s of [-1,1])for(const z of [-8,0]){
    for(const t of [-1,1])route(0,z+2.96*t,.1*s,0,32);
    for(const u of [3.89,6.49])route(s*u,z-2.96,0,.1,59)
   }
  }
  const wall=world48(r,9,0);
  check(Ji(wall.x,wall.z,.24,Oe.colliders).hit,'physical room wall '+r.id);
  const inside=roomSpawn48(r,r.spawn,4);
  check(inside&&indoorRoom48(inside.x,inside.z)===r,'indoor opponent spawn');
  nt.place(r.anchor.x,r.anchor.z,r.anchor.yaw);nt.enabled=true;
  check(walkIn(r),'walk enters in free roam '+r.id+' '+JSON.stringify([nt.position.x,nt.position.z,r.anchor]));
  check(indoorRoom48(nt.position.x,nt.position.z)===r&&r.root.visible,'shared scene visible');
  const startLocal=local48(r,nt.position.x,nt.position.z);
  nt.keys.add('KeyW');for(let j=0;j<90;j++)advancePlayer19(nt,.018);nt.resetInput();
  check(local48(r,nt.position.x,nt.position.z).z<startLocal.z-.3&&indoorRoom48(nt.position.x,nt.position.z)===r,'normal player walks indoors '+r.id);
  check(walkOut(r)&&Math.hypot(nt.position.x-r.anchor.x,nt.position.z-r.anchor.z)<2,'walk exits with no key '+r.id);
 }
 console.log('PASS seven shared rooms, doors, walls, entry and exit',sharedRooms48.map(r=>[r.id,r.anchor.x,r.anchor.z,r.base]));
 {
  nt.place(-57,-37,0);nt.onGround=true;nt.wade=1;
  check(Oe.isWater(-57,-37)&&Oe.floorAt(-57,-37)<.05,'water position');
  const counts=[];
  for(const hz of [30,60,144]){
   nt.place(-57,-37,0);nt.wade=1;nt.velocity.set(0,0,2);
   let count=0;
   for(let i=0;i<2*hz;i++){
    Xl+=1/hz;nt.position.z+=2/hz;
    const prev=nt.nextStep47;nt.stepWater47(1/hz);
    if(nt.nextStep47!==prev)count++
   }
   counts.push(count);
   const old=nt.steps47.slice();nt.velocity.set(0,0,0);
   for(let j=0;j<hz*2;j++){Xl+=1/hz;nt.stepWater47(1/hz)}
   check(nt.steps47.every((n,i)=>Number.isFinite(n)&&n===old[i]),'no spawn on idle');
   check([0,1,2,3,4,5].every(i=>Xl-old[4*i+2]>1.36),'wake decay')
  }
  check(counts[0]>3&&Math.max(...counts)-Math.min(...counts)<=1,'distance cadence');
  nt.place(-92,-1,0);nt.wade=0;nt.velocity.set(1,0,0);nt.position.x+=.1;nt.stepWater47(.05);
  check(!nt.steps47.some(Boolean),'no land ripples');
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <opaque_fragment>'};
  Oe.waterMat.onBeforeCompile(shader);
  check(shader.uniforms.steps47.value.length===24&&shader.fragmentShader.includes('wake47')&&shader.fragmentShader.includes('textureGrad(bed'),'water uniforms');
  console.log('PASS pond 30/60/144 Hz',counts);
 }
 const inbox=[],host={id:'host',name:'A',team:'ffa'},peer={id:'peer',name:'B',team:'ffa'},now=Date.now();
 const send=MP.cloudPubRoom;
 Object.assign(MP,{id:'host',host:true,inGame:true,game:{players:[host],seed:12},room:{players:[host],mode:'campus',started:true},cloud:{code:'ABCD',hostId:'host',connected:true,seen:{},lastTick:now,lastRecv:now,tickN:0},cloudPubRoom(packet){inbox.push(packet)}});
 const join=id=>MP.cloudBus(MP.roomTopic('ABCD'),JSON.stringify({t:'hi',from:id,name:id}));
 join('peer');join('peer');
 check(MP.room.players.length===2&&MP.game.players.length===2,'midgame join/rejoin');
 MP.cloud.seen.peer=now-46000;MP.cloud.away46={peer:now-46000};MP.cloudTick();
 check(MP.room.players.length===2,'background grace');
 MP.cloud.away46.peer=0;MP.cloudTick();check(MP.room.players.length===1,'unresponsive peer');
 MP.room.mode='ctf';join('ctf-new');check(MP.room.players.length===1,'closed match');
 MP.room.mode='campus';for(let i=0;i<16;i++)join('late'+i);
 check(MP.room.players.length===16&&inbox.at(-1).t==='error','room limit');
 MP.cloudPubRoom=send;MP.cloud=null;MP.room=null;MP.inGame=false;
 nt.pitch=0;nt.pendingPitch=0;ignoreUntil46=0;
 for(let j=0;j<8;j++){lockedDelta34(nt,{movementX:10,movementY:-179},.0022,.0022);nt.applyPendingLook(.016)}
 check(nt.pitch===0,'vertical discontinuity');
 lockedDelta34(nt,{movementX:4,movementY:7},.0022,.0022);nt.applyPendingLook(.016);check(nt.pitch<0,'normal movement');
 const decode=Image.prototype.decode;let peak=0,running=0;
 Image.prototype.decode=async function(){peak=Math.max(peak,++running);await Promise.resolve();running--;return true};
 releaseHD45();Hr('cine');check(settle23-performance.now()>18000,'settle');
 await hdTask23;check(peak<=3&&hdPhotos23.size===18,'texture concurrency');
 Hr('medium');check(!hdPhotos23.size&&!hdApplied23,'texture release');
 Hr('cine');await hdTask23;check(hdPhotos23.size===18,'cine texture count');
 Hr('ultra');await hdTask23;check(ultra23&&activeQuality==='cine'&&hdPhotos23.size===23&&peak<=3&&pomAmt23.value===1,'ultra maps and bounded concurrency');
 opt45.taa=true;opt45.ssr=true;const ultraCine=newCine23();ultraCine();ultraCine();ultraCine.dispose();
 Hr('medium');check(!ultra23&&!hdPhotos23.size&&pomAmt23.value===0&&!pomHAsphalt23.value&&!soilTex23.value,'ultra texture release');
 Hr('ultra');const ultraLate=hdTask23;Hr('medium');await ultraLate;check(!hdPhotos23.size&&!pomAmt23.value,'ultra stale callback');
 const late=loadHD23();releaseHD45();await late;check(!hdPhotos23.size,'stale texture callback');Image.prototype.decode=decode;
 console.log('PASS ultra preset, TAA, texture concurrency and release');
 opt45.taa=true;opt45.ssr=true;const cine=newCine23();cine();cine();cine.dispose();
 for(const name of names45){room45=makeRoom45(name);room45.keys.KeyW=true;for(let j=0;j<90;j++)drawRoom45(1000+j*16);check(room45.cam.position.z<10,'room '+name);room45.dispose();room45=null}
 const fx=new Ny39(hn,Ke);let seed=1,full=0,used=0;
 Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let j=0;j<720;j++){
  if(j<300&&j%10===0){fx._roll=()=>j/10%10;fx._launch(true)}
  fx._step(1/60);
  for(const pool of [fx.main,fx.small])if(pool.mesh.visible){
   full+=pool.tCap*264;
   for(const attr of [pool.aRPos,pool.aRDir,pool.aRCol,pool.aRMeta]){
    check(attr.updateRanges.length===1&&attr.updateRanges[0].count===pool.tN*6*attr.itemSize,'trail range');
    used+=attr.updateRanges[0].count*4;
   }
  }
 }
 check(fx.bursts===30&&!fx.main.n&&!fx.small.n&&!fx.pending.length&&used<full,'firework cleanup');
 console.log('PASS rooms, controls, textures, interiors, trails',used,full);
}
{
Object.defineProperty(B,"paused",{value:false,configurable:true});Object.defineProperty(B,"photoOpen",{value:false});
const roster=[{id:"a",name:"A",team:"ffa"},{id:"b",name:"B",team:"ffa"}],packets=[];
Object.assign(MP,{id:"a",inGame:true,host:true,players:roster,room:{players:roster,mode:"campus",started:true},game:{mode:"campus",id:"a",host:"a",players:roster,code:"TEST",seed:12},ws:{readyState:1,send(str){packets.push(JSON.parse(str))}},cloud:{connected:true,rtt:50}});
nt.viewMode=0;tag21=startTag21(false,'coop');
for(let i=0;i<220;i++){
 if(i===45)MP.ws.readyState=0;if(i===105){MP.ws.readyState=1;tag21.mpSys("resumed")}
 if(i===120)Object.defineProperty(B,'paused',{value:true,configurable:true});
 if(i===150)Object.defineProperty(B,'paused',{value:false,configurable:true});
 if(i%6===0&&MP.ws.readyState===1)tag21.mpMsg("b",{t:"st",x:nt.position.x+6,y:1,z:nt.position.z,yaw:.2,hp:100,alive:true,gun:1,shots:0,seq46:i/6+1});
 nt.yaw+=.0005;nt.update(.016);tag21.update(.016);
 if(!Number.isFinite(Ke.position.x+Ke.position.y+Ke.quaternion.x+Ke.zoom))throw Error("camera")
}
if(!packets.some(x=>x.d?.t==="st"&&Number.isFinite(x.d.ammo46)))throw Error("sync");
console.log("PASS battle",packets.length,packets.filter(x=>x.d?.t==="st").length,MP.cloud.miss46);
}
`;
code+='\n'+String.raw`
{
 const ok=(c,msg)=>{if(!c)throw Error(msg)},r=sharedRooms48.find(q=>q.name===names45[5]),a=r.anchor;
 const walkIn=r=>{
  const p=doorPoint48(r.anchor,1.4);nt.enabled=true;nt.place(p.x,p.z,r.anchor.yaw);nt.keys.add('KeyW');
  for(let i=0;i<130&&!indoorRoom48(nt.position.x,nt.position.z);i++)advancePlayer19(nt,.018);
  const result=indoorRoom48(nt.position.x,nt.position.z)===r;nt.resetInput();return result
 };
 const walkOut=r=>{
  const p=world48(r,0,10.05);nt.enabled=true;nt.place(p.x,p.z,r.yaw+Math.PI);nt.keys.add('KeyW');
  for(let i=0;i<130&&indoorRoom48(nt.position.x,nt.position.z)===r;i++)advancePlayer19(nt,.018);
  const result=!indoorRoom48(nt.position.x,nt.position.z);nt.resetInput();return result
 };

 const ps=[{id:'a',name:'A',team:'red'},{id:'b',name:'B',team:'blue'}],packets=[];
 const start=(mode,energy=false)=>{
  const pvp=['ctf','tdm','dom','hz','gun'].includes(mode),global=mode==='global',network=pvp||mode==='campus'||global;
  Object.assign(MP,{id:'a',inGame:network&&!global,campusOn:global,host:network&&!global,players:ps,room:network?{players:ps,mode,started:true}:null,game:network&&!global?{mode,id:'a',host:'a',players:ps,code:'TEST',seed:12}:null,ws:{readyState:1,send(str){packets.push(JSON.parse(str))}},cloud:network?{connected:true,rtt:50}:null});
  if(global)MP.campusNet=d=>{packets.push({d});return true};
  tag21=startTag21(energy,pvp?'pvp':mode==='campus'||global?'coop':mode);
  nt.enabled=true;nt.place(a.x+100,a.z,a.yaw);nt.keys.add('KeyW');for(let k=0;k<6;k++)advancePlayer19(nt,.018);nt.resetInput();ok(!indoorRoom48(nt.position.x,nt.position.z),'no cross-map teleport '+mode);nt.viewMode=0;
  ok(walkIn(r),'auto walk enter mode '+mode);
  const probe=tag21.probe48,origin=world48(r,0,10.65),peer=world48(r,0,6.2),across=world48(r,0,13.2);
  ok(probe.block(origin,peer)===1,'open interior line '+mode);
  ok(probe.block(origin,across)<1,'room boundary blocks '+mode);
  const before=tag21.stats.pvp?.timeLeft;
  if(network){
   tag21.mpMsg('b',{t:'st',x:peer.x,y:r.base,z:peer.z,yaw:0,hp:100,alive:true,gun:1,shots:0,seq46:1});
   const dd=Math.hypot(peer.x-origin.x,peer.z-origin.z);
   const hit=(pvp?probe.pvAimHit:probe.cpAimHit)({x:origin.x,y:r.base+1,z:origin.z},(peer.x-origin.x)/dd,0,(peer.z-origin.z)/dd,20);
   ok(hit?.id==='b','same-room opponent targeting '+mode);
   for(let i=0;i<150;i++){nt.update(.018);tag21.update(.018)}
   const hp=tag21.stats.shield;
   tag21.mpMsg('b',{t:'hit',to:'a',dmg:10,head:false});ok(tag21.stats.shield===hp-10,'normal damage '+mode);
   tag21.mpMsg('b',{t:'st',x:a.x,y:0,z:a.z,yaw:0,hp:100,alive:true,gun:1,shots:0,seq46:2});
   const old=tag21.stats.shield;tag21.mpMsg('b',{t:'hit',to:'a',dmg:10,head:false});ok(tag21.stats.shield===old,'cross-room state rejected '+mode);
   if(pvp)ok(tag21.stats.pvp.timeLeft<before,'timer advances '+mode);
   ok(packets.some(x=>x.d?.t==='st'&&indoorRoom48(x.d.x,x.d.z)===r),'shared position packet '+mode);
  } else {
   for(let i=0;i<(mode==='waves'?110:6);i++){nt.update(.018);tag21.update(.018)}
   if(mode==='waves')ok(tag21.stats.mission.list.some(g=>indoorRoom48(g.x,g.z)===r),'wave NPC enters room');
  }
  ok(indoorRoom48(nt.position.x,nt.position.z)===r,'still in room '+mode);
  ok(walkOut(r),'auto walk exit mode '+mode);ok(!indoorRoom48(nt.position.x,nt.position.z),'outdoors '+mode);
  console.log('PASS shared mode',mode,energy);
  tag21.release();tag21=null;
 };
 for(const m of ['free','hold','waves','sprint','campus','global','ctf','tdm','dom','hz','gun'])start(m);
 start('free',true);
}
`;
new (Object.getPrototypeOf(async()=>{}).constructor)(code)().then(()=>process.exit(0)).catch(e=>{console.error(e.stack);process.exit(1)})
