/* Drawing tools for the Rough-In videos. Everything is drawn on a 1280 by 720 canvas.
   The stage runs from y 70 to y 596. The title sits above it and the words below. The videos have no sound. */
const W=1280,H=720,FPS=24;
const C={ink:"#14191b",soft:"#58646a",bg:"#e4e8e8",door:"#fbfcfc",seam:"#aab4b8",well:"#cfd6d8",hot:"#1b2022",red:"#cf2b20",neu:"#ffffff",gnd:"#2f9e5c",cu:"#c07a3a",
  yel:"#f4c20d",blue:"#1c67a6",ok:"#1b7547",bad:"#b9231a",steel:"#93a0a6",wood:"#d9b67c",wood2:"#b98f52",brass:"#d2a336",silver:"#c3cbcf",skin:"#d8a37b"};
let g,T;
const lerp=(a,b,p)=>a+(b-a)*p,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=p=>{p=clamp(p);return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2},pop=p=>{p=clamp(p);return p===0?0:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2)};
/* time helpers: a(i) runs 0 to 1 from the start of line i, on(i,j) fades something in at line i and out after line j */
function clockFor(times,t){
  const at=times.at,n=at.length;let i=0;while(i<n-1&&t>=at[i+1][0])i++;
  return{t,i,n,s:k=>Math.max(0,t-at[k][0]),a:(k,delay=0,dur=.6)=>k<0?1:ease((t-at[k][0]-delay)/dur),len:k=>(k<n-1?at[k+1][0]:times.len)-at[k][0],
    on:(k,j=n-1)=>Math.min(k<=0?1:clamp((t-at[k][0]+.05)/.35),j>=n-1?1:clamp((at[j+1][0]-t)/.3)),is:(k,j=k)=>i>=k&&i<=j}}
const fade=(p,f)=>{if(p<=.004)return;g.save();g.globalAlpha*=clamp(p);f();g.restore()};
const at=(x,y,s,f,rot=0)=>{g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);f();g.restore()};
const grow=(p,x,y,f)=>{if(p<=.004)return;g.save();g.globalAlpha*=clamp(p*2);g.translate(x,y);const s=pop(p);g.scale(s,s);g.translate(-x,-y);f();g.restore()};
/* text */
const SANS='"Mona Sans","Segoe UI",sans-serif';
/* pick the lettering: narrow and heavy for labels, regular width for sentences */
function F(z,w=720,wide){g.font=`${w} ${wide?z:Math.round(z*.88)}px ${SANS}`;g.fontStretch=wide?"normal":"condensed";g.letterSpacing=wide?"0px":"-.3px"}
function tx(t,x,y,size=30,o={}){F(size,o.w||(o.body?480:720),o.body);g.textAlign=o.a||"center";g.textBaseline="middle";g.fillStyle=o.c||C.ink;
  String(t).split("\n").forEach((l,i,a)=>g.fillText(l,x,y+(i-(a.length-1)/2)*size*1.12))}
function tag(t,x,y,o={}){const z=o.size||28;F(z);const L=String(t).split("\n"),w=Math.max(...L.map(l=>g.measureText(l).width))+z*.9,h=L.length*z*1.12+z*.5,x0=o.a==="left"?x:o.a==="right"?x-w:x-w/2;
  rr(x0,y-h/2,w,h,Math.min(14,h*.24),o.bg||C.door,o.line===0?null:o.edge||C.ink,o.lw||2.5);tx(t,x0+w/2,y+1,z,{c:o.c||C.ink})}
/* shapes */
function rr(x,y,w,h,r,fill,stroke,lw=3){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function circ(x,y,r,fill,stroke,lw=3){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function poly(p,fill,stroke,lw=3,open){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(!open)g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.lineJoin="round";g.lineCap="round";g.stroke()}}
/* a path with rounded corners, as many short pieces, so it can be drawn part way and followed */
function track(pts,r=22){const o=[pts[0]];for(let i=1;i<pts.length-1;i++){const[a,b,c]=[pts[i-1],pts[i],pts[i+1]],d1=Math.hypot(a[0]-b[0],a[1]-b[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,d1/2,d2/2);
    const p=[b[0]+(a[0]-b[0])*q/d1,b[1]+(a[1]-b[1])*q/d1],e=[b[0]+(c[0]-b[0])*q/d2,b[1]+(c[1]-b[1])*q/d2];for(let k=0;k<=8;k++){const u=k/8;o.push([(1-u)*(1-u)*p[0]+2*u*(1-u)*b[0]+u*u*e[0],(1-u)*(1-u)*p[1]+2*u*(1-u)*b[1]+u*u*e[1]])}}
  o.push(pts[pts.length-1]);let L=0;const d=[0];for(let i=1;i<o.length;i++){L+=Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);d.push(L)}return{o,d,L}}
function along(k,s){s=clamp(s,0,k.L);let i=1;while(i<k.d.length-1&&k.d[i]<s)i++;const u=(s-k.d[i-1])/((k.d[i]-k.d[i-1])||1),a=k.o[i-1],b=k.o[i];return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),Math.atan2(b[1]-a[1],b[0]-a[0])]}
function strokeTo(k,s){g.beginPath();g.moveTo(...k.o[0]);for(let i=1;i<k.o.length&&k.d[i]<=s;i++)g.lineTo(...k.o[i]);if(s<k.L){const p=along(k,s);g.lineTo(p[0],p[1])}g.stroke()}
function wire(pts,col,o={}){const p=o.p===undefined?1:o.p;if(p<=0)return;const k=track(pts,o.r),w=o.w||10;g.save();g.lineJoin="round";g.lineCap=o.cap||"round";if(o.dash)g.setLineDash(o.dash);
  g.strokeStyle=o.edge||C.ink;g.lineWidth=w+4;strokeTo(k,k.L*p);g.strokeStyle=col;g.lineWidth=w;strokeTo(k,k.L*p);g.restore();if(o.flow&&p>=1)dots(k,o)}
/* moving dots show current. flow is speed in pixels a second. Negative runs backwards */
function dots(k,o){const gap=o.gap||44,off=((T.t*o.flow)%gap+gap)%gap,r=o.dot||(o.w||10)*.62;for(let s=off;s<k.L;s+=gap){const p=along(k,s);circ(p[0],p[1],r,C.yel,C.ink,2)}}
const flow=(pts,o)=>dots(track(pts,o.r),o);
function arrow(x1,y1,x2,y2,o={}){const p=o.p===undefined?1:o.p;if(p<=0)return;const x=lerp(x1,x2,p),y=lerp(y1,y2,p),a=Math.atan2(y2-y1,x2-x1),w=o.w||6,h=w*3.2;g.save();g.strokeStyle=o.c||C.ink;g.fillStyle=o.c||C.ink;g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(x1,y1);g.lineTo(x-Math.cos(a)*h*.8,y-Math.sin(a)*h*.8);g.stroke();
  const head=(x,y,a)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x-Math.cos(a-.45)*h,y-Math.sin(a-.45)*h);g.lineTo(x-Math.cos(a+.45)*h,y-Math.sin(a+.45)*h);g.fill()};head(x,y,a);if(o.both)head(x1,y1,a+Math.PI);g.restore()}
/* a measuring line with ticks at both ends */
function dim(x1,y1,x2,y2,t,o={}){const p=o.p===undefined?1:o.p;if(p<=0)return;const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2,k=11,mx=(x1+x2)/2,my=(y1+y2)/2,X1=lerp(mx,x1,p),X2=lerp(mx,x2,p),Y1=lerp(my,y1,p),Y2=lerp(my,y2,p),c=o.c||C.blue;g.save();g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(X1,Y1);g.lineTo(X2,Y2);
  for(const[x,y]of[[X1,Y1],[X2,Y2]]){g.moveTo(x-Math.cos(a)*k,y-Math.sin(a)*k);g.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}g.stroke();g.restore();fade(p,()=>tag(t,mx+(o.dx||0),my+(o.dy||0),{c,edge:c,size:o.size||28}))}
const ok=(x,y,s=1)=>{circ(x,y,26*s,C.ok,"#fff",4*s);poly([[x-12*s,y+1*s],[x-3*s,y+11*s],[x+13*s,y-10*s]],null,"#fff",6*s,1)};
const no=(x,y,s=1)=>{circ(x,y,26*s,C.bad,"#fff",4*s);poly([[x-10*s,y-10*s],[x+10*s,y+10*s]],null,"#fff",6*s,1);poly([[x+10*s,y-10*s],[x-10*s,y+10*s]],null,"#fff",6*s,1)};
/* things */
function recep(x,y,s=1,o={}){at(x,y,s,()=>{if(o.screws){[-36,36].forEach(v=>{rr(44,v-9,14,18,4,C.brass,C.ink,2.5);rr(-58,v-9,14,18,4,C.silver,C.ink,2.5)});rr(-52,72,16,16,4,C.gnd,C.ink,2.5)}
  rr(-46,-84,92,168,12,o.fill||C.door,C.ink,3.5);[-40,40].forEach(v=>{rr(-32,v-31,64,62,22,o.fill||"#eef1f1",C.ink,2.5);const d=o.dead?C.soft:C.ink;rr(-19,v-18,6,22,1,d);rr(13,v-16,6,18,1,d);g.beginPath();g.arc(0,v+15,6.5,Math.PI,0);g.lineTo(6.5,v+20);g.lineTo(-6.5,v+20);g.closePath();g.fillStyle=d;g.fill()});circ(0,0,4,C.steel,C.ink,1.5)})}
function toggle(x,y,s=1,on=1){at(x,y,s,()=>{rr(-46,-76,92,152,10,C.door,C.ink,3.5);rr(-14,-28,28,56,4,C.well,C.ink,2.5);const v=lerp(14,-14,on);rr(-9,v-15,18,30,5,"#fff",C.ink,2.5);circ(0,-56,4.5,C.steel,C.ink,1.5);circ(0,56,4.5,C.steel,C.ink,1.5)})}
function lamp(x,y,s=1,on=1,o={}){at(x,y,s,()=>{if(on>.02){const q=g.createRadialGradient(0,0,20,0,0,130);q.addColorStop(0,`rgba(255,205,40,${.75*on})`);q.addColorStop(1,"rgba(255,205,40,0)");circ(0,0,130,q)}
  if(o.base!==0){rr(-20,36,40,34,4,C.silver,C.ink,3);poly([[-20,48],[20,44]],null,C.ink,2.5,1);poly([[-20,59],[20,55]],null,C.ink,2.5,1);rr(-9,70,18,8,3,C.ink)}
  const f=on>.02?`rgb(255,${Math.round(lerp(250,222,on))},${Math.round(lerp(245,90,on))})`:"#eef1f1";circ(0,0,46,f,C.ink,4);poly([[-15,30],[-11,2],[-5,12],[0,0],[5,12],[11,2],[15,30]],null,on>.02?"#b36b00":C.soft,3,1)})}
/* breaker seen from the front. on: 1 on, .5 tripped, 0 off */
function brk(x,y,s=1,on=1,amps="15"){at(x,y,s,()=>{rr(-78,-30,156,60,5,C.hot,C.ink,3);rr(-26,-19,72,38,4,"#454f53");const v=lerp(-22,12,on);rr(v,-15,30,30,3,on>.8?"#f3f6f6":on>.2?"#f0a08f":"#f3f6f6",C.ink,2);tx(amps,-54,1,27,{c:"#fff"});tx(on>.8?"ON":on>.2?"TRIP":"OFF",62,1,14,{c:on>.8?"#8fe0b4":"#ffb3a8"})})}
function meter(x,y,s=1,read="",o={}){at(x,y,s,()=>{rr(-92,-140,184,290,20,C.yel,C.ink,4);rr(-72,-118,144,66,6,"#cdd8c9",C.ink,3);tx(read,62,-84,46,{a:"right"});if(o.unit)tx(o.unit,-60,-101,20,{a:"left",c:C.soft});
  circ(0,18,48,"#2b3336",C.ink,3);const M=["V~","V=","Ω","•))"],A=[-150,-110,-70,-30];M.forEach((m,i)=>{const r=A[i]*Math.PI/180;tx(m==="V="?"V⎓":m,Math.cos(r)*70,18+Math.sin(r)*62,18,{c:o.mode===i?C.bad:C.ink})});
  const r=(o.dial===undefined?A[o.mode||0]:lerp(A[Math.floor(o.dial)],A[Math.min(3,Math.floor(o.dial)+1)],o.dial%1))*Math.PI/180;poly([[0,18],[Math.cos(r)*40,18+Math.sin(r)*40]],null,"#fff",7,1);
  [[-52,"A"],[0,"COM"],[52,"V Ω"]].forEach(([q,t])=>{circ(q,112,13,"#2b3336",C.ink,3);tx(t,q,88,17)});if(o.beep)[0,1,2].forEach(i=>{g.save();g.globalAlpha*=clamp(1-((T.t*2+i/3)%1));g.strokeStyle=C.bad;g.lineWidth=6;g.beginPath();g.arc(92,-84,26+((T.t*2+i/3)%1)*50,-.6,.6);g.stroke();g.restore()})})}
/* leads from a meter at mx,my to two points. Red from the V jack, black from COM */
function leads(mx,my,s,red,blk,o={}){const y=my+112*s;const d=(jx,p,c)=>{const k=track([[jx,y],[jx,y+34*s],[(jx+p[0])/2,Math.max(y+44*s,p[1]+(p[2]||0))],[p[0],p[1]]],60);g.save();g.lineCap="round";g.lineJoin="round";g.strokeStyle=C.ink;g.lineWidth=9;strokeTo(k,k.L);g.strokeStyle=c;g.lineWidth=5.5;strokeTo(k,k.L);g.restore();circ(p[0],p[1],7,"#dfe5e6",C.ink,3)};if(blk)d(mx,blk,C.hot);if(red)d(mx+(o.amps?-52:52)*s,red,C.red)}
/* a person from the front. l and r are where the hands go, in the person's own coordinates */
function person(x,y,s=1,o={}){at(x,y,s,()=>{const l=o.l||[-62,52],r=o.r||[62,52],c=o.shirt||C.blue,limb=(p,w,col)=>{g.save();g.lineCap="round";g.lineJoin="round";g.strokeStyle=C.ink;g.lineWidth=w+6;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.restore()};
  limb([[-17,66],[-20,150]],22,"#38454b");limb([[17,66],[20,150]],22,"#38454b");rr(-40,146,34,18,6,C.ink);rr(6,146,34,18,6,C.ink);
  const el=(a,b)=>[(a[0]+b[0])/2+(b[0]<0?-8:8),(a[1]+b[1])/2+10];limb([[-32,-16],el([-32,-16],l),l],17,c);limb([[32,-16],el([32,-16],r),r],17,c);rr(-38,-34,76,108,20,c,C.ink,3);circ(l[0],l[1],11,C.skin,C.ink,3);circ(r[0],r[1],11,C.skin,C.ink,3);
  rr(-9,-48,18,18,4,C.skin);circ(0,-72,29,o.skin||C.skin,C.ink,3);if(o.hat!==0){g.beginPath();g.arc(0,-78,31,Math.PI,0);g.closePath();g.fillStyle=o.hatc||C.yel;g.fill();g.strokeStyle=C.ink;g.lineWidth=3;g.stroke();rr(-37,-82,74,8,4,o.hatc||C.yel,C.ink,2.5)}
  if(o.back)return;circ(-10,-66,3,C.ink);circ(10,-66,3,C.ink);if(o.glasses!==0){rr(-19,-73,17,13,4,"rgba(170,215,235,.55)",C.ink,2);rr(2,-73,17,13,4,"rgba(170,215,235,.55)",C.ink,2)}
  g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();if(o.sad)g.arc(0,-46,7,Math.PI*1.15,-.45);else g.arc(0,-57,8,.4,Math.PI-.4);g.stroke()})}
function heart(x,y,s=1,c=C.red){at(x,y,s,()=>{g.beginPath();g.moveTo(0,16);g.bezierCurveTo(-30,-6,-16,-26,0,-10);g.bezierCurveTo(16,-26,30,-6,0,16);g.fillStyle=c;g.fill();g.strokeStyle="#fff";g.lineWidth=2.5;g.stroke()})}
/* conduit through points, with rounded bends */
function pipe(pts,o={}){const k=track(pts,o.r||60),w=o.w||30,L=k.L*(o.p===undefined?1:o.p);if(L<=0)return;g.save();g.lineCap="butt";g.lineJoin="round";g.strokeStyle=C.ink;g.lineWidth=w+6;strokeTo(k,L);g.strokeStyle=o.c||C.steel;g.lineWidth=w;strokeTo(k,L);g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=w*.22;g.translate(-w*.14,-w*.14);strokeTo(k,L);g.restore();return k}
function jbox(x,y,w,h,c="#dfe5e7"){rr(x,y,w,h,8,c,C.ink,4)}
function stud(x,y,w,h){rr(x,y,w,h,2,C.wood,C.ink,3);g.save();g.strokeStyle=C.wood2;g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+w*i/4,y+8);g.lineTo(x+w*i/4+(i%2?3:-3),y+h-8);g.stroke()}g.restore()}
function nut(x,y,s=1,c=C.yel,rot=0){at(x,y,s,()=>{poly([[-15,22],[-8,-20],[8,-20],[15,22]],c,C.ink,3);for(const v of[-5,3,11])poly([[-9,v],[9,v]],null,"rgba(0,0,0,.35)",2,1)},rot)}
function lock(x,y,s=1,shut=1){at(x,y,s,()=>{g.strokeStyle=C.ink;g.lineWidth=13;g.beginPath();g.arc(0,-26-(1-shut)*16,19,Math.PI,0);g.lineTo(19,-6-(1-shut)*6);g.moveTo(-19,-26-(1-shut)*16);g.lineTo(-19,-6);g.stroke();g.strokeStyle=C.steel;g.lineWidth=7;g.stroke();rr(-34,-8,68,54,7,C.red,C.ink,4);circ(0,14,7,C.ink);rr(-3,14,6,16,2,C.ink)})}
function paperTag(x,y,s=1){at(x,y,s,()=>{poly([[0,-46],[34,-28],[34,50],[-34,50],[-34,-28]],"#fff",C.ink,3);circ(0,-30,5,C.bg,C.ink,2);rr(-34,-12,68,20,0,C.red);tx("DO NOT",0,-2,17,{c:"#fff"});tx("TURN ON",0,18,15);rr(-22,30,44,3,1,C.soft);rr(-22,38,30,3,1,C.soft)},.08)}
function bolt(x,y,s=1,c=C.yel){at(x,y,s,()=>poly([[6,-30],[-16,6],[-2,6],[-8,30],[16,-8],[2,-8]],c,C.ink,3))}
function spark(x,y,s=1){at(x,y,s*(1+.12*Math.sin(T.t*31)),()=>{const p=[];for(let i=0;i<16;i++){const r=i%2?16:i%4?34:46,a=i*Math.PI/8+Math.sin(T.t*17)*.12;p.push([Math.cos(a)*r,Math.sin(a)*r])}poly(p,"#ffd84a",C.bad,3)})}
function battery(x,y,s=1,o={}){at(x,y,s,()=>{rr(-44,-60,88,130,8,"#2f3a3e",C.ink,3.5);rr(-44,-60,88,44,8,C.cu,C.ink,3.5);rr(-30,-74,18,14,3,C.silver,C.ink,2.5);rr(12,-74,18,14,3,C.silver,C.ink,2.5);tx("+",21,-40,34,{c:"#fff"});tx("–",-21,-40,34,{c:"#fff"});tx(o.t||"9 V",0,28,34,{c:"#fff"})})}
function house(x,y,s=1){at(x,y,s,()=>{rr(-90,-40,180,130,3,"#f6f1e4",C.ink,4);poly([[-112,-36],[0,-116],[112,-36]],"#7c5a48",C.ink,4);rr(-20,24,42,66,3,"#8a6a4c",C.ink,3);rr(-70,0,34,34,3,"#cfe6ee",C.ink,3);rr(38,0,34,34,3,"#cfe6ee",C.ink,3)})}
function drill(x,y,s=1,rot=0){at(x,y,s,()=>{poly([[10,-6],[30,-3],[92,-3],[96,0],[92,3],[30,3],[10,6]],C.steel,C.ink,2.5);rr(-70,-26,84,44,10,C.yel,C.ink,3.5);poly([[-58,16],[-26,16],[-34,70],[-66,70]],"#2f3a3e",C.ink,3.5);rr(-76,66,52,22,5,C.yel,C.ink,3)},rot)}
/* a schematic loop helper: gap switch between two points on a horizontal wire */
function gapSwitch(x1,x2,y,shut,col=C.hot){circ(x1,y,8,C.door,C.ink,3.5);circ(x2,y,8,C.door,C.ink,3.5);const a=lerp(-.62,0,shut),L=x2-x1;g.save();g.lineCap="round";g.strokeStyle=C.ink;g.lineWidth=13;g.beginPath();g.moveTo(x1,y);g.lineTo(x1+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();g.strokeStyle=col===C.hot?"#6a777c":col;g.lineWidth=8;g.stroke();g.restore()}
/* frame around a scene */
const title=(t,y=108)=>tx(t,W/2,y,40);
function wrapLines(t,max){const o=[];let l="";for(const w of t.split(" ")){const n=l?l+" "+w:w;if(g.measureText(n).width>max&&l){o.push(l);l=w}else l=n}o.push(l);
  if(o.length===2){ // even the two lines out
    const ws=t.split(" ");let best=o,b=1e9;for(let i=1;i<ws.length;i++){const a=ws.slice(0,i).join(" "),c=ws.slice(i).join(" "),m=Math.max(g.measureText(a).width,g.measureText(c).width);if(m<=max&&m<b){b=m;best=[a,c]}}return best}return o}
const VID={};
let SCRIPT,TIMES,cv,main,scene;
async function setup(){SCRIPT=await(await fetch("script.json")).json();TIMES=await(await fetch("/work/times.json")).json();cv=document.querySelector("canvas");cv.width=W;cv.height=H;main=cv.getContext("2d");
  const o=document.createElement("canvas");o.width=W;o.height=H;scene=o.getContext("2d");g=main;
  await Promise.all(["condensed 720 40px","condensed 600 40px","480 40px","600 40px"].map(f=>document.fonts.load(f.replace(/(condensed) (\d+)/,"$2 $1")+" "+SANS,"Aa1Ω")));return[...document.fonts].filter(f=>f.status==="loaded").length}
/* the room behind every scene: soft light in the middle and faint studs */
function room(){const q=main.createRadialGradient(W/2,300,80,W/2,330,820);q.addColorStop(0,"#fbfdfc");q.addColorStop(.55,"#e9eeed");q.addColorStop(1,"#cbd4d5");main.fillStyle=q;main.fillRect(0,0,W,H);main.fillStyle="rgba(20,40,48,.022)";for(let x=54;x<W;x+=196)main.fillRect(x,0,34,H)}
function frame(id,t,poster){
  const S=SCRIPT[id],L=TIMES[id].at;T=clockFor(TIMES[id],t);
  g=scene;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);g.save();VID[id]();g.restore();
  g=main;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;room();
  // the scene is drawn on its own sheet, so everything in it casts one soft shadow
  g.save();g.shadowColor="rgba(8,24,32,.26)";g.shadowBlur=18;g.shadowOffsetY=8;if(poster){g.beginPath();g.rect(0,0,W,H);g.clip();g.drawImage(scene.canvas,0,64,W,540,-W*.025,(H-540*1.05)/2,W*1.05,540*1.05)}else g.drawImage(scene.canvas,0,0);g.restore();
  if(poster)return;
  let q=g.createLinearGradient(0,0,0,58);q.addColorStop(0,"#1b2529");q.addColorStop(1,"#11181b");g.fillStyle=q;g.fillRect(0,0,W,64);
  circ(40,31,11,"#ffcf4a");g.save();g.shadowColor="rgba(255,200,40,.9)";g.shadowBlur=22;circ(40,31,9,"#ffe08a");g.restore();rr(35,41,10,7,2,"#c98a3a");
  tx(S.title,66,31,31,{a:"left",c:"#fff"});tx("Rough-In",W-30,31,23,{a:"right",c:"#8fa0a5"});
  // one piece of the bar for every line
  const n=L.length,w=(W-(n-1)*5)/n;for(let i=0;i<n;i++){const a=L[i][0],b=i<n-1?L[i+1][0]:TIMES[id].len,p=i===0&&t<a?0:clamp((t-a)/(b-a));g.fillStyle="#354146";g.fillRect(i*(w+5),58,w,6);g.fillStyle="#ffc21f";g.fillRect(i*(w+5),58,w*p,6)}
  q=g.createLinearGradient(0,604,0,720);q.addColorStop(0,"#151d20");q.addColorStop(1,"#0b1012");g.fillStyle=q;g.fillRect(0,604,W,116);
  const i=T.i,a=ease(T.s(i)/.38);F(37,520,1);const ls=wrapLines(S.lines[i],1170);fade(a,()=>ls.forEach((l,k)=>tx(l,W/2,662+(k-(ls.length-1)/2)*46+(1-a)*10,37,{body:1,w:520,c:"#fff"})))}
