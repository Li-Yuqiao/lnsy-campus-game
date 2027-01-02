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
  box(9*s,h/2,0,.2,h,24,cream);
  if(s<0)box(0,h/2,-12,18,h,.2,cream);
  else{
   box(-5.2,h/2,12,7.6,h,.2,cream);box(5.2,h/2,12,7.6,h,.2,cream);
   box(0,(h+2.65)/2,12,2.8,h-2.65,.2,cream);
   for(const u of [-1.43,1.43])box(u,1.345,11.87,.1,2.69,.16,dark);
   box(0,2.69,11.87,2.96,.1,.16,dark);
  }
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
 sign('出口',0,2.93,11.84,2.6);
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

// Shared interiors occupy real, non-overlapping coordinates within each building footprint.
// The normal player, match, map and multiplayer state are used in every mode.
var sharedRooms48=[],returnRoom48=null;
const plans48=[
 [838382382,23,86,1,1,.9],[838382386,-7,-131,1,.7,1],
 [838382391,73,-14,1,1,1],[838382383,-59,69,1,.8,.9],
 [838382387,-2,-175,0,1,1],[838382399,-84,109,0,1,1]
];
function world48(r,x,z){return r.rot?{x:r.x+z*r.sz,z:r.z-x*r.sx}:{x:r.x+x*r.sx,z:r.z+z*r.sz}}
function local48(r,x,z){return r.rot?{x:(r.z-z)/r.sx,z:(x-r.x)/r.sz}:{x:(x-r.x)/r.sx,z:(z-r.z)/r.sz}}
function indoorRoom48(x,z,pad=0){
 for(const r of sharedRooms48||[]){const p=local48(r,x,z);if(Math.abs(p.x)<=9+pad&&Math.abs(p.z)<=12+pad)return r}
 return null
}
function indoorCollider48(x,z,poly){
 const r=indoorRoom48(x,z,.22);
 return r?poly.indoor48===r.id:!poly.indoor48
}
function indoorAnchor48(r,b){
 const safe=(x,z)=>!on(x,z,b.poly)&&!Oe.isWater(x,z)&&!Ji(x,z,.48,Oe.colliders).hit;
 const known=(Oe.entrances||[]).filter(e=>String(e.name).includes(r.name)).sort((a,b)=>Math.hypot(a.x-r.x,a.z-r.z)-Math.hypot(b.x-r.x,b.z-r.z));
 const accessible=a=>{
  for(const depth of [-.30,0,.65,1.55]){const p=doorPoint48(a,depth);if(!safe(p.x,p.z))return false}
  return true
 };
 for(const e of known)for(const extra of [0,.6,1.2,1.8,2.4,3.2,4.2,5.2]){
  const p=doorPoint48(e,extra),a={...p,yaw:e.yaw||0};
  if(accessible(a))return a
 }
 let best=null;
 for(let i=1;i<b.poly.length;i++){
  const [ax,az]=b.poly[i-1],[bx,bz]=b.poly[i],d=Math.hypot(bx-ax,bz-az);
  if(d<.1)continue;
  for(const f of [.25,.5,.75])for(const sign of [-1,1])for(const k of [2.8,4.5,6.5]){
   const x=ax+(bx-ax)*f+sign*(bz-az)/d*k,z=az+(bz-az)*f-sign*(bx-ax)/d*k;
   const a={x,z,yaw:Math.atan2(sign*(bz-az)/d,-sign*(bx-ax)/d)};
   if(!accessible(a))continue;
   const score=Math.hypot(x-r.x,z-r.z)+k*.3;
   if(!best||score<best.score)best={...a,score}
  }
 }
 return best
}
function initSharedRooms48(){
 if(sharedRooms48.length||!Oe)return;
 for(const [id,x,z,rot,sx,sz] of plans48){
  const b=Oe.data.buildings.find(q=>q.id===id);
  if(!b)continue;
  const r={id,name:b.name,x,z,rot,sx,sz,base:Math.max(.125,Oe.floorAt(x,z)+.025)};
  if(![-9,9].every(u=>[-12,12].every(v=>{const p=world48(r,u,v);return on(p.x,p.z,b.poly)})))continue;
  r.anchor=indoorAnchor48(r,b);if(!r.anchor)continue;
  const source=makeRoom45(r.name),root=new Mt();
  root.name='shared-interior-'+r.id;root.position.set(x,r.base,z);root.rotation.y=rot?Math.PI/2:0;root.scale.set(sx,1,sz);
  for(const o of [...source.scene.children])if(o.isMesh){
   if(o.material?.emissive&&o.material.color){if(o.material.emissive.getHex()===0)o.material.emissive.copy(o.material.color);o.material.emissiveIntensity=.38}
   o.castShadow=false;o.receiveShadow=false;root.add(o)
  }
  root.visible=false;hn.add(root);r.root=root;
  const rect=(u,v,w,d)=>{
   const pts=[[-w,-d],[w,-d],[w,d],[-w,d],[-w,-d]].map(([a,c])=>{const p=world48(r,u+a,v+c);return [p.x,p.z]});
   pts.indoor48=id;Oe.colliders.push(pts);Oe.cameraBlockers.push(pts);
   Oe.flightSolids.push({poly:pts,top:r.base+4.4})
  };
  for(const [u,v,w,d] of source.walls)rect(u,v,Math.max(.045,w-.28),Math.max(.045,d-.28));
  rect(-9,0,.16,12.15);rect(9,0,.16,12.15);rect(0,-12,9.15,.16);rect(0,12,9.15,.16);
  Oe.platforms.push({kind:'rect',x,z,hw:rot?12*sz:9*sx,hd:rot?9*sx:12*sz,y:r.base});
  r.spawn=world48(r,0,10.65);r.yaw=rot?Math.PI/2:0;
  sharedRooms48.push(r);doorMarker48(r);
 }
 if(typeof cells23!=='undefined')cells23.clear()
}
function refreshSharedRooms48(){
 if(!nt)return;
 const r=indoorRoom48(nt.position.x,nt.position.z),c=indoorRoom48(Ke.position.x,Ke.position.z);
 for(const p of sharedRooms48){p.root.visible=(p===r&&nt.position.y<p.base+9)||(p===c&&Ke.position.y<p.base+9);if(p.marker)p.marker.visible=!r&&Math.hypot(Ke.position.x-p.anchor.x,Ke.position.z-p.anchor.z)<48}
 if(returnRoom48&&returnRoom48.id!==r?.id)returnRoom48=null;
}
function indoorCanEnter48(){
 return $e&&nt?.enabled&&nt.onGround&&!nt.sitting&&!nt.parachuting&&!we?.active&&!Zn?.active&&!B.paused&&!B.photoOpen&&(!tag21||tag21.indoorAllowed?.())
}
function roomSpawn48(r,from,min=3){
 if(!r)return null;
 const candidates=[];
 for(let z=-10;z<=10;z+=1)for(let x=-7;x<=7;x+=1){
  const p=world48(r,x,z),dist=Math.hypot(p.x-from.x,p.z-from.z);
  if(dist>=min&&dist<17&&clear23(p.x,p.z))candidates.push(p)
 }
 return candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:null
}

// Automatic walking portals: cross the real exterior threshold toward the building,
// or the interior opening toward the outside. No keyboard prompt or menu is required.
function doorSide48(a,x,z){
 const dx=x-a.x,dz=z-a.z,s=Math.sin(a.yaw),c=Math.cos(a.yaw);
 return {depth:dx*s+dz*c,lateral:dx*c-dz*s}
}
function doorPoint48(a,depth,lateral=0){
 const s=Math.sin(a.yaw),c=Math.cos(a.yaw);
 return {x:a.x+s*depth+c*lateral,z:a.z+c*depth-s*lateral}
}
function doorMarker48(r){
 const a=r.anchor,root=new Mt();
 root.position.set(a.x,Math.max(Oe.floorAt(a.x,a.z),Oe.surfaceAt(a.x,a.z))+.03,a.z);root.rotation.y=a.yaw;
 const line=new M(new N(2.75,.018,.14),new L({color:0xb5b5a6,roughness:.91}));line.position.z=.12;root.add(line);
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=128;
 const g=canvas.getContext('2d');g.clearRect(0,0,768,128);g.fillStyle='#233d37';g.fillRect(32,12,704,104);g.font='bold 48px sans-serif';g.fillStyle='#fff7df';g.textAlign='center';g.fillText(r.name+' · 入口',384,78,680);
 const map=new ge(canvas);map.colorSpace=ne;map.needsUpdate=true;
 const sign=new M(new Pt(3.4,.57),new se({map,transparent:true,depthWrite:false,side:qt}));sign.position.set(0,2.38,.07);root.add(sign);
 root.name='walk-door-'+r.id;hn.add(root);r.marker=root;
}
function placeThroughDoor48(pos,yawDelta){
 const v=nt.velocity.clone(),yaw=nt.yaw+yawDelta,pitch=nt.pitch,crouch=nt.crouchAmt,view=nt.viewMode;
 nt.place(pos.x,pos.z,yaw);
 const s=Math.sin(yawDelta),c=Math.cos(yawDelta);
 nt.velocity.set(c*v.x+s*v.z,0,-s*v.x+c*v.z);nt.pitch=pitch;nt.crouchAmt=crouch;nt.viewMode=view;nt.updateCamera(0);
}
function walkDoors48(px,pz){
 if(!indoorCanEnter48()||panel45?.open)return false;
 const x=nt.position.x,z=nt.position.z,d=Math.hypot(x-px,z-pz);
 if(d<.001||d>1.25)return false;
 const r=indoorRoom48(px,pz);
 if(r){
  const old=local48(r,px,pz),now=local48(r,x,z);
  const was=old.z>=11.05&&Math.abs(old.x)<=1.35,at=now.z>=11.05&&Math.abs(now.x)<=1.35;
  if(!was&&at&&now.z>10.8){
   let out=doorPoint48(r.anchor,.82,Math.max(-.8,Math.min(.8,now.x*r.sx)));
   if(Ji(out.x,out.z,.38,Oe.colliders).hit||Oe.isWater(out.x,out.z))out=doorPoint48(r.anchor,.82);
   placeThroughDoor48(out,r.anchor.yaw-r.yaw);returnRoom48=null;refreshSharedRooms48();ns();return true
  }
  return false
 }
 for(const q of sharedRooms48){
  if(Math.hypot(x-q.anchor.x,z-q.anchor.z)>2.9)continue;
  const before=doorSide48(q.anchor,px,pz),after=doorSide48(q.anchor,x,z);
  if(before.depth>=0&&after.depth<0&&before.depth-after.depth>=d*.18){
   const f=before.depth/(before.depth-after.depth),l=before.lateral+(after.lateral-before.lateral)*f;
   if(Math.abs(l)<=1.3){
    const inside=world48(q,Math.max(-.8,Math.min(.8,l/q.sx)),10.45);
    returnRoom48={id:q.id,x:px,z:pz,yaw:nt.yaw};placeThroughDoor48(inside,q.yaw-q.anchor.yaw);
    refreshSharedRooms48();tag21?.indoorArrived?.(q);ns();return true
   }
  }
 }
 return false
}
