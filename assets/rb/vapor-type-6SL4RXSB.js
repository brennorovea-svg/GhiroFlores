"use client";import{B as St,C as Mt,E as ot,F as rt,H as Rt,I as Ct,J as at,K as it,M as Ht,N as At,O as lt,P as Be,S as Lt,V as Ft,n as we,r as bt,s as yt,u as wt,v as Tt,y as ae}from"./chunk-PFIKX2AE.js";import{a as Xt,b as Et}from"./chunk-D7LJQ3RP.js";import{c as nt}from"./chunk-OOJM4CTU.js";var v=nt(Xt());var ie=nt(Et()),Vt=["Imagine","Create","Inspire"],Yt=["left","right","center","top","scatter"],ze=0,X=1,ke=2,_t=5,Dt=6,j=(i,s,x)=>Math.min(x,Math.max(s,i)),$t=i=>{let s=window.matchMedia("(prefers-reduced-motion: reduce)");return s.addEventListener("change",i),()=>s.removeEventListener("change",i)},Nt=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,jt={position:"absolute",width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",border:0},Ut={display:"grid"},Kt=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Qt=`
precision highp float;

uniform sampler2D uPrevious;
uniform vec2 uResolution;
uniform vec2 uCanvas;
uniform float uFollow;
uniform float uDrain;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uAmount;
uniform vec2 uWind;

float segmentDistance(vec2 p, vec2 a, vec2 b) {
  vec2 e = b - a;
  float t = clamp(dot(p - a, e) / max(dot(e, e), 1e-4), 0.0, 1.0);
  return length(p - a - e * t);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (uv - 0.5) * uCanvas;
  vec4 previous = texture2D(uPrevious, uv);
  float d = segmentDistance(p, uFrom, uTo) / uRadius;
  float paint = exp(-d * d * 2.0) * uAmount;
  float target = max(previous.a - uDrain, paint);
  float strength = previous.r + (target - previous.r) * uFollow;
  vec2 wind = mix(previous.gb, uWind, clamp(paint * 3.0, 0.0, 1.0));
  gl_FragColor = vec4(max(strength, 0.0), wind, max(target, 0.0));
}
`,Bt=`
uniform vec2 uCanvas;
uniform vec4 uBounds;
uniform vec2 uOrigin;
uniform float uSweep;
uniform float uStagger;
uniform float uPhase;
uniform float uMode;
uniform float uGrain;
uniform float uDpr;
uniform float uEm;
uniform float uBreath;
uniform sampler2D uField;

const float TRAVEL = 0.75;

float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float orderAt(vec2 p) {
  vec2 size = max(uBounds.zw - uBounds.xy, vec2(1.0));
  vec2 q = clamp((p - uBounds.xy) / size, 0.0, 1.0);
  float o;
  if (uSweep < 0.5) {
    o = q.x;
  } else if (uSweep < 1.5) {
    o = 1.0 - q.x;
  } else if (uSweep < 2.5) {
    o = abs(q.x - 0.5) * 2.0;
  } else if (uSweep < 3.5) {
    o = 1.0 - q.y;
  } else if (uSweep < 4.5) {
    o = noise(p / (uEm * 0.5) + 3.7);
  } else {
    o = clamp(length(p - uOrigin) / max(length(size), 1.0) * 1.5, 0.0, 1.0);
  }
  return clamp(mix(o, noise(p / (uEm * 0.35) + 11.0), 0.2), 0.0, 1.0);
}

float frontAt(vec2 p) {
  if (abs(uMode - 1.0) < 0.5) return 0.0;
  float t = clamp(uPhase * (1.0 + uStagger) - orderAt(p) * uStagger, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  return uMode < 0.5 ? 1.0 - t : t;
}

float releaseAt(vec2 p) {
  float g = noise(p / uGrain) * 0.6 + hash12(floor(p * uDpr) + 0.5) * 0.4;
  return 0.02 + 0.98 * clamp((g - 0.5) * 1.4 + 0.5, 0.0, 1.0);
}

vec4 fieldAt(vec2 p) {
  return texture2D(uField, p / uCanvas + 0.5);
}

float blowAt(float strength) {
  return clamp(strength * uBreath - 0.03, 0.0, 0.6);
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
`,Jt=`
varying vec2 vUv;
varying vec2 vWorld;

void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xy;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Zt=`
precision highp float;
${Bt}
uniform sampler2D uText;
uniform vec3 uColor;
varying vec2 vUv;
varying vec2 vWorld;

void main() {
  float ink = texture2D(uText, vUv).a;
  if (ink < 0.004) discard;
  float lift = max(frontAt(vWorld), blowAt(fieldAt(vWorld).r));
  if (lift >= releaseAt(vWorld) * (1.0 - TRAVEL)) discard;
  gl_FragColor = vec4(toSrgb(uColor), ink);
}
`,en=`
${Bt}
attribute vec4 aSeed;
uniform float uTime;
uniform float uSpread;
uniform float uRise;
uniform float uTurbulence;
uniform float uDiffusion;
uniform float uSize;
varying float vAlpha;
varying float vTint;

vec2 flow(vec2 p, float t) {
  p += 0.45 * sin(p.yx * vec2(1.3, 1.7) + vec2(t * 0.21, -t * 0.17));
  vec2 v = vec2(0.0);
  vec2 k = normalize(vec2(1.0, 0.6));
  v += vec2(k.y, -k.x) * cos(dot(k, p) * 1.1 + t * 0.55 + 1.3);
  k = normalize(vec2(-0.7, 1.1));
  v += vec2(k.y, -k.x) * cos(dot(k, p) * 1.9 - t * 0.47 + 4.1) * 0.55;
  k = normalize(vec2(1.3, -0.4));
  v += vec2(k.y, -k.x) * cos(dot(k, p) * 3.3 + t * 0.71 + 2.2) * 0.3;
  return v;
}

void main() {
  vec2 home = position.xy;
  vec4 field = fieldAt(home);
  float front = frontAt(home);
  float blow = blowAt(field.r);
  float s = clamp((max(front, blow) - releaseAt(home) * (1.0 - TRAVEL)) / TRAVEL, 0.0, 1.0);
  if (s <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    vTint = 0.0;
    return;
  }
  float blown = smoothstep(-0.04, 0.04, blow - front);
  float eased = uMode < 0.5 ? s * s : 1.0 - (1.0 - s) * (1.0 - s);
  eased = mix(eased, s, blown);
  float angle = aSeed.x * 6.2831853;
  vec2 jitter = vec2(cos(angle), sin(angle) * 0.7);
  vec2 drift = mix(vec2(0.0, uRise), field.gb * 2.2 + vec2(0.0, uRise * 0.3), blown);
  float reach = uSpread * eased * (0.3 + 0.7 * sqrt(aSeed.y));
  float stride = reach / 6.0;
  vec2 p = home;
  for (int i = 0; i < 6; i++) {
    vec2 f = flow(p / uEm * 0.9 + aSeed.z * 0.06, uTime);
    vec2 direction = drift + f * uTurbulence + jitter * uDiffusion * (0.2 + s);
    p += direction / max(length(direction), 0.35) * stride;
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
  gl_PointSize = max(uSize * uDpr * mix(1.0, 1.25, s), 1.0);
  vAlpha = (1.0 - smoothstep(mix(0.45, 0.7, blown), 1.0, s)) * (0.5 + 0.5 * aSeed.w);
  vTint = smoothstep(0.0, 0.5, s);
}
`,tn=`
precision highp float;
uniform vec3 uColor;
uniform vec3 uVaporColor;
varying float vAlpha;
varying float vTint;

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  float d = length(gl_PointCoord - 0.5);
  float soft = 1.0 - smoothstep(0.3, 0.5, d);
  vec3 color = mix(uColor, uVaporColor, vTint);
  gl_FragColor = vec4(toSrgb(color), vAlpha * soft);
}
`,nn=i=>{let s=Math.imul(i+1,2654435761)>>>0||1;return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,s>>>=0,s/4294967296)},on=(i,s)=>s==="uppercase"?i.toUpperCase():s==="lowercase"?i.toLowerCase():s==="capitalize"?i.replace(/(^|\s)(\S)/gu,(x,w,E)=>`${w}${E.toUpperCase()}`):i,Pt=(i,s)=>new Mt(i,s,{type:bt,format:yt,minFilter:we,magFilter:we,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Wt=i=>{i.texture.dispose(),i.geometry.dispose()},rn=(i,s,x)=>{let w=i.ownerDocument,E=w.createElement("canvas");E.style.cssText="position:absolute;left:0;top:0;display:block;pointer-events:none";let g;try{g=new Ft({canvas:E,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return null}s.appendChild(E),g.setPixelRatio(1),g.setClearColor(0,0);let T={uCanvas:{value:new ae(1,1)},uStagger:{value:1},uGrain:{value:2},uDpr:{value:1},uEm:{value:16},uBreath:{value:1},uField:{value:null},uColor:{value:new ot(1,1,1)}},q={uTime:{value:0},uSpread:{value:40},uRise:{value:1},uTurbulence:{value:1},uDiffusion:{value:.35},uSize:{value:1.2},uVaporColor:{value:new ot(1,1,1)}},S={uPrevious:{value:null},uResolution:{value:new ae(1,1)},uCanvas:T.uCanvas,uFollow:{value:1},uDrain:{value:0},uFrom:{value:new ae},uTo:{value:new ae},uRadius:{value:40},uAmount:{value:0},uWind:{value:new ae}},Te=new Be({uniforms:S,vertexShader:Kt,fragmentShader:Qt,depthTest:!1,depthWrite:!1}),Se=new rt,Y=new Lt(-1,1,1,-1,-10,10),Me=new lt(1,1),fe=new at,Re=()=>{let e={uBounds:{value:new St(0,0,1,1)},uOrigin:{value:new ae},uSweep:{value:0},uPhase:{value:0},uMode:{value:X},uText:{value:null}},t=new Be({uniforms:{...T,...e},vertexShader:Jt,fragmentShader:Zt,transparent:!0,depthTest:!1,depthWrite:!1}),n=new Be({uniforms:{...T,...q,...e},vertexShader:en,fragmentShader:tn,transparent:!0,depthTest:!1,depthWrite:!1}),a=new it(Me,t);a.frustumCulled=!1,a.visible=!1;let c=new Ht(fe,n);return c.frustumCulled=!1,c.renderOrder=1,c.visible=!1,Se.add(a,c),{own:e,text:a,points:c,textMaterial:t,particleMaterial:n,word:-1,mode:X,elapsed:0,radial:!1}},H=[Re(),Re()],Ce=new rt,de=new it(new lt(2,2),Te);de.frustumCulled=!1,Ce.add(de);let pe=w.createElement("canvas");pe.width=1,pe.height=1;let U=pe.getContext("2d",{willReadFrequently:!0}),He=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,V=[],K=0,A=[],me="",ve="",D=0,P=0,f=1,L=16,Ae=0,he=!1,W=0,ge=!1,_=!1,Q=!1,I=!1,M=0,$=0,J=0,Z=0,re=-1/0,ee=!1,G=-1,te=null,o={x:0,y:0,fromX:0,fromY:0,vx:0,vy:0,at:0,fresh:!0,moved:!1,over:!1},B=(e,t,n)=>{if(!U)return;U.clearRect(0,0,1,1),U.fillStyle=t,U.fillStyle=e,U.fillRect(0,0,1,1);let[a,c,p]=U.getImageData(0,0,1,1).data;n.setRGB(a/255,c/255,p/255,Tt)},ne=()=>{let e=x.current,t=e.color==="currentColor"?getComputedStyle(i).color:e.color,n=e.vaporColor==="currentColor"?t:e.vaporColor,a=`${t}|${n}`;return a===ve?!1:(ve=a,B(t,"#ffffff",T.uColor.value),B(n,t,q.uVaporColor.value),!0)},le=(e,t)=>{let n=A[t];if(e.word=t,!n){e.text.visible=!1,e.points.visible=!1;return}e.own.uText.value=n.texture,e.own.uBounds.value.set(...n.bounds),e.text.position.set(n.center[0],n.center[1],0),e.text.scale.set(n.size[0],n.size[1],1),e.text.visible=!0,e.points.geometry=n.geometry,e.points.visible=!0},Oe=e=>{e.word=-1,e.text.visible=!1,e.points.visible=!1,e.points.geometry=fe,e.own.uText.value=null},zt=(e,t,n,a,c,p,b,z)=>{let r=e.firstChild;if(!r||r.nodeType!==Node.TEXT_NODE)return null;let F=r.data,se=He?Array.from(He.segment(F),l=>l.segment):Array.from(F),y=[],N=0;for(let l of se){z.setStart(r,N),z.setEnd(r,N+l.length),N+=l.length;let d=z.getBoundingClientRect();if(d.width<=0||d.height<=0)continue;let h=y[y.length-1];h&&d.top<h.bottom-d.height*.5?(h.text+=l,h.left=Math.min(h.left,d.left),h.right=Math.max(h.right,d.right),h.top=Math.min(h.top,d.top),h.bottom=Math.max(h.bottom,d.bottom)):y.push({top:d.top,bottom:d.bottom,left:d.left,right:d.right,text:l})}if(!y.length)return null;let oe=L*.3,m=Math.min(...y.map(l=>l.left))-n.left-oe,ue=Math.min(...y.map(l=>l.top))-n.top-oe,u=Math.max(...y.map(l=>l.right))-n.left+oe,k=Math.max(...y.map(l=>l.bottom))-n.top+oe,C=Math.floor(m*f)/f,De=Math.floor(ue*f)/f,Ee=Math.max(1,Math.ceil((u-C)*f)),Pe=Math.max(1,Math.ceil((k-De)*f)),We=w.createElement("canvas");We.width=Ee,We.height=Pe;let O=We.getContext("2d",{willReadFrequently:!0});if(!O)return null;O.setTransform(f,0,0,f,-C*f,-De*f),O.font=a,O.fillStyle="#ffffff",O.textAlign="left",O.textBaseline="alphabetic",O.direction=b,O.letterSpacing=`${c}px`;for(let l of y){let d=on(l.text.replace(/\s+$/u,""),p);if(!d)continue;let h=O.measureText(d),ye=h.fontBoundingBoxAscent||L*.8,Je=h.fontBoundingBoxDescent||L*.2,Ze=l.top+(l.bottom-l.top)*ye/(ye+Je);O.fillText(d,l.left-n.left,Ze-n.top)}let Gt=O.getImageData(0,0,Ee,Pe).data,ce=1/Math.sqrt(j(x.current.density,.1,4)),Ge=nn(t),Xe=[],Ye=Ee/f,_e=Pe/f,$e=1/0,Ne=1/0,je=-1/0,Ue=-1/0;for(let l=ce/2;l<_e;l+=ce)for(let d=ce/2;d<Ye;d+=ce){let h=d+(Ge()-.5)*ce,ye=l+(Ge()-.5)*ce,Je=Math.min(Ee-1,Math.max(0,Math.floor(h*f))),Ze=Math.min(Pe-1,Math.max(0,Math.floor(ye*f)));if(Gt[(Ze*Ee+Je)*4+3]<96)continue;let et=C+h-D/2,tt=P/2-(De+ye);Xe.push(et,tt,0),$e=Math.min($e,et),je=Math.max(je,et),Ne=Math.min(Ne,tt),Ue=Math.max(Ue,tt)}let xt=Xe.length/3,Ke=new Float32Array(xt*4);for(let l=0;l<Ke.length;l++)Ke[l]=Ge();let Qe=new at;Qe.setAttribute("position",new Ct(Xe,3)),Qe.setAttribute("aSeed",new Rt(Ke,4));let be=new At(We);return be.minFilter=we,be.magFilter=we,be.generateMipmaps=!1,be.colorSpace=wt,{texture:be,geometry:Qe,center:[C+Ye/2-D/2,P/2-(De+_e/2)],size:[Ye,_e],bounds:xt?[$e,Ne,je,Ue]:[0,0,1,1]}},xe=()=>{if(Q)return!1;let e=x.current,t=s.getBoundingClientRect();if(t.width<1||t.height<1)return!1;let n=getComputedStyle(i),a=Math.min(window.devicePixelRatio||1,Math.max(e.dpr,.5)),c=Array.from(i.querySelectorAll("[data-vapor-word]")),p=[Math.round(t.width*4),Math.round(t.height*4),a,Ae,n.fontStyle,n.fontVariantCaps,n.fontWeight,n.fontSize,n.fontFamily,n.letterSpacing,n.textTransform,n.direction,e.density,e.align,c.map(m=>m.textContent??"").join("\0")].join("|");if(p===me)return!1;me=p,f=a,L=Number.parseFloat(n.fontSize)||16;let b=Math.max(2,Math.ceil(t.width*f/2)*2),z=Math.max(2,Math.ceil(t.height*f/2)*2);D=b/f,P=z/f,g.setSize(b,z,!1),E.style.width=`${D}px`,E.style.height=`${P}px`,Y.left=-D/2,Y.right=D/2,Y.top=P/2,Y.bottom=-P/2,Y.updateProjectionMatrix(),T.uCanvas.value.set(D,P),T.uDpr.value=f,T.uEm.value=L;let r=Math.max(8,Math.ceil(D/Dt)),F=Math.max(8,Math.ceil(P/Dt));V.forEach(m=>m.dispose()),V=[Pt(r,F),Pt(r,F)],S.uResolution.value.set(r,F);for(let m of V)g.setRenderTarget(m),g.clear();g.setRenderTarget(null),K=0,T.uField.value=V[0].texture;let se=[n.fontStyle,n.fontVariantCaps==="small-caps"?"small-caps":"",n.fontWeight,`${L}px`,n.fontFamily].filter(Boolean).join(" "),y=Number.parseFloat(n.letterSpacing)||0,N=n.direction==="rtl"?"rtl":"ltr",oe=w.createRange();return A.forEach(Wt),A=[],c.forEach((m,ue)=>{let u=zt(m,ue,t,se,y,n.textTransform,N,oe);u&&A.push(u)}),H.forEach((m,ue)=>{m.word<0||(m.word<A.length?le(m,m.word):ue===W?le(m,0):Oe(m))}),!0},R=()=>{I||Q||!_||!ge||M||($&&(window.clearTimeout($),$=0),M=requestAnimationFrame(Ot))},Le=()=>{if(ge||!he||!_&&x.current.startOnView)return;ge=!0,W=0,Oe(H[1]);let e=H[0];le(e,0),e.mode=x.current.paused?X:ze,e.elapsed=0,e.radial=!1,x.current.onWordChange?.(0)},kt=()=>{let e=A[H[W].word];if(!e)return!1;let t=Math.max(x.current.breathRadius,.05)*L*1.5,[n,a,c,p]=e.bounds;for(let b=0;b<=6;b++){let z=b/6,r=o.fromX+(o.x-o.fromX)*z,F=o.fromY+(o.y-o.fromY)*z;if(Math.max(n-r,0,r-c)+Math.max(a-F,0,F-p)<t)return!0}return!1};function Ot(e){if(M=0,I||Q||!A.length)return;let t=x.current,n=J?Math.max(0,(e-J)/1e3):0;J=e;let a=Math.min(n,1/10),c=A.length,p=!t.paused,b=[Math.max(t.condense,.05),Math.max(t.hold,0),Math.max(t.dissolve,.05)],z=b[ke]*(1-j(t.overlap,0,1)),r=H[W],F=t.pauseOnHover&&t.interactive&&o.over,se=!t.loop&&r.word>=c-1&&!ee&&G<0;if(p){Z+=a;let u=H[1-W];if(u.word>=0&&(u.elapsed+=a,u.elapsed>=b[ke]&&Oe(u)),r.mode===X){F||(r.elapsed+=n);let k=te!==null&&t.clickAdvance&&t.interactive;(k||ee||G>=0||!se&&r.elapsed>=b[X])&&(r.mode=ke,r.elapsed=0,r.radial=k,te&&k&&r.own.uOrigin.value.set(te.x,te.y)),ee=!1}else r.mode===ze?(r.elapsed+=a,r.elapsed>=b[ze]&&(r.mode=X,r.elapsed=0,r.radial=!1)):r.elapsed+=a;if(r.mode===ke&&r.elapsed>=z){let k=G>=0?G%c:(r.word+1)%c;G=-1;let C=H[1-W];le(C,k),C.mode=ze,C.elapsed=0,C.radial=!1,W=1-W,r=C,t.onWordChange?.(k)}}te=null;let y=Math.max(t.recovery,.05),N=o.moved&&p&&t.interactive&&t.breath>0&&kt(),oe=e-re<(y+1)*1e3;if((N||oe)&&V.length===2){let u=Math.hypot(o.vx,o.vy),k=N?j(u/1600,0,1):0,C=u>1?Math.min(u/1200,1)/u:0;S.uPrevious.value=V[K].texture,S.uFollow.value=1-Math.exp(-a/.14),S.uDrain.value=a/y,S.uFrom.value.set(o.fromX,o.fromY),S.uTo.value.set(o.x,o.y),S.uRadius.value=Math.max(t.breathRadius,.05)*L,S.uAmount.value=k,S.uWind.value.set(o.vx*C,o.vy*C),g.setRenderTarget(V[1-K]),g.render(Ce,Y),g.setRenderTarget(null),K=1-K,T.uField.value=V[K].texture,N&&k>.02&&(re=e)}o.fromX=o.x,o.fromY=o.y,o.moved=!1;let m=Math.max(0,Yt.indexOf(t.sweep));for(let u of H)u.own.uMode.value=u.mode,u.own.uPhase.value=u.mode===X?0:Math.min(u.elapsed/b[u.mode],1),u.own.uSweep.value=u.radial?_t:m;if(T.uStagger.value=j(t.stagger,0,4),T.uGrain.value=Math.max(t.grain,.05)*L*.035,T.uBreath.value=t.interactive?j(t.breath,0,3):0,q.uTime.value=Z,q.uSpread.value=Math.max(t.spread,0)*L,q.uRise.value=j(t.rise,-3,3),q.uTurbulence.value=j(t.turbulence,0,4),q.uDiffusion.value=j(t.diffusion,0,4),q.uSize.value=j(t.particleSize,.25,8),g.render(Se,Y),p&&(r.mode!==X||H[1-W].word>=0||e-re<(y+1)*1e3||ee||G>=0))R();else if(p&&r.mode===X&&!se&&!F&&_){let u=Math.max(b[X]-r.elapsed,0);$=window.setTimeout(()=>{$=0,R()},u*1e3+16)}}let st=e=>{let t=E.getBoundingClientRect();return{x:e.clientX-t.left-D/2,y:t.top+P/2-e.clientY}},ut=e=>{let t=i.getBoundingClientRect();return e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom},qt=e=>{if(e.pointerType==="touch")return;let t=ut(e);o.over&&!t&&(J=0),o.over=t;let n=st(e),a=e.timeStamp;if(o.fresh){o.fresh=!1,o.x=n.x,o.y=n.y,o.fromX=n.x,o.fromY=n.y,o.vx=0,o.vy=0,o.at=a;return}let c=Math.max((a-o.at)/1e3,1/500),p=Math.min(1,c/.03);o.vx+=((n.x-o.x)/c-o.vx)*p,o.vy+=((n.y-o.y)/c-o.vy)*p,o.x=n.x,o.y=n.y,o.at=a,o.moved=!0,R()},ct=()=>{o.over&&(J=0),o.fresh=!0,o.over=!1,o.vx=0,o.vy=0,R()},It=e=>{let t=x.current;!t.clickAdvance||!t.interactive||e.button>0||ut(e)&&(te=st(e),R())},Fe=[],ft=null,dt=()=>{for(let[e,t,n]of Fe)e.removeEventListener(t,n);Fe=[]},pt=()=>{let e=x.current.area;if(e===ft)return;dt(),ft=e;let t=e==="window"?w:e==="self"?i:i.parentElement??i,n=e==="window"?w.documentElement:t;Fe=[[t,"pointermove",qt],[t,"pointerdown",It],[n,"pointerleave",ct],[t,"pointercancel",ct]];for(let[a,c,p]of Fe)a.addEventListener(c,p,{passive:!0})},qe=()=>{he=!0,Ae+=1,xe(),Le(),R()},mt=new ResizeObserver(()=>{xe()&&R()});mt.observe(i);let vt=new MutationObserver(()=>{ne()&&R()});vt.observe(w.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let Ie=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([e])=>{_=e.isIntersecting,_?(Le(),J=0,R()):M&&(cancelAnimationFrame(M),M=0)},{rootMargin:"60px"}),ht=e=>{e.preventDefault(),Q=!0,M&&cancelAnimationFrame(M),M=0},gt=()=>{Q=!1,me="",ve="",ne(),xe(),R()};E.addEventListener("webglcontextlost",ht),E.addEventListener("webglcontextrestored",gt),ne(),pt(),xe();let Ve=w.fonts;return Ve?(Ve.addEventListener("loadingdone",qe),Ve.ready.then(()=>{I||qe()})):he=!0,Ie?Ie.observe(i):(_=!0,Le()),{sync:()=>{pt(),ne(),xe(),Le(),R()},next:()=>{ee=!0,R()},replay:()=>{G=0,R()},destroy:()=>{I=!0,M&&cancelAnimationFrame(M),$&&window.clearTimeout($),Ie?.disconnect(),mt.disconnect(),vt.disconnect(),dt(),Ve?.removeEventListener("loadingdone",qe),E.removeEventListener("webglcontextlost",ht),E.removeEventListener("webglcontextrestored",gt),A.forEach(Wt),A=[],V.forEach(e=>e.dispose()),Me.dispose(),fe.dispose(),de.geometry.dispose();for(let e of H)e.textMaterial.dispose(),e.particleMaterial.dispose();Te.dispose(),g.dispose(),g.getContext().isContextLost()||g.forceContextLoss(),E.remove()}}},an=(0,v.forwardRef)(function({words:s=Vt,as:x="span",align:w="center",color:E="currentColor",vaporColor:g="#B19EEF",density:T=1,particleSize:q=1.2,spread:S=1.2,rise:Te=1,turbulence:Se=.8,diffusion:Y=.35,grain:Me=1,sweep:fe="left",stagger:Re=.8,condense:H=1.8,hold:Ce=2.4,dissolve:de=2,overlap:pe=.6,loop:U=!0,startOnView:He=!0,interactive:V=!0,breath:K=1,breathRadius:A=.8,recovery:me=1.2,clickAdvance:ve=!0,pauseOnHover:D=!0,area:P="parent",paused:f=!1,dpr:L=2,onWordChange:Ae,className:he,style:W},ge){let _=(0,v.useRef)(null),Q=(0,v.useRef)(null),I=(0,v.useRef)(null),M=(0,v.useSyncExternalStore)($t,Nt,()=>!1),[$,J]=(0,v.useState)(!1),Z=M||$,re=(0,v.useMemo)(()=>{let o=s.map(B=>B.trim()).filter(Boolean);return o.length?o:Vt},[s]),ee={words:re,align:w,color:E,vaporColor:g,density:T,particleSize:q,spread:S,rise:Te,turbulence:Se,diffusion:Y,grain:Me,sweep:fe,stagger:Re,condense:H,hold:Ce,dissolve:de,overlap:pe,loop:U,startOnView:He,interactive:V,breath:K,breathRadius:A,recovery:me,clickAdvance:ve,pauseOnHover:D,area:P,paused:f,dpr:L,onWordChange:Ae},G=(0,v.useRef)(ee);(0,v.useEffect)(()=>{G.current=ee,I.current?.sync()}),(0,v.useEffect)(()=>{if(Z)return;let o=_.current,B=Q.current;if(!o||!B)return;let ne=rn(o,B,G);if(!ne){let le=requestAnimationFrame(()=>J(!0));return()=>cancelAnimationFrame(le)}return I.current=ne,()=>{ne.destroy(),I.current=null}},[Z]),(0,v.useImperativeHandle)(ge,()=>({next:()=>I.current?.next(),replay:()=>I.current?.replay()}),[]);let te=Math.max(S,0)+.35;return(0,ie.jsxs)(x,{ref:_,className:["vapor-type",he].filter(Boolean).join(" "),style:W,children:[(0,ie.jsx)("span",{style:jt,children:re.join(", ")}),(0,ie.jsx)("span",{"aria-hidden":"true",style:Ut,children:re.map((o,B)=>(0,ie.jsx)("span",{"data-vapor-word":"",style:{gridArea:"1 / 1",justifySelf:w,alignSelf:"center",textAlign:w,color:Z&&B===0?void 0:"transparent",visibility:Z&&B>0?"hidden":void 0},children:o},`${B}:${o}`))}),Z?null:(0,ie.jsx)("span",{ref:Q,"aria-hidden":"true",style:{position:"absolute",inset:`${-te}em`,display:"block",pointerEvents:"none"}})]})}),fn=an;export{an as VaporType,fn as default};
