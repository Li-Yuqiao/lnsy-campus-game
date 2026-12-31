let life45=null,minute45=-1;
function batch45(parent,geometry,capacity,mat=new L({roughness:.83})){
 const mesh=new Se(geometry,mat,capacity),dummy=new De(),color=new dt();
 mesh.frustumCulled=false;mesh.count=0;parent.add(mesh);
 return {mesh,put(x,y,z,w,h,d,c,ry=0,rx=0,rz=0){
  if(mesh.count>=capacity)return;
  dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix();
  mesh.setColorAt(mesh.count,color.set(c));mesh.setMatrixAt(mesh.count++,dummy.matrix)
 },flush(){if(mesh.count){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}}}
}
function initLife45(){
 const root=new Mt();hn.add(root);
 const block=batch45(root,new N(1,1,1),420),sphere=batch45(root,new Vt(1,9,6),140),trim=batch45(root,new N(1,1,1),1500),leaves=batch45(root,new Vt(1,6,4),520);
 const lamps=batch45(root,new N(1,1,1),30,new L({emissive:0xffbc65}));
 const edges=[];
 for(const b of bs.buildings.slice(0,20)){
  if(!b.name||b.height<9)continue;
  let winding=0;
  for(let i=1;i<b.poly.length;i++){const [x,z]=b.poly[i-1],[u,v]=b.poly[i];winding+=x*v-u*z}
  for(let i=1;i<b.poly.length;i++){
   const [x,z]=b.poly[i-1],[u,v]=b.poly[i],len=Math.hypot(u-x,v-z);if(len<10)continue;
   const a=Math.atan2(z-v,u-x)+(winding>0?Math.PI:0);
   edges.push({x:(x+u)/2,z:(z+v)/2,a,len,h:b.height,light:i===1})
  }
 }
 const courts=bs.areas.filter(a=>['soccer','basketball'].includes(a.sport)).map(a=>{
  const X=a.poly.map(p=>p[0]),Z=a.poly.map(p=>p[1]);return {x:(Math.min(...X)+Math.max(...X))/2,z:(Math.min(...Z)+Math.max(...Z))/2,b:a.sport==='basketball'}
 });
 return {root,block,sphere,trim,leaves,lamps,edges,courts,x:Infinity,z:Infinity,t:0}
}
function scenery45(l,x,z){
 l.x=x;l.z=z;l.version=version45;l.season=Oe.season;
 const {trim,leaves,lamps}=l;
 for(const b of [trim,leaves,lamps])b.mesh.count=0;
 for(const e of l.edges){
  if(Math.hypot(x-e.x,z-e.z)>55*opt45.distance+e.len*.5)continue;
  const c=Math.cos(e.a),s=Math.sin(e.a);
  const add=(u,y,v,w,h,d,col,b=trim)=>b.put(e.x+c*u+s*v,y,e.z-s*u+c*v,w,h,d,col,e.a);
  add(e.len*.45,e.h*.48,.18,.12,e.h*.95,.13,0xa09b91);
  for(let y=3.45;y<e.h-1;y+=3.55){
   add(0,y,.12,e.len-.8,.09,.38,0xc5bcaa);
   if(y>4){add(-e.len*.35,y+.42,.38,.98,.58,.48,0xd1d0c7);add(-e.len*.35,y+.42,.63,.73,.35,.03,0x636963)}
  }
  if(e.light) add(0,2.99,.48,2.4,.13,.65,0xffedbb,lamps)
 }
 for(const t of Oe.treeList){
  if(Math.hypot(x-t.x,z-t.z)>28*opt45.distance||t.k==='pine')continue;
  const h=t.s||1;
  trim.put(t.x+.63*h,2.55*h,t.z,1.33*h,.095,.1,0x62503c);
  for(let j=0;j<5*opt45.green;j++){
   const a=j*2.4+t.x;
   leaves.put(t.x+1.38*h*Math.cos(a),(3.5+.27*(j%3))*h,t.z+1.38*h*Math.sin(a),.83*h,.82*h,.95*h,Oe.season==='秋'?0xaf7234:0x547443,a)
  }
 }
 for(const road of bs.roads){
  if(!['primary','secondary','trunk'].includes(road.type))continue;
  for(let i=1;i<road.poly.length;i++){
   const [a,b]=road.poly[i-1],[u,v]=road.poly[i],d=Math.hypot(u-a,v-b),rot=Math.atan2(u-a,v-b);
   if(!d)continue;
   const t=Math.max(0,Math.min(1,((x-a)*(u-a)+(z-b)*(v-b))/(d*d)));
   if(Math.hypot(a+t*(u-a)-x,b+t*(v-b)-z)>53)continue;
   for(let j=6;j<d;j+=17){
    const px=a+j*(u-a)/d,pz=b+j*(v-b)/d;if(Math.hypot(px-x,pz-z)>58)continue;
    const y=Oe.floorAt(px,pz)+.023;
    for(let m of [-.76,.76])trim.put(px+m*Math.cos(rot),y,pz-m*Math.sin(rot),.103,.008,4.2,0x504f4d,rot);
    for(let m=0;m<4;m++)trim.put(px+.27*m,y+.004,pz+.093*m,.027,.009,.35,0x403d38,1.2+Math.sin(m+j)*.58)
   }
  }
 }
 for(const b of [trim,leaves,lamps])b.flush()
}
function daily45(dt){
 if(B.paused||B.photoOpen)return;
 if(!opt45.extra||recoveryMode||relief23||activeQuality==='low'){if(life45)life45.root.visible=false;return}
 const l=life45??=initLife45(),{block,sphere,lamps}=l;
 l.root.visible=true;l.t+=dt;
 const t=l.t,{x,z}=Ke.position;
 if(Math.hypot(x-l.x,z-l.z)>8||l.version!==version45||l.season!==Oe.season)scenery45(l,x,z);
 lamps.mesh.visible=$t.night>.36;
 const p=tf.rhythm37||campusPeriod37($t);
 if(minute45!==p.minute){
  const before=minute45;minute45=p.minute;
  if(before>=0&&p.minute===before+1&&[480,535,605,660,810,865,930].some(m=>m===p.minute||m+45===p.minute)){
   const msg=p.lesson?'上课时间到了，请同学们回到教室。':'下课了，请同学们注意课间安全。';
   B.toast(p.lesson?'上课铃':'下课铃',msg,3300);
   if(X.sound){if(Je.ctx?.state==='running'&&Je.enabled){const now=Je.ctx.currentTime;for(const f of [915,1818,2498])Je.blip(now,f,.94,f===915?.07:.018,'sine')}if(opt45.voice&&window.speechSynthesis){
    const v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('zh'));if(v){const u=new SpeechSynthesisUtterance(msg);u.voice=v;speechSynthesis.speak(u)}
   }}
  }
 }
 block.mesh.count=sphere.mesh.count=0;
 const near=(a,b)=>Math.hypot(a-x,b-z)<43;
 const cold=$t.weatherKind==='snow'||Oe.season==='冬';
 for(const n of tf.people){
  if(n.away37||n.down||!near(n.x,n.z))continue;
  const h=n.scale||1,y=n.ground||0;
  if(cold)block.put(n.x,y+1.11*h,n.z,.47*h,.67*h,.34*h,0x243952,n.yaw||0);
  else if(p.wet){
   sphere.put(n.x,y+1.98*h,n.z,.69,.2,.69,n.dir>0?0x994737:0x33588e);
   block.put(n.x+.2,y+1.63*h,n.z,.02,.68,.02,0x353535)
  }
 }
 function person(a,b,phase,shirt,angle=0,run=0){
  if(!near(a,b)||Ji(a,b,.26,Oe.colliders).hit)return;
  const y=Oe.floorAt(a,b),c=Math.cos(angle),s=Math.sin(angle);
  block.put(a,y+1.13,b,.42,.61,.29,cold?0x293d50:shirt,angle);
  sphere.put(a,y+1.59,b,.153,.19,.15,0xe9bf98);sphere.put(a,y+1.71,b,.16,.1,.16,0x262320);
  for(const sign of [-1,1]){
   const f=sign*run*Math.sin(phase)*.55;
   block.put(a+sign*c*.108+s*.4*Math.sin(f),y+.86-.42*Math.cos(f),b-sign*s*.108+c*.4*Math.sin(f),.162,.84,.18,0x203452,angle,-f);
   block.put(a+sign*c*.28-s*.28*Math.sin(f),y+1.1,b-sign*s*.28-c*.28*Math.sin(f),.124,.57,.16,shirt,angle,f)
  }
 }
 if(!p.wet&&!p.night&&!tag21){
  if(!p.lesson)for(const q of l.courts){
   if(!near(q.x,q.z))continue;
   const a=t*1.2,r=q.b?2.4:5.5,u=q.x+r*Math.sin(a),v=q.z+1.7*Math.cos(a);
   person(u,v,t*9,0xe4e6eb,a+1.57,1);person(q.x-r*Math.sin(a),q.z-1.7*Math.cos(a),t*9,0x9d362a,a-1.57,1);
   sphere.put(u+.49,Oe.floorAt(u,v)+.14+(q.b?Math.abs(Math.sin(5*t))*.93:.08),v,.125,.125,.125,q.b?0xbd5924:0xeeeeec)
  }
  if(p.lunch)for(let j=0;j<9;j++)person(2,-151+j*1.05,0,0xdddcd9,Math.PI);
  if(p.minute<480||p.sport)for(let j=0;j<10;j++)person(-93+(t*1.2+j*1.6)%16,-1+j%3*1.1,t*6+j,0xdde4ec,1.57,.66);
  if((new Date()).getMonth()===5&&!p.lesson)for(let j=0;j<10;j++)person(-43+j*.68,8,0,0x172431)
 }
 block.flush();sphere.flush()
}
