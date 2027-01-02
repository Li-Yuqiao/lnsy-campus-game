function temporal45(pass,vs,scene,depth){
 const u={src:{value:scene.texture},history:{value:null},zbuf:{value:depth},back:{value:new ae()},pixel:{value:new bt()},blend:{value:0}};
 const mat=new es({uniforms:u,vertexShader:vs,depthWrite:false,depthTest:false,toneMapped:false,fragmentShader:`
 varying vec2 c33;uniform sampler2D src,history,zbuf;uniform mat4 back;uniform vec2 pixel;uniform float blend;
 void main(){
  vec2 p=c33;float z=texture2D(zbuf,p).x;
  vec4 q=back*vec4(vec3(p,z)*2.-1.,1.);
  vec3 h=(q.xyz/max(q.w,0.00001))*.5+.5;
  vec3 c=texture2D(src,p).rgb,lo=c,hi=c;
  for(int j=0;j<4;j++){
   vec3 v=texture2D(src,p+pixel*vec2(j==0?1.:j==1?-1.:0.,j==2?1.:j==3?-1.:0.)).rgb;
   lo=min(lo,v);hi=max(hi,v);
  }
  vec4 old=texture2D(history,h.xy);
  float a=(q.w>0.&&min(h.x,h.y)>0.&&max(h.x,h.y)<1.&&abs(old.a-(1.-h.z))<max(.000002,.03*(1.-h.z)))?blend:0.;
  gl_FragColor=vec4(mix(c,clamp(old.rgb,lo,hi),a),1.-z);
 }`});
 const screen=pass(mat),prev=new ae(),pv=new ae(),inv=new ae();
 let pair=null,i=0;
 function free(){pair?.forEach(t=>t.dispose());pair=null;i=0}
 return {free,dispose(){free();mat.dispose();screen.children[0].geometry.dispose()},
 run(camera,w,h){
  if(!pair||pair[0].width!==w||pair[0].height!==h){
   free();pair=[0,1].map(()=>new qs(w,h,{type:Ra,depthBuffer:false,generateMipmaps:false}));
  }
  pv.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse);
  u.back.value.multiplyMatrices(prev,inv.copy(pv).invert());prev.copy(pv);
  u.pixel.value.set(1/w,1/h);u.blend.value=i?.78:0;
  const dest=pair[i%2];u.history.value=pair[1-i%2].texture;
  an.setRenderTarget(dest);an.render(screen,camera);i++;return dest.texture;
 }}
}
function newCine23(){
 const size=new bt(),camera=new Cu(-1,1,1,-1,0,1)
 const fullVS=`varying vec2 c33;void main(){c33=uv;gl_Position=vec4(position.xy,0.,1.);}`
 const pass=mat=>{const g=new B2(),q=new M(new Pt(2,2),mat);q.frustumCulled=false;g.add(q);return g}
 const maxSamples=an.capabilities.maxSamples||0
 const depth=new Pu(1,1)
 const sceneRT=new qs(1,1,{type:Ra,depthTexture:depth,generateMipmaps:false,stencilBuffer:false,samples:Math.min(opt45.taa?2:4,maxSamples)})
 const aoRT=new qs(1,1,{type:ts,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const aoBlurRT=new qs(1,1,{type:ts,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const aoTmpRT=new qs(1,1,{type:ts,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const volRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const volTmpRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const volBlurRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const volWideRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const ssrRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const ssrTmpRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const ssrBlurRT=new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
 const bloomRTs=[0,1,2,3,4].map(()=>new qs(1,1,{type:Ra,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}))
 const aoU={tDepth:{value:depth},uProj:{value:new ae()},uProjInv:{value:new ae()},uPix:{value:new bt()},uNear:{value:.1},uFar:{value:2600},uRadius:{value:1.35},uStrength:{value:1.2}}
 const aoMat=new es({depthTest:false,depthWrite:false,uniforms:aoU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;
 uniform sampler2D tDepth;uniform mat4 uProj,uProjInv;uniform vec2 uPix;uniform float uNear,uFar,uRadius,uStrength;
 vec3 viewPos(vec2 uv,float d){vec4 p=uProjInv*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
 void main(){
   vec2 uv=c33;float d=texture2D(tDepth,uv).x;
   if(d>=.99999){gl_FragColor=vec4(1.,1.,1.,1.);return;}
   vec3 P=viewPos(uv,d);float z=-P.z;
   float fade=1.-smoothstep(26.,86.,z);
   if(fade<=.001){gl_FragColor=vec4(1.,1.,1.,1.);return;}
   float dR=texture2D(tDepth,uv+vec2(uPix.x,0.)).x,dU=texture2D(tDepth,uv+vec2(0.,uPix.y)).x;
   vec3 PR=dR>=.99999?P+vec3(.1,0.,0.):viewPos(uv+vec2(uPix.x,0.),dR);
   vec3 PU=dU>=.99999?P+vec3(0.,.1,0.):viewPos(uv+vec2(0.,uPix.y),dU);
   vec3 N=normalize(cross(PR-P,PU-P));if(dot(N,P)>0.)N=-N;
   vec3 T=normalize(cross(N,abs(N.z)<.92?vec3(0.,0.,1.):vec3(1.,0.,0.)));
   vec3 B=cross(N,T);
   float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float occ=0.;
   for(int i=0;i<14;i++){
     float fi=float(i),a=fi*2.39996323+noise*6.2831853,rr=sqrt((fi+.4)/14.);
     vec3 h=vec3(cos(a)*rr,sin(a)*rr,sqrt(max(0.,1.-rr*rr)));
     float sc=mix(.16,1.,(fi+.5)/14.);
     vec3 Q=P+(T*h.x+B*h.y+N*h.z)*uRadius*sc;
     if(Q.z>-.05)continue;
     vec4 c=uProj*vec4(Q,1.);vec2 suv=c.xy/c.w*.5+.5;
     if(suv.x<0.||suv.x>1.||suv.y<0.||suv.y>1.)continue;
     float sd=texture2D(tDepth,suv).x;
     float sZ=sd>=.99999?1e4:uNear*uFar/(uFar-sd*(uFar-uNear));
     float range=smoothstep(0.,1.,uRadius/max(abs(sZ-z),.02));
     occ+=step(sZ,-Q.z-.028)*range;
   }
   float ao=clamp(1.-occ/14.*uStrength,0.,1.);
   gl_FragColor=vec4(mix(1.,ao,fade),mix(1.,ao,fade),mix(1.,ao,fade),1.);
 }`})
 const blurU={tAO:{value:aoRT.texture},tDepth:{value:depth},uPix:{value:new bt()},uNear:{value:.1},uFar:{value:2600}}
 const blurMat=new es({depthTest:false,depthWrite:false,uniforms:blurU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tAO,tDepth;uniform vec2 uPix;uniform float uNear,uFar;
 float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 void main(){
   float z=lin(texture2D(tDepth,c33).x),sum=0.,wsum=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 o=vec2(float(x),float(y))*uPix;
     float w=(x==0&&y==0?4.:(x==0||y==0?2.:1.))/(1.+abs(lin(texture2D(tDepth,c33+o).x)-z)*3.);
     sum+=texture2D(tAO,c33+o).r*w;wsum+=w;
   }
   float ao=sum/wsum;gl_FragColor=vec4(ao,ao,ao,1.);
 }`})
 const preU={tSrc:{value:sceneRT.texture},uTexel:{value:new bt()},uThresh:{value:.86},uKnee:{value:.34}}
 const preMat=new es({depthTest:false,depthWrite:false,uniforms:preU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tSrc;uniform vec2 uTexel;uniform float uThresh,uKnee;
 vec3 pre(vec3 c){float br=max(c.r,max(c.g,c.b));float soft=clamp(br-uThresh+uKnee,0.,2.*uKnee);soft=soft*soft/(4.*uKnee+.0001);return c*max(soft,br-uThresh)/max(br,.0001);}
 void main(){vec2 t=uTexel*.5;
   vec3 c=pre(texture2D(tSrc,c33+vec2(-t.x,-t.y)).rgb)+pre(texture2D(tSrc,c33+vec2(t.x,-t.y)).rgb)+pre(texture2D(tSrc,c33+vec2(-t.x,t.y)).rgb)+pre(texture2D(tSrc,c33+vec2(t.x,t.y)).rgb);
   gl_FragColor=vec4(c*.25,1.);}`})
 const downU={tSrc:{value:null},uTexel:{value:new bt()}}
 const downMat=new es({depthTest:false,depthWrite:false,uniforms:downU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tSrc;uniform vec2 uTexel;
 void main(){vec2 p=uTexel;
   vec3 A=texture2D(tSrc,c33+p*vec2(-2.,2.)).rgb,B=texture2D(tSrc,c33+p*vec2(0.,2.)).rgb,C=texture2D(tSrc,c33+p*vec2(2.,2.)).rgb,
        D=texture2D(tSrc,c33+p*vec2(-2.,0.)).rgb,E=texture2D(tSrc,c33).rgb,F=texture2D(tSrc,c33+p*vec2(2.,0.)).rgb,
        G=texture2D(tSrc,c33+p*vec2(-2.,-2.)).rgb,H=texture2D(tSrc,c33+p*vec2(0.,-2.)).rgb,I=texture2D(tSrc,c33+p*vec2(2.,-2.)).rgb,
        J=texture2D(tSrc,c33+p*vec2(-1.,1.)).rgb,K=texture2D(tSrc,c33+p*vec2(1.,1.)).rgb,L=texture2D(tSrc,c33+p*vec2(-1.,-1.)).rgb,M=texture2D(tSrc,c33+p*vec2(1.,-1.)).rgb;
   gl_FragColor=vec4(E*.125+(A+C+G+I)*.03125+(B+D+F+H)*.0625+(J+K+L+M)*.125,1.);}`})
 const upU={tLow:{value:null},uTexel:{value:new bt()},uWeight:{value:1}}
 const upMat=new es({depthTest:false,depthWrite:false,transparent:true,blending:2,uniforms:upU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tLow;uniform vec2 uTexel;uniform float uWeight;
 void main(){vec2 t=uTexel;
   vec3 A=texture2D(tLow,c33+t*vec2(-1.,1.)).rgb,B=texture2D(tLow,c33+t*vec2(0.,1.)).rgb,C=texture2D(tLow,c33+t*vec2(1.,1.)).rgb,
        D=texture2D(tLow,c33+t*vec2(-1.,0.)).rgb,E=texture2D(tLow,c33).rgb,F=texture2D(tLow,c33+t*vec2(1.,0.)).rgb,
        G=texture2D(tLow,c33+t*vec2(-1.,-1.)).rgb,H=texture2D(tLow,c33+t*vec2(0.,-1.)).rgb,I=texture2D(tLow,c33+t*vec2(1.,-1.)).rgb;
   gl_FragColor=vec4((E*.25+(B+D+F+H)*.125+(A+C+G+I)*.0625)*uWeight,1.);}`})
 const commonDepGLSL=`
 uniform sampler2D tDepth;uniform mat4 uProj,uProjInv;uniform float uNear,uFar;uniform vec2 dTexel;
 vec3 viewPos(vec2 uv,float d){vec4 p=uProjInv*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
 float linD(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 vec3 depNormal(vec2 uv,vec3 P){
   vec2 rx=vec2(dTexel.x*1.5,0.),ry=vec2(0.,dTexel.y*1.5);
   float dR=texture2D(tDepth,uv+rx).x,dL=texture2D(tDepth,uv-rx).x,dU=texture2D(tDepth,uv+ry).x,dD=texture2D(tDepth,uv-ry).x;
   vec3 pR=dR>=.99999?P:viewPos(uv+rx,dR),pL=dL>=.99999?P:viewPos(uv-rx,dL);
   vec3 pU=dU>=.99999?P:viewPos(uv+ry,dU),pD=dD>=.99999?P:viewPos(uv-ry,dD);
   vec3 dX=abs(pR.z-P.z)<abs(pL.z-P.z)?(pR-P):(P-pL);
   vec3 dY=abs(pU.z-P.z)<abs(pD.z-P.z)?(pU-P):(P-pD);
   if(length(dX)<1e-5||length(dY)<1e-5)dX=cross(vec3(0.,1.,0.),P),dY=cross(dX,vec3(0.,1.,0.));
   vec3 N=normalize(cross(dX,dY));if(dot(N,P)>0.)N=-N;return N;
 }`
 const gtaoU={tDepth:{value:depth},uProj:{value:new ae()},uProjInv:{value:new ae()},uPix:{value:new bt()},dTexel:{value:new bt()},uNear:{value:.1},uFar:{value:2600},uRadius:{value:1.85},uStrength:{value:1.22}}
 const gtaoMat=new es({depthTest:false,depthWrite:false,uniforms:gtaoU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;
 ${commonDepGLSL}
 uniform vec2 uPix;uniform float uRadius,uStrength;
 void main(){
   float d=texture2D(tDepth,c33).x;
   if(d>=.99999){gl_FragColor=vec4(1.);return;}
   vec3 P=viewPos(c33,d);float z=-P.z;
   float fade=1.-smoothstep(24.,78.,z);
   if(fade<=.002){gl_FragColor=vec4(1.);return;}
   vec3 N=depNormal(c33,P),V=normalize(-P);
   vec3 axisN0=cross(V,vec3(1.,0.,0.));
   float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float pxStep=clamp(uRadius*uProj[0][0]*.5/max(z,.2)/uPix.x,3.,90.);
   float sumV=0.,wS=0.;
   for(int s=0;s<5;s++){
     float phi=(float(s)+ign)*3.14159265/5.;
     vec2 dir2=vec2(cos(phi),sin(phi));
     vec3 T=omegaTan(V,dir2);
     vec3 ax=normalize(cross(T,V));
     float nT=dot(N,T),nV=max(.05,dot(N,V));
     float psiN=atan(nV,-nT);
     float lowL=max(.02,psiN-1.5707963),highL=min(3.12159,psiN+1.5707963);
     float hNeg=lowL,hPos=highL;
     for(int side=0;side<2;side++){
       float sgn=side==0?-1.:1.;
       vec2 sd2=dir2*sgn;
       for(int k=0;k<6;k++){
         float st=pxStep*pow(float(k+1)/6.,1.2)*(.55+.45*ign)*sgn;
         vec2 suv=c33+dir2*st*uPix;
         if(suv.x<.002||suv.x>.998||suv.y<.002||suv.y>.998)continue;
         float sd=texture2D(tDepth,suv).x;
         if(sd>=.99999)continue;
         vec3 D=viewPos(suv,sd)-P;
         float r2=dot(D,D);
         if(r2<1e-5)continue;
         D-=ax*dot(D,ax);
         float dist=length(D);
         float rw=1.-smoothstep(uRadius*.65,uRadius*1.45,dist);
         float psi=atan(dot(D,V),-dot(D,T));
         psi=clamp(psi,.0,3.14159);
         if(side==0)hNeg=max(hNeg,mix(lowL,psi-.05,rw));
         else hPos=min(hPos,mix(highL,psi+.05,rw));
       }
     }
     float bNeg=clamp(hNeg,lowL,psiN),bPos=clamp(hPos,psiN,highL);
     float wI=sin(bPos-psiN)-sin(bNeg-psiN);
     float wF=sin(highL-psiN)-sin(lowL-psiN);
     sumV+=clamp(wI/max(wF,.06),0.,1.);wS+=1.;
   }
   float ao=pow(clamp(sumV/wS,0.,1.),uStrength);
   ao=mix(1.,ao,fade);
   gl_FragColor=vec4(ao,ao,ao,1.);
 }`.replace('omegaTan(V,dir2)','normalize(vec3(dir2,0.)-V*dot(vec3(dir2,0.),V))').replace('psi-.055*0.','psi-.055')})
 const gbU={tAO:{value:null},tDepth:{value:depth},uPix:{value:new bt()},uDir:{value:new bt(1,0)},uNear:{value:.1},uFar:{value:2600}}
 const gBlurMat=new es({depthTest:false,depthWrite:false,uniforms:gbU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tAO,tDepth;uniform vec2 uPix,uDir;uniform float uNear,uFar;
 float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 void main(){
   float z=lin(texture2D(tDepth,c33).x),acc=0.,ws=0.;
   for(int i=-4;i<=4;i++){
     vec2 suv=c33+uDir*float(i)*uPix*1.4;
     float zs=lin(texture2D(tDepth,clamp(suv,.001,.999)).x);
     float w=exp(-float(i*i)*.18)*exp(-abs(zs-z)*1.1);
     acc+=texture2D(tAO,clamp(suv,.001,.999)).r*w;ws+=w;
   }
   float a=acc/max(ws,.001);gl_FragColor=vec4(a,a,a,1.);
 }`})
 const volU={tDepth:{value:depth},uProjInv:{value:new ae()},uCamW:{value:new ae()},uCamPos:{value:new k()},uGroundY:{value:0},uNear:{value:.1},uFar:{value:2600},uShadowMap:{value:null},uShadowMat:{value:new ae()},uSunDir:{value:new k()},uTime:air38.time}
 const volMat=new es({depthTest:false,depthWrite:false,uniforms:volU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;
 uniform sampler2D tDepth,uShadowMap;uniform mat4 uProjInv,uShadowMat,uCamW;uniform vec3 uCamPos,uSunDir;uniform float uGroundY,uNear,uFar,uTime;
 float unpackD(vec4 v){const float U=255./256.;return dot(v,vec4(U,U/256.,U/65536.,1./16777216.));}
 void main(){
   float d=texture2D(tDepth,c33).x;
   vec4 pv4=uProjInv*vec4(c33*2.-1.,d*2.-1.,1.);vec3 pv=pv4.xyz/pv4.w;
   float sceneD=length(pv);
   vec3 dir=normalize((uCamW*vec4(pv,0.)).xyz);
   float maxD=min(sceneD,95.);if(maxD<.4){gl_FragColor=vec4(0.);return;}
   float dt=maxD/44.,jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float mu=dot(dir,uSunDir),g=.66;
   float hg=(1.-g*g)/(12.566*pow(max(.02,1.+g*g-2.*g*mu),1.5));
   float phase=.03+hg;
   float acc=0.,T=1.;
   for(int i=0;i<44;i++){
     float t=(float(i)+jit)*dt;
     vec3 wp=uCamPos+dir*t;
     vec4 sc=uShadowMat*vec4(wp,1.);vec3 s3=sc.xyz/sc.w;
     float inB=smoothstep(.0,.06,s3.x)*(1.-smoothstep(.94,1.,s3.x))*smoothstep(.0,.06,s3.y)*(1.-smoothstep(.94,1.,s3.y))*smoothstep(.0,.02,s3.z)*(1.-smoothstep(.98,1.,s3.z));
     float lit=0.;
     if(inB>.001){
       float l1=step(s3.z-.0016,unpackD(texture2D(uShadowMap,s3.xy)));
       float l2=step(s3.z-.0016,unpackD(texture2D(uShadowMap,s3.xy+vec2(.00042,-.0003))));
       lit=(l1+l2)*.5*inB;
     }
     float hFall=exp(-max(0.,wp.y-uGroundY)*.075);
     float mist=.74+.26*sin(wp.x*.23+uTime*.16+wp.z*.17)*sin(wp.z*.27-uTime*.13+wp.y*.65);
     acc+=T*lit*phase*hFall*mist*dt;
     T*=exp(-dt*.0035);
   }
   float skyFade=(1.-smoothstep(110.,260.,sceneD))*(d<.99995?1.:0.);
   acc*=skyFade;
   gl_FragColor=vec4(acc,acc,acc,1.);
 }`})
 const vbU={tVol:{value:null},tDepth:{value:depth},uPix:{value:new bt()},uDir:{value:new bt(1,0)},uNear:{value:.1},uFar:{value:2600},uSpread:{value:1}}
 const vBlurMat=new es({depthTest:false,depthWrite:false,uniforms:vbU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tVol,tDepth;uniform vec2 uPix,uDir;uniform float uNear,uFar,uSpread;
 float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 void main(){
   float z=lin(texture2D(tDepth,c33).x),acc=0.,ws=0.;
   for(int i=-5;i<=5;i++){
     vec2 suv=c33+uDir*float(i)*uPix*uSpread;
     float zs=lin(texture2D(tDepth,clamp(suv,.001,.999)).x);
     float w=exp(-float(i*i)*.13)*exp(-abs(zs-z)*.18/(1.+z*.03));
     acc+=texture2D(tVol,clamp(suv,.001,.999)).r*w;ws+=w;
   }
   float a=acc/max(ws,.001);gl_FragColor=vec4(a,a,a,1.);
 }`})
 const ssrU={tDepth:{value:depth},tScene:{value:sceneRT.texture},tMap:{value:null},uProj:{value:new ae()},uProjInv:{value:new ae()},uCamW:{value:new ae()},uNear:{value:.1},uFar:{value:2600},uPix:{value:new bt()},dTexel:{value:new bt()},uWet:{value:0},uTime:air38.time,uGain:{value:1}}
 const ssrMat=new es({depthTest:false,depthWrite:false,uniforms:ssrU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;
 ${commonDepGLSL}
 uniform sampler2D tScene,tMap;uniform mat4 uCamW;uniform vec2 uPix;uniform float uWet,uTime,uGain;
 float sH(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+47.13);return fract(p.x*p.y);}
 float sN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sH(i),sH(i+vec2(1.,0.)),f.x),mix(sH(i+vec2(0.,1.)),sH(i+vec2(1.,1.)),f.x),f.y);}
 void main(){
   float d=texture2D(tDepth,c33).x;
   if(d>=.99999){gl_FragColor=vec4(0.);return;}
   vec3 P=viewPos(c33,d);
   if(-P.z>72.||-P.z<.6){gl_FragColor=vec4(0.);return;}
   vec3 N=depNormal(c33,P);
   vec3 Wn=normalize((uCamW*vec4(N,0.)).xyz);
   if(Wn.y<.55){gl_FragColor=vec4(0.);return;}
   float mA23=texture2D(tScene,c33).a;
   float cover=smoothstep(.06,.85,clamp((1.-mA23)*2.,0.,1.));
   if(cover<.02){gl_FragColor=vec4(0.);return;}
   vec3 R=normalize(reflect(normalize(P),N));
   if(R.z>-.015){gl_FragColor=vec4(0.);return;}
   float t=.16,dt=.15,prevT=.04,hit=0.,dzB=0.,thB=1.;
   vec2 hitUV=vec2(0.);
   for(int i=0;i<38;i++){
     vec3 Q=P+R*t;
     if(Q.z>-.12)break;
     vec4 cp=uProj*vec4(Q,1.);vec2 suv=cp.xy/cp.w*.5+.5;
     if(suv.x<0.||suv.x>1.||suv.y<0.||suv.y>1.)break;
     float sd=texture2D(tDepth,suv).x;
     if(sd<.99999){
       float sz=-viewPos(suv,sd).z,dz=-Q.z-sz,th=max(.45,t*.055);
       if(dz>.04&&dz<th){
         float lo=prevT,hi=t;
         for(int j=0;j<5;j++){
           float tm=.5*(lo+hi);vec3 Qm=P+R*tm;vec4 cm=uProj*vec4(Qm,1.);vec2 smuv=clamp(cm.xy/cm.w*.5+.5,.001,.999);
           float sdm=texture2D(tDepth,smuv).x,szm=sdm>=.99999?1e5:-viewPos(smuv,sdm).z;
           if(-Qm.z>szm+.03)hi=tm;else lo=tm;
         }
         vec3 Qh=P+R*hi;vec4 ch=uProj*vec4(Qh,1.);hitUV=ch.xy/ch.w*.5+.5;
         hit=1.;dzB=dz;thB=th;break;
       }
     }
     prevT=t;t+=dt;dt*=1.115;
     if(t>85.)break;
   }
   if(hit<.5){gl_FragColor=vec4(0.);return;}
   vec2 ed=min(hitUV,1.-hitUV);
   float edgeF=smoothstep(0.,.08,min(ed.x,ed.y));
   float ndv=max(0.,dot(N,normalize(-P))),fres=.14+.86*pow(1.-ndv,1.45);
   float alpha=clamp(edgeF*cover*pow(.5+.5*fres,1.-smoothstep(.35,1.,dzB/thB)),0.,.9);
   vec3 hc=min(texture2D(tScene,clamp(hitUV,.002,.998)).rgb,vec3(8.));
   alpha*=1.-smoothstep(35.,70.,-P.z);
   gl_FragColor=vec4(hc*alpha*uGain,alpha);
 }`})
 const sbU={tSrc:{value:null},tDepth:{value:depth},uPix:{value:new bt()},uDir:{value:new bt(1,0)},uNear:{value:.1},uFar:{value:2600}}
 const sBlurMat=new es({depthTest:false,depthWrite:false,uniforms:sbU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;uniform sampler2D tSrc,tDepth;uniform vec2 uPix,uDir;uniform float uNear,uFar;
 float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 void main(){
   float z=lin(texture2D(tDepth,c33).x);vec4 acc=vec4(0.);float ws=0.;
   for(int i=-3;i<=3;i++){
     vec2 suv=c33+uDir*float(i)*uPix;
     float zs=lin(texture2D(tDepth,clamp(suv,.001,.999)).x);
     float w=exp(-float(i*i)*.35)*exp(-abs(zs-z)*2.2/(1.+z*.04));
     acc+=texture2D(tSrc,clamp(suv,.001,.999))*w;ws+=w;
   }
   gl_FragColor=acc/max(ws,.001);
 }`})
 const temporal=temporal45(pass,fullVS,sceneRT,depth);let sample=0;
 const compU={cameraPosition45:{value:Ke.position},wet45:{value:0},inv45:{value:new ae()},proj45:{value:new ae()},tScene:{value:sceneRT.texture},tAO:{value:aoBlurRT.texture},tBloom:{value:bloomRTs[0].texture},tDepth:{value:depth},uPix:{value:new bt()},uExposure:{value:1},uBloom:{value:.055},uAO:{value:.68},uVig:{value:.17},uSat:{value:1.04},uGrain:{value:.022},uCA:{value:.00045},uTime:{value:0},uNear:{value:.1},uFar:{value:2600},uDofPx:{value:2},uSunUV:{value:new bt(.5,.5)},uSunAmt:{value:0},uSunCol:{value:new k(1,.8,.6)},tSSR:{value:ssrBlurRT.texture},uSSRW:{value:0},tVol:{value:volBlurRT.texture},tVolWide:{value:volWideRT.texture},uVolGain:{value:0},uVolTint:{value:new k(1,.8,.5)},uShaftMul:{value:1}}
 const compMat=new es({depthTest:false,depthWrite:false,toneMapped:false,uniforms:compU,vertexShader:fullVS,fragmentShader:`
 varying vec2 c33;
 uniform sampler2D tScene,tAO,tBloom,tDepth;
 uniform vec3 cameraPosition45;uniform float wet45;uniform mat4 inv45,proj45;
 uniform vec2 uPix,uSunUV;
 uniform float uExposure,uBloom,uAO,uVig,uSat,uGrain,uCA,uTime,uNear,uFar,uDofPx,uSunAmt;
 uniform vec3 uSunCol;
 uniform sampler2D tSSR,tVol,tVolWide;
 uniform float uSSRW,uVolGain,uShaftMul;
 uniform vec3 uVolTint;
 float linD(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
 vec3 rrt(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
 vec3 aces(vec3 color){
   const mat3 IN=mat3(vec3(.59719,.076,.0284),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));
   const mat3 OUT=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));
   color*=uExposure/.6;color=IN*color;color=rrt(color);color=OUT*color;
   return clamp(color,0.,1.);
 }
 vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
 void main(){
   vec2 uv=c33;vec2 r=uv*2.-1.;float r2=dot(r,r);
   vec2 ca=(uv-.5)*r2*smoothstep(.4,1.9,r2)*uCA;
   vec3 col=vec3(texture2D(tScene,uv+ca).r,texture2D(tScene,uv).g,texture2D(tScene,uv-ca).b);
   vec3 nb=(texture2D(tScene,uv+vec2(uPix.x,0.)).rgb+texture2D(tScene,uv-vec2(uPix.x,0.)).rgb+texture2D(tScene,uv+vec2(0.,uPix.y)).rgb+texture2D(tScene,uv-vec2(0.,uPix.y)).rgb)*.25;
   col+=clamp((col-nb)*.36,-.12*abs(col)-.006,.12*abs(col)+.006);
   // Far-field depth of field: focus stays on the campus foreground, distant buildings and canopies soften.
   float zc=linD(texture2D(tDepth,uv).x);
   float coc=smoothstep(20.,140.,zc);
   if(coc>.012){
     vec3 acc=col;float ws=1.;
     for(int i=0;i<8;i++){
       float a=float(i)*2.39996323+.7,rr=sqrt((float(i)+.5)/8.);
       vec2 su=clamp(uv+vec2(cos(a),sin(a))*rr*uPix*coc*uDofPx,.001,.999);
       float zs=linD(texture2D(tDepth,su).x);
       float w=smoothstep(zc-2.2,zc-.3,zs);
       acc+=texture2D(tScene,su).rgb*w;ws+=w;
     }
     col=mix(col,acc/ws,coc);
   }
   if(uSSRW>.001){
     vec4 ssr23=texture2D(tSSR,uv);
     float a23=clamp(ssr23.a,0.,.92)*uSSRW;
     col=col*(1.-a23)+ssr23.rgb*uSSRW;
   }else if(wet45>.01){
     vec4 hit45=inv45*vec4(uv*2.-1.,texture2D(tDepth,uv).r*2.-1.,1.);
     vec3 pt=hit45.xyz/hit45.w;
     vec3 norm=normalize(cross(dFdx(pt),dFdy(pt)));
     if(abs(norm.y)>.965&&abs(pt.y)<.26){
       vec3 ray=reflect(normalize(pt-cameraPosition45),vec3(0.,1.,0.));
       for(int j=1;j<=16;j++){
         float step45=float(j)*float(j)*.075;
         vec4 clip=proj45*vec4(pt+ray*step45,1.);
         if(clip.w<=0.)break;
         vec2 screen=clip.xy/clip.w*.5+.5;
         if(min(screen.x,screen.y)<0.||max(screen.x,screen.y)>1.)break;
         float delta45=clip.w-linD(texture2D(tDepth,screen).x);
         if(delta45>0.&&delta45<.2+step45*.09){
          float fade=smoothstep(0.,.12,min(min(screen.x,screen.y),1.-max(screen.x,screen.y)));
          col=mix(col,texture2D(tScene,screen).rgb,.22*wet45*fade);break;
         }
       }
     }
   }
   // Sun shafts and hazy sun halo: radial march toward the sun through bright sky gaps, plus distance-weighted warm veil.
   if(uSunAmt>.002){
     vec2 delta=(uSunUV-uv)*.1,p=uv;float w=1.,ws=0.;vec3 acc=vec3(0.);
     float seed=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
     p+=delta*seed;
     for(int i=0;i<28;i++){
       p+=delta;
       vec2 jo=(vec2(fract(float(i)*.6180339+seed),fract(float(i)*.381966+seed*.713))-.5)*uPix*6.;
       vec3 sc=texture2D(tScene,clamp(p+jo,.001,.999)).rgb;
       float br=max(sc.r,max(sc.g,sc.b));
       acc+=min(sc,vec3(4.))*smoothstep(.62,1.5,br)*w;ws+=w;w*=.94;
     }
     float asp=uPix.y/uPix.x;
     float sd2=length((uv-uSunUV)*vec2(asp,1.));
     col+=acc/ws*uSunAmt*uSunCol*2.05*uShaftMul;
     col+=uSunCol*uSunAmt*(exp(-sd2*8.5)*.36+exp(-sd2*2.4)*.13);
     float hz=smoothstep(26.,240.,zc)*uSunAmt;
     col+=uSunCol*hz*(.026+exp(-sd2*1.6)*.24);
     col*=mix(vec3(1.),vec3(1.055,1.005,.94),uSunAmt*.55);
   }
   float ao=texture2D(tAO,uv).r;
   vec3 bloom=texture2D(tBloom,uv).rgb;
   float lum=dot(col,vec3(.2126,.7152,.0722));
   float leaf=smoothstep(0.,.36,(col.g-max(col.b,col.r))/(.05+col.g));
   col=mix(col,vec3(lum),leaf*.11);
   col*=mix(vec3(1.),vec3(1.035,.98,1.015),leaf);
   col*=mix(vec3(.985,1.,1.012),vec3(1.02,1.,.98),smoothstep(.015,.55,lum));
   col*=mix(1.,ao,uAO);
   col+=bloom*uBloom;
   if(uVolGain>.00001){float vr=texture2D(tVol,uv).r,vb=texture2D(tVolWide,uv).r;col+=max(0.,vr-vb*1.05)*1.5*uVolTint*uVolGain;}
   col=aces(col);
   col=srgb(col);
   col=mix(col,col*col*(3.-2.*col),.085);
   float l=dot(col,vec3(.2126,.7152,.0722));
   col=mix(vec3(l),col,uSat);
   col*=1.-uVig*smoothstep(.35,1.75,r2);
   float g=fract(sin(dot(gl_FragCoord.xy+uTime*vec2(37.17,17.31),vec2(12.9898,78.233)))*43758.5453);
   col+=(g-.5)*uGrain*(1.-.55*l);
   gl_FragColor=vec4(clamp(col,0.,1.),1.);
 }`})
 const passes=[pass(aoMat),pass(blurMat),pass(preMat),pass(downMat),pass(upMat),pass(compMat)]
 const gPass=pass(gtaoMat),gbPass=pass(gBlurMat),vPass=pass(volMat),vbPass=pass(vBlurMat),sPass=pass(ssrMat),sbPass=pass(sBlurMat)
 const oldAOu=compU.uAO.value

 const sunV23=new k(),sunW23=new k()
 function run(){
   an.getDrawingBufferSize(size)
   const w=Math.max(4,size.x|0),h=Math.max(4,size.y|0)
   if(sceneRT.width!==w||sceneRT.height!==h){
     sceneRT.setSize(w,h);preU.uTexel.value.set(1/w,1/h);compU.uPix.value.set(1/w,1/h);compU.uDofPx.value=2.6*h/900
     const aw=Math.max(1,w>>1),ah=Math.max(1,h>>1)
     aoRT.setSize(aw,ah);aoBlurRT.setSize(aw,ah);aoTmpRT.setSize(aw,ah);aoU.uPix.value.set(1/aw,1/ah);blurU.uPix.value.set(1/aw,1/ah)
     for(const rt of [volRT,volTmpRT,volBlurRT,volWideRT,ssrRT,ssrTmpRT,ssrBlurRT])rt.setSize(aw,ah)
     gtaoU.uPix.value.set(1/aw,1/ah);gtaoU.dTexel.value.set(1/w,1/h);ssrU.uPix.value.set(1/aw,1/ah);ssrU.dTexel.value.set(1/w,1/h);gbU.uPix.value.set(1/aw,1/ah);vbU.uPix.value.set(1/aw,1/ah);sbU.uPix.value.set(1/aw,1/ah)
     let bw=aw,bh=ah
     bloomRTs.forEach(rt=>{rt.setSize(bw,bh);bw=Math.max(1,bw>>1);bh=Math.max(1,bh>>1)})
   }
   aoU.uProj.value.copy(Ke.projectionMatrix);aoU.uProjInv.value.copy(Ke.projectionMatrixInverse)
   aoU.uNear.value=blurU.uNear.value=compU.uNear.value=Ke.near;aoU.uFar.value=blurU.uFar.value=compU.uFar.value=Ke.far
   for(const u of [gtaoU,ssrU]){u.uProj.value.copy(Ke.projectionMatrix);u.uProjInv.value.copy(Ke.projectionMatrixInverse);u.uNear.value=Ke.near;u.uFar.value=Ke.far}
   preU.uThresh.value=1.12-.3*$t.night;preU.uKnee.value=.26
   compU.uExposure.value=an.toneMappingExposure*1.05;compU.uTime.value=performance.now()*.001
   const sd=$t.sunDir,e=Ke.matrixWorldInverse.elements,p=Ke.projectionMatrix.elements;let sunAmt=0;
   if(sd.y>.03){
     const wx=Ke.position.x+sd.x*800,wy=Ke.position.y+sd.y*800,wz=Ke.position.z+sd.z*800;
     const vx=e[0]*wx+e[4]*wy+e[8]*wz+e[12],vy=e[1]*wx+e[5]*wy+e[9]*wz+e[13],vw=-(e[2]*wx+e[6]*wy+e[10]*wz+e[14]);
     if(vw>.5){
       const nx=vx*p[0]/vw,ny=vy*p[5]/vw,fade=1-Math.max(0,Math.max(Math.abs(nx),Math.abs(ny))-1)/.3;
       if(fade>0){
         const over=Math.max($t.wet.rain*.6,$t.wet.snow*.5,$t.wet.fog*.55,Math.min(1,$t.cloud*.85)),lowSun=1-Math.min(1,Math.max(0,(sd.y-.04)*2.6));
         sunAmt=Math.max(0,fade)*(.22+.78*lowSun)*(1-over*.85)*Math.max(0,1-$t.night*.9)*.8;
         compU.uSunUV.value.set(nx*.5+.5,ny*.5+.5);
         compU.uSunCol.value.set($t.cur.sunColor.r,$t.cur.sunColor.g,$t.cur.sunColor.b);
       }
     }
   }
   compU.uSunAmt.value=sunAmt
   cineEnvSync23()
   const auto=an.autoClear
   an.setRenderTarget(sceneRT)
   const taa=opt45.taa&&!relief23&&!recoveryMode;
   const proj=Ke.projectionMatrix,pe45=proj.elements,px45=pe45[8],py45=pe45[9];
   if(taa){sample=(sample+1)%8;pe45[8]+=[0,-.5,.5,-.75,.25,-.25,.75,-.875][sample]/w;pe45[9]+=[-.33,.33,-.78,-.11,.56,-.56,.11,.78][sample]/h;Ke.projectionMatrixInverse.copy(proj).invert()}
   try{
    an.render(hn,Ke);
    for(const u of [aoU,gtaoU,ssrU]){u.uProj.value.copy(proj);u.uProjInv.value.copy(Ke.projectionMatrixInverse)}
     compU.wet45.value=!ultra23&&opt45.reflect&&opt45.ssr&&!relief23?Math.min(1,$t.puddles38||0):0;
    compU.proj45.value.multiplyMatrices(proj,Ke.matrixWorldInverse);
    compU.inv45.value.copy(compU.proj45.value).invert();
    if(!taa)temporal.free();
    compU.tScene.value=taa?temporal.run(camera,w,h):sceneRT.texture;
   }finally{pe45[8]=px45;pe45[9]=py45;Ke.projectionMatrixInverse.copy(proj).invert();an.setRenderTarget(null)}
   an.autoClear=false
   try{
     if(ultra23){
       an.setRenderTarget(aoRT);an.render(gPass,camera)
       gbU.tAO.value=aoRT.texture;gbU.uDir.value.set(1,0);an.setRenderTarget(aoBlurRT);an.render(gbPass,camera)
       gbU.tAO.value=aoBlurRT.texture;gbU.uDir.value.set(0,1);an.setRenderTarget(aoTmpRT);an.render(gbPass,camera)
       compU.tAO.value=aoTmpRT.texture;compU.uAO.value=.72
     }else{
       an.setRenderTarget(aoRT);an.render(passes[0],camera)
       an.setRenderTarget(aoBlurRT);an.render(passes[1],camera)
       compU.tAO.value=aoBlurRT.texture;compU.uAO.value=oldAOu
     }
     // True volumetric sun shafts via raymarched sun shadow map (ultra only)
     let volGain=0,smTex=null
     const smObj=$t.sun.shadow&&$t.sun.shadow.map
     if(smObj)smTex=smObj.texture
     const sdV=$t.sunDir,overV=Math.max(($t.wet.rain||0)*.55,($t.wet.snow||0)*.5,($t.wet.fog||0)*.35,Math.min(1,($t.cloud||0)*.8))
     if(ultra23&&smTex&&sdV.y>.035&&$t.night<.75){
       const lowS=1-Math.min(1,Math.max(0,(sdV.y-.035)*2.1))
       volGain=(.22+.78*lowS)*Math.max(0,1-$t.night*1.25)*Math.max(0,1-overV*.86)*(1+($t.wet.fog||0)*.9)*.14
     }
     if(volGain>.00002){
       volU.uProjInv.value.copy(gtaoU.uProjInv.value);volU.uCamW.value.copy(Ke.matrixWorld);volU.uCamPos.value.copy(Ke.position)
       volU.uNear.value=Ke.near;volU.uFar.value=Ke.far;volU.uShadowMap.value=smTex;volU.uShadowMat.value.copy($t.sun.shadow.matrix);volU.uSunDir.value.copy(sdV)
       volU.uGroundY.value=Oe&&Oe.surfaceAt?Oe.surfaceAt(Ke.position.x,Ke.position.z):Ke.position.y-1.6
       an.setRenderTarget(volRT);an.render(vPass,camera)
       vbU.uNear.value=Ke.near;vbU.uFar.value=Ke.far;vbU.uSpread.value=1;vbU.tVol.value=volRT.texture;vbU.uDir.value.set(1,0);an.setRenderTarget(volTmpRT);an.render(vbPass,camera)
       vbU.tVol.value=volTmpRT.texture;vbU.uDir.value.set(0,1);an.setRenderTarget(volBlurRT);an.render(vbPass,camera)
      vbU.uSpread.value=16;vbU.tVol.value=volRT.texture;vbU.uDir.value.set(1,0);an.setRenderTarget(volTmpRT);an.render(vbPass,camera)
      vbU.tVol.value=volTmpRT.texture;vbU.uDir.value.set(0,1);an.setRenderTarget(volWideRT);an.render(vbPass,camera)
       compU.uVolGain.value=volGain;compU.uVolTint.value.set($t.cur.sunColor.r,$t.cur.sunColor.g,$t.cur.sunColor.b)
     }else compU.uVolGain.value=0
     compU.uShaftMul.value=volGain>.00002?.5:1
     // Screen-space reflections on wet ground (ultra only, skipped on dry ground)
     const wetNow=Oe&&Oe.surfaceWet?Oe.surfaceWet.value:($t.puddles38||0)
     if(ultra23&&opt45.reflect&&wetNow>.025&&Ke.position.y<14&&Ke.position.y>.2){
       ssrU.uCamW.value.copy(Ke.matrixWorld);ssrU.uWet.value=wetNow;ssrU.tMap.value=(Oe&&Oe.roadMat&&Oe.roadMat.map)?Oe.roadMat.map:null;ssrU.uNear.value=Ke.near;ssrU.uFar.value=Ke.far
       an.setRenderTarget(ssrRT);an.render(sPass,camera)
       sbU.tSrc.value=ssrRT.texture;sbU.uDir.value.set(1,0);sbU.uNear.value=Ke.near;sbU.uFar.value=Ke.far;an.setRenderTarget(ssrTmpRT);an.render(sbPass,camera)
       sbU.tSrc.value=ssrTmpRT.texture;sbU.uDir.value.set(0,1);an.setRenderTarget(ssrBlurRT);an.render(sbPass,camera)
       compU.uSSRW.value=1
     }else compU.uSSRW.value=0
     an.setRenderTarget(bloomRTs[0]);an.render(passes[2],camera)
     for(let i=1;i<5;i++){downU.tSrc.value=bloomRTs[i-1].texture;downU.uTexel.value.set(1/bloomRTs[i-1].width,1/bloomRTs[i-1].height);an.setRenderTarget(bloomRTs[i]);an.render(passes[3],camera)}
     const wUp=[.9,.85,.8,.75]
     for(let i=3;i>=0;i--){upU.tLow.value=bloomRTs[i+1].texture;upU.uTexel.value.set(1/bloomRTs[i+1].width,1/bloomRTs[i+1].height);upU.uWeight.value=wUp[i];an.setRenderTarget(bloomRTs[i]);an.render(passes[4],camera)}
     an.setRenderTarget(null);an.render(passes[5],camera)
   }finally{an.setRenderTarget(null);an.autoClear=auto}
 }
 run.dispose=()=>{
   temporal.dispose();for(const p of [...passes,gPass,gbPass,vPass,vbPass,sPass,sbPass])p.children[0].geometry.dispose();
   for(const rt of [sceneRT,aoRT,aoBlurRT,aoTmpRT,volRT,volTmpRT,volBlurRT,volWideRT,ssrRT,ssrTmpRT,ssrBlurRT,...bloomRTs])rt.dispose()
   for(const m of [aoMat,blurMat,preMat,downMat,upMat,compMat,gtaoMat,gBlurMat,volMat,vBlurMat,ssrMat,sBlurMat])m.dispose()
   if(hn.environment===cineEnv23){hn.environment=null;hn.environmentIntensity=1}
 }
 return run
}
