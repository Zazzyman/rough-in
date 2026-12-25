/* Year 2, steps 1 to 3: the second-year shop, AC and three-phase, services and feeders */
const wave=(x,y,w,h,n,o={})=>{g.save();g.lineWidth=o.w||9;g.lineJoin="round";g.lineCap="round";g.strokeStyle=o.c||C.blue;g.beginPath();const N=200,e=N*(o.p===undefined?1:o.p);for(let i=0;i<=e;i++){const u=i/N,X=x+w*u,Y=y-Math.sin((u*n-(o.ph||0))*2*Math.PI)*h;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.restore()};
const axis=(x,y,w)=>poly([[x,y],[x+w,y]],null,C.soft,4,1),big=(t,x,y,z=90,c=C.ink)=>tx(t,x,y,z,{c}),sub=(t,x,y,z=44)=>tx(t,x,y,z,{c:C.soft});
/* the box that holds the crew lock keys, with n personal locks on it */
function lbox(x,y,s,n,open=0){at(x,y,s,()=>{if(open)poly([[-120,-60],[-96,-130],[144,-130],[120,-60]],"#e5584c",C.ink,5);rr(-120,-60,240,150,10,C.red,C.ink,5);rr(-96,-34,192,54,6,"#fff",C.ink,3);tx("CREW KEYS",0,-6,34);rr(-104,34,208,18,4,C.steel,C.ink,3);for(let i=0;i<n;i++)at(-78+i*52,84,.62,()=>{lock(0,0,1,1);circ(0,14,17,[C.blue,C.gnd,C.yel,"#fff"][i%4],C.ink,4)})})}
const key=(x,y,s,rot=0)=>at(x,y,s,()=>{circ(-30,0,20,C.brass,C.ink,4);circ(-34,0,7,"#f5f7f7",C.ink,3);rr(-12,-6,64,12,2,C.brass,C.ink,3.5);rr(30,4,8,14,1,C.brass,C.ink,3);rr(44,4,8,10,1,C.brass,C.ink,3)},rot);
function warnL(x,y,s,L){at(x,y,s,()=>{rr(-210,-150,420,300,8,"#fff",C.ink,5);rr(-206,-146,412,70,6,"#ef8a2c");tx("⚠ WARNING",0,-108,50);L.forEach((l,i)=>{tx(l[0],-190,-40+i*58,34,{a:"left",c:C.soft});tx(l[1],190,-40+i*58,42,{a:"right"})})})}
/* rolling scaffold. o.rails, o.lock, o.planks */
function scaf(x,y,s,o={}){at(x,y,s,()=>{const c="#d9822b",r=o.rails===undefined?1:o.rails;for(const X of[-150,150]){rr(X-8,-80,16,290,2,c,C.ink,3.5);circ(X,226,20,C.ink);circ(X,226,8,C.steel)}
  poly([[-146,190],[146,-60]],null,C.ink,13,1);poly([[-146,190],[146,-60]],null,C.steel,7,1);poly([[146,190],[-146,-60]],null,C.ink,13,1);poly([[146,190],[-146,-60]],null,C.steel,7,1);
  for(let i=0;i<5;i++)rr(-206,-30+i*48,52,9,2,c,C.ink,3);rr(-210,-60,10,270,2,c,C.ink,3);
  if(r>.02)fade(r,()=>{for(const X of[-150,150])rr(X-7,-200,14,122,2,c,C.ink,3);rr(-150,-200,300,12,2,c,C.ink,3);rr(-150,-148,300,12,2,c,C.ink,3)});rr(-172,-92,344,20,2,C.wood,C.ink,3.5);if(r>.02)fade(r,()=>rr(-150,-112,300,20,1,"#c99a62",C.ink,3))})}
function lift(x,y,s){at(x,y,s,()=>{rr(-130,130,260,56,8,C.blue,C.ink,5);for(const X of[-80,80])circ(X,190,28,C.ink);for(let i=0;i<3;i++){const Y=130-i*66;poly([[-96,Y],[96,Y-66]],null,C.ink,18,1);poly([[-96,Y],[96,Y-66]],null,C.steel,11,1);poly([[96,Y],[-96,Y-66]],null,C.ink,18,1);poly([[96,Y],[-96,Y-66]],null,C.steel,11,1)}rr(-130,-88,260,20,3,C.blue,C.ink,4);for(const X of[-126,-40,40,118])rr(X,-180,9,92,1,C.blue,C.ink,3);rr(-130,-184,260,11,2,C.blue,C.ink,3);rr(-130,-138,260,9,2,C.blue,C.ink,3)})}
const noPic=(x,y,r)=>{circ(x,y,r,null,"#fff",r*.2+8);circ(x,y,r,null,C.bad,r*.17);const d=r*.7;poly([[x-d,y-d],[x+d,y+d]],null,C.bad,r*.17,1)};

VID.jha=()=>{
  fade(T.on(0,0),()=>{ceil();shade(640,146,1,0);["Set the ladder","Turn it off","Take it down","Hang the new one"].forEach((t,k)=>fade(T.a(0,.3+k*.65),()=>{const x=180+k*307;rr(x-140,360,280,150,14,"#fff",C.ink,5);circ(x,360,32,C.yel,C.ink,4);tx(k+1,x,363,42);tx(t,x,446,40)}))});
  fade(T.on(1,1),()=>{rr(130,120,1020,430,10,"#fffdf7",C.ink,5);poly([[470,120],[470,550]],null,C.ink,4,1);poly([[810,120],[810,550]],null,C.ink,4,1);poly([[130,196],[1150,196]],null,C.ink,4,1);["Step","Hazard","Fix"].forEach((t,k)=>tx(t,300+k*340,160,48,{c:C.blue}));[["Set the ladder","It slips"],["Turn it off","A shock"],["Take it down","It drops"]].forEach(([a,b],k)=>{const y=256+k*115;tx(a,300,y,42);fade(T.a(1,.5+k*.8),()=>{tx(b,640,y,48,{c:C.bad})});if(k<2)poly([[130,y+58],[1150,y+58]],null,"#c7cfd2",3,1)})});
  fade(T.on(2,2),()=>{["Get rid of it","Swap it","Block it","Make a rule","Wear gear"].forEach((t,k)=>fade(T.a(2,.2+k*.55),()=>{const w=900-k*140,y=140+k*96;poly([[640-w/2,y-42],[640+w/2,y-42],[640+w/2-70,y+44],[640-w/2+70,y+44]],["#1b7547","#4b9a55","#f2cf3a","#ef9a3a","#cf4a30"][k],C.ink,4);tx(t,640,y+2,50,{c:k===2||k===3?C.ink:"#fff"})}));fade(T.a(2,3.2),()=>{tx("Best",130,140,50,{c:C.ok});tx("Last",130,524,50,{c:C.bad})})});
  fade(T.on(3,3),()=>pair(3,{ok:0,t:"Says nothing",f:x=>chip("Be careful",x,310,400,140,{z:62})},{ok:1,t:"Says what to do",z:46,f:x=>{rr(x-240,230,480,160,16,"#fff",C.ink,5);tx("Lock out breaker 9",x,284,48);tx("and test it dead",x,340,48)}},1.5));
  fade(T.on(4),()=>{docu(640,320,620,430,"Job plan",[0,0,0],{tz:50,y0:110});["A. Reed","J. Cole","M. Ortiz"].forEach((t,k)=>fade(T.a(4,.3+k*.7),()=>{const y=330+k*68;poly([[380,y+22],[900,y+22]],null,C.ink,3,1);tx(t,400,y,46,{a:"left",c:C.blue,w:480});ok(870,y-4,.8)}))});
};
VID.grouplock=()=>{
  const src=[["Breaker",180],["Second feed",487],["Generator",794],["Battery",1100]],pic=(k,x,y,off)=>{if(k<2)brk(x,y,1.1,off?0:1,k?"30":"20");if(k===2)genny(x,y,.8,!off);if(k===3)battery(x,y,.95,{t:"48 V"})};
  fade(T.on(0,0),()=>{src.forEach(([t,x],k)=>fade(T.a(0,.2+k*.7),()=>{pic(k,x,290);tx(t,x,430,44)}))});
  fade(T.on(1,1),()=>{src.forEach(([t,x],k)=>{const p=T.a(1,.3+k*.6);pic(k,x,240,p>.5);tx(t,x,350,40);grow(p,x,460,()=>lock(x,460,1.15))})});
  fade(T.on(2,2),()=>{const n=Math.min(4,Math.floor(T.s(2)/.9));lbox(640,290,1.65,n);for(let k=0;k<4;k++){const p=T.a(2,.1+k*.12,.6);if(p<.98)fade(1-p,()=>key(300+k*220,lerp(130,300,p),1.2,.4))}tx("One person, one lock, one key",640,545,46)});
  fade(T.on(3,3),()=>{["Live","Dead","Live"].forEach((t,k)=>fade(T.a(3,.2+k*.9),()=>{const x=260+k*380;meter(x,290,1.15,k===1?"0.0":"120",{unit:"V AC"});tx(t,x,520,60,{c:k===1?C.ok:C.bad});if(k<2)arrow(x+140,300,x+230,300,{w:10})}))});
  fade(T.on(4,4),()=>{const p=T.a(4,1.2),q=T.a(4,2.8);person(170,390,1.15,{shirt:C.blue});person(1110,390,1.15,{shirt:C.gnd});tx("Going home",170,130,44);tx("Coming in",1110,130,44);at(640,320,1.7,()=>{rr(-120,-60,240,150,10,C.red,C.ink,5);rr(-96,-34,192,54,6,"#fff",C.ink,3);tx("CREW KEYS",0,-6,34);rr(-104,34,208,18,4,C.steel,C.ink,3);fade(1-q,()=>at(-60,84+q*60,.75,()=>{lock(0,0);circ(0,14,17,C.blue,C.ink,4)}));fade(p,()=>at(60,84+(1-p)*60,.75,()=>{lock(0,0);circ(0,14,17,C.gnd,C.ink,4)}))});tx(q>.5?"Old lock off":p>.5?"New lock on first":"",640,560,50)});
  fade(T.on(5),()=>{const o=T.a(5,1.4);lbox(640,340,2,0,o>.5?1:0);fade(o,()=>{key(560,200,1.4,-.3);key(720,200,1.4,.3)});tx("Everyone is out and accounted for",640,560,46)});
};
VID.arc=()=>{
  fade(T.on(0,0),()=>{minip(400,330,1.7);const p=.8+.2*Math.sin(T.t*20),q=g.createRadialGradient(400,330,10,400,330,330);q.addColorStop(0,"rgba(255,250,220,.98)");q.addColorStop(.35,"rgba(255,170,40,.85)");q.addColorStop(1,"rgba(255,90,20,0)");circ(400,330,330*p,q);spark(400,330,2.6);big("35,000°F",930,250,104,C.bad);sub("heat, light, sound and flying metal",930,350,40)});
  fade(T.on(1,1),()=>{warnL(640,320,1.45,[["Voltage","480 V"],["Flash boundary","7 ft 2 in"],["Stay back","3 ft 6 in"]]);const k=T.a(1,.8),m=T.a(1,2);fade(k*(1-m),()=>rr(350,226,580,76,10,null,C.bad,7));fade(m,()=>rr(350,310,580,76,10,null,C.bad,7))});
  fade(T.on(2,2),()=>{floorAt(540);minip(230,390,1.2);const x=230+96;[[520,"3 ft 6 in",C.yel],[880,"Flash boundary",C.red]].forEach(([X,t,c],k)=>fade(T.a(2,.3+k*.9),()=>{rr(X-9,540,18,64,0,c,C.ink,3);poly([[X,540],[X,170]],null,c===C.yel?"#a98500":C.bad,5,1);tag(t,X,140,{size:42,bg:c,c:c===C.red?"#fff":C.ink})}));person(1060,384,1.15,{});fade(T.a(2,2),()=>{arrow(990,240,892,240,{w:8});ok(1160,250,1.4)})});
  fade(T.on(3,3),()=>pair(3,{ok:0,t:"Years on the job",f:x=>big("20 years",x,310,90)},{ok:1,t:"Trained on this gear",f:x=>{person(x,320,1.25,{hatc:"#fff"});at(x+130,350,1,()=>{rr(-50,-64,100,128,8,"#fff",C.ink,4);tx("Panel\nMDP",0,-14,30);ok(0,40,.7)})}},1.4));
  fade(T.on(4),()=>{const o=T.s(4)>1.2?0:1;brk(420,300,2.4,o,"100");grow(T.a(4,1.8),420,460,()=>lock(420,470,1.5));big("Off",880,260,140,C.ok);sub("Nothing to flash, nothing to shock",880,380,44)});
};
VID.heights=()=>{
  fade(T.on(0,0),()=>{const f=[["Rail",220],["Net",640],["Harness",1060]];f.forEach(([t,x],k)=>fade(T.a(0,.2+k*.8),()=>{rr(x-150,340,300,24,2,CONC,C.ink,4);if(k===0){for(const d of[-130,0,130])rr(x+d-6,200,12,140,1,C.yel,C.ink,3.5);rr(x-136,196,272,14,2,C.yel,C.ink,3.5);rr(x-136,260,272,12,2,C.yel,C.ink,3.5);at(x,276,.6,()=>person(0,0,1,{}))}
    if(k===1){at(x,276,.6,()=>person(0,0,1,{}));g.save();g.strokeStyle="#3b6d8f";g.lineWidth=4;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(x-150+i*30,430);g.quadraticCurveTo(x-150+i*30,470,x-130+i*26,486);g.stroke()}for(let j=0;j<3;j++){g.beginPath();g.moveTo(x-150,430+j*20);g.quadraticCurveTo(x,470+j*20,x+150,430+j*20);g.stroke()}g.restore()}
    if(k===2){rr(x-12,120,24,26,3,C.steel,C.ink,3.5);wire([[x,146],[x+6,250]],C.ORG||"#ef7a1a",{w:8});at(x,276,.6,()=>{person(0,0,1,{});poly([[-26,-30],[0,20],[26,-30]],null,"#ef7a1a",9,1);poly([[-34,34],[34,34]],null,"#ef7a1a",9,1)})}tx(t,x,556,54)}))});
  fade(T.on(1,1),()=>{floorAt(550);rr(180,330,320,24,2,CONC,C.ink,4);rr(200,354,24,196,0,CONC,C.ink,4);rr(456,354,24,196,0,CONC,C.ink,4);at(340,262,.62,()=>person(0,0,1,{}));dim(560,330,560,550,"6 ft",{p:T.a(1,.4),size:52,dx:90});at(910,430,.62,()=>scaf(0,0,1,{}));dim(1060,372,1060,570,"10 ft",{p:T.a(1,1.5),size:52,dx:100});tx("Most jobs",340,150,50);tx("Scaffold",910,150,50)});
  fade(T.on(2,2),()=>{at(360,350,1,()=>scaf(0,0,1,{rails:T.a(2,2.4)}));rows(2,["Wheels locked","Braces on","Full planks","Rails up"],[.3,1,1.7,2.4],{x:700,y:170,h:110,size:58})});
  fade(T.on(3,3),()=>{pair(3,{ok:1,t:"Up the ladder",f:x=>{scaf(x+30,290,.8,{});at(x-134,290,.6,()=>person(0,0,1,{back:1,l:[-34,-60],r:[34,-40]}))}},{ok:0,t:"Up the braces",f:x=>{scaf(x,290,.8,{});at(x+10,320,.6,()=>person(0,0,1,{sad:1,l:[-60,-50],r:[60,-60]}))}},1.3)});
  fade(T.on(4),()=>{lift(420,340,1.25);noPic(420,320,210);big("Under 18",930,260,100);sub("No lifts at work",930,360,56)});
};
VID.sine=()=>{
  fade(T.on(0,0),()=>{const u=Math.sin(T.t*2.4);lamp(260,300,1.7,Math.abs(u));wire([[420,230],[1120,230],[1120,430],[420,430]],C.cu,{w:14});const k=track([[420,230],[1120,230],[1120,430],[420,430]]);for(let i=0;i<12;i++){const p=along(k,((i+.5)/12)*k.L+u*46);circ(p[0],p[1],15,C.yel,C.ink,3)}arrow(770-u*90,330,770+u*90,330,{w:16,c:C.blue})});
  fade(T.on(1,1),()=>{axis(130,310,1020);wave(130,310,1020,150,1,{p:T.a(1,.2,2),w:12});fade(T.a(1,2),()=>{dim(130,510,1150,510,"1 cycle",{size:52,p:T.a(1,2)})});fade(T.a(1,2.8),()=>tag("60 a second = 60 hertz",860,150,{size:50,bg:C.yel}))});
  fade(T.on(2,2),()=>{axis(130,330,760);wave(130,330,760,190,1,{w:12});fade(T.a(2,.5),()=>{poly([[130,196],[890,196]],null,C.ok,6,1);tx("120 V",1010,204,72,{c:C.ok})});fade(T.a(2,1.6),()=>{poly([[130,140],[890,140]],null,C.bad,6,1);tx("170 V",1010,124,72,{c:C.bad});tx("the peak",1010,60+0,1)})});
  fade(T.on(3,3),()=>{heater(300,260,1.5,1);heater(700,260,1.5,1);g.save();wave(200,450,200,50,2,{w:9});g.restore();poly([[600,450],[800,450]],null,C.blue,9,1);tx("120 V AC",300,540,46);tx("120 V steady",700,540,46);tx("=",500,270,100);meter(1060,300,1.15,"120",{unit:"V AC"})});
  fade(T.on(4),()=>{sum(4,["120","× 1.414 =","170"],[.2,1,2],220,130);[["208","294"],["277","392"],["480","679"]].forEach(([a,b],k)=>fade(T.a(4,2.6+k*.4),()=>{tx(a+" → "+b,300+k*340,440,60)}))});
};
/* mixed circuit. s: 0 plain, 1 pair squashed, 2 one resistor */
const res=(x,y,t,o={})=>{rr(x-78,y-34,156,68,10,o.c||"#fff",C.ink,5);tx(t,x,y+2,46)};
function mixed(s){const L=220,R=1060,U=190,D=480;wire([[L,335],[L,U],[R,U],[R,D],[L,D],[L,335]],C.cu,{w:9,r:12});rr(L-46,290,92,90,6,"#fff");battery(L,335,.95,{t:"12 V"});if(s<2)res(470,U,"4 Ω");
  if(s===0){rr(R-14,232,28,206,0,"#f1f4f4");wire([[R,222],[R-110,222],[R-110,448],[R,448]],C.cu,{w:9,r:8});wire([[R,222],[R+80,222],[R+80,448],[R,448]],C.cu,{w:9,r:8});rr(R-162,300,104,72,10,"#fff",C.ink,5);tx("6 Ω",R-110,338,46);rr(R+28,300,104,72,10,"#fff",C.ink,5);tx("3 Ω",R+80,338,46)}
  if(s===1)res(R,335,"2 Ω",{c:C.yel});if(s===2)res(640,U,"6 Ω",{c:C.yel})}
VID.combo=()=>{
  fade(T.on(0,0),()=>{mixed(0);fade(T.a(0,.6),()=>lab("Series",470,280,44));fade(T.a(0,1.6),()=>lab("Parallel",760,335,44))});
  fade(T.on(1,1),()=>{const n=T.s(1)>3?1:0;mixed(n);fade(1,()=>{rr(330,270,560,150,14,"#fff",C.ink,4);tx("6 × 3 = 18",610,306,46);fade(T.a(1,1.2),()=>tx("18 ÷ 9 = 2 Ω",610,374,52,{c:C.ok}))})});
  fade(T.on(2,2),()=>{mixed(T.s(2)>1.6?2:1);sum(2,["4 + 2 =","6 Ω"],[.4,1.2],345,100)});
  fade(T.on(3,3),()=>{mixed(2);sum(3,["12 ÷ 6 =","2 A"],[.4,1.2],345,100)});
  fade(T.on(4,4),()=>{mixed(1);fade(T.a(4,.3),()=>{tx("2 A × 4 Ω",470,280,44,{c:C.soft});tx("8 V",470,340,84,{c:C.blue})});fade(T.a(4,1.5),()=>{tx("2 A × 2 Ω",860,300,44,{c:C.soft});tx("4 V",860,360,84,{c:C.blue})})});
  fade(T.on(5),()=>{sum(5,["8 V","+ 4 V","= 12 V"],[.2,.9,1.7],270,140);fade(T.a(5,2.3),()=>{ok(640,440,2)})});
};
VID.kva=()=>{
  fade(T.on(0,0),()=>{xfmr(640,310,1.4,16,8);tx("480 V",300,310,90,{c:C.red});tx("240 V",980,310,90,{c:C.blue});tx("16 turns",300,400,42,{c:C.soft});tx("8 turns",980,400,42,{c:C.soft})});
  fade(T.on(1,1),()=>{xfmr(640,310,1.4,16,8);const y=310;wire([[120,y],[430,y]],C.red,{w:10,flow:60,gap:70});wire([[850,y],[1160,y]],C.blue,{w:22,flow:60,gap:35});tx("10 A",270,220,80,{c:C.red});tx("20 A",1010,220,80,{c:C.blue})});
  fade(T.on(2,2),()=>{pair(2,{t:"In",f:x=>{tx("480 V × 10 A",x,240,60);tx("4,800 VA",x,370,84,{c:C.ok})}},{t:"Out",f:x=>{tx("240 V × 20 A",x,240,60);tx("4,800 VA",x,370,84,{c:C.ok})}},1.2);fade(T.a(2,2),()=>tx("=",640,370,110))});
  fade(T.on(3,3),()=>{chip("5 kVA is 5,000 VA",640,140,520,90,{z:52,bg:C.yel});sum(3,["5,000 ÷ 480 =","10.4 A"],[.5,1.3],290,86,C.red);const A="5,000 ÷ 120 =";F(86);fade(T.a(3,2),()=>sum(3,[A,"41.7 A"],[2,2.8],440,86,C.blue))});
  fade(T.on(4),()=>{xfmr(640,310,1.2,16,4);wire([[90,310],[470,310]],C.hot,{w:12});wire([[810,310],[1190,310]],C.hot,{w:52});tx("Small wire",270,220,50);tx("Big wire",1010,220,50);tx("480 V",270,420,56,{c:C.red});tx("120 V",1010,420,56,{c:C.blue})});
};
const P3=[C.hot,C.red,C.blue];
function wyeD(x,y,s,a,b,p=1){at(x,y,s,()=>{const A=[[-150,110],[150,110],[0,-150]];A.forEach((q,i)=>{poly([[0,20],q],null,C.ink,18,1);poly([[0,20],q],null,P3[i],11,1);circ(q[0],q[1],15,P3[i],C.ink,4)});circ(0,20,15,"#fff",C.ink,5);tx("N",34,2,40);if(a)tag(a,84,-78,{size:44});if(b)fade(p,()=>{dim(-150,166,150,166,b,{size:48,c:C.bad})})})}
VID.three2=()=>{
  fade(T.on(0,0),()=>{axis(120,330,1040);P3.forEach((c,i)=>{const p=T.a(0,.2+i*.7,1.6);wave(120,330,1040,170,2,{c,ph:i/3,p,w:11})});fade(T.a(0,2.6),()=>["A","B","C"].forEach((t,i)=>{circ(400+i*240,560,24,P3[i],C.ink,3);tx(t,400+i*240,562,34,{c:"#fff"})}))});
  fade(T.on(1,1),()=>{wyeD(400,310,1.3,"120 V","208 V",T.a(1,1.2));fade(T.a(1,1.8),()=>{tx("120 × 1.732",940,250,80);tx("= 208",940,370,120,{c:C.ok})})});
  fade(T.on(2,2),()=>{[["120","208"],["277","480"]].forEach(([a,b],k)=>fade(T.a(2,.2+k*1.3),()=>{const y=220+k*220;tx(a+" V",260,y,110);arrow(420,y,820,y,{w:12});tag("× 1.732",620,y-4,{size:48,bg:C.yel});tx(b+" V",1000,y,110,{c:C.ok})}))});
  fade(T.on(3,3),()=>{tx("45,000 VA at 208 volts",640,150,56);sum(3,["208 × 1.732 =","360"],[.5,1.2],290,84,C.blue);fade(T.a(3,2),()=>sum(3,["45,000 ÷ 360 =","125 A"],[2,2.8],440,92))});
  fade(T.on(4),()=>{pair(4,{t:"Single-phase",f:x=>{heater(x,240,1.3,1);tx("48 A",x,430,110,{c:C.bad})}},{t:"Three-phase",f:x=>{heater(x,240,1.3,1);tx("28 A",x,430,110,{c:C.ok})}},1);tx("10 kW, 208 V",640,120,48)});
};
VID.svcload=()=>{
  fade(T.on(0,0),()=>{house(360,310,2);chip("?",920,310,260,220,{z:190,bg:C.yel});sub("2,000 square feet",360,545,46)});
  fade(T.on(1,1),()=>{docu(640,325,860,470,"",[]);[["Lighting: 2,000 × 3","6,000"],["Kitchen and laundry","4,500"],["Range, dryer, water heater","21,500"],["Dishwasher and disposal","2,000"],["Total","34,000"]].forEach(([a,b],k)=>fade(T.a(1,.2+k*.7),()=>{const y=140+k*88;tx(a,250,y,48,{a:"left",c:k===4?C.blue:C.ink});tx(b,1030,y,54,{a:"right",c:k===4?C.blue:C.ink});if(k===3)poly([[240,y+44],[1040,y+44]],null,C.ink,4,1)}))});
  fade(T.on(2,2),()=>{const x=140,w=1000,a=w*10/34;rr(x,170,a,130,8,C.yel,C.ink,5);rr(x+a,170,w-a,130,8,"#fff",C.ink,5);tx("10,000",x+a/2,237,56);fade(1-T.a(2,.8),()=>tx("24,000",x+a+(w-a)/2,237,56));fade(T.a(2,.8),()=>{tx("all of it",x+a/2,350,44);rr(x+a,170,(w-a)*.4,130,8,C.yel,C.ink,5);tx("9,600",x+a+(w-a)*.2,237,56);tx("40 percent",x+a+(w-a)*.2,350,44)});fade(T.a(2,2),()=>sum(2,["10,000 + 9,600 =","19,600"],[2,2.6],480,84))});
  fade(T.on(3,3),()=>{pair(3,{t:"Heat or AC, the bigger one",z:42,f:x=>{rtuBox(x,260,1.2,1);tx("5,000",x,430,80)}},{f:x=>{tx("19,600",x,220,80);tx("+ 5,000",x,310,80);poly([[x-160,356],[x+160,356]],null,C.ink,5,1);tx("24,600",x,420,96,{c:C.ok})}},1.2)});
  fade(T.on(4),()=>{sum(4,["24,600 ÷ 240 =","102.5 A"],[.2,1],180,90,C.blue);[["100","Too small",0],["125","Big enough",1]].forEach(([n,t,o],k)=>fade(T.a(4,1.8+k*.7),()=>{const x=420+k*440;chip(n+" A",x,360,280,130,{z:78});(o?ok:no)(x+140,300,1.5);tx(t,x,480,48)}))});
};
function whead(x,y,s){at(x,y,s,()=>{rr(-16,0,32,60,2,C.steel,C.ink,4);poly([[-34,4],[-34,-26],[0,-58],[46,-30],[46,4]],C.steel,C.ink,5)})}
VID.svcbuild=()=>{
  const wall=()=>{rr(760,70,520,534,0,"#e9dcc3",C.ink,4)};
  fade(T.on(0,0),()=>{wall();rr(150,120,26,484,2,"#8a6a4c",C.ink,4);rr(90,170,150,18,2,"#8a6a4c",C.ink,4);const p=T.a(0,.3,1.6);[0,1,2].forEach(i=>{g.save();g.lineWidth=7;g.strokeStyle=[C.hot,C.hot,C.silver][i];g.beginPath();g.moveTo(170+i*26,168);g.quadraticCurveTo(480,330+i*18,170+i*26+(690-i*26)*p+(1-p)*0,lerp(168,214+i*14,p));g.stroke();g.restore()});whead(900,200,1.6);pipe([[900,296],[900,604]],{w:40});fade(p,()=>{lab("Weatherhead",1080,170,42)})});
  fade(T.on(1,1),()=>{rr(560,70,720,534,0,"#e9dcc3",C.ink,4);whead(860,230,2.4);pipe([[860,374],[860,604]],{w:60});g.save();g.lineCap="round";for(const[i,c]of[[0,C.hot],[1,C.hot],[2,C.silver]]){for(const[w,k]of[[17,C.ink],[11,c]]){g.lineWidth=w;g.strokeStyle=k;g.beginPath();g.moveTo(60,150+i*16);g.bezierCurveTo(360,200,420,520+i*10,600,450+i*12);g.bezierCurveTo(700,400,700,290,778,236+i*8);g.stroke()}}g.restore();const q=(T.t*.7)%1;g.beginPath();g.moveTo(478,474+q*90);g.quadraticCurveTo(460,500+q*90,478,508+q*90);g.quadraticCurveTo(496,500+q*90,478,474+q*90);g.fillStyle=C.blue;g.fill();fade(T.a(1,.8),()=>lab("Drip loop",330,560,48))});
  fade(T.on(2,2),()=>{[["Meter",250],["Outside shutoff",640],["Panel",1030]].forEach(([t,x],k)=>fade(T.a(2,.2+k*.9),()=>{if(k){arrow(x-250,310,x-140,310,{w:10})}if(k===0){rr(x-90,200,180,220,12,"#aab5b9",C.ink,5);circ(x,290,64,"#e9f2f4",C.ink,5);tx("12345",x,280,30)}if(k===1){rr(x-90,190,180,240,10,"#aab5b9",C.ink,5);brk(x,300,.95,1,"200")}if(k===2)minip(x,310,1.05);tx(t,x,500,48)}))});
  fade(T.on(3,3),()=>{pair(3,{ok:1,t:"Service disconnect",f:x=>{rr(x-150,170,300,300,10,"#c3cbcf",C.ink,5);rr(x-100,250,200,26,3,C.silver,C.ink,3);tx("Neutral",x,218,38);rr(x-14,276,28,90,3,C.gnd,C.ink,4);circ(x,372,20,C.gnd,C.ink,4);tx("Bonded",x,430,42,{c:C.ok})}},{ok:0,t:"Any panel after it",f:x=>{rr(x-150,170,300,300,10,"#c3cbcf",C.ink,5);rr(x-100,250,200,26,3,C.silver,C.ink,3);tx("Neutral",x,218,38);tx("No bond here",x,390,42,{c:C.bad})}},1.4)});
  fade(T.on(4,4),()=>{pair(4,{t:"Copper",f:x=>{circ(x,290,84,C.hot,C.ink,4);circ(x,290,66,C.cu,C.ink,3);tx("2/0",x,450,96)}},{t:"Aluminum",f:x=>{circ(x,290,106,C.hot,C.ink,4);circ(x,290,86,C.silver,C.ink,3);tx("4/0",x,450,96)}},.9);tx("200 amps",640,130,60)});
  fade(T.on(5),()=>{const y=300;rr(140,y-90,170,180,12,"#aab5b9",C.ink,5);circ(225,y-14,50,"#e9f2f4",C.ink,4);wire([[310,y],[760,y]],C.hot,{w:24,flow:90});brk(850,y,1.4,T.s(5)>1.2?0:1,"200");wire([[960,y],[1160,y]],C.hot,{w:24});tx("Still live",530,y-100,70,{c:C.bad});fade(T.a(5,1.5),()=>tx("Off",1070,y-80,60,{c:C.ok}));sub("Only the utility can shut this off",530,y+110,42)});
};
VID.electrode=()=>{
  const earth=()=>{g.fillStyle="#b79a74";g.fillRect(0,330,W,274);g.fillStyle=C.ink;g.fillRect(0,328,W,4)},rodD=(x,y,h)=>{rr(x-8,y,16,h,2,C.cu,C.ink,3.5);poly([[x-8,y+h],[x+8,y+h],[x,y+h+16]],C.cu,C.ink,3)};
  const items=()=>{rr(420,300,330,26,0,"#e7e7e1",C.ink,3)};
  fade(T.on(0,0),()=>{earth();house(560,240,1.5);wire([[760,300],[1000,300],[1000,350]],C.cu,{w:9,p:T.a(0,.4,1)});rodD(1000,330,190);bolt(1090,430,1.4)});
  fade(T.on(1,1),()=>{const L=[["Water pipe",190],["Rebar",490],["Buried steel",790],["Rods",1090]];rr(100,180,1080,26,3,C.cu,C.ink,4);earth();L.forEach(([t,x],k)=>fade(T.a(1,.2+k*.75),()=>{wire([[x,206],[x,350]],C.cu,{w:8});if(k===0){pipe([[x-90,430],[x+110,430]],{w:36,c:"#c78a4c"});wire([[x,340],[x,420]],C.cu,{w:8})}if(k===1){rr(x-110,380,220,100,2,CONC,C.ink,4);for(const y of[410,450])poly([[x-96,y],[x+96,y]],null,"#6d4a34",11,1);wire([[x,340],[x,406]],C.cu,{w:8})}if(k===2){rr(x-34,240,14,250,0,"#7d8b91",C.ink,4);rr(x+20,240,14,250,0,"#7d8b91",C.ink,4);rr(x-20,250,40,240,0,"#93a0a6",C.ink,3)}if(k===3){rodD(x-50,340,150);rodD(x+50,340,150);wire([[x-50,350],[x+50,350]],C.cu,{w:8})}tx(t,x,556,44,{c:"#fff"})}));tx("All tied together",640,130,56)});
  fade(T.on(2,2),()=>{earth();rodD(420,320,220);rodD(860,320,220);wire([[420,326],[860,326]],C.cu,{w:9});dim(420,240,860,240,"6 ft or more",{p:T.a(2,.5),size:58})});
  fade(T.on(3,3),()=>{pair(3,{t:"To a rod",f:x=>{rodD(x-150,190,240);tx("6 copper",x+50,310,80)}},{t:"To rebar",f:x=>{rr(x-240,220,120,190,2,CONC,C.ink,4);for(const y of[270,350])poly([[x-226,y],[x-134,y]],null,"#6d4a34",12,1);tx("4 copper",x+60,310,80)}},1.3)});
  fade(T.on(4,4),()=>{pair(4,{ok:1,t:"One piece, rod clamp",f:x=>{rodD(x,230,230);wire([[x-230,180],[x-60,180],[x-14,300]],C.cu,{w:12});rr(x-34,280,68,44,8,C.brass,C.ink,4);rr(x+34,294,26,16,3,C.brass,C.ink,3)}},{ok:0,t:"Twisted splice",f:x=>{rodD(x,230,230);wire([[x-230,180],[x-130,180]],C.cu,{w:12});wire([[x-120,180],[x-50,180],[x-10,300]],C.cu,{w:12});nut(x-122,176,1.1,C.yel,1.5)}},1.4)});
  fade(T.on(5),()=>{pair(5,{ok:1,t:"Lightning",f:x=>{rodD(x,330,170);at(x,210,1,()=>bolt(0,0,3.4))}},{ok:0,t:"Tripping a breaker",f:x=>brk(x,310,1.8,1,"20")},1.4)});
};
VID.subpanel=()=>{
  const FW=[C.hot,C.red,"#fff",C.gnd];
  const inside=(x,o={})=>{rr(x-230,100,460,460,12,"#c3cbcf",C.ink,6);rr(x-170,330,28,180,3,C.silver,C.ink,4);rr(x+142,330,28,180,3,C.gnd,C.ink,4);tx("Neutral",x-156,296,38);tx("Ground",x+150,296,38);rr(x-60,150,120,340,4,"#dfe5e7",C.ink,4);for(let i=0;i<5;i++)rr(x-46,166+i*64,92,48,3,C.hot,C.ink,2);if(o.screw)circ(x-156,528,17,C.gnd,C.ink,4)};
  fade(T.on(0,0),()=>{minip(230,320,1.4);minip(1050,320,1.1);["Hot","Hot","Neutral","Ground"].forEach((t,k)=>fade(T.a(0,.2+k*.6),()=>{const y=200+k*80;wire([[348,y],[950,y]],FW[k],{w:18,p:T.a(0,.2+k*.6,.8)});tag(t,640,y,{size:38})}));tx("Main",230,540,46);tx("Subpanel",1050,540,46)});
  fade(T.on(1,1),()=>{inside(420,{});const p=T.a(1,1,1.2);const X=264+p*616,Y=528-p*48;circ(X,Y,17+p*30,C.gnd,C.ink,5);if(p>.9)poly([[X-28,Y],[X+28,Y]],null,C.ink,7,1);tx("Out",880,220,130,{c:C.ok});sub("Save it in the bag",880,330,46)});
  fade(T.on(2,2),()=>{inside(640);for(let i=0;i<4;i++)fade(T.a(2,.3+i*.3),()=>{wire([[90,360+i*40],[470,360+i*40]],"#fff",{w:12});circ(484,360+i*40,9,C.brass,C.ink,3)});for(let i=0;i<4;i++)fade(T.a(2,1.6+i*.3),()=>{wire([[1190,360+i*40],[810,360+i*40]],C.gnd,{w:12});circ(796,360+i*40,9,C.brass,C.ink,3)})});
  fade(T.on(3,3),()=>{inside(420,{screw:1});g.save();g.globalAlpha*=.5+.4*Math.sin(T.t*8);rr(190,100,460,460,12,null,C.bad,16);g.restore();person(900,360,1.3,{sad:1,l:[-150,-10]});bolt(720,300,1.8);tx("The box is part of the circuit now",900,130,42,{c:C.bad})});
  fade(T.on(4),()=>{inside(400);meter(900,270,1.2,"OL",{unit:"Ω",mode:2});leads(900,270,1.2,[258,420],[600,540],{});fade(T.a(4,1),()=>{ok(1100,200,1.6);tx("Open",900,540,60,{c:C.ok})})});
};
