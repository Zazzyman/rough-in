/* The short scenes: the opening, a step's lamp coming on, and the title cards on the projector.
   Everything is drawn here, live, with no pictures or sound. A tap or any key skips a scene.
   Nobody sees them if their device asks for less motion.
   Show.open({short, sub, done})   Show.step({i, lit, title, text, done})   Show.card({t, s, done}) */
const Show=(()=>{
"use strict";
const still=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch{return false}};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mixn=(a,b,p)=>a+(b-a)*p,io=p=>{p=cl(p);return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2},out=p=>1-Math.pow(1-cl(p),3),span=(t,a,b)=>cl((t-a)/(b-a));
const rnd=s=>()=>{s=s*16807%2147483647;return(s-1)/2147483646};
const PITCH=190,SW=46,TOP=62,LOW=838,RUN=205; // a stud every 190, the cable run at y 205, in a scene 900 high
let tex=null;
const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
function wood(w,h,seed,base,dark){ // one piece of framing lumber
  const c=cv(w,h),g=c.getContext("2d"),r=rnd(seed),tall=h>w,L=tall?h:w,S=tall?w:h,gr=tall?g.createLinearGradient(0,0,w,0):g.createLinearGradient(0,0,0,h);
  gr.addColorStop(0,dark);gr.addColorStop(.12,base);gr.addColorStop(.8,base);gr.addColorStop(1,dark);g.fillStyle=gr;g.fillRect(0,0,w,h);
  if(!tall){g.translate(0,h);g.rotate(-Math.PI/2)}
  for(let i=0;i<S*1.1;i++){const x=r()*S,a=r()*5,f=.003+r()*.006,ph=r()*9;g.strokeStyle=r()<.55?`rgba(92,56,22,${.05+r()*.13})`:`rgba(255,226,170,${.04+r()*.09})`;g.lineWidth=.5+r()*1.3;g.beginPath();for(let y=0;y<=L;y+=22)g.lineTo(x+Math.sin(y*f+ph)*a,y);g.stroke()}
  for(let k=0;k<2;k++){if(r()<.35)continue;const x=S*(.25+r()*.5),y=L*(.1+r()*.8),q=3+r()*4;for(let n=4;n>0;n--){g.fillStyle=`rgba(74,40,14,${.16+(4-n)*.1})`;g.beginPath();g.ellipse(x,y,q*n*.45,q*n*.8,0,0,7);g.fill()}}
  return c}
function sheath(){ // the sheathing behind the studs
  const c=cv(570,900),g=c.getContext("2d"),r=rnd(77),T=["#8d6b42","#a17c4e","#7b5b37","#b08c5c","#947049","#6d5031"];g.fillStyle="#83633d";g.fillRect(0,0,570,900);
  for(let i=0;i<3600;i++){const x=r()*570,y=r()*900,w=14+r()*44,h=5+r()*13,a=r()*3.2;g.globalAlpha=.22+r()*.3;g.fillStyle=T[Math.floor(r()*T.length)];for(const d of[-570,0,570]){if(x+d<-60||x+d>630)continue;g.save();g.translate(x+d,y);g.rotate(a);g.fillRect(-w/2,-h/2,w,h);g.restore()}}
  g.globalAlpha=1;return c}
function textures(){if(!tex)tex={studs:[11,29,53].map(s=>wood(SW,LOW-TOP,s,"#cfa36a","#a97c46")),plate:wood(760,40,91,"#c79b62","#a07440"),back:sheath()};return tex}

function stage(o){ // o: width of the scene, bulbs, path, panel, cam(t), light(t), end, cap
  const el=document.createElement("div");el.id="show";el.setAttribute("role","img");el.setAttribute("aria-label",o.label||"A short scene. Tap to skip it.");
  const c=document.createElement("canvas"),g=c.getContext("2d"),lm=cv(320,200),lg=lm.getContext("2d"),cap=document.createElement("div");cap.className="cap";cap.innerHTML=o.cap||"";
  const sk=document.createElement("button");sk.className="skip";sk.textContent=o.go||"Skip";el.append(c,cap,sk);document.body.append(el);
  const r=rnd(4242),X=textures(),P=o.path?track(o.path):null;let W=0,H=0,S=1,dead=false,t0=0,raf=0;
  const motes=[...Array(46)].map(()=>{return{x:r()*900-450,y:r()*640-240,z:.5+r(),p:r()*7,s:.6+r()*1.7}});
  function size(){const d=Math.min(devicePixelRatio||1,1.6),w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight,k=Math.min(d,Math.sqrt(2.4e6/(w*h)));W=Math.round(w*k);H=Math.round(h*k);c.width=W;c.height=H;S=H/900*Math.max(1,(W/H)/(o.wide||1.78));cap.style.top=(o.capY?o.capY(w,h,S/k):h*.6)+"px"}
  size();const rs=()=>size();addEventListener("resize",rs);
  function end(){if(dead)return;dead=true;cancelAnimationFrame(raf);clearTimeout(guard);removeEventListener("resize",rs);removeEventListener("keydown",key,true);el.classList.add("out");setTimeout(()=>el.remove(),600);o.done&&o.done()}
  const key=e=>{e.preventDefault();e.stopPropagation();end()};addEventListener("keydown",key,true);el.addEventListener("click",e=>{e.stopPropagation();end()});
  const guard=setTimeout(end,o.end*1000+900); // a tab in the background doesn't draw, so never wait on the drawing
  function draw(now){
    if(dead)return;if(!t0)t0=now;const t=(now-t0)/1000;if(t>=o.end){end();return}
    const cam=o.cam(t,W/H),z=S*cam.z,hx=W/2,hy=cam.hy===undefined?H*.5:H*cam.hy,px=(x,d=1)=>hx+(x-cam.x)*z*d,py=(y,d=1)=>hy+(y-cam.y)*z*d,BD=.9; // BD: how much the back wall shrinks away
    const L=o.light(t),x0=cam.x-hx/z/BD-PITCH,x1=cam.x+hx/z/BD+PITCH;
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.globalAlpha=1;g.fillStyle="#241a10";g.fillRect(0,0,W,H);
    // sheathing
    for(let k=Math.floor(x0/570);k*570<x1;k++)g.drawImage(X.back,px(k*570,BD),py(0,BD),570*z*BD+1,900*z*BD);
    const lamp=L.bulbs.reduce((a,b,i)=>b>(a?a.v:0.05)&&Math.abs(o.bulbs[i].x-cam.x)<1500?(!a||Math.abs(o.bulbs[i].x-cam.x)<Math.abs(a.x-cam.x)?{x:o.bulbs[i].x,v:b}:a):a,null);
    // shadows the studs throw on the sheathing, away from the nearest lamp
    for(let k=Math.floor(x0/PITCH);k*PITCH<x1;k++){const a=k*PITCH-SW/2,b=a+SW;if(lamp){const away=cl((k*PITCH-lamp.x)/500,-1.4,1.4)*90,al=.5*cl(lamp.v);g.fillStyle=`rgba(18,9,2,${al})`;g.beginPath();g.moveTo(px(a,BD),py(TOP,BD));g.lineTo(px(b,BD),py(TOP,BD));g.lineTo(px(b+Math.max(0,away),BD),py(LOW,BD));g.lineTo(px(a+Math.min(0,away),BD),py(LOW,BD));g.fill()}
      g.fillStyle="rgba(10,5,1,.34)";g.fillRect(px(a-9,BD),py(TOP,BD),(SW+18)*z*BD,(LOW-TOP)*z*BD)}
    // the cable run, behind the stud faces and through the holes
    if(P&&L.cable>0){const n=P.L*L.cable;g.lineJoin="round";g.lineCap="round";const run=(w,col,dx=0,dy=0)=>{g.strokeStyle=col;g.lineWidth=w*z*.96;g.beginPath();for(let i=0;i<P.o.length&&P.d[i]<=n;i++)g.lineTo(px(P.o[i][0],.96)+dx*z,py(P.o[i][1],.96)+dy*z);const e=along(P,n);g.lineTo(px(e[0],.96)+dx*z,py(e[1],.96)+dy*z);g.stroke()};
      run(15,"rgba(0,0,0,.45)",3,8);run(14,"#8a6400");run(11.5,"#f0b90f");run(3,"rgba(255,246,196,.75)",0,-2.6)}
    // studs: the side you can see, then the face
    for(let k=Math.floor(x0/PITCH);k*PITCH<x1;k++){const m=k*PITCH,a=m-SW/2,b=a+SW,l=m>cam.x,e=l?a:b,q=1-cl(Math.abs(m-cam.x)/1500)*.3;g.fillStyle=l?`rgb(${104*q|0},${72*q|0},${38*q|0})`:`rgb(${120*q|0},${84*q|0},${46*q|0})`;g.beginPath();g.moveTo(px(e),py(TOP));g.lineTo(px(e,BD),py(TOP,BD));g.lineTo(px(e,BD),py(LOW,BD));g.lineTo(px(e),py(LOW));g.fill();
      g.drawImage(X.studs[(k%3+3)%3],px(a),py(TOP),SW*z,(LOW-TOP)*z);
      if(P&&o.holes&&m>o.holes[0]&&m<o.holes[1]){g.fillStyle="#2c1a0a";g.beginPath();g.ellipse(px(m),py(RUN),13*z,14*z,0,0,7);g.fill();if(P.L*L.cable>o.holeAt(m)){g.fillStyle="#c18f08";g.beginPath();g.ellipse(px(m),py(RUN),6.5*z,7.5*z,0,0,7);g.fill();g.fillStyle="#f6c832";g.fillRect(px(m)-7*z,py(RUN)-6*z,14*z,12*z)}}}
    for(let k=Math.floor(x0/760);k*760<x1;k++)for(const y of[TOP-40,TOP-78,LOW])g.drawImage(X.plate,px(k*760),py(y),760*z+1,40*z);
    if(o.panel)panel(g,px(o.panel[0]),py(o.panel[1]),z,L.brk);
    o.bulbs.forEach((b,i)=>cord(g,px(b.x),py(b.top),py(b.y),z,b.r));
    // light: a small dark picture with the lamps painted in, multiplied over everything
    const lx=x=>px(x)/W*320,ly=y=>py(y)/H*200,ls=200/H*z;lg.globalCompositeOperation="source-over";lg.fillStyle=`rgb(${L.amb.join()})`;lg.fillRect(0,0,320,200);lg.globalCompositeOperation="lighter";
    const spot=(x,y,r,cR,cG,cB,v)=>{if(v<=.003)return;const q=lg.createRadialGradient(lx(x),ly(y),0,lx(x),ly(y),r*ls);for(const[s,f]of[[0,1],[.18,.86],[.42,.46],[.7,.16],[1,0]])q.addColorStop(s,`rgba(${cR},${cG},${cB},${cl(f*v)})`);lg.fillStyle=q;lg.fillRect(0,0,320,200)};
    o.bulbs.forEach((b,i)=>spot(b.x,b.y,b.reach||900,255,208,138,L.bulbs[i]));
    let hd=null;if(P&&L.pulse>0&&L.pulse<1){hd=along(P,P.L*L.pulse);spot(hd[0],hd[1],230,255,186,70,.95)}if(L.flash)spot(o.panel[0],o.panel[1],420,255,220,160,L.flash);
    g.globalCompositeOperation="multiply";g.imageSmoothingQuality="high";g.drawImage(lm,0,0,W,H);
    // glow
    g.globalCompositeOperation="lighter";const glow=(x,y,r,s,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach(([a,b])=>q.addColorStop(a,`rgba(${col},${b})`));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
    if(hd){for(let k=14;k>=0;k--){const e=along(P,Math.max(0,P.L*L.pulse-k*13));glow(px(e[0],.97),py(e[1],.97),(30-k*1.4)*z,[[0,.34*(1-k/15)],[1,0]],"255,190,70")}glow(px(hd[0],.97),py(hd[1],.97),66*z,[[0,1],[.2,.7],[1,0]],"255,214,120")}
    o.bulbs.forEach((b,i)=>bulb(g,px(b.x),py(b.y),b.r*z,L.bulbs[i],glow));
    if(lamp){motes.forEach(m=>{const x=lamp.x+m.x+Math.sin(t*.4*m.z+m.p)*26,y=430+m.y+Math.cos(t*.3+m.p)*18-t*5*m.z,q=1-Math.hypot(x-lamp.x,(y-400)*1.2)/620;if(q>0)glow(px(x,1.04),py(y,1.04),m.s*4*z,[[0,.5*q*lamp.v],[1,0]],"255,225,170")})}
    g.globalCompositeOperation="source-over";const vg=g.createRadialGradient(hx,H*.45,H*.3,hx,H*.5,Math.max(W,H)*.75);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.62)");g.fillStyle=vg;g.fillRect(0,0,W,H);
    if(L.white>0){g.fillStyle=`rgba(255,238,200,${L.white})`;g.fillRect(0,0,W,H)}
    if(o.caps)o.caps(t,cap);raf=requestAnimationFrame(draw)}
  raf=requestAnimationFrame(draw);return end}

function track(pts,r=26){const o=[pts[0]];for(let i=1;i<pts.length-1;i++){const[a,b,c]=[pts[i-1],pts[i],pts[i+1]],d1=Math.hypot(a[0]-b[0],a[1]-b[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,d1/2,d2/2),p=[b[0]+(a[0]-b[0])*q/d1,b[1]+(a[1]-b[1])*q/d1],e=[b[0]+(c[0]-b[0])*q/d2,b[1]+(c[1]-b[1])*q/d2];for(let k=0;k<=8;k++){const u=k/8;o.push([(1-u)*(1-u)*p[0]+2*u*(1-u)*b[0]+u*u*e[0],(1-u)*(1-u)*p[1]+2*u*(1-u)*b[1]+u*u*e[1]])}}
  const e=pts[pts.length-1],l=o[o.length-1],n=Math.ceil(Math.hypot(e[0]-l[0],e[1]-l[1])/24);for(let k=1;k<=n;k++)o.push([mixn(l[0],e[0],k/n),mixn(l[1],e[1],k/n)]);let L=0;const d=[0];for(let i=1;i<o.length;i++){L+=Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);d.push(L)}return{o,d,L}}
function along(k,s){s=cl(s,0,k.L);let i=1;while(i<k.d.length-1&&k.d[i]<s)i++;const u=(s-k.d[i-1])/((k.d[i]-k.d[i-1])||1),a=k.o[i-1],b=k.o[i];return[mixn(a[0],b[0],u),mixn(a[1],b[1],u)]}
const box=(g,x,y,w,h,r,f)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fillStyle=f;g.fill()};
function panel(g,x,y,z,on){ // a small load center with its door off
  g.save();g.translate(x,y);g.scale(z,z);const m=(a,b,h)=>{const q=g.createLinearGradient(0,-h,0,h);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  box(g,-56,-122,120,252,6,"rgba(0,0,0,.4)");box(g,-60,-130,120,252,6,m("#c6d0d4","#87949a",130));box(g,-50,-120,100,232,3,m("#58646a","#363f44",120));
  for(let i=0;i<6;i++)for(const s of[-1,1]){const cx=s*24,cy=-92+i*32;box(g,cx-21,cy-13,42,26,3,m("#20282b","#0d1214",120));const me=i===1&&s<0,v=me?mixn(-1,1,on):1;box(g,cx-14,cy-7,28,14,2,"#05080a");box(g,cx+(s<0?v:-v)*7-6,cy-6,12,12,2,me&&on>.5?"#ffe09a":"#dfe6e8")}
  box(g,-21,98,42,9,2,"#20282b");g.restore()}
function cord(g,x,y0,y1,z,r){ // the wire down to the lamp, and its socket
  g.strokeStyle="#15191b";g.lineWidth=6*z;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1-r*z*1.55);g.stroke();
  const w=r*.5*z,h=r*.72*z,q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,"#5d451d");q.addColorStop(.35,"#f2d188");q.addColorStop(.6,"#c1964a");q.addColorStop(1,"#4d3815");box(g,x-w,y1-r*z*1.66,w*2,h,4*z,q);g.fillStyle="rgba(40,24,6,.55)";for(let i=1;i<4;i++)g.fillRect(x-w,y1-r*z*1.66+h*i/4,w*2,1.6*z)}
function bulb(g,x,y,r,v,glow){ // drawn after the light, so a lit lamp stays bright
  if(v>.01){glow(x,y,r*9,[[0,.34*v],[.25,.15*v],[1,0]],"255,186,80");glow(x,y,r*3.2,[[0,.85*v],[.35,.5*v],[1,0]],"255,205,110")}
  g.globalCompositeOperation="source-over";const sh=()=>{g.beginPath();g.moveTo(x-r*.42,y-r*.98);g.bezierCurveTo(x-r*.46,y-r*.55,x-r,y-r*.42,x-r,y+r*.12);g.bezierCurveTo(x-r,y+r*.68,x-r*.55,y+r,x,y+r);g.bezierCurveTo(x+r*.55,y+r,x+r,y+r*.68,x+r,y+r*.12);g.bezierCurveTo(x+r,y-r*.42,x+r*.46,y-r*.55,x+r*.42,y-r*.98);g.closePath()};
  sh();const q=g.createRadialGradient(x,y+r*.05,0,x,y,r*1.15);q.addColorStop(0,`rgba(255,${mixn(170,250,v)|0},${mixn(90,225,v)|0},${mixn(.05,.98,v)})`);q.addColorStop(.6,`rgba(255,${mixn(190,222,v)|0},${mixn(130,130,v)|0},${mixn(.05,.8,v)})`);q.addColorStop(1,`rgba(255,205,110,${mixn(.09,.62,v)})`);g.fillStyle=q;g.fill();g.strokeStyle=`rgba(${mixn(150,255,v)|0},${mixn(170,232,v)|0},${mixn(180,180,v)|0},${mixn(.3,.9,v)})`;g.lineWidth=Math.max(1,r*.035);g.stroke();
  g.strokeStyle=v<.04?"rgba(150,160,165,.5)":`rgb(255,${mixn(110,252,v)|0},${mixn(20,235,v)|0})`;g.lineWidth=Math.max(1,r*.05);g.lineJoin="round";g.beginPath();g.moveTo(x-r*.2,y-r*.9);g.lineTo(x-r*.34,y-r*.1);for(let i=0;i<=8;i++)g.lineTo(x-r*.34+i*r*.085,y-r*.1+(i%2?r*.2:0));g.lineTo(x+r*.2,y-r*.9);g.stroke();
  g.fillStyle="rgba(255,255,255,.28)";g.beginPath();g.ellipse(x-r*.5,y-r*.02,r*.1,r*.3,.35,0,7);g.fill();g.globalCompositeOperation="lighter"}
const warm=(t,a)=>{const p=t-a;if(p<0)return 0;if(p<.09)return .35;if(p<.17)return .04;if(p<.25)return .5;if(p<.31)return .16;return mixn(.3,1,out((p-.31)/.8))}; // a lamp catching, then settling

function open(o={}){
  const done=o.done||(()=>{});if(still()||!document.body){done();return}
  const A={cable:[.15,1.55],brk:1.72,pulse:[1.86,2.62],lamp:2.6,word:2.95,go:4.35,end:5};const k=o.short?-2.35:0; // the short one starts as the lamp comes on
  const cable=[[170,190],[170,RUN],[855,RUN],[855,250]];
  stage({label:"Opening scene: a cable runs through a stud wall, the breaker goes on, and a lamp lights up.",wide:1.78,bulbs:[{x:855,y:392,r:54,top:RUN,reach:1050}],path:cable,panel:[170,322],holes:[195,790],holeAt:m=>m-170+14,end:A.end+k,done,
    cap:`<div class="big">Rough-In</div><div class="sub">${o.sub||""}</div>`,capY:(w,h,s)=>h/2+(505-450)*s,
    cam(t,ar){t-=k;const f=ar<1.15?1:0,p=io(span(t,.1,1.75)),q=io(span(t,1.8,2.7)),x=f?mixn(mixn(250,560,p*.9),855,q):mixn(770,855,io(span(t,0,2.6)));return{x,y:450,z:mixn(f?1.08:1.1,1,io(span(t,0,2.7)))*(1+.035*span(t,2.7,5)+.5*Math.pow(span(t,A.go,A.end),2))}},
    light(t){t-=k;const v=warm(t,A.lamp),on=span(t,A.brk,A.brk+.09);return{amb:[mixn(50,34,v),mixn(62,32,v),mixn(80,32,v)].map(n=>n*cl(t/.4+(k?1:0))|0),bulbs:[v],cable:io(span(t,...A.cable)),brk:on,pulse:span(t,...A.pulse),flash:t>A.brk+.05&&t<A.brk+.5?.9*(1-span(t,A.brk+.05,A.brk+.5)):0,white:.9*Math.pow(span(t,A.go,A.end),2)}},
    caps(t,c){t-=k;const a=out(span(t,A.word,A.word+.7)),b=out(span(t,A.word+.35,A.word+1.1)),z=1-span(t,A.go,A.end-.1);c.children[0].style.cssText=`opacity:${a*z};transform:translateY(${(1-a)*16}px);letter-spacing:${mixn(.02,-.045,a)}em`;c.children[1].style.cssText=`opacity:${b*z}`}})}

function step(o){ // the lamp for step i (0 to 9) comes on. lit says which of the ten are already on
  const done=o.done||(()=>{});if(still()){done();return}
  const X=i=>285+i*380,all=o.lit.filter(Boolean).length>=9&&o.lit.every((v,i)=>v||i===o.i),end=all?7.2:5.6,bs=o.lit.map((_,i)=>({x:X(i),y:360,r:46,top:RUN,reach:620}));
  stage({label:o.title+". "+(o.text||""),go:"Close",wide:1.78,bulbs:bs,path:[[X(Math.max(0,o.i-1))-(o.i?0:560),RUN],[X(o.i),RUN],[X(o.i),240]],holes:[-9999,X(o.i)-10],holeAt:()=>0,end,done,
    cap:`<div class="mid"></div><div class="sub"></div>`,capY:(w,h,s)=>h/2+(480-450)*s,
    cam(t,ar){const p=io(span(t,.2,1.7)),b=all?io(span(t,3.2,5)):0,x=mixn(mixn(X(Math.max(0,o.i-1)),X(o.i),p),X(4.5),b);return{x,y:450,z:mixn(mixn(1.02,1.1,p),Math.max(.2,Math.min(1.78,ar)*900/3980),b),hy:mixn(.5,.38,b)}},
    light(t){const v=warm(t,1.75);return{amb:[40,44,54],bulbs:o.lit.map((l,i)=>i===o.i?v:l?.86:0),cable:1,brk:1,pulse:span(t,.75,1.72),flash:0,white:0}},
    caps(t,c){if(!c.dataset.s){c.dataset.s=1;c.children[0].textContent=o.title;c.children[1].textContent=o.text||""}const a=out(span(t,2.1,2.8)),b=out(span(t,2.5,3.2));c.children[0].style.cssText=`opacity:${a};transform:translateY(${(1-a)*14}px)`;c.children[1].style.cssText=`opacity:${b}`}})}

function card(o){ // a title that fills the projector for a moment
  const done=o.done||(()=>{});if(still()){done();return}
  const old=document.getElementById("show");if(old)old.remove();
  const el=document.createElement("div");el.id="show";el.className="cardshow";el.setAttribute("aria-hidden","true");el.innerHTML=`<div class="cap"><div class="big"></div><div class="sub"></div></div>`;
  el.querySelector(".big").textContent=o.t;el.querySelector(".sub").textContent=o.s||"";document.body.append(el);
  let gone=false;const end=()=>{if(gone)return;gone=true;el.classList.add("out");setTimeout(()=>el.remove(),600);done()};el.addEventListener("click",end);setTimeout(end,o.ms||1500)}
// The opening plays in full the first time on a device, then a short version at most once a day.
// It stays out of the way of a link to one lesson and of a class that's running.
function first(o){
  const at=location.hash.slice(1);let s={},run=null;if(still()||!o.tabs.includes(at))return;
  try{s=JSON.parse(localStorage.getItem("roughin.show"))||{};run=JSON.parse(localStorage.getItem("roughin.run"))}catch{return}
  const k=o.key||"open",d=new Date(),t=d.toDateString(),day=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(s.off||s[k]===t||(run&&run.date===day))return;
  try{localStorage.setItem("roughin.show",JSON.stringify({...s,[k]:t}))}catch{return}
  open({short:!!s[k],sub:o.sub})}
/* The stud wall behind the dark sections. Any .stage gets one. If it holds the ten lamps, each hangs in its own bay
   and lights the wood around it. The picture is kept and reused until the size or a lamp changes. */
const kept=new Map();let warmed=false,eye=null;
function wall(el,quiet){
  const W=el.clientWidth,H=el.clientHeight;if(W<60||H<40)return;
  const r0=el.getBoundingClientRect(),L=[...el.querySelectorAll(".lamps li")].filter(li=>li.getClientRects().length).map(li=>{const s=li.querySelector(".spot"),b=s.getBoundingClientRect(),q=li.getBoundingClientRect();return{x:Math.round(b.left+b.width/2-r0.left),y:Math.round(b.top+b.height*.66-r0.top),top:Math.round(q.top-r0.top),v:li.querySelector(".lit")?1:li.querySelector(".half")?.4:0}});
  const sig=[W,H,...L.map(l=>[l.x,l.y,l.v])].join();let c=kept.get(sig);
  const put=n=>{const o=el.querySelector(":scope>canvas.wall");if(o===n)return;if(o)o.remove();el.prepend(n)};
  if(c){put(c);return}
  c=document.createElement("canvas");c.className="wall";c.setAttribute("aria-hidden","true");
  const k=Math.min(Math.max(1,devicePixelRatio||1),2,Math.sqrt(3.4e6/(W*H))),w=c.width=Math.round(W*k),h=c.height=Math.round(H*k),g=c.getContext("2d"),X=textures();
  // one bay for each lamp, or an even spread
  const rows=[...new Set(L.map(l=>l.top))],row=L.filter(l=>l.top===rows[0]),pitch=(row.length>1?(row[row.length-1].x-row[0].x)/(row.length-1):W/Math.max(3,Math.round(W/118)))*k,x0=(row.length?row[0].x*k:0)-pitch/2,s=pitch/PITCH,sw=SW*s*(row.length&&pitch/k<80?.8:1),cx=w*.5;
  const base=cv(w,h),b=base.getContext("2d"),tw=570*s,th=900*s,dep=x=>(cx-x)*.055; // dep: how far a stud's side shows
  for(let y=0;y<h;y+=th)for(let x=x0%tw-tw;x<w;x+=tw)b.drawImage(X.back,x,y,tw+1,th+1);
  const runs=rows.length?rows.map(t=>t*k):[];
  const studs=[];for(let x=x0-Math.ceil((x0+pitch)/pitch)*pitch;x<w+pitch;x+=pitch)studs.push(x);
  studs.forEach(x=>{b.fillStyle="rgba(8,4,1,.42)";b.fillRect(x-sw/2-7*s,0,sw+22*s,h)});
  runs.forEach(y=>{const run=(n,col,dy)=>{b.fillStyle=col;b.fillRect(0,y+dy*s-n*s/2,w,n*s)};run(26,"rgba(0,0,0,.4)",13);run(19,"#8a6400",0);run(15.5,"#f0b90f",0);run(4,"rgba(255,246,196,.7)",-3.4)});
  studs.forEach((x,i)=>{const d=dep(x),e=d>0?x+sw/2:x-sw/2;b.fillStyle="#5f4122";b.fillRect(Math.min(e,e+d),0,Math.abs(d),h);b.drawImage(X.studs[((i%3)+3)%3],0,0,SW,Math.min(776,h/s),x-sw/2,0,sw,h);
    runs.forEach(y=>{b.fillStyle="#2c1a0a";b.beginPath();b.ellipse(x,y,14*s,15*s,0,0,7);b.fill();b.fillStyle="#c18f08";b.beginPath();b.ellipse(x,y,9*s,10*s,0,0,7);b.fill();b.fillStyle="#f6c832";b.fillRect(x-8.5*s,y-7.5*s,17*s,15*s)})});
  const lm=cv(320,Math.max(20,Math.round(320*h/w))),q=lm.getContext("2d"),lw=320/w,big=Math.max(w,h*1.4),R=Math.min(17,pitch/k*.2)*k;
  function paint(on){
    g.globalCompositeOperation="source-over";g.drawImage(base,0,0);
    q.globalCompositeOperation="source-over";q.fillStyle="rgb(35,43,52)";q.fillRect(0,0,320,lm.height);q.globalCompositeOperation="lighter";
    const spot=(x,y,r,a,col)=>{if(a<=.004)return;const z=q.createRadialGradient(x*lw,y*lw,0,x*lw,y*lw,r*lw);for(const[p,f]of[[0,1],[.2,.8],[.45,.42],[.72,.14],[1,0]])z.addColorStop(p,`rgba(${col},${(f*a).toFixed(3)})`);q.fillStyle=z;q.fillRect(0,0,320,lm.height)};
    spot(w*.9,-h*.12,big*.72,.58,"255,190,112"); // a work light up in the corner
    L.forEach((l,i)=>spot(l.x*k,l.y*k,pitch*2.1,l.v*on(i)*.62,"255,196,112"));
    g.globalCompositeOperation="multiply";g.imageSmoothingQuality="high";g.drawImage(lm,0,0,w,h);g.globalCompositeOperation="source-over";
    const sh=g.createLinearGradient(0,0,w,0);sh.addColorStop(0,"rgba(7,11,13,.62)");sh.addColorStop(.5,"rgba(7,11,13,.34)");sh.addColorStop(1,"rgba(7,11,13,0)");g.fillStyle=sh;g.fillRect(0,0,w,h);
    g.globalCompositeOperation="lighter";const glow=(x,y,r,st,col)=>{const z=g.createRadialGradient(x,y,0,x,y,r);st.forEach(([a,o])=>z.addColorStop(a,`rgba(${col},${o})`));g.fillStyle=z;g.fillRect(x-r,y-r,r*2,r*2)};
    L.forEach((l,i)=>{g.globalCompositeOperation="source-over";cord(g,l.x*k,l.top*k,l.y*k,R/46,46);g.globalCompositeOperation="lighter";bulb(g,l.x*k,l.y*k,R,l.v*on(i),(x,y,r,st,col)=>glow(x,y,Math.min(r,R*5.4),st,col));
      if(!l.v){g.globalCompositeOperation="source-over";g.strokeStyle="rgba(196,212,220,.34)";g.lineWidth=1.1*k;g.beginPath();g.arc(l.x*k,l.y*k+R*.05,R*.98,-.35,Math.PI+.35);g.stroke()}})}
  put(c);kept.set(sig,c);if(kept.size>8)kept.delete(kept.keys().next().value);
  const lit=L.some(l=>l.v);
  if(!lit||warmed||quiet||still()){paint(()=>1);return}
  warmed=true;const n=L.filter(l=>l.v).length,gap=Math.min(.16,1.3/n);let t0=0;paint(()=>0);
  const go=now=>{if(!t0)t0=now;const t=(now-t0)/1000-.25;paint(i=>warm(t,i*gap));if(t<n*gap+1.2&&c.isConnected)requestAnimationFrame(go);else paint(()=>1)};
  if(document.getElementById("show")){const w8=setInterval(()=>{const o=document.getElementById("show");if(!o||o.classList.contains("out")){clearInterval(w8);requestAnimationFrame(go)}},120)}else requestAnimationFrame(go)}
const walls=()=>{if(!eye&&typeof ResizeObserver!=="undefined")eye=new ResizeObserver(a=>a.forEach(e=>{if(e.target.isConnected)wall(e.target,true);else eye.unobserve(e.target)}));document.querySelectorAll(".stage").forEach(e=>{try{wall(e);if(eye&&!e._w){e._w=1;eye.observe(e)}}catch{}})};
return{open,step,card,first,still,wall,walls}})();
