/* Year 3, steps 4 to 7: fire alarm and data, new energy, special places, the code book */
function strobe(x,y,s,on){at(x,y,s,()=>{if(on&&(T.t%1)<.35)circ(0,-24,92,"rgba(255,240,170,.55)");rr(-60,-80,120,160,12,C.red,C.ink,5);rr(-34,-60,68,64,10,on&&(T.t%1)<.35?"#fff":"#dfe5e7",C.ink,4);tx("FIRE",0,42,34,{c:"#fff"})})}
function pullS(x,y,s,down){at(x,y,s,()=>{rr(-60,-80,120,160,10,C.red,C.ink,5);tx("FIRE",0,-50,34,{c:"#fff"});rr(-40,-22+(down?34:0),80,34,6,"#fff",C.ink,4);tx("PULL",0,-4+(down?34:0),26)})}
function faPanel(x,y,s,st){at(x,y,s,()=>{rr(-120,-160,240,320,12,"#b3261e",C.ink,6);rr(-90,-128,180,80,8,st==="ok"?"#bfe3c8":st==="tr"?"#ffe08a":"#ffb3a8",C.ink,4);tx(st==="ok"?"NORMAL":st==="tr"?"TROUBLE":"FIRE",0,-86,44);[["ok","#39d07a"],["tr",C.yel],["fi",C.red]].forEach(([k,c],i)=>circ(-50+i*50,0,15,k===st||(k==="ok"&&st!=="tr"&&st!=="fi")?c:"#59666b",C.ink,3.5));battery(0,96,.62,{t:"24 V"})})}
/* a jack with eight pins, and a wall plate */
function jack(x,y,s){at(x,y,s,()=>{rr(-56,-80,112,160,10,"#fff",C.ink,5);rr(-30,-26,60,52,5,C.blue,C.ink,4);poly([[-18,14],[-18,-8],[-8,-8],[-8,-16],[8,-16],[8,-8],[18,-8],[18,14]],"#17232a",null)})}
function rack(x,y,s){at(x,y,s,()=>{rr(-110,-150,220,300,8,"#2f3a3e",C.ink,6);for(let i=0;i<4;i++){rr(-92,-128+i*66,184,46,4,"#59666b",C.ink,3);for(let k=0;k<6;k++)rr(-82+k*28,-116+i*66,20,20,2,"#17232a")}})}
function chain(x1,y1,x2,y2){g.save();g.setLineDash([12,9]);poly([[x1,y1],[x2,y2]],null,C.soft,6,1);g.restore()}
function doorD(x,y,s,o={}){at(x,y,s,()=>{rr(-110,-210,220,420,4,"#77858b",C.ink,6);if(o.open){poly([[-96,-196],[40,-160],[40,170],[-96,200]],"#c19a63",C.ink,5);rr(18,0,14,40,4,C.brass,C.ink,3)}else{rr(-96,-196,192,396,2,"#c19a63",C.ink,5);rr(60,0,20,44,6,C.brass,C.ink,3)}if(o.mag){rr(-10,-214,100,26,4,"#c3cbcf",C.ink,4)}})}
function plantH(x,y,s){at(x,y,s,()=>{poly([[-200,0],[-200,-190],[-90,-250],[-90,-190],[20,-250],[20,-190],[130,-250],[130,-190],[200,-190],[200,0]],"#c9d2d5",C.ink,6);rr(-150,-130,70,60,3,"#cfe6ee",C.ink,4);rr(-40,-130,70,60,3,"#cfe6ee",C.ink,4);rr(80,-110,80,110,3,"#77858b",C.ink,4)})}
function atsD(x,y,s,p){at(x,y,s,()=>{rr(-130,-150,260,300,12,"#dfe5e7",C.ink,6);tx("ATS",0,-112,40);const ax=lerp(-70,70,p);circ(-70,-50,15,p<.1?C.yel:"#fff",C.ink,5);circ(70,-50,15,p>.9?C.yel:"#fff",C.ink,5);circ(0,80,15,C.yel,C.ink,5);poly([[0,80],[ax,p>.02&&p<.98?-34:-50]],null,C.ink,22,1);poly([[0,80],[ax,p>.02&&p<.98?-34:-50]],null,C.yel,13,1)})}
const pool3=(x,y,w,h)=>{g.fillStyle="#6fbfe0";g.fillRect(x,y,w,h);poly([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],null,C.ink,7,1);g.save();g.strokeStyle="#d8f1fb";g.lineWidth=5;g.beginPath();for(let i=0;i<=60;i++){const X=x+w*i/60,Y=y+6+Math.sin(i*.6+T.t*2)*4;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.restore()};
const drops=(x0,x1,y0,y1,n)=>{for(let i=0;i<n;i++){const u=(T.t*1.1+i*.617)%1,x=x0+((i*37)%100)/100*(x1-x0),y=lerp(y0,y1,u);poly([[x,y],[x-6,y+22]],null,"#5aa7cf",5,1)}};

VID.firealarm=()=>{
  fade(T.on(0,0),()=>{tx("Find it",330,130,64,{c:C.blue});smokeA(230,320,1.3,0);pullS(450,320,1.1,0);tx("Warn people",950,130,64,{c:C.bad});strobe(950,320,1.15,1);poly([[640,130],[640,520]],null,C.seam,5,1);sub("Smoke, heat, pull stations",330,480,42);sub("Horns and strobes",950,480,42)});
  const loop=(st,cut,smk)=>{faPanel(190,325,1.1,st);const y1=230,y2=430;wire([[322,y1],[1100,y1],[1100,y2],[322,y2]],C.red,{w:12,r:4,flow:cut?undefined:110,gap:60});smokeA(520,y1,.9,smk);smokeA(760,y1,.9,0);pullS(980,y1,.7,0);rr(1068,298,64,64,8,"#e8d3a4",C.ink,5);tx("End",1190,330,42)};
  fade(T.on(1,1),()=>loop("ok",0,0));
  fade(T.on(2,2),()=>{const c=T.s(2)>1;loop(c?"tr":"ok",c,0);if(c){rr(622,214,44,34,0,"#eef2f2");no(644,150,1.2);tx("Trouble",700,520,64,{c:"#9a6b00"})}});
  fade(T.on(3,3),()=>{const c=T.s(3)>1;loop(c?"fi":"ok",0,c);if(c){tx("Alarm",700,520,64,{c:C.bad})}});
  fade(T.on(4),()=>{loop("ok",0,0);fade(T.a(4,.6),()=>{wire([[640,236],[640,330]],C.red,{w:12});smokeA(640,350,.7,0);no(742,350,1.4);tx("The panel can't watch this",700,520,50,{c:C.bad})})});
};
VID.data=()=>{
  fade(T.on(0,0),()=>{rack(200,300,1.1);wire([[322,300],[1010,300]],C.blue,{w:14,p:T.a(0,.3,1.4)});jack(1080,300,1.1);dim(322,430,1010,430,"90 m (295 ft)",{size:60,p:T.a(0,1)})});
  fade(T.on(1,1),()=>pair(1,{ok:1,t:"J-hooks",f:x=>{for(const d of[-140,0,140]){poly([[x+d,190],[x+d,300]],null,C.steel,9,1);g.save();g.strokeStyle=C.ink;g.lineWidth=15;g.lineCap="round";g.beginPath();g.arc(x+d+24,300,24,Math.PI,.2,true);g.stroke();g.strokeStyle=C.steel;g.lineWidth=8;g.stroke();g.restore()}for(let i=0;i<3;i++)wire([[x-220,302-i*13],[x+220,302-i*13]],C.blue,{w:8})}},{ok:0,t:"Ceiling grid",f:x=>{tgrid(360,x-220,x+220,[x-200,x,x+200]);wire([[x-230,310],[x-100,340],[x,334],[x+100,340],[x+230,310]],C.blue,{w:10})}},1.3));
  fade(T.on(2,2),()=>{wire([[140,220],[1140,220]],C.blue,{w:18});tag("Data",250,160,{size:46});wire([[140,430],[1140,430]],NMY,{w:34,cap:"butt"});tag("Power",250,500,{size:46});dim(640,234,640,410,"2 in or more",{size:56,p:T.a(2,.5)})});
  fade(T.on(3,3),()=>{const tw=(y,x0,x1,a,b)=>{for(const[c,k]of[[a,0],[b,Math.PI]]){g.save();g.lineCap="round";for(const[w,cc]of[[15,C.ink],[10,c]]){g.strokeStyle=cc;g.lineWidth=w;g.beginPath();for(let i=0;i<=80;i++){const X=lerp(x0,x1,i/80),e=clamp((x1-X)/60),Y=y+Math.sin(X*.055+k)*13*e+(1-e)*(k?14:-14);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.restore()}};rr(90,240,260,150,20,C.blue,C.ink,6);[[250,ORG,"#fff"],[293,C.gnd,"#fff"],[336,"#2f6fae","#fff"],[379,BRN,"#fff"]].forEach(([y,a,b])=>tw(y,350,820,a,b));rr(820,200,150,230,8,"#dfe5e7",C.ink,6);tx("Jack",895,315,50);dim(754,480,820,480,"½ in",{size:54,dy:64,p:T.a(3,.6)})});
  fade(T.on(4),()=>{for(const[x,k]of[[330,0],[950,1]]){jack(x,260,1.2);rr(x-90,400,180,70,8,C.yel,C.ink,5);tx("2-14",x,437,52)}wire([[410,260],[870,260]],C.blue,{w:14});fade(T.a(4,1),()=>{rr(560,330,160,150,12,"#2f3a3e",C.ink,5);tx("PASS",640,405,52,{c:"#8fe0b4"})});fade(T.a(4,1.3),()=>ok(640,190,1.4))});
};
VID.fiber=()=>{
  
  fade(T.on(0,0),()=>{const k=T.t*260;rr(90,270,1000,120,60,"rgba(190,225,240,.85)",C.ink,6);const p=[];for(let i=0;i<=8;i++)p.push([100+i*122,i%2?288:372]);poly(p,null,"rgba(207,43,32,.35)",7,1);const tk=track(p,2);for(let i=0;i<3;i++){const q=along(tk,(k+i*330)%tk.L);circ(q[0],q[1],15,C.red,"#fff",4)}tx("Light bounces down the glass",590,200,58);sub("Thinner than a hair",590,470,48)});
  fade(T.on(1,1),()=>{at(330,320,1.7,()=>person(0,40,1,{}));rr(690,320,260,46,10,YLW,C.ink,5);rr(630,326,60,34,5,"#fff",C.ink,4);no(500,170,1.8);tx("Never look in",860,220,68,{c:C.bad});sub("You can't see the light",860,470,46)});
  fade(T.on(2,2),()=>pair(2,{ok:0,t:"Dirty",f:x=>{circ(x,310,150,"#e9eef0",C.ink,8);circ(x,310,52,"#fbfcfc",C.seam,4);circ(x,310,15,"#c9d3d6",C.ink,3);[[-14,-8,16],[30,22,9],[-60,40,12],[50,-60,8],[-30,-70,7]].forEach(([a,b,r])=>circ(x+a,310+b,r,"#6d5b3e"))}},{ok:1,t:"Clean",f:x=>{circ(x,310,150,"#e9eef0",C.ink,8);circ(x,310,52,"#fbfcfc",C.seam,4);circ(x,310,15,"#ffd24a",C.ink,3)}},1.3));
  fade(T.on(3,3),()=>{[["Yellow: single-mode","Miles",YLW,1040],["Aqua: multimode","Inside the building","#3fbfc4",560]].forEach(([a,b,c,w],k)=>fade(T.a(3,.2+k*1),()=>{const y=230+k*210;tx(a,120,y-62,50,{a:"left"});wire([[120,y],[120+w,y]],c,{w:30});tx(b,120+w,y+58,44,{a:"right",c:C.soft})}))});
  fade(T.on(4),()=>{const b=(x,t,v,c)=>{rr(x-110,200,220,230,16,c,C.ink,6);tx(t,x,250,40,{c:"#fff"});rr(x-84,290,168,90,8,"#cdd8c9",C.ink,4);tx(v,x,337,56)};b(250,"Light in","-10",C.blue);b(1030,"Light out","-12",C.gnd);wire([[362,315],[918,315]],YLW,{w:18,flow:260,gap:70});fade(T.a(4,1),()=>tx("Lost 2 dB",640,440,80,{c:C.ok}))});
};
VID.access=()=>{
  fade(T.on(0,0),()=>{const o=T.s(0)>1.2;doorD(380,335,1.05,{open:o,mag:1});tx("Fail safe",880,200,96,{c:C.blue});tx(o?"No power: open":"Power on: locked",880,330,66);if(o)ok(880,440,1.8)});
  fade(T.on(1,1),()=>{const o=T.s(1)>1.2;doorD(380,335,1.05,{});lock(370,250,1.1);tx("Fail secure",880,200,96,{c:C.blue});tx(o?"No power: still locked":"Power on: it can open",880,330,62)});
  fade(T.on(2,2),()=>{doorD(560,335,1.05,{open:T.s(2)>1.4});const q=T.a(2,.6,1.6);person(lerp(220,300,q),380,1.15,{r:[70,-6]});tx("Always",980,250,110,{c:C.ok});tx("a way out",980,360,76);});
  fade(T.on(3,3),()=>{[["12 V","9.6 V",C.bad],["24 V","22.8 V",C.ok]].forEach(([a,b,c],k)=>fade(T.a(3,.2+k*1.1),()=>{const y=220+k*200;chip(a,200,y,220,110,{z:64});wire([[310,y],[880,y]],C.red,{w:12,flow:k?70:140,gap:k?80:44});lock(940,y,.9);tx(b,1100,y,72,{c})}));sub("The same lock on the same long wire",640,545,42)});
  fade(T.on(4),()=>{lock(290,310,2);wire([[70,150],[470,150],[470,322],[374,322]],C.red,{w:12,flow:110});meter(860,300,1.25,"22.8",{unit:"V DC",mode:1});leads(860,300,1.25,[384,312],[384,336]);fade(T.a(4,1),()=>ok(1060,170,1.6))});
};
VID.pvstring=()=>{
  fade(T.on(0,0),()=>{for(let i=0;i<4;i++)fade(T.a(0,.2+i*.45),()=>{solar(230+i*240,290,.82);tx("41 V",230+i*240,400,48)});poly([[130,220],[130,180],[1050,180],[1050,220]],null,C.red,8,1);fade(T.a(0,2),()=>tx("= 164 V",640,505,84,{c:C.ok}))});
  fade(T.on(1,1),()=>{pair(1,{f:x=>{sunny(x,170,.8);solar(x,320,1.05);tx("38 V",x,470,80);},t:"Hot day",ty:550},{f:x=>{for(let i=0;i<9;i++){const u=(T.t*.25+i*.21)%1;circ(x-160+((i*83)%320),130+u*90,7,"#fff",C.blue,3)}solar(x,320,1.05);tx("47.6 V",x,470,80,{c:C.bad})},t:"Coldest day",ty:550},1.2)});
  fade(T.on(2,2),()=>{solar(640,200,.85);sum(2,["41 V","× 1.16","= 47.6 V"],[.2,.9,1.7],420,100)});
  fade(T.on(3,3),()=>{sum(3,["600","÷ 47.6","= 12.6"],[.2,.8,1.5],240,104,C.ink);fade(T.a(3,2.1),()=>{for(let i=0;i<12;i++)solar(150+i*89,440,.33);tx("12 panels",640,540,72,{c:C.ok})})});
  fade(T.on(4),()=>pair(4,{ok:1,t:"571 volts",f:x=>tx("12",x,320,210,{c:C.ok})},{ok:0,t:"619 volts",f:x=>tx("13",x,320,210,{c:C.bad})},1.1));
};
VID.battery=()=>{
  const bat=(x,y,s,t="13.5 kWh")=>at(x,y,s,()=>{rr(-70,-110,140,220,16,"#f4f6f6",C.ink,5);rr(-20,-86,40,8,4,"#39d07a");tx(t,0,10,30)});
  fade(T.on(0,0),()=>{rr(90,150,440,390,0,"#efe7d6",C.ink,6);poly([[70,160],[310,60+30,],[550,160]],"#7c5a48",C.ink,6);tx("Garage",310,230,50);bat(310,390,1);fade(T.a(0,.9),()=>ok(430,300,1.4));rr(700,150,490,390,0,"#e2ddcf",C.ink,6);tx("Outside wall",945,230,50);fade(T.a(0,1.4),()=>{bat(945,390,1);ok(1065,300,1.4)})});
  fade(T.on(1,1),()=>pair(1,{ok:0,t:"Bedroom",f:x=>{rr(x-200,190,400,300,0,"#dfe8ee",C.ink,6);rr(x-170,390,220,70,8,"#7a9cc0",C.ink,5);rr(x-170,360,66,40,10,"#fff",C.ink,4);bat(x+120,360,.85)}},{ok:0,t:"Its closet",f:x=>{rr(x-150,190,300,300,0,"#efe7d6",C.ink,6);poly([[x-120,230],[x+120,230]],null,C.ink,8,1);for(let i=0;i<4;i++)poly([[x-100+i*36,234],[x-112+i*36,300],[x-82+i*36,300]],[C.blue,C.red,C.gnd,"#c9742c"][i],C.ink,3);bat(x+70,400,.62)}},1.1));
  fade(T.on(2,2),()=>{g.fillStyle="#e2ddcf";g.fillRect(100,110,1080,440);poly([[100,110],[100,550],[1180,550],[1180,110]],null,C.ink,6,1);rr(190,230,170,320,3,"#8a6a4c",C.ink,5);circ(335,400,9,C.brass,C.ink,3);bat(690,420,1.15);rr(960,230,150,150,3,"#cfe6ee",C.ink,6);poly([[1035,230],[1035,380]],null,C.ink,5,1);dim(362,330,608,330,"3 ft",{size:58,p:T.a(2,.5)});dim(772,300,958,300,"3 ft",{size:58,p:T.a(2,1.2)})});
  fade(T.on(3,3),()=>{bat(200,320,1.5);tx("13,500 Wh",720,210,84);poly([[520,268],[920,268]],null,C.ink,9,1);tx("750 W",720,340,84);fade(T.a(3,1.2),()=>tx("= 18 hours",720,470,104,{c:C.ok}))});
  fade(T.on(4),()=>{bat(330,350,1.5,"");for(let i=0;i<6;i++){const u=(T.t*.5+i/6)%1;fade(.7*(1-u),()=>circ(330+Math.sin(i*2+u*4)*50,180-u*90,20+u*34,"#8d9aa0"))}fade(T.a(4,.8),()=>{phone(960,320,1.05,()=>{tx("911",0,-10,96,{c:C.bad});rr(-46,60,92,46,23,C.gnd,C.ink,4)});arrow(520,330,760,330,{w:14,c:C.bad})})});
};
VID.ats=()=>{
  const ut=(on)=>{at(180,220,1,()=>{poly([[0,120],[0,-110]],null,"#8a6a4c",16,1);poly([[-70,-80],[70,-80]],null,"#8a6a4c",12,1);for(const d of[-60,0,60])circ(d,-94,9,C.steel,C.ink,3)});tx("Utility",180,380,46);if(!on)no(270,130,1.2)};
  const S=(u,gen,p)=>{ut(u);genny(1080,230,1,gen,1);tx("Generator",1090,380,46);atsD(640,290,1.05,p);wire([[250,238],[566,238]],C.hot,{w:14,flow:u?120:undefined});wire([[955,238],[714,238]],C.hot,{w:14,flow:gen?120:undefined});wire([[640,376],[640,500]],C.hot,{w:14,flow:(p<.05&&u)||(p>.95&&gen)?120:undefined});rr(500,500,280,70,10,(p<.05&&u)||(p>.95&&gen)?C.yel:"#59666b",C.ink,5);tx("Building",640,537,44,{c:(p<.05&&u)||(p>.95&&gen)?C.ink:"#fff"})};
  fade(T.on(0,0),()=>{const a=T.s(0);S(a<.9,a>2,0);if(a>1.4)fade(T.a(0,1.4),()=>{arrow(790,330,960,330,{w:9,c:C.ok})})});
  fade(T.on(1,1),()=>{S(0,1,T.a(1,.7,.9))});
  fade(T.on(2,2),()=>{exitS(330,320,1.7,T.s(2)>1.2);clock(900,290,1.5,12,Math.min(10,T.s(2)*4)/5*5);tx("10 seconds",900,500,72,{c:C.bad})});
  fade(T.on(3,3),()=>{const a=T.s(3);S(1,a<3.2?1:0,1-T.a(3,1.8,.8));if(a<1.8)fade(T.a(3,.3),()=>tx("Wait…",420,430,56,{c:C.blue}))});
  fade(T.on(4),()=>{ut(1);genny(1080,230,1,0,1);tx("Generator",1090,380,46);atsD(640,290,1.05,.5);lock(300,470,1.3);lock(960,470,1.3);wire([[250,238],[566,238]],C.hot,{w:14});wire([[955,238],[714,238]],C.hot,{w:14});tx("Lock both",640,520,66,{c:C.bad})});
};
VID.fleet=()=>{
  const lot=(n,on,t)=>{for(let i=0;i<n;i++){const x=190+i*130;at(x,300,.62,()=>evse(0,0,1,on));at(x,440,.3,()=>car(0,0,1,[C.blue,C.red,"#5d6b71",C.gnd][i%4]));tx(t,x,220,38,{c:t==="60 A"?C.bad:C.ok})}};
  fade(T.on(0,0),()=>{lot(8,1,"60 A");fade(T.a(0,.9),()=>tx("8 × 60 = 480 A",640,545,72,{c:C.bad}))});
  fade(T.on(1,1),()=>{lot(8,1,"25 A");fade(T.a(1,.7),()=>tx("Shared: 200 A",640,545,72,{c:C.ok}))});
  fade(T.on(2,2),()=>{floorAt(520);evse(900,330,1.3,1);rr(884,434,32,90,0,"#59666b",C.ink,5);for(const x of[690,770]){rr(x-17,330,34,195,16,C.yel,C.ink,6);rr(x-17,390,34,20,0,C.ink)}car(lerp(180,400,T.a(2,.2,1.2)),452,1.1,C.red);fade(T.a(2,1.3),()=>ok(1080,220,1.6))});
  fade(T.on(3,3),()=>{floorAt(540);evse(900,330,1.2,1);rr(886,426,28,116,0,"#59666b",C.ink,5);at(440,400,1.35,()=>{circ(-6,60,56,null,C.ink,9);circ(-6,60,8,C.ink);circ(62,96,17,null,C.ink,7);poly([[-40,-40],[-40,30],[40,30],[62,90]],null,"#38454b",12,1);rr(-32,-58,56,86,16,C.blue,C.ink,4);circ(-4,-92,27,C.skin,C.ink,4);poly([[14,-36],[96,-42]],null,C.ink,22,1);poly([[14,-36],[96,-42]],null,C.blue,15,1);circ(98,-42,10,C.skin,C.ink,3);poly([[10,22],[56,30],[64,74]],null,C.ink,22,1);poly([[10,22],[56,30],[64,74]],null,"#38454b",15,1)});dim(1010,300,1010,540,"48 in or less",{size:44,dx:110,p:T.a(3,.7)})});
  fade(T.on(4),()=>{g.fillStyle="#a98a5f";g.fillRect(0,360,W,240);poly([[0,360],[W,360]],null,C.ink,6,1);for(let i=0;i<5;i++){const f=i>1?T.a(4,.8+i*.3):1;fade(f,()=>evse(220+i*210,250,.8,i<2));if(i>1)fade(1-f,()=>rr(180+i*210,190,80,120,14,null,C.seam,5))}pipe([[60,470],[1220,470]],{w:64,c:PLAS});tx("Bigger pipe now",640,550,50,{c:"#fff"})});
};
VID.pool=()=>{
  const P=(bond)=>{g.fillStyle="#cbbfa6";g.fillRect(60,300,1160,290);poly([[60,300],[1220,300]],null,C.ink,6,1);pool3(330,300,520,220);
    for(const x of[240,300])poly([[x,300],[x,200],[x+50,190]],null,C.steel,13,1);for(let i=0;i<7;i++)circ(372+i*72,546,9,"#8d5a3a",C.ink,3);rr(1000,220,130,80,12,"#38454b",C.ink,5);tx("Pump",1065,262,36,{c:"#fff"});for(const[q,w]of[[84,8],[880,11]])for(let i=0;i<w;i++)circ(q+i*30,326,7,"#8d5a3a",C.ink,2.5);
    if(bond){const p=T.a(bond,.4,2.2);wire([[270,300],[270,572],[1065,572],[1065,300]],C.cu,{w:11,p,r:20});if(p>.95){for(const[x,y]of[[270,316],[588,546],[1065,316],[850,440]])circ(x,y,13,C.yel,C.ink,4);wire([[850,440],[910,440],[910,572]],C.cu,{w:9})}}};
  fade(T.on(0,0),()=>{P(0);person(440,262,.8,{hat:0,glasses:0,shirt:"#c9742c",l:[-108,-84],r:[70,40]});g.fillStyle="rgba(111,191,224,.8)";g.fillRect(334,310,512,206);tag("3 V",170,190,{size:52});tag("0 V",660,420,{size:52});bolt(380,120,1.5)});
  fade(T.on(1,1),()=>{P(1);fade(T.a(1,2.6),()=>tx("All the same",640,160,76,{c:C.ok}))});
  fade(T.on(2,2),()=>{P(2);["Rails","Rebar","Deck","Water"].forEach((t,k)=>fade(T.a(2,.3+k*.5),()=>tag(t,[190,470,985,640][k],[240,488,350,390][k],{size:42,bg:C.yel})))});
  fade(T.on(3,3),()=>{wire([[140,300],[860,300]],C.cu,{w:44,cap:"butt"});circ(960,300,70,C.cu,C.ink,7);tx("8 gauge",500,180,84);tx("Solid copper",500,430,76,{c:C.cu});ok(1110,200,1.5)});
  fade(T.on(4),()=>{g.fillStyle="#cbbfa6";g.fillRect(60,440,1160,150);poly([[60,440],[1220,440]],null,C.ink,6,1);pool3(60,440,240,130);const x0=300,k=43;rr(x0+6*k,424,14*k,16,0,C.gnd,C.ink,4);rr(x0,424,6*k,16,0,C.bad,C.ink,4);tx("No",x0+3*k,380,60,{c:C.bad});tx("6 ft",x0+6*k,500,46);tx("20 ft",x0+20*k-24,500,46);gfciFront(x0+12*k,270,1.1);ok(x0+16*k,250,1.5)});
};
VID.hazloc=()=>{
  fade(T.on(0,0),()=>{[["Class I","Gas",x=>{rr(x-60,230,120,170,12,C.red,C.ink,5);rr(x-40,256,80,46,5,"#dfe5e7",C.ink,3.5);wire([[x+60,300],[x+96,300],[x+96,380],[x+70,410]],C.hot,{w:10})}],["Class II","Dust",x=>{for(let i=0;i<26;i++)circ(x-100+((i*61)%200),230+((i*47)%170)+Math.sin(T.t+i)*5,4+i%4,"#c39a55")}],["Class III","Fibers",x=>{for(let i=0;i<14;i++){const a=i*1.3+T.t*.2,X=x-90+((i*53)%180),Y=240+((i*41)%150);g.save();g.strokeStyle="#8d9aa0";g.lineWidth=5;g.lineCap="round";g.beginPath();g.arc(X,Y,22,a,a+1.7);g.stroke();g.restore()}}]].forEach(([a,b,f],k)=>fade(T.a(0,.2+k*.8),()=>{const x=240+k*400;f(x);tx(a,x,150,70,{c:C.blue});tx(b,x,480,64)}))});
  const box=(x,y,s,f)=>at(x,y,s,()=>{pipe([[-330,0],[-120,0]],{w:50});pipe([[120,0],[330,0]],{w:50});rr(-124,-112,248,224,30,"#77858b",C.ink,8);rr(-88,-78,176,156,20,"#e9eeed",C.ink,5);f&&f()});
  fade(T.on(1,1),()=>{box(640,320,1.35,()=>{const b=T.s(1)>1.5;for(let i=0;i<9;i++)if(!b)circ(-60+((i*37)%120),-50+((i*29)%100)+Math.sin(T.t*2+i)*6,8,"#e9b45c",C.ink,2);if(b)spark(0,0,1.7+Math.sin(T.t*20)*.1)});tx(T.s(1)>1.5?"It stays inside":"Gas gets in",640,535,64,{c:T.s(1)>1.5?C.ok:C.ink})});
  fade(T.on(2,2),()=>{rr(120,180,360,290,0,"#77858b",C.ink,7);rr(420,250,520,150,0,"#c3cbcf",C.ink,7);for(let i=0;i<9;i++)for(const y of[180+52,400])poly([[430+i*56,y+(y<300?18:0)],[458+i*56,y+(y<300?0:18)],[486+i*56,y+(y<300?18:0)]],null,C.ink,6,1);const n=6;for(let i=0;i<n;i++){const u=((T.t*.35+i/n)%1),x=lerp(300,1080,u);circ(x,222+Math.sin(u*60)*10,15,`rgb(${Math.round(lerp(235,90,u))},${Math.round(lerp(80,150,u))},${Math.round(lerp(30,200,u))})`,C.ink,3)}tx("Hot",240,325,64,{c:"#fff"});tx("Cool",1080,325,64,{c:C.blue})});
  fade(T.on(3,3),()=>{pipe([[90,320],[470,320]],{w:110});for(let i=0;i<5;i++)fade(T.a(3,.2+i*.35),()=>{poly([[482+i*66,262],[514+i*66,250],[546+i*66,262],[546+i*66,378],[514+i*66,390],[482+i*66,378]],"#c3cbcf",C.ink,6);tx(i+1,514+i*66,322,56)});fade(T.a(3,2),()=>ok(960,320,2))});
  fade(T.on(4),()=>{box(300,330,1,()=>spark(0,0,1.4));pipe([[600,330],[1190,330]],{w:50});at(740,330,1,()=>{poly([[-70,-52],[70,-52],[84,0],[70,52],[-70,52],[-84,0]],"#5d6b71",C.ink,7);rr(-18,-78,36,30,4,C.brass,C.ink,4);rr(-50,-28,100,56,6,"#e8d3a4",C.ink,4);tx("Seal",0,2,36)});dim(424,470,656,470,"18 in or less",{size:52,dy:58,p:T.a(4,.5)});fade(T.a(4,1.3),()=>ok(960,230,1.6))});
};
VID.health=()=>{
  const cut=(m,w)=>{pipe([[90,320],[1190,320]],{w:190,c:m?C.gnd:C.steel});rr(90,262,1100,116,0,"#eef2f2",C.ink,5);wire([[90,288],[1190,288]],C.hot,{w:18,cap:"butt"});wire([[90,320],[1190,320]],"#fff",{w:18,cap:"butt"});wire([[90,352],[1190,352]],w?C.gnd:"#c8d2cf",{w:18,cap:"butt"})};
  fade(T.on(0,0),()=>{rr(150,360,430,80,14,"#fff",C.ink,6);rr(150,300,110,70,20,"#dfe8ee",C.ink,5);poly([[180,440],[180,510]],null,C.ink,12,1);poly([[550,440],[550,510]],null,C.ink,12,1);circ(300,330,34,C.skin,C.ink,4);rr(330,320,220,50,24,"#7a9cc0",C.ink,4);recep(900,250,1.2);wire([[770,450],[770,400],[880,340]],C.gnd,{w:16});wire([[1030,450],[1030,400],[920,340]],C.gnd,{w:16});tx("1",770,500,64,{c:C.ok});tx("2",1030,500,64,{c:C.ok})});
  fade(T.on(1,1),()=>{const b=T.s(1)>1.8;cut(!b,b);tx(b?"The green wire inside":"The metal pipe",640,500,72,{c:C.ok});tx(b?"2":"1",640,150,100,{c:C.ok})});
  fade(T.on(2,2),()=>{recep(400,320,1.9);circ(400,320,15,C.gnd,C.ink,4);circ(400,320,40,null,C.gnd,7);arrow(640,320,460,320,{w:10,c:C.gnd});tx("Green dot",850,280,84);tx("Hospital grade",850,380,64,{c:C.ok})});
  fade(T.on(3,3),()=>{recep(300,320,1.7,{fill:"#e0483c"});genny(760,330,1.3,1);tx("Emergency power",880,520,64,{c:C.bad})});
  fade(T.on(4),()=>{floorAt(560);person(320,390,1.3,{r:[70,0]});bubble(430,150,"Can I turn off circuit 12?",{size:48,tail:-80});person(860,390,1.3,{hat:0,shirt:"#3c8f8a",glasses:0});minip(1110,300,.8);fade(T.a(4,1.4),()=>bubble(920,150,"Not until 6.",{size:48,tail:-40}))});
};
VID.nema=()=>{
  const bx=(x,y,t,c="#c3cbcf")=>{rr(x-90,y-110,180,220,10,c,C.ink,6);rr(x-70,y-88,140,176,6,"#e6ebec",C.ink,3.5);tx(t,x,y,72)};
  fade(T.on(0,0),()=>{[["1","Inside"],["3R","Rain"],["4","A hose"],["4X","Hose and rust"]].forEach(([a,b],k)=>fade(T.a(0,.2+k*.6),()=>{const x=190+k*300;bx(x,310,a);tx(b,x,490,48);if(k===1)drops(x-100,x+100,100,180,6);if(k>1)for(let i=0;i<4;i++){const u=(T.t*1.4+i/4)%1;circ(lerp(x-130,x-92,u),250+i*24,6,"#5aa7cf",C.ink,2)}}))});
  fade(T.on(1,1),()=>{drops(80,1200,80,180,14);pipe([[90,330],[1190,330]],{w:150});rr(90,280,1100,100,0,"#d7ecf5",C.ink,5);g.fillStyle="#6fbfe0";g.fillRect(93,350,1094,28);wire([[90,322],[1190,322]],C.hot,{w:28,cap:"butt"});tx("THWN-2",640,323,28,{c:"#fff"});tag("Look for the W",640,490,{size:58,bg:C.yel})});
  fade(T.on(2,2),()=>{rr(260,110,90,460,0,"#b8a48b",C.ink,6);rr(400,200,190,260,10,"#c3cbcf",C.ink,6);rr(350,230,50,20,3,C.steel,C.ink,4);rr(350,410,50,20,3,C.steel,C.ink,4);drops(362,390,140,560,5);dim(352,140,398,140,"¼ in",{size:58,dx:130,p:T.a(2,.5)});tx("Air gap",880,300,84);sub("The wall can dry",880,390,50)});
  fade(T.on(3,3),()=>pair(3,{ok:1,t:"Bottom, with a drain",z:42,f:x=>{rr(x-100,170,200,200,10,"#c3cbcf",C.ink,6);pipe([[x-40,372],[x-40,510]],{w:44});for(let i=0;i<2;i++){const u=(T.t+i/2)%1;circ(x+50,380+u*90,8,"#5aa7cf",C.ink,2.5)}circ(x+50,366,8,C.ink)}},{ok:0,t:"The top",f:x=>{rr(x-100,250,200,220,10,"#c3cbcf",C.ink,6);pipe([[x-40,100],[x-40,250]],{w:44});g.fillStyle="#6fbfe0";g.fillRect(x-94,410,188,56);for(let i=0;i<2;i++){const u=(T.t+i/2)%1;circ(x-40,262+u*140,8,"#5aa7cf",C.ink,2.5)}}},1.3));
  fade(T.on(4),()=>{pool3(60,470,1160,110);bx(400,280,"3R","#b98a5e");for(let i=0;i<14;i++)circ(330+((i*47)%150),190+((i*71)%190),6+i%5*3,"rgba(150,75,25,.75)");no(530,180,1.3);bx(880,280,"4X","#d9e2e5");ok(1010,180,1.5)});
};
VID.index=()=>{
  const book=(x,y,s,t)=>at(x,y,s,()=>{rr(-130,-170,260,340,8,"#a3231b",C.ink,6);rr(-108,-170,14,340,0,"rgba(0,0,0,.25)");tx("National",10,-80,38,{c:"#fff"});tx("Electrical",10,-38,38,{c:"#fff"});tx("Code",10,4,38,{c:"#fff"});tx("2023",10,90,54,{c:C.yel})});
  fade(T.on(0,0),()=>{book(380,325,1.3);clock(900,290,1.4,12,Math.min(5,T.s(0)*1.4));tx("60 seconds",900,500,64)});
  fade(T.on(1,1),()=>{bubble(640,160,"What size ground for a 60 amp circuit?",{size:50,tail:-200});arrow(640,250,640,310,{w:11});docu(640,440,760,240,"Index",[],{tz:44});fade(T.a(1,1),()=>{rr(290,398,700,64,4,C.yel);tx("Grounding conductors, sizing",310,432,46,{a:"left"});tx("250.122",970,432,46,{a:"right",c:C.blue})})});
  fade(T.on(2,2),()=>{[["Article","250"],["Section","250.122"],["Answer","10 gauge"]].forEach(([a,b],k)=>fade(T.a(2,.2+k*.8),()=>{const x=230+k*410;rr(x-165,220,330,220,18,k===2?C.ok:"#fff",C.ink,6);tx(a,x,276,46,{c:k===2?"#d8f2e4":C.soft});tx(b,x,366,74,{c:k===2?"#fff":C.ink});if(k)arrow(x-240,330,x-175,330,{w:10})}))});
  fade(T.on(3,3),()=>{docu(640,325,820,440,"",[]);for(let i=0;i<3;i++)rr(290,160+i*40,680-i*90,12,6,"#c7cfd2");rr(270,300,740,190,8,"#fff3bf",C.ink,5);tx("Exception:",300,350,60,{a:"left",c:C.bad});for(let i=0;i<2;i++)rr(300,406+i*38,640-i*150,12,6,"#c9b670")});
  fade(T.on(4),()=>{book(330,325,1.15);tx("+",560,320,120);docu(880,325,440,380,"New Jersey",[],{tz:60});rows(4,["Added","Deleted","Changed"],[.5,.9,1.3],{x:750,y:270,h:84,size:54});fade(T.a(4,1.9),()=>ok(1110,140,1.7))});
};
VID.wiresize=()=>{
  
  fade(T.on(0,0),()=>{clock(260,300,1.3,12,0);tx("3 hours or more",260,490,46,{c:C.soft});sum2(0,["40 × 1.25","= 50 A"],[.2,1.1],820,310,120)});
  fade(T.on(1,1),()=>{wire([[120,280],[760,280]],C.hot,{w:52,cap:"butt"});wire([[760,280],[860,280]],C.cu,{w:30,cap:"butt"});tx("8 gauge",440,400,76);fade(T.a(1,.8),()=>{tx("50 A",1030,280,104,{c:C.ok});ok(1030,400,1.5)})});
  fade(T.on(2,2),()=>{pipeEnd(360,360,150,9);for(let i=0;i<3;i++)for(let k=0;k<1;k++){const y=180-((T.t*30+i*20)%50);g.save();g.strokeStyle=C.bad;g.lineWidth=9;g.lineCap="round";g.beginPath();g.moveTo(290+i*70,y);g.bezierCurveTo(270+i*70,y-16,310+i*70,y-26,290+i*70,y-44);g.stroke();g.restore()}tx("9 wires",880,230,96);fade(T.a(2,.9),()=>tx("Keep 70%",880,370,96,{c:C.bad}))});
  fade(T.on(3,3),()=>{sum(3,["55","× 0.7","= 38.5 A"],[.2,.8,1.5],260,116,C.bad);fade(T.a(3,2.1),()=>{no(470,440,1.6);tx("Needs 50",700,442,84)})});
  fade(T.on(4,4),()=>{sum(4,["75","× 0.7","= 52.5 A"],[.2,.8,1.5],260,116);fade(T.a(4,2.1),()=>{ok(470,440,1.6);tx("6 gauge",700,442,84,{c:C.ok})})});
  fade(T.on(5),()=>{minip(180,300,.85);wire([[270,300],[1010,300]],C.hot,{w:26,flow:120});motorD(1090,300,.55,1);dim(270,420,1010,420,"How far?",{size:66,p:T.a(5,.3)})});
};
VID.commload=()=>{
  fade(T.on(0,0),()=>{g.strokeStyle=C.ink;rr(140,170,480,320,0,"#f3efe4",C.ink,8);for(let i=0;i<6;i++)troffer(230+(i%3)*150,250+Math.floor(i/3)*150,.55,1);tx("3,000 sq ft",380,540,52);sum2(0,["× 1.9","= 5,700 VA"],[.6,1.5],910,320,96)});
  fade(T.on(1,1),()=>{for(let i=0;i<40;i++)fade(T.a(1,.05+i*.03,.2),()=>recep(130+(i%8)*68,150+Math.floor(i/8)*92,.4));sum2(1,["40 × 180","= 7,200 VA"],[.6,1.5],930,320,92)});
  fade(T.on(2,2),()=>{[["Window","5,000"],["Sign","1,500"],["Roof unit","15,000"],["Water heater","4,500"]].forEach(([a,b],k)=>fade(T.a(2,.2+k*.55),()=>{const y=170+k*104;rr(260,y-42,760,84,12,"#fff",C.ink,5);tx(a,300,y+2,54,{a:"left"});tx(b+" VA",980,y+2,58,{a:"right",c:C.blue})}))});
  fade(T.on(3,3),()=>{tx("38,900 VA",640,200,110);poly([[380,274],[900,274]],null,C.ink,9,1);tx("208 × 1.732",640,350,100);fade(T.a(3,1.3),()=>tx("= 108 A",640,500,120,{c:C.ok}))});
  fade(T.on(4),()=>{tx("108 A",330,310,150);tx("<",620,310,140,{c:C.ok});brk(940,310,2.6,1,"125");fade(T.a(4,.9),()=>ok(940,470,1.7))});
};
VID.exam=()=>{
  const P=(st)=>{for(let i=0;i<25;i++){const x=150+(i%5)*92,y=140+Math.floor(i/5)*88,k=st[i];rr(x-36,y-34,72,68,10,k===2?C.ok:k===1?C.yel:"#fff",C.ink,4);tx(i+1,x,y+2,38,{c:k===2?"#fff":C.ink})}};
  const easy=[0,1,3,4,6,8,9,11,12,15,16,18,20,21,24],mid=[2,7,10,14,17,22],hard=[5,13,19,23];
  const st=(a,b,c)=>Array.from({length:25},(_,i)=>easy.includes(i)&&easy.indexOf(i)<a||mid.includes(i)&&mid.indexOf(i)<b||hard.includes(i)&&hard.indexOf(i)<c?2:a>=15&&!easy.includes(i)?1:0);
  fade(T.on(0,0),()=>{P(st(0,0,0));clock(930,270,1.5,12,0);tx("25 questions",930,460,64);tx("60 minutes",930,530,64,{c:C.blue})});
  fade(T.on(1,1),()=>{P(st(Math.floor(T.a(1,.2,2)*15.9),0,0));tx("1",930,230,150,{c:C.blue});tx("What you know",930,380,72)});
  fade(T.on(2,2),()=>{P(st(15,Math.max(1,Math.floor(T.a(2,.2,2)*6.9)),0));tx("2",930,230,150,{c:C.blue});tx("What you can",930,370,72);tx("find fast",930,440,72)});
  fade(T.on(3,3),()=>{P(st(15,6,Math.floor(T.a(3,.2,2)*4.9)));tx("3",930,230,150,{c:C.blue});tx("The hard ones",930,380,72)});
  fade(T.on(4),()=>pair(4,{ok:1,t:"Your best guess",f:x=>{["A","B","C","D"].forEach((t,k)=>{circ(x-120+k*80,320,34,k===2?C.ink:"#fff",C.ink,5);tx(t,x-120+k*80,322,42,{c:k===2?"#fff":C.ink})})}},{ok:0,t:"Blank",f:x=>{["A","B","C","D"].forEach((t,k)=>{circ(x-120+k*80,320,34,"#fff",C.ink,5);tx(t,x-120+k*80,322,42)})}},1));
};
