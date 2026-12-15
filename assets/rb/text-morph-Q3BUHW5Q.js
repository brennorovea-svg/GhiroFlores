"use client";import{B as ct,E as We,F as mt,G as Fe,K as ft,L as He,O as pt,P as dt,S as ht,V as gt,f as ot,g as at,h as st,m as qe,n as ze,q as lt,r as Ue,s as it,t as De,w as Oe,y as ut}from"./chunk-PFIKX2AE.js";import{a as Ft,b as rt}from"./chunk-D7LJQ3RP.js";import{c as Pe}from"./chunk-OOJM4CTU.js";var O=Pe(Ft());var Me=Pe(rt()),X=64,Ht={position:"absolute",width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",border:0},Bt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Be=(n,o,d)=>`
  for (int i = 0; i < ${X}; i++) {
    if (i >= uCount${n}) break;
    vec4 r = uRect${n}[i];
    vec2 q = (p - r.xy) / r.zw;
    if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) continue;
    vec4 m = texelFetch(uGlyphs, ivec2(i, ${o}), 0);
    vec4 g = texelFetch(uGlyphs, ivec2(i, ${o+1}), 0);
    vec2 f = textureLod(uAtlas${n}, m.xy + q * m.zw, 0.0).rg;
    ${d}
  }
`,xt=n=>`
    float v = mix(f.r, f.g, g.y) * g.x + g.z;
    d${n} = min(d${n}, v);
    float k = exp(-max(v, 0.0) / uBand);
    w${n} += k;
    a${n} += k * g.w;
`,bt=`
    float v = f.r * g.x;
    float e = 0.7 * uPixel + g.y;
    float c = (1.0 - smoothstep(-e, e, v)) * g.z;
    keep *= 1.0 - c;
    wsum += c;
    asum += c * g.w;
`,kt=`
uniform sampler2D uAtlasA;
uniform sampler2D uAtlasB;
uniform sampler2D uGlyphs;
uniform vec4 uRectA[${X}];
uniform vec4 uRectB[${X}];
uniform int uCountA;
uniform int uCountB;
uniform int uMode;
uniform float uCap;
uniform float uGoo;
uniform float uSwell;
uniform float uBand;
uniform float uPixel;
uniform vec2 uSize;
uniform vec3 uInk;
uniform float uInkAlpha;
uniform vec3 uTint;
uniform float uTintAmount;
varying vec2 vUv;

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uSize;
  float alpha = 0.0;
  float act = 0.0;
  if (uMode == 1) {
    float keep = 1.0;
    float wsum = 0.0;
    float asum = 0.0;
    ${Be("A",0,bt)}
    ${Be("B",2,bt)}
    alpha = 1.0 - keep;
    act = wsum > 0.0 ? asum / wsum : 0.0;
  } else {
    float dA = uCap;
    float wA = 0.0;
    float aA = 0.0;
    float dB = uCap;
    float wB = 0.0;
    float aB = 0.0;
    ${Be("A",0,xt("A"))}
    ${Be("B",2,xt("B"))}
    aA = wA > 0.0 ? aA / wA : 0.0;
    aB = wB > 0.0 ? aB / wB : 0.0;
    act = mix(aA, aB, smoothstep(-uBand, uBand, dA - dB));
    float d = smin(dA, dB, max(uGoo * act, 0.0001)) - uSwell * act;
    float aa = max(fwidth(d), 0.0001) * 0.7;
    alpha = clamp(0.5 - d / (2.0 * aa), 0.0, 1.0);
  }
  vec3 color = mix(uInk, uTint, clamp(uTintAmount * act * act, 0.0, 1.0));
  float coverage = alpha * uInkAlpha;
  gl_FragColor = vec4(color * coverage, coverage);
}
`,k=(n,o,d)=>Math.min(d,Math.max(o,n)),K=(n,o)=>Number.isFinite(n)?n:o,$t=n=>{let o=k(n,0,1);return o*o*o*(o*(o*6-15)+10)},Ve=(n,o,d)=>{let v=k((d-n)/(o-n),0,1);return v*v*(3-2*v)},It=n=>{if(typeof Intl<"u"&&"Segmenter"in Intl){let o=new Intl.Segmenter(void 0,{granularity:"grapheme"});return Array.from(o.segment(n),d=>d.segment)}return Array.from(n)},ae=null,vt=n=>{if(typeof document>"u"||!n||typeof CSS<"u"&&typeof CSS.supports=="function"&&!CSS.supports("color",n))return null;if(!ae){let d=document.createElement("canvas");d.width=1,d.height=1,ae=d.getContext("2d",{willReadFrequently:!0})}if(!ae)return null;ae.clearRect(0,0,1,1),ae.fillStyle="#000",ae.fillStyle=n,ae.fillRect(0,0,1,1);let o=ae.getImageData(0,0,1,1).data;return[o[0]/255,o[1]/255,o[2]/255,o[3]/255]},yt=(n,o,d)=>{let v=Math.max(o,d),m=new Float64Array(v),f=new Float64Array(v+1),i=new Uint16Array(v),y=(l,g,h)=>{for(let p=0;p<h;p++)m[p]=n[l+p*g];i[0]=0,f[0]=-1e20,f[1]=1e20;let c=0;for(let p=1;p<h;p++){let M=(m[p]+p*p-(m[i[c]]+i[c]*i[c]))/(2*p-2*i[c]);for(;M<=f[c];)c--,M=(m[p]+p*p-(m[i[c]]+i[c]*i[c]))/(2*p-2*i[c]);c++,i[c]=p,f[c]=M,f[c+1]=1e20}c=0;for(let p=0;p<h;p++){for(;f[c+1]<p;)c++;let M=p-i[c];n[l+p*g]=m[i[c]]+M*M}};for(let l=0;l<o;l++)y(l,o,d);for(let l=0;l<d;l++)y(l*o,1,o)},je=(n,o,d,v)=>{let m=Math.max(1,Math.round(v)),f=new Float32Array(n.length),i=new Float32Array(n.length),y=1/(2*m+1);for(let l=0;l<d;l++){let g=l*o,h=0;for(let c=-m;c<=m;c++)h+=n[g+k(c,0,o-1)];for(let c=0;c<o;c++)f[g+c]=h*y,h+=n[g+Math.min(o-1,c+m+1)]-n[g+Math.max(0,c-m)]}for(let l=0;l<o;l++){let g=0;for(let h=-m;h<=m;h++)g+=f[k(h,0,d-1)*o+l];for(let h=0;h<d;h++)i[h*o+l]=g*y,g+=f[Math.min(d-1,h+m+1)*o+l]-f[Math.max(0,h-m)*o+l]}return i},Gt=(n,o,d,v)=>{let m=o*d,f=new Float64Array(m),i=new Float64Array(m);for(let l=0;l<m;l++){let g=n[l*4+3]/255;if(g>=1)f[l]=0,i[l]=1e20;else if(g<=0)f[l]=1e20,i[l]=0;else{let h=.5-g;f[l]=h>0?h*h:0,i[l]=h<0?h*h:0}}yt(f,o,d),yt(i,o,d);let y=new Float32Array(m);for(let l=0;l<m;l++)y[l]=(Math.sqrt(f[l])-Math.sqrt(i[l]))/v;return y},Lt=(n,o,d)=>{let v=n.length,m=o.length,f=m+1,i=new Int16Array((v+1)*f),y=new Float32Array((v+1)*f),l=new Uint8Array((v+1)*f);for(let M=v-1;M>=0;M--)for(let G=m-1;G>=0;G--){let $=M*f+G,b=i[$+f],U=y[$+f],Q=0;if((i[$+1]>b||i[$+1]===b&&y[$+1]<U)&&(b=i[$+1],U=y[$+1],Q=1),n[M].text===o[G].text&&Math.abs(n[M].ax-o[G].ax)<=d){let te=i[$+f+1]+1,ce=y[$+f+1]+Math.abs(n[M].ax-o[G].ax);(te>b||te===b&&ce<U)&&(b=te,U=ce,Q=2)}i[$]=b,y[$]=U,l[$]=Q}let g=new Int16Array(v).fill(-1),h=new Uint8Array(m),c=0,p=0;for(;c<v&&p<m;){let M=l[c*f+p];M===2?(g[c]=p,h[p]=1,c++,p++):M===0?c++:p++}return{pairs:g,taken:h}},Pt=n=>{let o=window.matchMedia("(prefers-reduced-motion: reduce)");return o.addEventListener("change",n),()=>o.removeEventListener("change",n)},qt=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,zt=(n,o)=>{let d=n.ownerDocument,v=d.defaultView??window,m=d.createElement("canvas");m.setAttribute("aria-hidden","true"),m.style.cssText="position:absolute;pointer-events:none;display:block";let f;try{f=new gt({canvas:m,alpha:!0,premultipliedAlpha:!0,antialias:!1})}catch{return null}n.appendChild(m),f.setClearColor(0,0);let i=()=>o.current,y=()=>performance.now()/1e3,l=d.createElement("canvas"),g=l.getContext("2d",{willReadFrequently:!0}),h=Math.max(512,Math.min(4096,f.capabilities.maxTextureSize)),c=Fe.toHalfFloat(4e3),p=new He(new Uint16Array([c,c]),1,1,De,Ue);p.needsUpdate=!0;let M=new Float32Array(X*4*4),G=new He(M,X,4,it,lt);G.magFilter=qe,G.minFilter=qe,G.generateMipmaps=!1,G.needsUpdate=!0;let $=()=>Array.from({length:X},()=>new ct(0,0,1,1)),b={uAtlasA:{value:p},uAtlasB:{value:p},uGlyphs:{value:G},uRectA:{value:$()},uRectB:{value:$()},uCountA:{value:0},uCountB:{value:0},uMode:{value:0},uCap:{value:8},uGoo:{value:8},uSwell:{value:2},uBand:{value:4},uPixel:{value:.5},uSize:{value:new ut(1,1)},uInk:{value:new We(1,1,1)},uInkAlpha:{value:1},uTint:{value:new We(.545,.361,.965)},uTintAmount:{value:.3}},U=new dt({vertexShader:Bt,fragmentShader:kt,uniforms:b,transparent:!0,depthTest:!1,depthWrite:!1});U.blending=ot,U.blendSrc=at,U.blendDst=st;let Q=new ft(new pt(2,2),U);Q.frustumCulled=!1;let te=new mt;te.add(Q);let ce=new ht(-1,1,1,-1,0,1),w=[],Te="",we=0,Ee="",ne=null,Z=1,se=1,le=0,ie=0,J=1,L=16,re=8,de=!1,me=1,H=0,W=0,z=-1,F=-1,Ne=1,he=0,ge=0,fe=0,xe=!1,be=!1,ke=!1,Ae=!1,Tt=()=>Array.from(n.querySelectorAll("[data-morph-word]")),wt=(e,t,a)=>{let r=[],u=e.firstChild;if(!u||u.nodeType!==3)return r;let E=u.data,S=0;for(let B of It(E)){let C=B.length;if(/\S/.test(B)){a.setStart(u,S),a.setEnd(u,S+C);let P=a.getClientRects()[0];P&&P.width>0&&r.push({text:B,left:P.left-t.left+le,top:P.top-t.top+ie,right:P.right-t.left+le,bottom:P.bottom-t.top+ie})}S+=C}return r},Et=(e,t,a)=>{let r={glyphs:[],texture:null,left:Z/2,right:Z/2,depth:1};if(!g||e.length===0)return r;let u=Math.ceil(L*.25),E=Math.ceil(e.length/X),S=[];for(let s=0;s<e.length;s+=E){let q=e.slice(s,s+E);S.push({parts:q,left:Math.min(...q.map(N=>N.left)),top:Math.min(...q.map(N=>N.top)),right:Math.max(...q.map(N=>N.right)),bottom:Math.max(...q.map(N=>N.bottom)),ax:0,ay:0})}let B=h/J,C=0,P=0,Y=0,I=0;for(let s of S){let q=s.right-s.left+u*2,N=s.bottom-s.top+u*2;C>0&&C+q>B&&(C=0,P+=Y,Y=0),s.ax=C,s.ay=P,C+=q,Y=Math.max(Y,N),I=Math.max(I,C)}let V=P+Y,A=J*Math.min(1,h/Math.max(1,I*J),h/Math.max(1,V*J)),R=Math.max(1,Math.ceil(I*A)),x=Math.max(1,Math.ceil(V*A));l.width=R,l.height=x,g.setTransform(1,0,0,1,0,0),g.clearRect(0,0,R,x),g.setTransform(A,0,0,A,0,0),g.font=t,g.fillStyle="#fff",g.textBaseline="alphabetic";for(let s of S)for(let q of s.parts)g.fillText(q.text,s.ax+u+q.left-s.left,s.ay+u+q.top-s.top+a);let D=Gt(g.getImageData(0,0,R,x).data,R,x,A),j=u*.92,T=1;for(let s=0;s<D.length;s++)-D[s]>T&&(T=-D[s]),D[s]>j&&(D[s]=j);let ee=Math.max(1,L*A*.05),_=je(je(je(D,R,x,ee),R,x,ee),R,x,ee),Le=new Uint16Array(R*x*2);for(let s=0;s<R*x;s++)Le[s*2]=Fe.toHalfFloat(D[s]),Le[s*2+1]=Fe.toHalfFloat(_[s]);let pe=new He(Le,R,x,De,Ue);return pe.flipY=!1,pe.magFilter=ze,pe.minFilter=ze,pe.generateMipmaps=!1,pe.needsUpdate=!0,r.texture=pe,r.depth=T,r.left=Math.min(...S.map(s=>s.left)),r.right=Math.max(...S.map(s=>s.right)),r.glyphs=S.map(s=>{let q=s.right-s.left+u*2,N=s.bottom-s.top+u*2;return{text:s.parts.map(Ct=>Ct.text).join(""),x:s.left-u,y:s.top-u,w:q,h:N,cx:(s.left+s.right)/2,ax:de?s.right:s.left,ay:s.top,u:s.ax*A/R,v:s.ay*A/x,du:q*A/R,dv:N*A/x}}),r},Re=e=>{let t=i(),a=n.getBoundingClientRect(),r=v.getComputedStyle(n);L=parseFloat(r.fontSize)||16;let u=k(K(t.quality,1),.5,1),E=Math.min(v.devicePixelRatio||1,2)*u;le=Math.ceil(L*.25),ie=Math.ceil(L*.3);let S=Math.max(1,a.width+le*2),B=Math.max(1,a.height+ie*2),C=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,P=[S.toFixed(1),B.toFixed(1),E,C,t.words.join(""),r.letterSpacing,r.textAlign,r.direction].join("|");if(!e&&P===Te)return;Te=P,we++,Z=S,se=B,J=E,de=r.direction==="rtl",re=Math.ceil(L*.25)*.92,m.style.left=`${-le}px`,m.style.top=`${-ie}px`,m.style.width=`${Z}px`,m.style.height=`${se}px`,f.setPixelRatio(1),f.setSize(Math.max(1,Math.round(Z*J)),Math.max(1,Math.round(se*J)),!1),b.uSize.value.set(Z,se);for(let A of w)A.texture?.dispose();if(w=[],!g)return;g.font=C;let Y=g.measureText("Hxg").fontBoundingBoxAscent||L*.92,I=d.createRange(),V=Tt().map(A=>wt(A,a,I));I.detach(),w=V.map(A=>Et(A,C,Y))},$e=()=>{let e=i(),t=v.getComputedStyle(n).color,a=!e.color||e.color.toLowerCase()==="currentcolor"?t:e.color,r=vt(a)??[1,1,1,1];b.uInk.value.setRGB(r[0],r[1],r[2],Oe),b.uInkAlpha.value=r[3];let u=vt(e.morphColor||"#8B5CF6")??[.545,.361,.965,1];b.uTint.value.setRGB(u[0],u[1],u[2],Oe)},Ye=e=>w.length?w[(e%w.length+w.length)%w.length]:null,_e=(e,t,a,r,u)=>{let E=a-t;return E>.001?r+(e-t)/E*(u-r):(r+u)/2},Ke=e=>{let t=Math.sin(e*12.9898+me*78.233)*43758.5453;return t-Math.floor(t)},At=e=>{let t=Math.floor(e),a=e-t,r=a*a*(3-2*a);return Ke(t)*(1-r)+Ke(t+1)*r},Se=(e,t)=>{let a=e.right-e.left,r=a>.001?k((t-e.left)/a,0,1):.5;return de?1-r:r},Ie=(e,t,a)=>{let r=i(),u=k(K(r.stagger,.25),0,.9),E=r.staggerFrom==="end"?1-e:r.staggerFrom==="center"?Math.abs(e-.5)*2:r.staggerFrom==="edges"?1-Math.abs(e-.5)*2:r.staggerFrom==="random"?At(e*a):e;return $t((t-E*u)/(1-u))},ve=(e,t,a,r,u,E,S)=>{let B=(e*X+t)*4;M[B]=a.u,M[B+1]=a.v,M[B+2]=a.du,M[B+3]=a.dv;let C=B+X*4;M[C]=r,M[C+1]=u,M[C+2]=E,M[C+3]=S},ye=(e,t,a,r,u)=>{let E=Z/2,S=se/2;e.set(E+(t.x+a-E)*u,S+(t.y+r-S)*u,t.w*u,t.h*u)},Rt=(e,t,a)=>{let r=i(),u=r.morph==="blur",E=k(K(r.travel,.5),0,1),S=k(K(r.scale,.04),-.5,.5),B=k(K(r.softness,.8),0,1),C=B*.14*L,P=L*.12,Y=Math.max(e?e.glyphs.length:0,t?t.glyphs.length:0,2)-1;if(e&&t){let A=`${we}:${z}:${W}`;A!==Ee&&(Ee=A,ne=Lt(e.glyphs,t.glyphs,L*2.5))}else ne=null;let I=0;if(e){let A=e.depth*1.12+.5;for(let R=0;R<e.glyphs.length&&I<X;R++){let x=e.glyphs[R],D=ne&&t?ne.pairs[R]:-1,j=D>=0&&t?t.glyphs[D]:null;if(j&&t){let T=Ie((Se(e,x.cx)+Se(t,j.cx))/2,a,Y);ye(b.uRectA.value[I],x,(j.ax-x.ax)*T,(j.ay-x.ay)*T,1),ve(0,I,x,1,0,u?1:0,Math.sin(Math.PI*T)*.35)}else{let T=Ve(0,.62,Ie(Se(e,x.cx),a,Y)),ee=t?(_e(x.cx,e.left,e.right,t.left,t.right)-x.cx)*E*T:0,_=1+S*T;u?(ye(b.uRectA.value[I],x,ee,-P*T,_),ve(0,I,x,_,C*T,1-T,Math.sin(Math.PI*T)*.8)):(ye(b.uRectA.value[I],x,ee,0,_),ve(0,I,x,_,Ve(0,.6,T)*B,A*Math.pow(T,1.25),Math.sin(Math.PI*T)))}I++}}let V=0;if(t){let A=t.depth*1.12+.5;for(let R=0;R<t.glyphs.length&&V<X;R++){if(ne&&ne.taken[R])continue;let x=t.glyphs[R],D=Ie(Se(t,x.cx),a,Y),j=e?Ve(.38,1,D):D,T=1-j,ee=e?(_e(x.cx,t.left,t.right,e.left,e.right)-x.cx)*E*T:0,_=1-S*T;u?(ye(b.uRectB.value[V],x,ee,P*T,_),ve(2,V,x,_,C*T,j,Math.sin(Math.PI*j)*.8)):(ye(b.uRectB.value[V],x,ee,0,_),ve(2,V,x,_,T*B,A*Math.pow(T,.85),Math.sin(Math.PI*j))),V++}}b.uCountA.value=I,b.uCountB.value=V,G.needsUpdate=!0},oe=e=>{let t=i(),a=1;F>=0&&(a=k((e-F)/Ne,0,1),a>=1&&(F=-1,H=W,z=-1,t.onChange?.(t.words[H]??"",H)));let r=F>=0,u=r&&z>=0?Ye(z):null,E=Ye(r?W:H);Rt(u,E,r?a:1),b.uAtlasA.value=u?.texture??p,b.uAtlasB.value=E?.texture??p,b.uMode.value=t.morph==="blur"?1:0,b.uGoo.value=k(K(t.goo,.1),0,1)*L,b.uSwell.value=k(K(t.swell,.02),0,.5)*L,b.uBand.value=Math.max(.5,L*.05),b.uPixel.value=1/J,b.uCap.value=re,b.uTintAmount.value=k(K(t.tint,.3),0,1),f.render(te,ce)},ue=()=>{Ae||ge||(ge=v.requestAnimationFrame(St))},Ge=(e,t)=>{let a=i();if(w.length!==0){if(a.reduced){H=e,W=e,F=-1,oe(y()),a.onChange?.(a.words[H]??"",H);return}z=t,W=(e%w.length+w.length)%w.length,F=y(),Ne=k(K(a.duration,1.1),.05,10),he=F,me+=1,ue()}},Ce=()=>{let e=i();if(w.length<2)return;let t=F>=0?W:H;!e.loop&&t>=w.length-1||(F>=0&&(H=W),Ge(t+1,t))};function St(){if(ge=0,Ae)return;let e=i(),t=y();if(e.trigger==="auto"&&be&&!e.reduced&&F<0&&w.length>1){let a=e.paused||e.pauseOnHover&&ke||!xe;a&&(he+=1/60);let r=k(K(e.interval,2.6),.2,60);!a&&t-he>=r&&(e.loop||H<w.length-1)&&Ce()}if(oe(t),F>=0)ue();else if(e.trigger==="auto"&&be&&!e.reduced&&w.length>1&&xe){fe&&v.clearTimeout(fe);let a=k(K(e.interval,2.6),.2,60)-(t-he);fe=v.setTimeout(()=>{fe=0,ue()},Math.max(16,a*1e3))}}let Xe=()=>{if(be)return;be=!0;let e=i();e.intro&&!e.reduced?Ge(0,-1):(H=0,he=y(),oe(y()),ue())},Je=e=>{e.pointerType==="mouse"&&(ke=!0),i().trigger==="hover"&&F<0&&Ce()},Qe=()=>{ke=!1,ue()},Ze=()=>{i().trigger==="click"&&Ce()};n.addEventListener("pointerenter",Je),n.addEventListener("pointerleave",Qe),n.addEventListener("click",Ze);let et=new ResizeObserver(()=>{Re(!1),oe(y())});et.observe(n);let tt=new IntersectionObserver(([e])=>{xe=e.isIntersecting,xe&&!be&&i().startOnView&&Xe(),xe&&ue()});tt.observe(n);let nt=new MutationObserver(()=>{$e(),oe(y())});return nt.observe(d.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),$e(),Re(!0),i().startOnView?oe(y()):Xe(),d.fonts&&d.fonts.ready&&d.fonts.ready.then(()=>{Ae||(Re(!0),oe(y()))}),{sync:()=>{$e(),Re(!1),H>=w.length&&(H=0),oe(y()),ue()},next:()=>Ce(),goTo:e=>{if(w.length===0)return;let t=k(Math.round(e),0,w.length-1),a=F>=0?W:H;t!==a&&(F>=0&&(H=W),Ge(t,a))},destroy:()=>{Ae=!0,ge&&v.cancelAnimationFrame(ge),fe&&v.clearTimeout(fe),et.disconnect(),tt.disconnect(),nt.disconnect(),n.removeEventListener("pointerenter",Je),n.removeEventListener("pointerleave",Qe),n.removeEventListener("click",Ze);for(let e of w)e.texture?.dispose();p.dispose(),G.dispose(),U.dispose(),Q.geometry.dispose(),f.dispose(),f.forceContextLoss(),m.remove()}}},Mt=(0,O.forwardRef)(function({words:o=["Imagine","Create","Launch"],morph:d="liquid",color:v="currentColor",morphColor:m="#8B5CF6",tint:f=.3,align:i="center",fontFamily:y,fontSize:l,fontWeight:g,letterSpacing:h,interval:c=2.6,duration:p=1.1,stagger:M=.25,staggerFrom:G="start",travel:$=.5,goo:b=.1,swell:U=.02,softness:Q=.8,scale:te=.04,trigger:ce="auto",loop:w=!0,intro:Te=!0,startOnView:we=!0,pauseOnHover:Ee=!1,paused:ne=!1,quality:Z=1,onChange:se,className:le,style:ie},J){let L=(0,O.useRef)(null),re=(0,O.useRef)(null),de=(0,O.useSyncExternalStore)(Pt,qt,()=>!1),me=(Array.isArray(o)?o:[]).filter(z=>z.trim().length>0),H={words:me,morph:d,color:v,morphColor:m,tint:f,interval:c,duration:p,stagger:M,staggerFrom:G,travel:$,goo:b,swell:U,softness:Q,scale:te,trigger:ce,loop:w,intro:Te,startOnView:we,pauseOnHover:Ee,paused:ne,quality:Z,reduced:de,onChange:se},W=(0,O.useRef)(H);return(0,O.useEffect)(()=>{W.current=H,re.current?.sync()}),(0,O.useEffect)(()=>{let z=L.current;if(!z)return;let F=zt(z,W);return re.current=F,()=>{F?.destroy(),re.current=null}},[]),(0,O.useImperativeHandle)(J,()=>({next:()=>re.current?.next(),goTo:z=>re.current?.goTo(z)}),[]),(0,Me.jsxs)("span",{ref:L,className:["text-morph",le].filter(Boolean).join(" "),style:{textAlign:i,fontFamily:y&&y!=="inherit"?y:void 0,fontSize:l,fontWeight:g,letterSpacing:h===void 0?void 0:`${h}em`,...ie},children:[(0,Me.jsx)("span",{style:Ht,children:me.join(", ")}),me.map((z,F)=>(0,Me.jsx)("span",{"data-morph-word":"","aria-hidden":"true",style:{gridArea:"1 / 1",visibility:"hidden",whiteSpace:"pre"},children:z},F))]})});Mt.displayName="TextMorph";var Vt=Mt;export{Mt as TextMorph,Vt as default};
