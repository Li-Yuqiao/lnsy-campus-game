// Kuleiman 181334, viewpoints 16 and 27. Relative proportions only.
// Connections and furniture counts are illustrative.
 // Classroom references (Bilibili, 2019–21): BV13Z4y197KT at ~02:00,
 // BV1Qo4y1C7cu, BV1ob4y1t7ND, BV1cV411E7p6 and BV1jJ411b7ag.
function teachingWing50(name,scene,geo,walls,mats,sign){
 const lab=name==='科技楼',senior=name==='高三教学楼',H=lab?4.2:6.55;
 const white=0xf5f3ec,stone=0xd7b998,green=0x175649,glass=0xb5dbe7,oak=0xc89557,steel=0x54636b,red=0x913629,ink=0x263542,blue=0x087ba3;
 const parts=[],dummy=new De();
 function trim(x,y,z,w,h,key,paint){
  if(!mats.has(key)){
   const c=document.createElement('canvas');c.width=key==='clock'?256:1024;c.height=key==='clock'?256:144;
   const g=c.getContext('2d');paint(g);
   const map=new ge(c);map.colorSpace=ne;map.needsUpdate=true;
   mats.set(key,new L({map,emissiveMap:map}))
  }
  const o=new M(geo,mats.get(key));o.position.set(x,y,z);o.scale.set(w,h,.014);scene.add(o)
 }
 function b(x,y,z,w,h,d,c,solid=false,angle=0){
  parts.push([x,y,z,w,h,d,c,angle]);
  if(solid)walls.push([x,z,w/2+.28,d/2+.28])
 }
 function windowBay(s,z){
  b(s*8.86,2,z,.06,2.25,3.22,glass);
  for(const dz of [-1.6,-.54,.54,1.6])b(s*8.79,2,z+dz,.1,2.29,.05,white);
  b(s*8.79,2.66,z,.09,.05,3.24,white);
  b(s*8.72,.88,z,.34,.07,3.34,stone);
  for(let j=-9;j<=9;j++)b(s*8.75,.44,z+j*.112,.15,.57,.087,white)
 }
 b(0,H,0,18,.2,24,white);b(0,H/2,-12,18,H,.2,white);
 b(0,-.12,0,18,.2,24,steel);
 for(let i=0;i<18;i++)for(let j=0;j<24;j++){
  const wood=lab&&j<16;
  b(i-8.5,-.02,j-11.5,.994,.04,.994,wood?[0xd49751,0xe4a961,0xe5b478][(i*17+j*7)%3]:j>=16&&(i===5||i===12||j===18||j===22)?0xb59684:((i+j)%3?0xe1d4c7:0xdbccbf))
 }
 for(const s of [-1,1]){
  b(s*9,H/2,0,.2,H,24,white);
  b(s*8.87,.51,0,.055,1.02,24,stone);
  b(s*5.2,H/2,12,7.6,H,.2,white);
  b(s*5.25,1.55,11.86,7.35,3.1,.04,glass);
  for(let k=0;k<=5;k++)b(s*(1.43+k*1.46),1.55,11.8,.1,3.1,.12,green);
  for(const y of [.1,1,2.41,3.06])b(s*5.18,y,11.8,7.52,.09,.11,green);
  for(const z of [-10,-6,-2,2,6,10])windowBay(s,z)
 }
 b(0,(H+2.65)/2,12,2.8,H-2.65,.2,white);b(0,2.65,11.79,3,.1,.15,green);
 sign('出口',0,2.99,11.74,2.2);
 b(0,.012,11,7,.02,1.58,red);
 if(lab){
  // Slatted ceiling, instrument storage, electronics benches and suspended models.
  for(let i=-42;i<=42;i++)b(i*.206,4,0,.125,.18,23.8,i%7?0x814237:steel);
  for(const x of [-6,-3,0,3,6])for(const z of [-10,-6,-2,2,6,10])b(x,3.87,z,1.12,.07,.68,0xffffff);
  sign('创客实验室',0,3.43,-11.72,4);
  for(let i=-6;i<=6;i++){
   const x=i*1.31;
   b(x,.45,-11.37,1.3,.9,.85,blue,true);
   for(const y of [.95,1.61,2.27,2.93]){
    b(x,y,-11.37,1.31,.06,.85,white);
    if(y<2.9)for(let j=-1;j<=1;j++)b(x+.36*j,y+.17,-11.28,.28,.28,.38,[ink,red,oak,steel,white][(i+12+j+Math.floor(y*4))%5])
   }
   b(x-.64,1.49,-11.34,.045,2.98,.89,white);b(x,.75,-10.92,.25,.04,.04,white)
  }
  for(const s of [-1,1]){
   b(s*8.26,.45,-2,.99,.9,16,blue,true);b(s*8.26,.93,-2,1.04,.06,16,white);
   for(let i=-4;i<=2;i++){
    b(s*8.25,1.28,i*2,.69,.64,.93,i%2?ink:red);
    b(s*7.89,1.31,i*2,.05,.4,.69,steel)
   }
   for(const z of [-6,0,6]){
    const x=s*3.92;
    b(x,.84,z,4.25,.09,1.55,0x008d83,true);
    for(const a of [-1,1])for(const t of [-1,1]){
     b(x+1.93*a,.4,z+.65*t,.07,.8,.07,steel);
     b(x+1.14*a,.48,z+1.2*t,.43,.1,.43,ink);b(x+1.14*a,.23,z+1.2*t,.08,.46,.08,steel)
    }
    for(let j=-2;j<=2;j++){
     const u=x+j*.77;
     b(u,.97,z,.46,.16,.28,j%2?blue:white);
     for(const t of [-1,1])b(u,.96,z+t*.18,.32,.17,.07,ink);
     b(u,1.09,z,.2,.09,.21,red)
    }
    b(x,3.49,z,.012,.8,.012,steel);b(x,3.08,z,.14,.15,1.82,white);
    b(x,3.13,z-.18,2.26,.047,.36,s<0?red:blue);b(x,3.15,z+.73,.85,.04,.23,oak);b(x,3.27,z+.73,.05,.32,.31,red)
   }
  }
 }else{
  // Two-storey foyer with paired piers, curved gallery and coffered lights.
  b(0,3.73,-4,18,.22,16.2,white);
  b(0,5.14,4,18,2.76,.15,white);
  for(const s of [-1,1]){
   b(s*2.48,3.26,4.6,.73,6.52,.78,stone,true);
   b(s*2.48,1.6,5.02,.58,.94,.04,glass);
   b(s*2.48,2.86,5.04,.28,.72,.09,0xffba4a);
   b(s*5.4,1.82,4,7.04,3.64,.15,white,true);
   b(s*5.4,.54,4.1,7.03,1.08,.06,stone);
   b(s*5.4,3.58,4.6,7.04,.29,1.1,white);
   for(let j=0;j<14;j++)b(s*(2+j*.5),4.19,5.1,.04,.94,.04,steel);
   b(s*5.4,4.66,5.1,7.04,.065,.06,steel);
   sign(senior?'高三教学楼':'教学楼',s*5.55,2.48,4.13,3.4)
  }
  for(let j=-16;j<=16;j++){
   const a=j*.095,x=2*Math.sin(a),z=5+1.66*Math.cos(a);
   b(x,3.59,(z+4)/2,.21,.27,z-4,white);
   b(x,3.8,z,.24,.66,.15,white,false,a);
   b(x,4.6,z,.23,.05,.06,steel,false,a);
   if(!(j%2))b(x,4.34,z,.032,.54,.032,steel)
  }
  for(const x of [-8,-2.7,2.7,8])b(x,6.21,8,.27,.56,8,white);
  for(const z of [4.2,8,11.7])b(0,6.21,z,18,.56,.27,white);
  for(const x of [-5.35,0,5.35])for(const z of [6,10])for(let j=0;j<8;j++)b(x+.46*Math.cos(j*.7854),6.06,z+.46*Math.sin(j*.7854),.17,.23,.17,0xffffee);
  sign('教学区',0,3.02,4.18,2.15);
  for(const z of [-10,-6,-2,2])b(0,3.52,z,.48,.08,1.25,0xffffff);
  for(const s of [-1,1])for(const z of [-8,0]){
   const x=s*5.19;
   b(x,1.81,z-3.94,7.38,3.62,.12,white,true);
   b(s*1.55,1.81,z,.14,3.62,4.18,white,true);
   b(s*1.55,3.02,z,.14,1.2,7.93,white);
   b(s*1.45,.49,z,.06,.98,4.18,stone);
   for(const t of [-1,1]){
    for(const j of [2.09,3.85])b(s*1.55,1.2,z+t*j,.21,2.4,.085,0x80402d);
    b(s*1.55,2.4,z+t*2.96,.21,.09,1.84,0x80402d);
    b(s*1.55,2.84,z+t*2.96,.18,.65,1.68,glass)
   }
   const contest=!senior&&z<0&&s>0,projecting=senior&&s<0&&z<0;
   const desk=contest?0xe3c89f:0x89bce1,frame=0xb2bac2;
   b(x,.55,z-3.84,7.21,1.1,.065,contest?stone:0xf2d890);
   b(x,1.86,z-3.78,5.28,1.52,.095,0x805d41);
   for(const t of [-1,1])b(x+t*1.3,1.86,z-3.716,2.55,1.42,.042,0x214b43);
   b(x,1.12,z-3.65,5.29,.05,.19,frame);
   b(x-.79,1.17,z-3.62,.22,.06,.11,red);
   for(let k=0;k<4;k++)b(x+.28+k*.13,1.16,z-3.61,.09,.02,.02,k%2?white:stone);
   b(x,.5,z-2.95,1.22,1,.61,0x78372b,true);b(x,1.03,z-2.95,1.26,.07,.7,0x542a21);
   b(x,1.78,z+3.81,3.27,1.39,.065,0x91b6cd);
   for(let j=-6;j<=6;j++){
    const height=.36+.22*Math.cos(j*.64);
    b(x+j*.24,1.12+height/2,z+3.76,.24,height,.02,0xc77369)
   }
   for(const t of [-1,1])for(let j=0;j<3;j++)b(x+t*2.14,2.21-j*.35,z+3.77,.69,.28,.025,0xe9d49e);
   b(s*1.64,1.87,z,.056,1.36,2.16,frame);
   for(const t of [-1,1])b(s*1.68,1.87,z+t*.52,.05,1.23,.97,glass);
   b(s*1.66,1.62,z-1.58,.07,.86,.86,stone);
   for(const t of [-1,1])b(s*1.71,1.64,z-1.58+.18*t,.02,.42,.28,white);
   for(const t of [-1,1])for(const v of [-2,2])for(let j=0;j<4;j++)
    b(s*(8.59+.045*(j%2)),2.05,z+v+t*(1.42+j*.1),.079,2.52,.115,0xe2dac6);
   trim(x,3.25,z-3.81,3.57,.50,'motto',g=>{
    g.fillStyle='#f7f1e7';g.fillRect(0,0,1024,144);g.fillStyle='#842c22';g.textAlign='center';g.font='bold 82px KaiTi,serif';
    g.fillText('明心知往',220,99);g.fillText('力行求至',804,99);
    g.fillStyle='#c62126';g.fillRect(428,16,168,112);
    g.fillStyle='#ffda43';g.font='33px sans-serif';g.fillText('★',456,54);
    g.font='12px sans-serif';for(const [u,v] of [[484,30],[496,40],[496,55],[484,67]])g.fillText('★',u,v)
   });
   trim(x-1.62,2.834,z-3.77,.36,.36,'clock',g=>{
    g.fillStyle='#602c22';g.fillRect(0,0,256,256);g.fillStyle='#fffced';g.fillRect(12,12,232,232);
    g.fillStyle='#23282b';g.font='bold 28px sans-serif';g.textAlign='center';
    for(let k=1;k<=12;k++)g.fillText(String(k),128+91*Math.sin(k*Math.PI/6),138-91*Math.cos(k*Math.PI/6));
    g.fillRect(124,59,8,72);g.fillRect(82,125,52,8)
   });
   b(x+1.29,2.69,z-3.54,2.59,.09,.1,white);
   if(projecting){b(x+1.29,1.91,z-3.54,2.5,1.48,.032,0xf4f4ed);b(x+1.29,1.17,z-3.54,2.54,.04,.056,ink)}
   b(x+.84,3.36,z-.52,.047,.53,.047,frame);b(x+.84,3.07,z-.52,.38,.15,.31,white);b(x+.92,3.07,z-.69,.089,.08,.052,ink);
   for(const t of [-1,1]){
    b(x+t*1.22,2.95,z-2.86,1.84,.062,.123,0xffffff);
    for(const j of [-1,1])b(x+t*1.22+j*.7,3.29,z-2.86,.017,.68,.017,frame)
   }
   for(const u of [-2,0,2])for(const v of [-2,0,2])b(x+u,3.48,z+v,1.23,.08,.22,0xffffff);
   for(let row=0;row<4;row++)for(let col=0;col<6;col++){
    const u=x+(col-2.5)*.62+(Math.floor(col/2)-1)*1.36,v=z-1.62+row*1.08;
    b(u,.76,v,.60,.055,.46,desk);
    b(u,.552,v,.56,.027,.4,frame);
    b(u,.64,v-.19,.56,.17,.025,frame);
    for(const t of [-1,1])b(u+t*.265,.64,v,.024,.17,.4,frame);
    if((row+col)%2)b(u,.604,v+.03,.43,.071,.32,white);
    if(!contest)for(const t of [-1,1])for(let j=0;j<6;j++)
     b(u-.25+j*.1,.709,v+t*.22,.098,.071,.016,j%2?desk:0xbed9e7);
    if(col%2===0)walls.push([u+.31,v+.25,.89,.77]);
    for(const t of [-1,1]){
     b(u+t*.27,.31,v,.041,.62,.07,steel);
     b(u+t*.27,.035,v,.05,.05,.44,steel);
     b(u+t*.2,.23,v+.51,.04,.46,.31,steel)
    }
    b(u,.46,v+.51,.46,.048,.38,contest?oak:ink);b(u,.66,v+.7,.446,.37,.045,contest?oak:ink);
    const count=senior?5+(row+col)%4:(row+col+(s>0?1:0))%4;
    for(let j=0;j<count;j++)b(u+.13,.804+j*.033,v,.29,.032,.2,[white,blue,red,stone][(col+j)%4],false,.08*Math.sin(col+j));
   }
  }
 }
 const groups=new Map();
 for(const part of parts){
  const c=part[6];if(!groups.has(c))groups.set(c,[]);groups.get(c).push(part)
 }
 for(const [color,list] of groups){
  const mesh=new Se(geo,new L({color,roughness:.73}),list.length);
  mats.set(mesh,mesh.material);
  list.forEach(([x,y,z,w,h,d,c,a],i)=>{
   dummy.position.set(x,y,z);dummy.rotation.y=a;dummy.scale.set(w,h,d);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
  });
  mesh.name='teaching-wing-50';scene.add(mesh)
 }
}
function makeRoom45(name){
 const scene=new B2(),cam=new Yn(68,1,.05,55),walls=[],mats=new Map(),geo=new N(1,1,1);
 const hall=name==='礼堂',gym=name==='体育馆',food=name==='食堂',lib=name==='图书馆',h=gym||hall?8:4.3;
 const sun=new Ew(0xfff4dc,2);sun.position.set(6,9,3);const fill=$t.hemi.clone();fill.intensity=1.9;fill.color.set(0xfff9ec);scene.add(sun,fill);
 function box(x,y,z,w,a,d,c,solid=false){
  if(!mats.has(c))mats.set(c,new L({color:c,roughness:.76}));
  const o=new M(geo,mats.get(c));o.position.set(x,y,z);o.scale.set(w,a,d);scene.add(o);
  if(solid)walls.push([x,z,w/2+.28,d/2+.28]);return o
 }
 const wing=name==='科技楼'||name==='高三教学楼'||name==='高一高二教学楼';
 if(wing)teachingWing50(name,scene,geo,walls,mats,sign);
 else buildOther();
 function buildOther(){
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
 furnishings(wood,cream,dark)
 }
 function sign(title,x,y,z,w){
  const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');
  g.fillStyle=hall?'#832820':'#12453c';g.fillRect(0,0,1024,160);g.font='bold 68px sans-serif';g.fillStyle='#ffedbe';g.textAlign='center';g.fillText(title,512,103,980);
  const map=new ge(c);map.colorSpace=ne;map.needsUpdate=true;
  const m=new L({map});mats.set(c,m);const o=new M(geo,m);o.position.set(x,y,z);o.scale.set(w,w*.156,.06);scene.add(o)
 }
 function furnishings(wood,cream,dark){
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
 }
 }
 cam.position.set(0,1.62,10.8);return {scene,cam,walls,keys:{},yaw:0,pitch:0,last:0,dispose(){for(const o of scene.children)if(o.isInstancedMesh)o.dispose();geo.dispose();for(const m of mats.values()){m.map?.dispose();m.dispose()}}}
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
 [838382387,-2,-175,0,1,1],[838382399,-84,109,0,1,1],[838382392,81,34,0,1,1]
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
 const g=canvas.getContext('2d');g.clearRect(0,0,768,128);g.fillStyle='#233d37';g.fillRect(32,12,704,104);g.font='bold 48px sans-serif';g.fillStyle='#fff7df';g.textAlign='center';g.fillText((r.name==='科技楼'?'科技楼 · 创客实验室':r.name)+' · 入口',384,78,680);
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
