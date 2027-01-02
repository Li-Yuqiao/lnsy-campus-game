const names45=['高一高二教学楼','高三教学楼','礼堂','图书馆','食堂','体育馆'];
const css45=document.createElement('style');css45.textContent=`
#more45,#stat45{position:fixed;z-index:1200;left:12px;bottom:16%;border:1px solid #ffffff46;border-radius:16px;padding:7px 12px;background:#102f30dd;color:white;font:13px system-ui}
#stat45{pointer-events:none;bottom:calc(16% + 40px)}
#opts45{background:#faf6eb;color:#153c35;border:none;border-radius:20px;width:min(430px,85vw);padding:22px;max-height:80dvh;overflow:auto;font:15px system-ui}
#opts45::backdrop,#inside45::backdrop{background:#0a201fcc}
#opts45 label{display:flex;align-items:center;justify-content:space-between;padding:6px;border-bottom:1px solid #26473618}
#opts45 select,#opts45 button,#inside45 button{font:inherit;padding:6px 12px;border-radius:12px;border:1px solid #57756b;background:#fff;color:#17382d;margin:3px;cursor:pointer}
#opts45 button.primary{background:#154d43;color:white}
#opts45 input{accent-color:#185b50}
#inside45{border:0;padding:0;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:hidden;color:white;background:#101d21;touch-action:none}
#inside45 canvas{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:auto!important;touch-action:none}
#inside45 aside{position:absolute;z-index:2;left:4%;background:#122b2ac9;padding:8px;border-radius:14px;user-select:none}
`;document.head.appendChild(css45);
function node45(tag,id){let el=document.createElement(tag);el.id=id;document.body.appendChild(el);return el}
const more45=node45('button','more45'),stat45=node45('output','stat45');
more45.textContent=Cn?"室内漫游 / 设置":"室内漫游 / 设置 · F2";more45.hidden=stat45.hidden=true;
let frames45=0,last45=0;
function stats45(now){
 frames45++;if(now-last45<500)return;
 more45.hidden=!$e||!!B?.photoOpen;
 stat45.hidden=!opt45.stats||!$e||!!B?.photoOpen;
 if(!stat45.hidden){
  const ms=(now-last45)/frames45,rtt=MP.cloud?.rtt;
  stat45.textContent=Math.round(1000/ms)+' FPS · '+ms.toFixed(1)+' ms · '+an.info.render.calls+' 次绘制'+(MP.inGame||MP.cloud?' · '+(MP.ws?.readyState!==1?'连接恢复中':Number.isFinite(rtt)?rtt+' ms':'等待测速'):'')
 }
 frames45=0;last45=now;
}
function open45(){
 if(!$e||room45||panel45?.open||B.photoOpen||ni)return;
 nt.resetInput();nt.unlock();we?.resetInput();tag21?.release?.();
 const p=panel45=node45('dialog','opts45');
 p.innerHTML='<strong>实验园 · 探索设置</strong>'+
 '<p>室内漫游 · 非实景示意</p>'+sharedMenu48()+'<p>同一室内的玩家可正常交互，模式目标、计时和状态不暂停。</p>'+
 '<p>画面与性能</p>'+fields45.map(([key,name,v,t])=>'<label>'+name+(v?'<select name="'+key+'">'+v.split(',').map((a,i)=>'<option value="'+a+'">'+(t||v).split(',')[i]+'</option>').join('')+'</select>':'<input type="checkbox" name="'+key+'">')+'</label>').join('')+
 '<button class="primary">保存设置</button><button id="back45">返回</button>';
 for(const [key,,v] of fields45)p.querySelector('[name="'+key+'"]')[v?'value':'checked']=opt45[key];
 if(previous46){
  const note=document.createElement('p');note.style.fontSize='12px';
  note.textContent='上次本机记录 · '+new Date(previous46.at).toLocaleString()+' · '+previous46.kind+' · 长帧 '+previous46.stalls+' 次'+(previous46.ms?' · '+previous46.ms+' ms':'')+(previous46.kind==='运行中'?'（未记录正常退出，原因未知）':'');
  p.appendChild(note)
 }
 p.onclose=()=>{p.remove();if(panel45===p)panel45=null;nt.resetInput()};
 p.querySelector('#back45').onclick=()=>p.close();
 p.querySelector('.primary').onclick=()=>{
  const old=opt45.tex,oldTaa=opt45.taa;
  for(const [key,,v] of fields45){let el=p.querySelector('[name="'+key+'"]');opt45[key]=v?+el.value:el.checked}
  try{localStorage.setItem('campus.options45',JSON.stringify(opt45))}catch{}
  version45++;next45=0;refreshMix46();motionScale46=1;if(old!==opt45.tex)releaseHD45();if(oldTaa!==opt45.taa&&cine33){cine33.dispose();cine33=null}Hr(ultra23?"ultra":activeQuality);p.close()
 };
 for(const b of p.querySelectorAll('[data-room]'))b.onclick=()=>{p.close();goIndoor48(b.dataset.room)};
 const exit=p.querySelector('[data-exit-room]');if(exit)exit.onclick=()=>{p.close();exitIndoor48()};
 p.showModal()
}
more45.onclick=open45;
for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{
 if(room45||panel45?.open){
  e.stopImmediatePropagation();
  if(room45){room45.keys[e.code]=type==='keydown';if(e.code==='Escape'&&type==='keydown'){e.preventDefault();leave45()}}
 }else if(type==='keydown'&&e.code==='F2'&&!e.repeat&&!/INPUT|TEXTAREA/.test(e.target?.tagName)){e.preventDefault();e.stopImmediatePropagation();open45()}
},true);
window.addEventListener('blur',()=>{if(room45)room45.keys={}});

// Portal-aware movement, with unchanged mode simulation and original network positions.
function sharedMenu48(){
 const r=nt&&indoorRoom48(nt.position.x,nt.position.z);
 if(r)return '<p>\u5f53\u524d\u5ba4\u5185\uff1a'+r.name+'</p><button data-exit-room="1">\u8fd4\u56de\u6821\u56ed</button><p>\u5bf9\u6218\u65f6\u8bf7\u56de\u5230\u5ba4\u5185\u5165\u53e3\uff0c\u518d\u9000\u51fa\u3002</p>';
 const p=nt.position;
 return '<p>\u9009\u62e9\u5efa\u7b51\uff0c\u73b0\u6709\u6a21\u5f0f\u7ee7\u7eed\u8fd0\u884c\u3002\u5bf9\u6218\u4e2d\u9700\u9760\u8fd1\u5efa\u7b51\u5165\u53e3\uff0c\u4e0d\u8de8\u5730\u56fe\u4f20\u9001\u3002</p>'+sharedRooms48.map(q=>'<button data-room="'+q.id+'">'+q.name+(tag21?' ('+Math.round(Math.hypot(p.x-q.anchor.x,p.z-q.anchor.z))+'m)':'')+'</button>').join('');
}
