/* labels, bathrooms, kitchens, outside, doorbells, finishing, surges, old houses, lifting */
const tubD=(x,y,w=360,h=120)=>{rr(x,y,w,h,34,"#fff",C.ink,6);rr(x-10,y-10,w+20,24,10,"#eef2f3",C.ink,5)};
const vanD=(x,y,w=230)=>{rr(x,y,w,140,4,C.wood,C.ink,5);poly([[x+w/2,y+20],[x+w/2,y+134]],null,C.wood2,4,1);rr(x-14,y-22,w+28,26,8,"#fff",C.ink,5);poly([[x+w/2-12,y-24],[x+w/2-12,y-60],[x+w/2+22,y-60],[x+w/2+22,y-46]],null,C.steel,11,1)};
const zone=(x,y,w,h,c)=>{g.save();g.globalAlpha*=.24;rr(x,y,w,h,8,c);g.restore();g.save();g.setLineDash([16,12]);rr(x,y,w,h,8,null,c,5);g.restore()};
const cntr=(x,y,w,h=150)=>{rr(x+8,y+22,w-16,h,3,C.wood,C.ink,5);const n=Math.max(1,Math.round(w/150));for(let i=1;i<n;i++)poly([[x+w*i/n,y+26],[x+w*i/n,y+h+18]],null,C.wood2,4,1);rr(x,y,w,24,5,"#59666b",C.ink,5)};
const hangL=(x,y0,y,on=1)=>{poly([[x,y0],[x,y]],null,C.ink,7,1);poly([[x-22,y],[x+22,y],[x+58,y+48],[x-58,y+48]],"#3f6d52",C.ink,5);circ(x,y+54,17,on?"#ffe06a":"#eef1f1",C.ink,4)};
const coverU=(x,y,s,cord)=>at(x,y,s,()=>{rr(-92,-120,184,240,10,"#9aa7ac",C.ink,6);rr(-58,-88,116,176,8,C.door,C.ink,4);recep(0,0,.92);rr(-80,-108,160,216,26,"rgba(190,222,236,.55)",C.ink,6);rr(-58,-96,18,150,9,"rgba(255,255,255,.55)");if(cord){rr(-24,10,48,54,10,"#ef7a1a",C.ink,4);wire([[0,62],[0,150],[70,230]],"#ef7a1a",{w:16,r:50})}});
const thermoD=(x,y,s,t="70°")=>at(x,y,s,()=>{rr(-130,-100,260,200,34,"#fff",C.ink,6);rr(-96,-70,192,96,14,"#22343b",C.ink,3);tx(t,0,-20,84,{c:"#fff"});for(const d of[-46,46])poly([[d-15,d<0?64:46],[d,d<0?46:64],[d+15,d<0?64:46]],null,C.soft,6,1)});
const chimeD=(x,y,s,on)=>at(x,y,s,()=>{const j=on?Math.sin(T.t*40)*2:0;rr(-80,-110,160,220,14,"#fffaf0",C.ink,6);rr(-46+j,-84,28,150,4,C.brass,C.ink,4);rr(18-j,-84,28,170,4,C.brass,C.ink,4);if(on)for(const d of[-1,1])for(let i=0;i<2;i++){const u=(T.t*1.5+i*.5)%1;g.save();g.globalAlpha*=1-u;g.strokeStyle=C.blue;g.lineWidth=7;g.beginPath();g.arc(d*80,0,24+u*44,d>0?-.7:Math.PI-.7,d>0?.7:Math.PI+.7);g.stroke();g.restore()}});
const spdD=(x,y,s,on=1)=>at(x,y,s,()=>{rr(-80,-60,160,120,12,"#38454b",C.ink,5);tx("SURGE",0,-24,36,{c:"#fff"});circ(0,24,17,on?"#39d07a":"#1d2629","#fff",4)});
const slingD=(x,y,s,o={})=>at(x,y,s,()=>{const c="#7d4bb0";for(const e of[-1,1]){g.save();g.lineWidth=40;g.strokeStyle=C.ink;g.beginPath();g.ellipse(0,e*140,30,46,0,0,7);g.stroke();g.lineWidth=29;g.strokeStyle=c;g.stroke();g.restore()}rr(-34,-108,68,216,4,c,C.ink,5);poly([[-12,-104],[-12,104]],null,"rgba(255,255,255,.4)",4,1);poly([[12,-104],[12,104]],null,"rgba(255,255,255,.4)",4,1);if(o.cut)poly([[38,-4],[2,8],[38,22]],"#eef1f1",C.ink,4);if(o.tag)rr(-26,-50,86,70,4,C.blue,C.ink,4),tx("2,000",18,-26,26,{c:"#fff"}),tx("lb",18,2,24,{c:"#fff"})});
const crateD=(x,y,w,h,t)=>{rr(x-w/2,y,w,h,5,"#aab5b9",C.ink,6);rr(x-w/2+16,y+16,w-32,h-32,4,"#c9d2d5",C.ink,3);if(t)tx(t,x,y+h/2+2,52)};
const hookD=(x,y,y0=72)=>{poly([[x,y0],[x,y-40]],null,C.ink,11,1);poly([[x,y0],[x,y-40]],null,C.steel,5,1);rr(x-24,y-58,48,34,8,C.yel,C.ink,5);g.save();g.lineCap="round";for(const[w,c]of[[20,C.ink],[11,C.steel]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(x,y,20,-Math.PI/2,Math.PI*.8);g.stroke()}g.restore()};
VID.listed=()=>{
  fade(T.on(0,0),()=>["UL","ETL","CSA"].forEach((t,k)=>grow(T.a(0,.2+k*.55),250+k*390,330,()=>{circ(250+k*390,330,135,"#fff",C.ink,11);tx(t,250+k*390,335,112)})));
  fade(T.on(1,1),()=>{recep(300,325,2);arrow(450,325,610,325,{w:11,p:T.a(1,.4)});docu(860,325,420,400,"Lab test",["Heat","Shock","Wear"],{tz:54,z:54,y0:150,dy:88});[0,1,2].forEach(k=>grow(T.a(1,1+k*.5),1010,275+k*88,()=>ok(1010,275+k*88,1.2)))});
  fade(T.on(2,2),()=>{brk(330,320,2.5,1,"20");["Volts","Amps","Wire size"].forEach((t,k)=>fade(T.a(2,.3+k*.7),()=>lab(t,900,190+k*135,66)))});
  fade(T.on(3,3),()=>["Dry","Damp","Wet"].forEach((t,k)=>fade(T.a(3,.1+k*.7),()=>{const x=240+k*400;rr(x-165,120,330,330,16,k===0?"#fff6dd":"#dfeaf0",C.ink,6);if(k<2)poly([[x-165,180],[x-165,136],[x+165,136],[x+165,180]],k?"#7c5a48":"#cdb89a",C.ink,5);lamp(x,300,1.1,1);if(k)drops(k===1?x+95:x-150,x+150,k===1?200:140,430,k===1?5:16);tx(t,x,515,70)})));
  fade(T.on(4),()=>{docu(350,325,380,440,"Instructions",[0,0,0,0,0,0],{tz:48,y0:120,dy:54});tx("=",645,325,150,{c:C.ok});fade(T.a(4,.8),()=>{rr(780,120,330,410,10,"#8f1f19",C.ink,7);rr(780,120,44,410,8,"#6d1511",C.ink,5);rr(1096,132,18,386,2,"#fff",C.ink,3);tx("CODE",965,290,92,{c:"#fff"})})});
};
VID.bath=()=>{
  const S=()=>{floorAt(560);vanD(190,420)};
  fade(T.on(0,0),()=>{S();rr(230,130,160,210,10,"#cfe6ee",C.ink,6);zone(434,110,330,440,C.ok);recep(600,330,1.05);dim(434,165,764,165,"3 ft or less",{size:56,p:T.a(0,.5)});ok(980,320,2.6)});
  fade(T.on(1,1),()=>{S();recep(480,290,.9);tubD(840,440);poly([[1210,560],[1210,170],[1130,170],[1130,196]],null,C.steel,13,1);zone(620,110,600,450,C.bad);dim(620,250,830,250,"3 ft",{size:62,p:T.a(1,.4)});ok(480,160,1.4)});
  fade(T.on(2,2),()=>{gfciFront(330,325,1.75,{lit:1});tx("+",600,325,130,{c:C.soft});brk(890,300,2.4,1,"20");tx("20 amps, just for here",890,440,54)});
  fade(T.on(3,3),()=>{floorAt(560);tubD(460,450);zone(250,120,780,320,C.bad);hangL(560,76,190);at(800,200,.62,()=>fanBig(0,0,1,5));no(560,370,1.4);no(800,370,1.4);dim(1100,440,1100,120,"8 ft",{size:62,p:T.a(3,.8)})});
  fade(T.on(4),()=>{brk(180,320,1.5,1,"20");wire([[300,320],[400,320],[400,190],[500,190]],NMY,{w:16,p:T.a(4,.1)});wire([[300,320],[400,320],[400,450],[500,450]],NMY,{w:16,p:T.a(4,.1)});for(const y of[190,450]){rr(500,y-95,240,190,8,"#fff",C.ink,5);gfciFront(620,y,.72,{lit:1})}fade(T.a(4,1.1),()=>{recep(900,190,.85);ok(1060,190,1.8)});fade(T.a(4,1.9),()=>{lamp(900,440,.95,1);no(1060,450,1.8)})});
};
VID.kitchen=()=>{
  const K=()=>{floorAt(570);cntr(150,396,980)};
  fade(T.on(0,0),()=>{K();[400,880].forEach((x,k)=>fade(T.a(0,.2+k*.8),()=>{brk(x,130,1.35,1,"20");wire([[x,172],[x,234]],NMY,{w:16});recep(x,305,.82)}))});
  fade(T.on(1,1),()=>pair(1,{ok:0,t:"Counter circuit",mx:230,f:x=>{brk(x-90,150,1,1,"20");wire([[x-90,182],[x-90,300],[x-60,300]],NMY,{w:14});wire([[x-90,240],[x+110,240],[x+110,290]],NMY,{w:14});recep(x-90,350,.85);lamp(x+110,345,.9,1)}},{ok:1,t:"A circuit of its own",mx:190,f:x=>{brk(x,150,1,1,"15");wire([[x,182],[x,280]],NMY,{w:14});lamp(x,340,1,1)}},1.4));
  fade(T.on(2,2),()=>{K();[395,885].forEach(x=>recep(x,300,.85));dim(150,170,395,170,"2 ft",{size:58,p:T.a(2,.3)});dim(395,170,885,170,"4 ft",{size:58,p:T.a(2,1)});dim(885,170,1130,170,"2 ft",{size:58,p:T.a(2,1.7)})});
  fade(T.on(3,3),()=>pair(3,{ok:1,t:"On top",mx:180,f:x=>{cntr(x-210,350,420,130);rr(x-42,214,84,138,8,"#59666b",C.ink,5);recep(x,278,.6)}},{ok:0,t:"On the side",mx:180,f:x=>{cntr(x-210,350,420,130);recep(x-110,440,.6);wire([[x-110,424],[x-20,470],[x+30,420],[x+30,340]],"#2f3a3e",{w:9,r:40});rr(x-20,240,120,104,14,"#c3cbcf",C.ink,5);rr(x-6,226,92,18,6,"#59666b",C.ink,4)}},1.3));
  fade(T.on(4),()=>["Counter","Fridge","Range","Sink"].forEach((t,k)=>fade(T.a(4,.1+k*.45),()=>{const x=185+k*303;gfciFront(x,280,1.3,{lit:1});tx(t,x,490,58)})));
};
VID.outside=()=>{
  fade(T.on(0,0),()=>{g.fillStyle="#b9cfa4";g.fillRect(60,80,1160,500);rr(330,210,620,230,4,"#f6f1e4",C.ink,8);tx("House",640,325,72);[["Back",210,150],["Front",440,506]].forEach(([t,y,ty],k)=>fade(T.a(0,.3+k*.8),()=>{symR(840,y+(k?26:-26),1.35,0,C.bad);lab(t,560,ty,60)}))});
  fade(T.on(1,1),()=>{gfciFront(350,325,1.85,{lit:1});fade(T.a(1,.3),()=>{lab("WR",820,210,110);tx("Weather resistant",820,350,62)});fade(T.a(1,1.4),()=>{tx("and GFCI",820,450,62,{c:C.ok})})});
  fade(T.on(2,2),()=>{drops(120,560,90,560,22);drops(720,1160,90,560,22);coverU(640,280,1.35,1);ok(940,190,2)});
  fade(T.on(3,3),()=>{rr(60,80,1160,500,0,"#e3d9c6",C.ink,5);for(let y=140;y<580;y+=62)poly([[62,y],[1218,y]],null,"#cbbfa6",4,1);wire([[494,452],[494,166],[786,166],[786,452]],"#fff",{w:26,r:20,p:T.a(3,.3,1.6)});rr(510,180,260,280,10,"#9aa7ac",C.ink,6);recep(640,320,1.1);fade(T.a(3,2),()=>{for(let i=0;i<3;i++){const u=(T.t*.6+i/3)%1;circ(590+i*50,472+u*84,9,"#5aa7d6",C.ink,2.5)}lab("Open",960,480,62);arrow(880,480,790,480,{w:9})})});
  fade(T.on(4),()=>{rr(440,130,400,390,14,"#9aa7ac",C.ink,7);rr(480,170,320,310,8,"#c9d2d5",C.ink,4);[[420,210,0],[420,430,0],[860,320,1]].forEach(([x,y],k)=>{const p=T.a(4,.4+k*.6,.5),d=k===2?1:-1,X=x+d*lerp(170,0,p);rr(x-(d<0?0:30),y-34,30,68,2,"#3a4448",C.ink,4);rr(X-20,y-30,40,60,4,C.steel,C.ink,5);rr(X+(d<0?-34:14),y-40,20,80,4,C.steel,C.ink,5)});fade(T.a(4,2),()=>ok(640,325,3))});
};
VID.bell=()=>{
  const loop=on=>{const f=on?120:undefined;rr(110,230,190,190,10,"#77858b",C.ink,6);tx("16 V",205,325,64,{c:"#fff"});wire([[300,270],[560,270]],C.red,{w:12,flow:f});wire([[720,270],[960,270]],C.red,{w:12,flow:f});wire([[1040,430],[1040,500],[240,500],[240,420]],C.blue,{w:12,flow:f});rr(560,190,160,160,18,"#fff",C.ink,6);circ(640,270,on?40:46,on?C.yel:"#eef1f1",C.ink,6);chimeD(1040,320,1.05,on)};
  fade(T.on(0,0),()=>{wire([[120,310],[470,310]],C.hot,{w:18,flow:130});xfmr(640,310,1.05,10,2);wire([[810,310],[1160,310]],C.red,{w:12});tag("120 V",260,210,{size:72,bg:"#fff"});tag("16 V",1010,210,{size:72,bg:C.yel})});
  fade(T.on(1,1),()=>{const on=T.s(1)>1.1&&T.s(1)<3.4;loop(on);if(on)finger(640,300)});
  fade(T.on(2,2),()=>{thermoD(390,320,1.7);fade(T.a(2,.4),()=>big("24 V",930,320,170,C.blue))});
  fade(T.on(3,3),()=>[["R","Power",C.red],["W","Heat","#fff"],["Y","Cooling",NMY],["G","Fan",C.gnd],["C","Common",C.blue]].forEach(([l,t,c],k)=>fade(T.a(3,.1+k*.55),()=>{const x=160+k*240;wire([[x,90],[x,230]],c,{w:22});rr(x-70,230,140,140,14,"#fff",C.ink,6);tx(l,x,303,104);tx(t,x,450,54)})));
  fade(T.on(4),()=>pair(4,{ok:0,t:"Same box",f:x=>{pbox(x,320,1.7);wire([[x-20,90],[x-20,300]],NMY,{w:24});wire([[x+28,90],[x+28,300]],C.red,{w:9})}},{ok:1,t:"Apart",f:x=>{pbox(x-90,320,1.25);wire([[x-90,90],[x-90,300]],NMY,{w:24});rr(x+50,280,90,90,8,"#fff",C.ink,5);wire([[x+95,90],[x+95,290]],C.red,{w:9})},mx:225},1.3));
};
VID.trimout=()=>{
  const wall=()=>rr(60,80,1160,510,0,"#e9e2d0",C.ink,5);
  const plateR=(x,y,s,rot=0)=>at(x,y,s,()=>{rr(-78,-120,156,240,14,"#fff",C.ink,5);recep(0,0,.98)},rot);
  fade(T.on(0,0),()=>pair(0,{ok:1,t:"Folded",f:x=>{rr(x-130,140,260,350,10,PLAS,C.ink,6);rr(x-108,162,216,306,6,"#1f4e7c",C.ink,3);[C.gnd,"#fff",C.hot].forEach((c,i)=>{const y=210+i*84;wire([[x-80,y],[x+80,y],[x+80,y+36],[x-80,y+36]],c,{w:17,r:18})})}},{ok:0,t:"Jammed",f:x=>{rr(x-130,140,260,350,10,PLAS,C.ink,6);rr(x-108,162,216,306,6,"#1f4e7c",C.ink,3);[C.gnd,"#fff",C.hot,"#fff",C.hot].forEach((c,i)=>wire([[x-90+i*22,180],[x+84-i*30,260+i*24],[x-84+i*18,330+i*12],[x+70-i*20,450]],c,{w:17,r:40}))}},1.3));
  fade(T.on(1,1),()=>{wall();const r=lerp(.13,0,T.a(1,.7,.9));plateR(640,370,1.35,r);level(640,150,1,r*170);fade(T.a(1,1.8),()=>ok(960,370,2.2))});
  fade(T.on(2,2),()=>{wall();const p=T.a(2,1.3,1);poly([[486,170],[770,150],[800,500],[500,520]],"#4a4238",C.ink,5);if(p>0){g.save();g.globalAlpha*=p;poly([[486,170],[770,150],[800,500],[500,520]],"#fbfaf5",C.seam,4);g.restore()}rr(540,200,200,270,8,PLAS,C.ink,5);rr(560,220,160,230,4,"#1f4e7c",C.ink,3);if(p<.5)fade(T.a(2,.2),()=>{lab("Gap",1000,250,66);arrow(920,260,800,300,{w:9})});else fade(p,()=>{lab("Filled",1000,250,66,good)})});
  fade(T.on(3,3),()=>{wall();plateR(380,325,1.55);meter(900,290,1.3,"120",{unit:"V~",mode:0});leads(900,290,1.3,[405,240,150],[355,238,250])});
  fade(T.on(4),()=>{const o=T.s(4)>1.2;gfciFront(300,325,1.7,{press:T.s(4)>.8&&T.s(4)<1.6,out:o,lit:o?0:1});if(T.s(4)>.6&&T.s(4)<1.7)finger(300,300);wire([[420,325],[740,325]],NMY,{w:20,flow:o?undefined:130});recep(830,325,1.3);wire([[834,378],[900,440],[1050,440],[1050,416]],C.hot,{w:10,r:40});lamp(1050,300,1.35,o?0:1);fade(T.a(4,1.6),()=>tx("Off",940,535,76,{c:C.ok}))});
};
VID.surge=()=>{
  const spike=(x0,x1,y,h,col,p=1)=>{const N=240,pts=[];for(let i=0;i<=N*p;i++){const u=i/N,x=lerp(x0,x1,u),q=Math.exp(-Math.pow((u-.52)/.012,2));pts.push([x,y-Math.sin(u*Math.PI*8)*70-q*h])}if(pts.length>1)poly(pts,null,col,11,1)};
  const pole=()=>{rr(170,120,26,480,3,C.wood2,C.ink,4);rr(90,150,190,18,3,C.wood2,C.ink,4)};
  fade(T.on(0,0),()=>{axis(100,400,1080);spike(100,1180,400,230,C.blue,T.a(0,.1,2));fade(T.a(0,1.6),()=>{tx("Surge",890,190,80,{c:C.bad});arrow(790,190,700,190,{w:9,c:C.bad})})});
  fade(T.on(1,1),()=>{ground(570,"#9fb28a");pole();wire([[190,160],[600,230],[900,220]],C.hot,{w:10,r:160});house(1010,410,1.7);const u=clamp((T.s(1)-.9)/1.5);if(T.s(1)>.4)bolt(110,215,2.2);if(u>0&&u<1){const p=along(track([[190,160],[600,230],[900,220]],160),u*730);spark(p[0],p[1],1.4)}if(u>=1)spark(930,250,1.9)});
  fade(T.on(2,2),()=>{const u=(T.s(2)*.55)%1;wire([[90,200],[1190,200]],C.hot,{w:16});spdD(640,330,1.5);wire([[640,200],[640,240]],C.hot,{w:14});wire([[640,420],[640,540]],C.gnd,{w:16});for(const[w,y]of[[150,540],[96,562],[44,584]])poly([[640-w/2,y],[640+w/2,y]],null,C.ink,9,1);rr(1010,250,190,130,8,"#22343b",C.ink,6);wire([[1105,200],[1105,250]],C.hot,{w:10});ok(1105,315,1.3);const k=track([[90,200],[640,200],[640,540]],20);const p=along(k,u*k.L);spark(p[0],p[1],1.6);tx("To ground",880,520,56,{c:C.gnd})});
  fade(T.on(3,3),()=>pair(3,{ok:1,t:"Short and straight",f:x=>{rr(x-150,110,300,140,8,"#aab5b9",C.ink,6);tx("Panel",x,180,54);wire([[x-24,250],[x-24,360]],C.hot,{w:13});wire([[x+24,250],[x+24,360]],"#fff",{w:13});spdD(x,410,1)}},{ok:0,t:"Long and coiled",f:x=>{rr(x-150,110,300,140,8,"#aab5b9",C.ink,6);tx("Panel",x,180,54);for(let i=0;i<3;i++)circ(x+118,330,56-i*17,null,C.ink,15),circ(x+118,330,56-i*17,null,i%2?"#fff":"#4a565b",9);wire([[x-10,250],[x-10,300],[x+70,300]],C.hot,{w:13});wire([[x+76,370],[x+10,370],[x-40,390]],C.hot,{w:13});spdD(x-60,430,1)}},1.3));
  fade(T.on(4),()=>{const on=T.s(4)<1.1;spdD(400,320,2.7,on?1:0);fade(T.a(4,1.3),()=>{arrow(660,320,790,320,{w:11});spdD(990,320,1.7,1);tx("New one",990,490,66,{c:C.ok})})});
};
VID.oldhouse=()=>{
  const knob=(x,y)=>{rr(x-17,y-26,34,52,8,"#fbfaf5",C.ink,5);poly([[x-17,y],[x+17,y]],null,C.ink,4,1)};
  const kt=()=>{for(const x of[230,640,1050])stud(x-30,90,60,480);for(const y of[220,430]){wire([[70,y],[1210,y]],"#3a332c",{w:17,cap:"butt"});[230,640,1050].forEach(x=>knob(x,y))}};
  fade(T.on(0,0),()=>{kt();fade(T.a(0,.4),()=>lab("Hot",435,160,58));fade(T.a(0,1),()=>lab("Neutral",435,372,58));fade(T.a(0,1.7),()=>lab("No ground",845,325,62,bad))});
  fade(T.on(1,1),()=>{const f=(x,ins)=>{rr(x-230,130,34,350,2,C.wood,C.ink,4);rr(x+196,130,34,350,2,C.wood,C.ink,4);if(ins){g.save();g.beginPath();g.rect(x-196,150,392,310);g.clip();for(let i=0;i<30;i++)circ(x-190+(i%6)*76+(i%12>5?36:0),170+Math.floor(i/6)*68,58,i%2?"#f3b6c4":"#efa6b7");g.restore()}for(const y of[230,380]){wire([[x-230,y],[x+230,y]],"#3a332c",{w:15,cap:"butt"});knob(x-213,y);knob(x+213,y)}if(ins)bolt(x,305,1.6,C.bad)};pair(1,{ok:1,t:"Open air",mx:0,my:110,f:x=>f(x,0)},{ok:0,t:"Buried",mx:0,my:110,f:x=>f(x,1)},1.3)});
  fade(T.on(2,2),()=>{const q=.5+.5*Math.sin(T.t*6);g.save();g.shadowColor=`rgba(230,60,20,${.5+q*.5})`;g.shadowBlur=60;circ(420,325,130,C.brass,C.ink,8);g.restore();g.save();g.lineWidth=52;g.strokeStyle=C.ink;g.beginPath();g.arc(420,325,146,Math.PI*.6,Math.PI*2.05);g.stroke();g.lineWidth=40;g.strokeStyle="#dfe6e8";g.stroke();g.restore();rr(320,309,200,32,4,"#7a5b16",C.ink,4);tx("Aluminum",870,220,82);sub("1965 to the mid-1970s",870,320,54);tx("Hot screw",870,430,66,{c:C.bad})});
  fade(T.on(3,3),()=>{gfciFront(360,325,1.85,{lit:1});const p=T.a(3,.7,.6);fade(p,()=>at(lerp(1000,840,p),325,1,()=>{rr(-230,-90,460,180,10,"#fff",C.ink,6);tx("NO EQUIPMENT",0,-32,60);tx("GROUND",0,36,60)}));fade(T.a(3,1.6),()=>ok(840,490,1.8))});
  fade(T.on(4),()=>{recep(430,320,2.3,{screws:1});wire([[312,404],[250,404],[250,496],[332,502]],C.cu,{w:20,r:26,p:T.a(4,.3,1)});fade(T.a(4,1.3),()=>{no(170,452,2);tx("Never",900,260,120,{c:C.bad});sub("The metal could be live",900,390,54)})});
};
VID.rig=()=>{
  fade(T.on(0,0),()=>{floorAt(530);crateD(480,190,520,340);rr(560,240,140,90,4,"#fff",C.ink,4);tx("1,000 lb",630,287,38);fade(T.a(0,.6),()=>{circ(630,286,96,null,C.bad,10);lab("1,000 lb",990,290,92)})});
  fade(T.on(1,1),()=>pair(1,{ok:1,t:"Tag you can read",f:x=>slingD(x,310,1,{tag:1})},{ok:0,t:"No tag, and a cut",f:x=>slingD(x,310,1,{cut:1})},1.3));
  const L=(i,a,t,c)=>{const y=400,w=230;crateD(640,y,520,130,"1,000 lb");for(const d of[-1,1]){const top=a?[640,y-w*Math.tan(a)]:[640+d*w,130];poly([[640+d*w,y],top],null,C.ink,24,1);poly([[640+d*w,y],top],null,"#7d4bb0",14,1);circ(640+d*w,y,13,C.steel,C.ink,5);fade(T.a(i,.7),()=>lab(t,640+d*(a?400:390),a?260:260,72,c?bad:{}))}if(!a){rr(360,110,560,28,4,C.yel,C.ink,5);hookD(640,112)}else hookD(640,y-w*Math.tan(a)-14)};
  fade(T.on(2,2),()=>L(2,0,"500 lb"));
  fade(T.on(3,3),()=>{L(3,Math.PI/6,"1,000 lb",1);fade(T.a(3,.3),()=>{g.save();g.strokeStyle=C.blue;g.lineWidth=7;g.beginPath();g.arc(410,400,96,-Math.PI/6,0);g.stroke();g.restore();tx("30°",560,366,52,{c:C.blue})})});
  fade(T.on(4),()=>{floorAt(540);const u=T.a(4,.4,1)*44,y=400-u;crateD(560,y,480,140,"1,000 lb");for(const d of[-1,1]){poly([[560+d*200,y],[560,y-210]],null,C.ink,22,1);poly([[560+d*200,y],[560,y-210]],null,"#7d4bb0",13,1)}hookD(560,y-222);person(1080,390,.95,{r:[60,-60]});fade(T.a(4,1.6),()=>{no(560,520,1.2);lab("Stop and check",1000,170,56)})});
};
