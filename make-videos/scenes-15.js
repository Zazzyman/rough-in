/* Year 3, steps 8 to 10: troubleshooting, running a job, getting into the trade */
const calD=(x,y,w,h,f,R=3)=>{rr(x-w/2,y-h/2,w,h,12,"#fff",C.ink,6);rr(x-w/2,y-h/2,w,62,12,C.bad,C.ink,6);const cw=w/5,ch=(h-62)/R;["Mon","Tue","Wed","Thu","Fri"].forEach((d,i)=>tx(d,x-w/2+cw*(i+.5),y-h/2+33,36,{c:"#fff"}));for(let i=1;i<5;i++)poly([[x-w/2+cw*i,y-h/2+62],[x-w/2+cw*i,y+h/2]],null,C.seam,3,1);for(let i=1;i<R;i++)poly([[x-w/2,y-h/2+62+ch*i],[x+w/2,y-h/2+62+ch*i]],null,C.seam,3,1);const c=(d,k)=>[x-w/2+cw*(d+.5),y-h/2+62+ch*(k+.5),cw,ch];f&&f(c)};
const photoD=(x,y,w,h,f)=>{rr(x-w/2,y-h/2,w,h,6,"#fff",C.ink,5);rr(x-w/2+14,y-h/2+14,w-28,h-28,2,"#dfe8ee",C.ink,3);g.save();g.beginPath();g.rect(x-w/2+14,y-h/2+14,w-28,h-28);g.clip();f&&f();g.restore()};
const folderD=(x,y,s,t)=>at(x,y,s,()=>{poly([[-190,-130],[-60,-130],[-30,-96],[190,-96],[190,140],[-190,140]],"#d9a441",C.ink,6);rr(-150,-116,300,120,4,"#fffdf7",C.ink,4);rr(-190,-60,380,200,8,"#efc05c",C.ink,6);if(t)tx(t,0,44,56)});
const heatP=(x,y,s,h)=>at(x,y,s,()=>{for(let i=0;i<3;i++){const X=-170+i*170,H=h===i;rr(X-56,-130,112,130,8,H?"#f3a63a":"#3b4d9b",C.ink,5);circ(X,-24,34,H?"#fff3c4":"#5d63b8",C.ink,4);const q=g.createLinearGradient(0,0,0,220);q.addColorStop(0,H?"#ffd86b":"#4a57a8");q.addColorStop(.35,H?"#c9476a":"#3b4d9b");q.addColorStop(1,"#2c3577");rr(X-20,6,40,210,0,q,C.ink,4)}});

VID.lostphase=()=>{
  fade(T.on(0,0),()=>{const j=Math.sin(T.t*60)*3;motorD(340+j,330,1.45,0);tx("Hmmmmm",930,220,110,{c:C.bad});fade(T.a(0,1.2),()=>{brk(930,400,1.8,0,"35")})});
  const pr=(i,show)=>{const y=[190,320,450];y.forEach((q,k)=>{wire([[90,q],[620,q]],P3[k],{w:20});tag(String(k+1),150,q,{size:46})});[["1 to 2","481",1],["2 to 3","212",0],["1 to 3","268",0]].forEach(([a,b,k],n)=>fade(show?1:T.a(i,.2+n*.8),()=>{const Y=190+n*130;tx(a,820,Y,60);tx(b+" V",1040,Y,72,{c:k?C.ok:C.bad});}))};
  fade(T.on(1,1),()=>pr(1,0));
  fade(T.on(2,2),()=>{pr(2,1);fade(T.a(2,.8),()=>{rr(70,406,570,88,20,null,C.bad,9);tx("Lost",450,545,60,{c:C.bad});ok(1170,190,1.1)})});
  fade(T.on(3,3),()=>{wire([[90,220],[400,220]],C.blue,{w:18});wire([[720,220],[1190,220]],C.blue,{w:18});fuseD(560,220,1.1,{t:"35 A"});meter(560,428,.82,"480",{unit:"V AC"});poly([[410,232],[410,430],[484,430]],null,C.hot,8,1);poly([[710,232],[710,430],[636,430]],null,C.red,8,1);circ(410,226,9,"#fff",C.ink,3);circ(710,226,9,"#fff",C.ink,3);tx("Blown",980,430,104,{c:C.bad})});
  fade(T.on(4),()=>{fuseD(330,300,1.3,{t:"35 A",c:"#cbbf9f"});no(330,440,1.6);arrow(560,300,700,300,{w:14});circ(920,280,120,"rgba(190,225,240,.6)",C.ink,12);poly([[1005,368],[1100,470]],null,C.ink,34,1);tx("Why?",920,284,90,{c:C.blue})});
};
VID.controlfault=()=>{
  const R=(o={})=>{railsV(110,330);poly([[120,220],[1160,220]],null,C.ink,7,1);const parts=[["Stop",385],["Overload",615],["Start",845],["Coil",1060]];parts.forEach(([t,x],i)=>{if(i===3){circ(x,220,38,"#fff",C.ink,6);tx("M",x,222,40)}else{rr(x-34,204,68,32,0,"#eef2f2");const op=o.bad===i;poly([[x-34,220],[x+34,op?186:220]],null,op?C.bad:C.ink,10,1);circ(x-34,220,9,"#fff",C.ink,4);circ(x+34,220,9,"#fff",C.ink,4)}tx(t,x,140,42)})};
  fade(T.on(0,0),()=>{push(330,310,2,C.gnd,"START",T.t%1.4<.5);motorD(860,320,1.3,0);tx("?",1130,180,130,{c:C.bad})});
  const walk=(i)=>{const k=i===2?Math.min(2,Math.floor(T.s(2)/.9)):0,v=["24","24","0"][k],px=[270,500,700][k];meter(860,450,.62,v,{unit:"V"});poly([[892,520],[892,560],[1200,560],[1200,220],[1164,220]],null,C.ink,11,1);poly([[892,520],[892,560],[1200,560],[1200,220],[1164,220]],null,"#59666b",5,1);poly([[828,480],[px,480],[px,232]],null,C.ink,11,1);poly([[828,480],[px,480],[px,232]],null,C.red,6,1);circ(px,226,11,C.red,C.ink,4);circ(1162,220,11,"#59666b",C.ink,4)};
  fade(T.on(1,1),()=>{R();poly([[892,520],[892,560],[1200,560],[1200,220],[1164,220]],null,C.ink,11,1);poly([[892,520],[892,560],[1200,560],[1200,220],[1164,220]],null,"#59666b",5,1);meter(860,450,.62,"",{unit:"V"});circ(1162,220,11,"#59666b",C.ink,4);circ(1162,220,34,null,C.ok,7);tx("Stays here",1010,370,54,{c:C.ok})});
  fade(T.on(2,2),()=>{R({bad:1});walk(2)});
  fade(T.on(3,3),()=>{R({bad:1});[["24",270,C.ok],["24",500,C.ok],["0",710,C.bad]].forEach(([t,x,c],k)=>fade(T.a(3,.1+k*.5),()=>{arrow(x,330,x,240,{w:8,c});tx(t,x,385,90,{c})}));fade(T.a(3,1.7),()=>{rr(545,105,142,150,14,null,C.bad,9);tx("The overload is open",640,510,64,{c:C.bad})})});
  fade(T.on(4),()=>{chip("Reset it",330,320,360,150,{z:70,bg:C.ok,c:"#fff"});arrow(540,320,680,320,{w:14});chip("Why did it trip?",920,320,420,150,{z:62,bg:C.yel})});
};
VID.thermal=()=>{
  const cam=(x,y,s,f)=>at(x,y,s,()=>{rr(-230,-170,460,340,26,"#2f3a3e",C.ink,7);rr(-200,-140,400,280,8,"#1b2350",C.ink,4);g.save();g.beginPath();g.rect(-198,-138,396,276);g.clip();f&&f();g.restore()});
  fade(T.on(0,0),()=>{cam(360,325,1.15,()=>heatP(0,-10,.85,1));tx("At least",900,200,54,{c:C.soft});tx("40%",900,310,160,{c:C.blue});tx("of full load",900,430,54,{c:C.soft})});
  fade(T.on(1,1),()=>{cam(640,325,1.45,()=>heatP(0,-10,.85,1));fade(T.a(1,.8),()=>circ(640,275,90,null,"#fff",9))});
  fade(T.on(2,2),()=>{[["38°C",240,"#4a57a8"],["61°C",640,"#e0752e"],["39°C",1040,"#4a57a8"]].forEach(([t,x,c],k)=>fade(T.a(2,k===1?.6:.1),()=>{rr(x-140,200,280,170,18,c,C.ink,6);tx(t,x,290,96,{c:"#fff"})}));fade(T.a(2,1.4),()=>tx("22 hotter: fix it now",640,480,80,{c:C.bad}))});
  const lug=(x,all)=>{rr(x-70,130,140,110,8,all?"#f3a63a":"#ffd86b",C.ink,6);circ(x,186,28,"#fff3c4",C.ink,4);const q=g.createLinearGradient(0,240,0,510);if(all){q.addColorStop(0,"#f3a63a");q.addColorStop(1,"#e88a34")}else{q.addColorStop(0,"#f3a63a");q.addColorStop(.3,"#a5426f");q.addColorStop(1,"#2c3577")}rr(x-30,240,60,260,0,q,C.ink,5)};
  fade(T.on(3,3),()=>pair(3,{t:"Loose",f:x=>lug(x,0)},{t:"Too much load",f:x=>lug(x,1)},1.4));
  fade(T.on(4),()=>{rr(150,200,380,260,10,"#dfe5e7",C.ink,6);poly([[180,430],[300,230]],null,"#fff",26,1);poly([[260,430],[360,260]],null,"#fff",14,1);tx("26°C ?",340,520,64,{c:C.bad});arrow(590,320,700,320,{w:13});rr(760,200,380,260,10,"#dfe5e7",C.ink,6);poly([[790,430],[910,230]],null,"#fff",26,1);rr(880,290,140,90,4,C.hot,C.ink,4);tx("Tape",950,336,42,{c:"#fff"});fade(T.a(4,1.1),()=>tx("58°C",950,520,64,{c:C.ok}))});
};
VID.report=()=>{
  fade(T.on(0,0),()=>{docu(330,325,380,440,"Service report",[0,0,0,0,0,0,0],{tz:46});arrow(550,325,720,325,{w:13});person(900,360,1.35,{});tx("?",1060,170,110,{c:C.soft});fade(T.a(0,1.2),()=>ok(1060,170,1.8))});
  const row=(i,k,a,b,c)=>fade(T.a(i,.2+k*.9),()=>{rr(180,140+k*150,920,124,16,"#fff",C.ink,5);tx(a,220,204+k*150,48,{a:"left",c:C.soft});tx(b,1060,204+k*150,62,{a:"right",c:c||C.ink})});
  fade(T.on(1,1),()=>{chip("“The pump keeps stopping.”",640,280,860,150,{z:70});sub("The customer's own words",640,420,54)});
  fade(T.on(2,2),()=>{[["Before","97 V",C.bad],["After","118 V",C.ok]].forEach(([a,b,c],k)=>fade(T.a(2,.2+k*1),()=>{const x=360+k*560;rr(x-210,180,420,290,20,"#fff",C.ink,6);tx(a,x,240,58,{c:C.soft});tx(b,x,365,120,{c})}))});
  fade(T.on(3,3),()=>{row(3,0,"Pump wire","Fixed",C.ok);row(3,1,"Old panel cover","Within 30 days",C.bad);row(3,2,"Labels","Next visit")});
  fade(T.on(4),()=>{docu(640,325,780,440,"",[]);tx("Told the owner about the panel.",300,190,50,{a:"left"});tx("They said not today.",300,270,50,{a:"left"});poly([[300,440],[700,440]],null,C.ink,4,1);tx("J. Rivera",330,408,56,{a:"left",c:C.blue,w:480});sub("Signed, June 4",860,430,44);fade(T.a(4,1.2),()=>ok(1000,150,1.6))});
};
VID.permitnj=()=>{
  fade(T.on(0,0),()=>{house(330,360,1.7);rr(660,170,440,300,14,"#fff",C.ink,7);rr(660,170,440,84,14,C.blue,C.ink,7);tx("Permit",880,214,60,{c:"#fff"});for(let i=0;i<3;i++)rr(700,300+i*46,330-i*60,12,6,"#c7cfd2")});
  fade(T.on(1,1),()=>{fade(T.a(1,.1),()=>{folderD(340,330,1.15,"F100");sub("The folder",340,545,46)});fade(T.a(1,1),()=>{docu(920,315,380,400,"",[0,0,0,0,0],{y0:170});tx("F120",920,190,96,{c:C.blue});sub("Electrical",920,545,46)})});
  fade(T.on(2,2),()=>{calD(420,330,640,420,c=>{const n=Math.floor(T.a(2,.2,1.8)*20.9);for(let i=0;i<n;i++){const[x,y]=c(i%5,Math.floor(i/5));poly([[x-26,y-24],[x+26,y+24]],null,C.blue,8,1);poly([[x+26,y-24],[x-26,y+24]],null,C.blue,8,1)}},4);tx("20",980,260,190,{c:C.blue});tx("business days",980,410,60)});
  fade(T.on(3,3),()=>{phone(230,320,1.1,()=>{tx("Ask",0,-40,56);tx("24 h",0,30,72,{c:C.blue});tx("ahead",0,96,48)});rr(480,150,700,360,0,"#f3efe4",C.ink,6);for(let i=0;i<5;i++)stud(500+i*158,152,30,356);swBox(690,340,"",.9);wire([[690,150],[690,290]],NMY,{w:16});fade(T.a(3,1),()=>{rr(860,250,270,150,10,C.yel,C.ink,6);tx("Leave it open",995,328,44)})});
  fade(T.on(4),()=>{rr(290,110,700,430,8,"#fffdf7",C.ink,8);rr(314,134,652,382,4,null,C.gnd,6);tx("Certificate",640,230,100);sub("of Approval",640,320,60);circ(640,430,56,C.ok,C.ink,6);poly([[614,430],[634,452],[670,408]],null,"#fff",13,1)});
};
VID.bid=()=>{
  fade(T.on(0,0),()=>{plan2(420,325,560,420,()=>{poly([[420,115],[420,320],[700,320]],null,C.ink,6,1);const P=[[190,180],[330,170],[190,400],[330,480],[480,180],[620,250],[520,400],[640,470],[360,330]],n=Math.floor(T.a(0,.2,2.2)*9.9);P.forEach(([x,y],i)=>{symR(x,y,1);if(i<n)poly([[x-26,y+22],[x-6,y+40],[x+30,y-30]],null,C.ok,9,1)});tx(n,980,280,240,{c:C.ok})});sub("receptacles",980,440,56)});
  const line=(k,a,b,p,c)=>fade(p,()=>{const y=[170,270,370,470][k];tx(a,250,y,58,{a:"left"});tx(b,1030,y,66,{a:"right",c:c||C.ink})});
  fade(T.on(1,1),()=>{line(0,"Parts","$2,000",T.a(1,.2));line(1,"30 hours × $60","$1,800",T.a(1,1.1))});
  fade(T.on(2,2),()=>{line(0,"Parts","$2,000",1);line(1,"30 hours × $60","$1,800",1);line(2,"Overhead, 20%","$760",T.a(2,.3),C.blue);at(1140,376,.32,()=>car(0,0,1,C.blue))});
  fade(T.on(3,3),()=>{line(0,"Parts and labor","$3,800",1);line(1,"Overhead, 20%","$760",1,C.blue);line(2,"Profit, 10%","$456",T.a(3,.3),C.gnd);fade(T.a(3,1.2),()=>{poly([[250,420],[1030,420]],null,C.ink,7,1);tx("Price",250,500,76,{a:"left"});tx("$5,016",1030,500,104,{a:"right",c:C.ok})})});
  fade(T.on(4),()=>{[["Included",["Wiring","Devices","Permit fee"],ok],["Not included",["Painting","Patching walls"],no]].forEach(([t,L,m],k)=>fade(T.a(4,.1+k*.9),()=>{const x=350+k*580;rr(x-250,120,500,410,18,"#fff",C.ink,6);tx(t,x,180,62,{c:k?C.bad:C.ok});L.forEach((l,i)=>{m(x-180,270+i*90,1);tx(l,x-130,272+i*90,54,{a:"left"})})}))});
};
VID.schedule=()=>{
  const days=(f)=>{["Mon","Tue","Wed","Thu","Fri"].forEach((d,i)=>{const x=170+i*235;rr(x-108,120,216,430,12,"#fff",C.ink,5);tx(d,x,158,48,{c:C.soft})});f((i,k,t,c,w)=>{const x=170+i*235,y=220+k*105;rr(x-94,y-38,188,84,6,c,C.ink,4);tx(t,x,y+5,40,{c:w?"#fff":C.ink})})};
  fade(T.on(0,0),()=>days(n=>{n(4,0,"Drywall",C.bad,1);[[3,"Fix"],[2,"Inspection"],[1,"Pull wire"],[0,"Boxes"]].forEach(([i,t],k)=>fade(T.a(0,.6+k*.55),()=>n(i,0,t,C.yel)));fade(T.a(0,.4),()=>arrow(1090,440,200,440,{w:14,c:C.blue,p:T.a(0,.5,2.2)}))}));
  fade(T.on(1,1),()=>days(n=>{n(4,0,"Drywall",C.bad,1);n(0,0,"Boxes",C.yel);n(1,0,"Pull wire",C.yel);n(3,0,"Fix",C.yel);const p=pop(T.a(1,.3));at(640,220,1+.35*Math.sin(p*Math.PI),()=>{rr(-94,-38,188,84,6,C.ok,C.ink,4);tx("Inspection",0,5,40,{c:"#fff"})})}));
  fade(T.on(2,2),()=>{minip(330,320,1.5);tx("Takes months",880,250,90,{c:C.bad});fade(T.a(2,1),()=>tx("Order it today",880,390,90,{c:C.ok}))});
  fade(T.on(3,3),()=>{for(let i=0;i<16;i++){const u=(T.t*1.2+i*.617)%1;poly([[90+((i*37)%100)*4.2,120+u*300],[84+((i*37)%100)*4.2,146+u*300]],null,"#5aa7cf",5,1)}chip("Trench",310,480,340,110,{z:58});no(500,430,1.2);arrow(560,480,700,480,{w:12});fade(T.a(3,.9),()=>{chip("Make up panels",950,480,420,110,{z:54,bg:C.ok,c:"#fff"});minip(950,260,1.05)})});
  fade(T.on(4),()=>{clock(300,310,1.5,3,20);rows(4,["What's done","What's next","What's missing"],[.2,.9,1.6],{x:620,y:200,h:125,size:68})});
};
VID.closeout=()=>{
  fade(T.on(0,0),()=>{floorAt(560);rr(500,150,520,400,0,"#f3efe4",C.ink,6);at(760,330,1,()=>recep(0,0,1.25),.16);person(330,390,1.3,{r:[74,-20]});fade(T.a(0,1),()=>{circ(760,330,140,null,C.bad,9);tx("Crooked",760,520,54,{c:C.bad})})});
  fade(T.on(1,1),()=>{[["Switch",x=>toggle(x,280,1.3)],["Receptacle",x=>recep(x,280,1.2)],["GFCI",x=>gfciFront(x,280,1)],["Light",x=>lamp(x,270,1.4,1)]].forEach(([t,f],k)=>fade(T.a(1,.1+k*.55),()=>{const x=190+k*300;f(x);tx(t,x,430,52);fade(T.a(1,.4+k*.55),()=>ok(x,510,1.2))}))});
  fade(T.on(2,2),()=>{[["Where","Kitchen, by the sink"],["What","Straighten the plate"],["Who","Sam"],["When","Friday"]].forEach(([a,b],k)=>fade(T.a(2,.1+k*.6),()=>{const y=150+k*114;rr(150,y-46,250,92,12,C.blue,C.ink,5);tx(a,275,y+2,54,{c:"#fff"});rr(420,y-46,710,92,12,"#fff",C.ink,5);tx(b,460,y+2,54,{a:"left"})}))});
  fade(T.on(3,3),()=>pair(3,{ok:0,t:"",f:x=>{rr(x-190,220,380,190,12,"#fff",C.ink,6);tx("7",x-130,315,70,{c:C.soft});tx("Lights",x+30,315,72)}},{ok:1,t:"",f:x=>{rr(x-250,220,500,190,12,"#fff",C.ink,6);tx("7",x-190,315,70,{c:C.soft});tx("Hall lights,",x+30,280,62);tx("2nd floor",x+30,350,62)}},1.2));
  fade(T.on(4),()=>{folderD(350,325,1.3,"The job");rows(4,["Drawings","Manuals","Test results","Certificate"],[.3,.8,1.3,1.8],{x:760,y:170,h:104,size:62})});
};
VID.portfolio=()=>{
  fade(T.on(0,0),()=>pair(0,{t:"Talk",f:x=>{person(x,335,.95,{});bubble(x+30,150,"I can bend pipe.",{size:50,tail:-50})}},{ok:1,mx:220,my:150,t:"Proof",f:x=>photoD(x,330,380,300,()=>{pipe([[x-170,420],[x-60,420],[x+50,270],[x+170,270]],{w:34,r:40})})},1.3));
  fade(T.on(1,1),()=>{docu(640,328,430,470,"",[]);photoD(640,230,370,230,()=>{minip(640,230,.72)});tx("Panel, spring project",640,386,44);for(let i=0;i<3;i++)rr(462,430+i*38,350-i*60,12,6,"#c7cfd2")});
  fade(T.on(2,2),()=>{rows(2,["What it was","What I did","What I used","What I learned"],[.1,.7,1.3,1.9],{x:430,y:160,h:110,size:68,n:1})});
  fade(T.on(3,3),()=>pair(3,{ok:0,t:"A face",f:x=>photoD(x,325,360,300,()=>person(x,400,1.4,{}))},{ok:0,t:"An address",f:x=>photoD(x,325,360,300,()=>{house(x,370,1.15);rr(x+60,390,100,50,4,"#fff",C.ink,4);tx("214",x+110,417,38)})},1.1));
  fade(T.on(4),()=>{for(let i=0;i<10;i++)at(330+i*7,340-i*7,1,()=>rr(-130,-170,260,340,6,i===9?"#fffdf7":"#eceee9",C.ink,4));tx("10",910,270,220,{c:C.ok});tx("pages",910,430,80)});
};
VID.apply=()=>{
  fade(T.on(0,0),()=>{[["Work",x=>person(x,330,1,{r:[70,-20]})],["Pay",x=>{rr(x-130,230,260,150,8,"#dcefe2",C.ink,6);circ(x,305,48,"#fff",C.ok,7);tx("$",x,308,70,{c:C.ok})}],["Class",x=>{rr(x-130,190,260,210,8,"#24453b",C.ink,7);tx("V = I × R",x,295,56,{c:"#fff"})}]].forEach(([t,f],k)=>fade(T.a(0,.1+k*.7),()=>{const x=240+k*400;f(x);tx(t,x,550,62);if(k)tx("+",x-200,310,110,{c:C.soft})}))});
  fade(T.on(1,1),()=>{["Program 1","Program 2","Program 3"].forEach((t,k)=>fade(T.a(1,.1+k*.6),()=>{const x=240+k*400;rr(x-160,170,320,310,16,"#fff",C.ink,6);rr(x-160,170,320,80,16,[C.blue,C.gnd,"#c9742c"][k],C.ink,6);tx(t,x,213,50,{c:"#fff"});sub("Apply by",x,310,44);tx(["Jan 15","Mar 1","Any time"][k],x,396,72)}))});
  fade(T.on(2,2),()=>{folderD(330,330,1.2,"My papers");rows(2,["Diploma or transcript","ID","Driver's license"],[.2,.9,1.5],{x:680,y:210,h:115,size:60})});
  fade(T.on(3,3),()=>{chip("3x + 5 = 20",370,260,460,150,{z:80});fade(T.a(3,1),()=>tx("x = 5",370,430,96,{c:C.ok}));docu(930,325,400,420,"Read this",[0,0,0,0,0,0],{tz:48,dy:48,y0:100})});
  fade(T.on(4),()=>{floorAt(560);person(260,390,1.25,{hat:0,glasses:0,shirt:"#5d6b71"});rr(370,430,200,20,4,C.wood,C.ink,4);rr(390,450,16,110,0,C.wood2,C.ink,3);rr(534,450,16,110,0,C.wood2,C.ink,3);person(680,390,1.25,{hat:0,glasses:0});docu(1020,310,280,390,"The list",[],{tz:46});for(let i=0;i<5;i++){if(i===2)rr(896,212+i*52,248,48,6,C.yel);tx(i+1,920,236+i*52,38);rr(956,230+i*52,150-i*12,12,6,i===2?C.ink:"#c7cfd2")}});
};
VID.license=()=>{
  const card=(x,y,s,t,c)=>at(x,y,s,()=>{rr(-190,-115,380,230,18,"#fff",C.ink,6);rr(-190,-115,380,64,18,c,C.ink,6);tx("New Jersey",0,-82,38,{c:"#fff"});circ(-120,22,40,"#dfe8ee",C.ink,4);circ(-120,12,15,C.skin,C.ink,3);tx(t,50,20,44)});
  fade(T.on(0,0),()=>{card(640,310,1.7,"Apprentice\nClass A",C.blue)});
  fade(T.on(1,1),()=>{const p=T.a(1,.2,1.8);[["Work",8000],["Class",576]].forEach(([t,n],k)=>{const x=360+k*560;tx(Math.round(n*p).toLocaleString("en-US"),x,270,150,{c:k?C.blue:C.ok});tx("hours of "+t.toLowerCase(),x,400,58)})});
  fade(T.on(2,2),()=>{poly([[130,360],[1150,360]],null,C.ink,14,1);[["Start",0,C.blue],["Journeyman",4,C.gnd],["Exam",5,C.bad]].forEach(([t,u,c],k)=>fade(T.a(2,.1+k*.7),()=>{const x=160+u*190;circ(x,360,30,c,C.ink,6);tx(t,x,280,56)}));for(let i=1;i<=5;i++){tx("Year "+i,65+i*190,430,42,{c:C.soft})}});
  fade(T.on(3,3),()=>pair(3,{ok:1,mx:230,t:"Contractor",f:x=>{docu(x,320,330,330,"Permit",[0,0,0,0],{tz:52,y0:110});circ(x+90,430,42,C.brass,C.ink,5)}},{ok:0,mx:230,t:"Journeyman",f:x=>docu(x,320,330,330,"Permit",[0,0,0,0],{tz:52,y0:110})},1.2));
  fade(T.on(4),()=>{docu(640,325,860,440,"My hours",[],{tz:52});["Date","Work","Hours","Signed"].forEach((t,i)=>tx(t,310+i*220,210,42,{c:C.soft}));[["Mon","Pipe","8"],["Tue","Wire","8"],["Wed","Panels","8"]].forEach((r,k)=>fade(T.a(4,.2+k*.6),()=>{const y=290+k*86;r.forEach((t,i)=>tx(t,310+i*220,y,54));poly([[930,y+4],[950,y-16],[966,y+12],[990,y-10],[1010,y+6]],null,C.blue,6,1)}))});
};
VID.money=()=>{
  fade(T.on(0,0),()=>sum(0,["$20","× 40","= $800"],[.2,.8,1.5],320,130,C.ink));
  fade(T.on(1,1),()=>{const p=T.a(1,.5,1.1);rr(140,230,1000,150,14,"#e3b9b4",C.ink,7);rr(140,230,lerp(1000,800,p),150,14,C.ok,C.ink,7);tx("You keep $640",540,308,80,{c:"#fff"});fade(T.a(1,1.5),()=>tx("Taxes",1042,308,54,{c:C.bad}));fade(T.a(1,.1),()=>dim(140,180,1140,180,"$800",{size:54,c:C.ink}));sub("About. It depends on you.",640,460,48)});
  fade(T.on(2,2),()=>{[["First 40","$20",C.ink],["After 40","$30",C.ok]].forEach(([a,b,c],k)=>fade(T.a(2,.1+k*1),()=>{const x=360+k*560;rr(x-210,170,420,300,20,"#fff",C.ink,6);tx(a,x,235,60,{c:C.soft});tx(b,x,360,150,{c})}))});
  fade(T.on(3,3),()=>{const J=[["Must-haves",.62,C.blue],["Tools",.13,"#c9742c"],["Savings",.13,C.ok],["Fun",.12,C.yel]];J.forEach(([t,h,c],k)=>fade(T.a(3,.1+k*.55),()=>{const x=230+k*275,H=360*h+30;rr(x-95,470-H,190,H,10,c,C.ink,6);tx(t,x,525,52)}))});
  fade(T.on(4),()=>pair(4,{ok:1,t:"A pay stub",f:x=>{rr(x-190,190,380,270,8,"#fffdf7",C.ink,6);[["Hours","40"],["Gross","$800"],["Net","$640"]].forEach(([a,b],k)=>{tx(a,x-150,240+k*82,48,{a:"left",c:C.soft});tx(b,x+150,240+k*82,54,{a:"right"})})}},{ok:0,t:"Cash, no stub",f:x=>{for(let i=0;i<3;i++)at(x-10+i*12,340-i*14,1,()=>{rr(-150,-75,300,150,8,"#cfe3d4",C.ink,5);circ(0,0,42,"#fff",C.ok,6);tx("$",0,2,60,{c:C.ok})},-.06+i*.05)}},1.2));
};
VID.teach=()=>{
  const two=(o={},b={})=>{floorAt(560);person(400,390,1.3,{hatc:"#fff",shirt:"#c9742c",...o});person(860,390,1.3,b)};
  fade(T.on(0,0),()=>{two();bubble(510,150,"We're making a splice,\nso it never comes loose.",{size:44,tail:-110})});
  fade(T.on(1,1),()=>{[["1","Once, at full speed"],["2","Again, slowly"]].forEach(([n,t],k)=>fade(T.a(1,.1+k*1),()=>{const y=220+k*200;circ(270,y,64,C.yel,C.ink,6);tx(n,270,y+3,84);tx(t,390,y+2,82,{a:"left"})}))});
  fade(T.on(2,2),()=>{two({l:[-34,52],r:[34,52]},{l:[-30,-6],r:[30,-6]});nut(860,366,1.1,C.yel);wire([[848,424],[854,384]],C.hot,{w:9});wire([[872,424],[866,384]],"#fff",{w:9});rr(362,440,28,34,5,"#a85c22",C.ink,3);rr(410,440,28,34,5,"#a85c22",C.ink,3);tx("Hands in pockets",400,170,54,{c:C.ok});tx("They do it",860,170,54,{c:C.ok})});
  fade(T.on(3,3),()=>{fade(T.a(3,.1),()=>{ok(230,230,2);tx("“Your strip length is perfect.”",330,232,66,{a:"left"})});fade(T.a(3,1.2),()=>{circ(230,420,52,C.yel,C.ink,5);tx("1",230,423,66);tx("“Twist it two more turns.”",330,422,66,{a:"left"})})});
  fade(T.on(4),()=>{[["Say it",x=>bubble(x,290,"…",{size:90,tail:-30})],["Draw it",x=>{rr(x-100,210,200,160,8,"#fff",C.ink,5);poly([[x-70,330],[x-30,250],[x+10,320],[x+60,240]],null,C.blue,9,1)}],["Do it together",x=>{person(x-60,300,.85,{hatc:"#fff",shirt:"#c9742c"});person(x+62,300,.85,{})}]].forEach(([t,f],k)=>fade(T.a(4,.1+k*.6),()=>{const x=240+k*400;f(x);tx(t,x,500,60)}))});
};
VID.capstone=()=>{
  fade(T.on(0,0),()=>{rr(150,150,980,390,0,"#f3efe4",C.ink,8);[[270,x=>minip(x,310,.8),"Panel"],[455,x=>dryX(x,330,.5,{}),"Transformer"],[655,x=>motorD(x,330,.6,1),"Motor"],[850,x=>smokeA(x,320,.95,0),"Fire alarm"],[1020,x=>jack(x,320,.85),"Data"]].forEach(([x,f,t],k)=>fade(T.a(0,.1+k*.4),()=>{f(x);tx(t,x,475,42)}));for(let i=0;i<4;i++)troffer(290+i*230,190,.6,1)});
  fade(T.on(1,1),()=>{docu(360,325,360,400,"Price",[0,0,0,0],{tz:58,y0:130});docu(920,325,360,400,"Permit",[0,0,0,0],{tz:58,y0:130});fade(T.a(1,.6),()=>ok(520,140,1.7));fade(T.a(1,1.3),()=>ok(1080,140,1.7))});
  fade(T.on(2,2),()=>{docu(640,325,820,440,"Daily log",[],{tz:54});[["Mon","Hung the panel"],["Tue","Ran pipe"],["Wed","Pulled wire"]].forEach(([a,b],k)=>fade(T.a(2,.2+k*.7),()=>{const y=240+k*100;chip(a,350,y,170,76,{z:46,bg:C.yel});tx(b,470,y+2,58,{a:"left"})}))});
  fade(T.on(3,3),()=>{[["Motor","Both ways"],["Alarm","Trouble, then normal"],["Lights","On and off"],["Data","Pass"]].forEach(([a,b],k)=>fade(T.a(3,.1+k*.55),()=>{const y=150+k*112;ok(260,y,1.3);tx(a,330,y+2,62,{a:"left"});tx(b,1020,y+2,54,{a:"right",c:C.soft})}))});
  fade(T.on(4),()=>{floorAt(560);person(400,390,1.3,{r:[92,10]});person(900,390,1.3,{hat:0,glasses:0,shirt:"#5d6b71",l:[-92,10]});folderD(650,370,.62,"");fade(T.a(4,.8),()=>bubble(1000,150,"It all works!",{size:52,tail:-60}))});
};
VID.final3=()=>{
  const S=["Safety talk","Gloves","Size a motor","Reverse it","Bond it","Fire alarm","Size a wire","Find a fault"];
  fade(T.on(0,0),()=>{S.forEach((t,k)=>fade(T.a(0,.05+k*.2),()=>{const x=200+(k%4)*293,y=220+Math.floor(k/4)*210;rr(x-134,y-84,268,168,16,"#fff",C.ink,5);circ(x,y-34,32,C.yel,C.ink,4);tx(k+1,x,y-32,42);tx(t,x,y+40,46)}))});
  fade(T.on(1,1),()=>{docu(420,325,420,430,"Station 4",[0,0,0,0,0,0],{tz:54,dy:50,y0:110});clock(900,280,1.4,9,Math.min(10,T.s(1)*3)/5*5);tx("2 minutes",900,490,64)});
  fade(T.on(2,2),()=>{["Safe","Right","Fast"].forEach((t,k)=>fade(T.a(2,.1+k*.6),()=>{const x=240+k*400;chip(t,x,320,300,170,{z:90,bg:[C.ok,C.blue,C.yel][k],c:k<2?"#fff":C.ink});if(k)arrow(x-240,320,x-160,320,{w:12})}))});
  fade(T.on(3,3),()=>calD(640,330,760,430,c=>{const[x,y,w,h]=c(3,1);fade(T.a(3,.6),()=>{rr(x-w/2+8,y-h/2+8,w-16,h-16,8,C.yel,C.ink,4);tx("Retry",x,y+2,44)})}));
  fade(T.on(4),()=>{person(400,370,1.5,{l:[-40,-104],r:[84,-20]});meter(830,320,1.2,"120",{unit:"V AC"});for(let i=0;i<24;i++){const u=(T.t*.22+i*.137)%1,x=80+((i*137)%1120);at(x+Math.sin(T.t*2+i)*16,70+u*520,1,()=>rr(-8,-12,16,24,3,[C.yel,C.blue,C.gnd,C.red][i%4]),T.t*2+i)}});
};
