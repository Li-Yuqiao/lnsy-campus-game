function makeRoom45(name){
 const scene=new B2(),cam=new Yn(68,1,.05,55),walls=[],mats=new Map(),geo=new N(1,1,1);
 const hall=name==='礼堂',gym=name==='体育馆',food=name==='食堂',lib=name==='图书馆',h=gym||hall?8:4.3;
 const sun=new Ew(0xfff4dc,2);sun.position.set(6,9,3);const fill=$t.hemi.clone();fill.intensity=1.9;fill.color.set(0xfff9ec);scene.add(sun,fill);
 function box(x,y,z,w,a,d,c,solid=false){
  if(!mats.has(c))mats.set(c,new L({color:c,roughness:.76}));
  const o=new M(geo,mats.get(c));o.position.set(x,y,z);o.scale.set(w,a,d);scene.add(o);
  if(solid)walls.push([x,z,w/2+.28,d/2+.28]);return o
 }
 const wood=0xb37b50,cream=0xefe4cc,dark=0x334c50;
 box(0,-.1,0,18,.2,24,gym?0xcf9860:hall?0x983d36:0xd8cabb);
 box(0,h,0,18,.2,24,cream);
 for(const s of [-1,1]){
  box(9*s,h/2,0,.2,h,24,cream);box(0,h/2,12*s,18,h,.2,cream);
  box(8.87*s,.54,0,.06,1.08,24,dark);
  for(let z=-10;z<=10;z+=4){
   box(8.84*s,2.45,z,.12,2.3,2.9,0xa2d6e3);box(8.73*s,2.45,z,.1,2.35,.1,cream);
   box(8.73*s,1.27,z,.36,.1,3.1,wood);
   box(4*s,h-.19,z,2,.09,.45,0xffffff).material.emissive.set(0xfff4dc)
  }
 }
 function sign(title,x,y,z,w){
  const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');
  g.fillStyle=hall?'#832820':'#12453c';g.fillRect(0,0,1024,160);g.font='bold 68px sans-serif';g.fillStyle='#ffedbe';g.textAlign='center';g.fillText(title,512,103,980);
  const map=new ge(c);map.colorSpace=ne;map.needsUpdate=true;
  const m=new L({map});mats.set(c,m);const o=new M(geo,m);o.position.set(x,y,z);o.scale.set(w,w*.156,.06);scene.add(o)
 }
 sign(hall?'实验园 · 毕业典礼':food?'校园餐厅':lib?'阅览区 · 请保持安静':name,0,h*.71,-11.8,8);
 function seat(x,z,c){box(x,.24,z,.52,.48,.5,c,true);box(x,.69,z+.22,.54,.53,.1,c)}
 function table(x,z,w){box(x,.76,z,w,.095,.86,wood,true);for(let s of [-1,1])box(x+s*(w/2-.12),.36,z,.09,.72,.73,dark)}
 if(gym){
  for(const s of [-1,1]){
   box(0,.012,10*s,14,.02,.09,cream);box(7*s,.012,0,.09,.02,20,cream);
   box(0,3.45,10.5*s,2,.99,.13,cream);box(0,3.05,10*s,.55,.08,.45,0xd5492c);
   for(let j=0;j<3;j++)box(s*(7.45+.53*j),.2+.21*j,0,.54,.4+.42*j,16,0x315671,true)
  }box(0,.012,0,14,.02,.08,cream)
 }else if(hall){
  box(0,.45,-9,17,.9,5,wood,true);for(let s of [-1,1])for(let j=0;j<9;j++)box(s*(6+.3*j),4,-10+Math.sin(j)*.25,.34,8,.45,0x771a20);
  for(let i=-7;i<=7;i++)if(i)for(let j=-4;j<8;j+=1.5)seat(i,j,0x672527)
 }else if(lib){
  for(let x of [-7,-4,4,7])for(let z of [-8,-3,2,7]){
   box(x,1.15,z,.72,2.3,3.5,wood,true);
   for(let j=0;j<5;j++)for(let b=0;b<7;b++)box(x,.29+j*.44,z-1.43+b*.47,.78,.35,.41,[dark,0xb05d45,0xeac578,0x547c73][(b+j)%4])
  }
  for(let z of [-7,-3,1,5]){table(0,z,2.5);seat(0,z+.86,dark)}
 }else if(food){
  box(0,.54,-8.8,16,1.08,1.2,dark,true);for(let j=-2;j<=2;j++)sign('窗口 0'+(j+3),j*3,2.36,-9,2.7);
  for(let x of [-6,-2,2,6])for(let z of [-4,0,4,8]){table(x,z,2.3);for(let s of [-1,1])seat(x,z+s*.9,0x408b89)}
 }else{
  box(0,1.94,-11.76,9,1.7,.09,0x174d43);table(0,-8,3.6);
  for(let x of [-6,-3,3,6])for(let z=-5;z<8;z+=2){table(x,z,1.8);seat(x,z+.73,dark);if(name==='高三教学楼')box(x+.36,.93,z,.45,.24,.34,cream)}
 }
 cam.position.set(0,1.62,10.8);return {scene,cam,walls,keys:{},yaw:0,pitch:0,last:0,dispose(){geo.dispose();for(const m of mats.values()){m.map?.dispose();m.dispose()}}}
}
function enter45(name){
 const r=room45=makeRoom45(name),p=r.p=node45('dialog','inside45');
 r.parent=Di.parentNode;r.next=Di.nextSibling;
 p.innerHTML='<aside style="top:4%">'+name+' · 非实景示意 <button>返回校园</button></aside><aside style="bottom:5%">'+['A ←','W ↑','S ↓','D →'].map(t=>'<button data-dir="Key'+t[0]+'">'+t+'</button>').join('')+'</aside>';
 p.prepend(Di);p.showModal();p.oncancel=e=>{e.preventDefault();leave45()};p.querySelector('button').onclick=leave45;
 for(const b of p.querySelectorAll('[data-dir]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);r.keys[b.dataset.dir]=true};
  b.onlostpointercapture=()=>r.keys[b.dataset.dir]=false
 }
 let drag;
 p.onpointerdown=e=>{if(e.target===Di){Di.setPointerCapture(e.pointerId);drag=e}};
 p.onpointermove=e=>{if(drag?.pointerId===e.pointerId){r.yaw-=(e.clientX-drag.clientX)*.004;r.pitch=Math.max(-1.3,Math.min(1.3,r.pitch-(e.clientY-drag.clientY)*.004));drag=e}};
 p.onlostpointercapture=e=>{if(e.pointerId===drag?.pointerId)drag=null}
}
function leave45(){
 const r=room45;if(!r)return;room45=null;r.parent.insertBefore(Di,r.next);r.p.close();r.p.remove();r.dispose();nt.resetInput();xr=performance.now();Gr()
}
function drawRoom45(now){
 const r=room45,{cam,keys,yaw,walls}=r;
 if(opt45.cap&&now-r.last+1<1000/opt45.cap)return;
 const x=+!!keys.KeyD-!!keys.KeyA,z=+!!keys.KeyS-!!keys.KeyW,d=Math.min(.06,(now-r.last)*.001)*4/Math.max(1,Math.hypot(x,z));r.last=now;
 const pos=cam.position,ok=(a,b)=>Math.abs(a)<8.5&&Math.abs(b)<11.5&&!walls.some(([u,v,w,h])=>Math.abs(a-u)<w&&Math.abs(b-v)<h);
 const a=pos.x+d*(x*Math.cos(yaw)+z*Math.sin(yaw)),b=pos.z+d*(z*Math.cos(yaw)-x*Math.sin(yaw));
 if(ok(a,pos.z))pos.x=a;if(ok(pos.x,b))pos.z=b;
 cam.rotation.set(r.pitch,yaw,0,'YXZ');cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();an.render(r.scene,cam)
}
