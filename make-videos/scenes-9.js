/* Scenes 75 to 85: panel schedules, bad connections, customers, OSHA 10, getting hired, pay, the mock work day and the skills test. */
/* the four things that kill people on a building site */
function falls(x,y,s){at(x,y,s,()=>{rr(-90,-70,80,14,2,C.wood,C.ink,3);rr(-84,-56,12,130,1,C.wood,C.ink,3);const a=(T.t*.5)%1;at(30,-40+a*70,.42,()=>person(0,0,1,{sad:1,l:[-60,-40],r:[60,-50]}),.5);arrow(74,-30,74,50,{w:6,c:C.bad})})}
function struck(x,y,s){at(x,y,s,()=>{at(0,46,.55,()=>person(0,0,1,{sad:1}));at(-6,-74+Math.abs(Math.sin(T.t*3))*14,1,()=>{rr(-26,-12,52,18,3,C.steel,C.ink,3);rr(20,-6,54,8,3,"#8a6a4c",C.ink,2.5)},.3)})}
function shocked(x,y,s){at(x,y,s,()=>{at(10,20,.6,()=>person(Math.sin(T.t*38)*4,0,1,{sad:1,l:[-70,-50],r:[60,30]}));wire([[-90,-30],[-34,-12]],C.hot,{w:10});bolt(-50,-46,1)})}
function caught(x,y,s){at(x,y,s,()=>{const j=Math.sin(T.t*3)*8;rr(-96,-70,44+j,140,4,"#7d8a90",C.ink,4);rr(52-j,-70,44+j,140,4,"#7d8a90",C.ink,4);at(0,6,.55,()=>person(0,0,1,{sad:1}));arrow(-46+j,-52,-20+j,-52,{w:5,c:C.bad});arrow(46-j,-52,20-j,-52,{w:5,c:C.bad})})}
const chip=(t,x,y,w=260,h=110,o={})=>{rr(x-w/2,y-h/2,w,h,16,o.bg||"#fff",C.ink,5);tx(t,x,y+2,o.z||46,{c:o.c||C.ink})};
function graph(x,y,w,h,p=1){rr(x,y,w,h,0,"#fff",C.ink,4);g.save();g.strokeStyle="#d5dddf";g.lineWidth=2;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x+w*i/6,y);g.lineTo(x+w*i/6,y+h);g.moveTo(x,y+h*i/6);g.lineTo(x+w,y+h*i/6);g.stroke()}g.restore();poly([[x,y+h],[x+w*p,y+h-h*.9*p]],null,C.blue,9,1)}
function paperStub(x,y,L,o={}){rr(x-250,y-190,500,380,6,"#fffdf7",C.ink,5);L.forEach(([a,b,c,d],k)=>fade(o.i===undefined?1:T.a(o.i,d),()=>{const Y=y-130+k*70;tx(a,x-215,Y,42,{a:"left"});tx(b,x+215,Y,44,{a:"right",c:c||C.ink})}))}

VID.sched=()=>{
  fade(T.on(0,0),()=>{minip(300,325,1.7,{hi:4});docu(860,325,560,440,"Panel A",[],{tz:44});[["1","Lights","15"],["2","Kitchen","20"],["3","Bath","20"],["5","Laundry","20"]].forEach(([n,t,a],k)=>{const y=220+k*80;if(k===3)rr(600,y-34,520,68,6,C.yel);tx(n,630,y,46,{a:"left"});tx(t,710,y,46,{a:"left"});tx(a+" A",1090,y,42,{a:"right"})})});
  fade(T.on(1,1),()=>{const R=[["5","Circuit",.2],["20 A","Breaker",1],["1","Poles",1.8],["Laundry","What it feeds",2.6]];R.forEach(([a,b,d],k)=>fade(T.a(1,d),()=>{const x=190+k*300;rr(x-140,220,280,130,k===0?10:4,C.yel,C.ink,5);tx(a,x,287,62);tx(b,x,410,42,{c:C.blue});poly([[x,356],[x,382]],null,C.blue,4,1)}))});
  fade(T.on(2,2),()=>{rr(380,90,520,496,10,"#dfe5e7",C.ink,6);rr(636,100,8,476,0,"#aab5b9");for(let r=0;r<5;r++){const c=r%2?C.red:C.hot,y=150+r*92;fade(T.a(2,.2+r*.45),()=>{for(const d of[0,1]){rr(410+d*240,y-34,220,68,6,c,C.ink,3);tx(r*2+1+d,d?860:420+10,y+2,44,{c:"#fff",a:d?"right":"left"})}rr(592,y-23,96,46,10,"#fff",C.ink,3);tx("Leg "+(r%2?"B":"A"),640,y+2,34)})}tx("Odd",280,330,56);tx("Even",1000,330,56)});
  fade(T.on(3,3),()=>{const N=[["Utility",130],["Meter",380],["Main",640],["Panel A",930]];N.forEach(([t,x],k)=>fade(T.a(3,.2+k*.6),()=>{if(k)poly([[N[k-1][1]+95,300],[x-95,300]],null,C.ink,9,1);k===1?(circ(x,300,72,"#fff",C.ink,6),tx("M",x,302,70)):rr(x-95,245,190,110,6,"#fff",C.ink,6);if(k!==1)tx(t,x,302,48);else tx(t,x,410,42)}));fade(T.a(3,2.8),()=>{poly([[930,355],[930,440]],null,C.ink,9,1);rr(835,440,190,110,6,"#fff",C.ink,6);tx("Panel B",930,497,48)})});
  fade(T.on(4,4),()=>{const X=[1080,820,560,300],t=["Light","Panel B","Panel A","Main"];X.forEach((x,k)=>fade(T.a(4,.2+k*.75),()=>{k===0?lamp(x,300,.95,1):chip(t[k],x,310,190,120,{z:44});if(k===0)tx(t[0],x,430,44);if(k)arrow(X[k-1]-(k===1?64:98),310,x+104,310,{w:9,c:C.blue})}));lab("Go backward from the load",640,520,50);lock(300,200,.001,1);fade(T.a(4,3),()=>lock(820,200,1.2,1))});
  fade(T.on(5),()=>{pair(5,{t:"What it says",f:x=>{docu(x,310,360,220,"3: Bath",[],{tz:54});tx("?",x,340,120,{c:C.bad})}},{ok:1,t:"What the meter says",f:x=>meter(x,300,1.2,"0.0",{unit:"V"})},1.3)});
};
VID.open=()=>{
  fade(T.on(0,0),()=>{recep(330,320,1.7);g.save();const q=g.createRadialGradient(400,380,8,400,380,96);q.addColorStop(0,"rgba(50,24,8,.95)");q.addColorStop(.5,"rgba(110,62,24,.6)");q.addColorStop(1,"rgba(110,62,24,0)");circ(400,380,96,q);g.restore();for(let i=0;i<3;i++){const u=(T.t*.35+i/3)%1;g.save();g.globalAlpha*=.45*(1-u);circ(400+Math.sin(u*6+i)*16,350-u*210,14+u*26,"#8d9aa0");g.restore()}rows(0,["Brown marks","Melted plastic","Burnt smell"],[.4,1.3,2.1],{x:680,y:210,h:110,size:58,mark:(x,y,s)=>{circ(x,y,26*s,C.bad,"#fff",4);tx("!",x,y+2,44,{c:"#fff"})}})});
  fade(T.on(1,1),()=>{const big=T.s(1)%3>1.2,f=big?(Math.sin(T.t*31)>0?.25:.6):1;lamp(360,290,1.6,f);tx(big?"Flickers":"Steady",360,520,50);at(890,300,1,()=>washer(0,0,1.2,0,big));tx(big?"Washer on":"Washer off",890,520,50)});
  fade(T.on(2,2),()=>{const k=Math.min(1,Math.floor(T.s(2)/2));recep(330,320,1.7);meter(880,300,1.25,k?"0.0":"120",{unit:"V"});leads(880,300,1.25,[347,250],k?[313,250]:[330,282]);lab(k?"Hot to neutral":"Hot to ground",880,545,48);fade(T.a(2,3),()=>tx("Open neutral",330,555,48,{c:C.bad}))});
  fade(T.on(3,3),()=>{house(640,408,2);[[455,.15],[560,1]].forEach(()=>{});lamp(500,400,.8,.15+.05*Math.sin(T.t*7));lamp(780,400,.8,1);g.save();const q=g.createRadialGradient(780,400,10,780,400,190);q.addColorStop(0,"rgba(255,244,190,.95)");q.addColorStop(1,"rgba(255,244,190,0)");circ(780,400,190,q);g.restore();lamp(780,400,.8,1);tx("Dim",250,400,56);tx("Too bright",1060,400,56);fade(T.a(3,1.6),()=>lab("Main off. Call the power company.",640,118,46,bad))});
  fade(T.on(4,4),()=>{["Push-in connections","The last one that works","The first one that doesn't"].forEach((t,k)=>fade(T.a(4,.3+k*1),()=>{const y=190+k*140;circ(260,y,38,C.yel,C.ink,4);tx(k+1,260,y+2,46);tx(t,330,y+2,58,{a:"left"})}))});
  fade(T.on(5),()=>{[["Hot to neutral","120"],["Hot to ground","120"],["Neutral to ground","0"]].forEach(([t,v],k)=>fade(T.a(5,.2+k*.8),()=>{const y=190+k*140;rr(230,y-56,820,112,14,"#fff",C.ink,5);tx(t,270,y+2,54,{a:"left"});tx(v+" V",1010,y+2,64,{a:"right",c:k<2?C.ok:C.blue})}))});
};
VID.customer=()=>{
  fade(T.on(0,0),()=>{floorAt(560);person(330,390,1.25,{r:[40,-34]});rr(368,330,26,44,4,C.ink);person(960,390,1.25,{hat:0,shirt:"#8a4f9e",sad:1,glasses:0});bubble(500,160,"Uh, the thingy's fried.",{size:44,tail:-90});no(1100,170,1.7)});
  fade(T.on(1,1),()=>{["Your name","What you found","What you did","What to watch for"].forEach((t,k)=>fade(T.a(1,.2+k*.75),()=>{const y=160+k*114;circ(330,y,36,C.yel,C.ink,4);tx(k+1,330,y+2,44);tx(t,394,y+2,60,{a:"left"})}))});
  fade(T.on(2,2),()=>{pair(2,{ok:0,t:"Jargon",f:x=>{rr(x-240,230,480,150,18,"#fff",C.ink,5);tx("The EGC was open",x,280,46);tx("at the JB.",x,334,46)}},{ok:1,t:"Plain words",f:x=>{rr(x-240,230,480,150,18,"#fff",C.ink,5);tx("The safety wire was",x,280,46);tx("loose. It's fixed.",x,334,46)}},1.8)});
  fade(T.on(3,3),()=>{floorAt(560);person(330,390,1.25,{r:[70,10]});person(960,390,1.25,{hat:0,shirt:"#8a4f9e",glasses:0});bubble(560,170,"What questions do you have?",{size:46,tail:-110})});
  fade(T.on(4,4),()=>{paperStub(640,325,[["Labor, 3 hours","$255",0,.2],["Parts","$48",0,1],["Permit","$65",0,1.8],["Total","$368",C.ok,2.7]],{i:4});fade(T.a(4,2.5),()=>poly([[410,362],[870,362]],null,C.ink,4,1))});
};
VID.osha=()=>{
  fade(T.on(0,0),()=>{at(400,320,1,()=>{rr(-230,-140,460,280,20,"#fff",C.ink,6);rr(-230,-140,460,66,[20,20,0,0],NAVY,C.ink,6);tx("OSHA 10",0,-106,50,{c:"#fff"});rr(-200,-50,110,130,6,"#dfe5e7",C.ink,4);circ(-145,-6,26,C.skin,C.ink,3);rr(-184,30,78,50,[26,26,0,0],C.blue,C.ink,3);rr(-60,-40,240,14,4,"#aab5b9");rr(-60,-6,190,14,4,"#c7cfd2");rr(-60,28,220,14,4,"#c7cfd2")});tx("10 hours",930,250,90);tx("of safety training",930,340,48);fade(T.a(0,1.6),()=>tx("It isn't a license",930,430,48,{c:C.bad}))});
  fade(T.on(1,1),()=>{[["Falls",falls],["Struck by",struck],["Electrocution",shocked],["Caught in",caught]].forEach(([t,f],k)=>fade(T.a(1,.2+k*.8),()=>{const x=170+k*313;rr(x-140,130,280,310,16,"#fff",C.ink,5);g.save();g.beginPath();g.rect(x-137,133,274,304);g.clip();f(x,290,1.2);g.restore();tx(t,x,500,46)}))});
  fade(T.on(2,2),()=>{pair(2,{ok:1,t:"An authorized trainer",f:x=>person(x,310,1.2,{hatc:"#fff",shirt:C.ok})},{ok:0,t:"Any website with a card",f:x=>{rr(x-160,190,320,220,14,"#2c3639",C.ink,6);rr(x-140,210,280,180,4,"#fff");tx("$9.99",x,280,72,{c:C.bad});tx("Card today!",x,346,40)}},1.6)});
  fade(T.on(3,3),()=>{for(const[k,t]of[[0,"Day 1"],[1,"Day 2"]])fade(T.a(3,.2+k*1),()=>{const x=430+k*420;rr(x-140,190,280,260,14,"#fff",C.ink,6);rr(x-140,190,280,66,[14,14,0,0],C.bad,C.ink,6);tx(t,x,224,46,{c:"#fff"});tx("5 hours",x,354,68)});tx("10 hours, over two days or more",640,530,46)});
  fade(T.on(4),()=>{at(420,320,.95,()=>{rr(-200,-120,400,240,20,"#fff",C.ink,6);rr(-200,-120,400,60,[20,20,0,0],NAVY,C.ink,6);tx("OSHA 10",0,-88,46,{c:"#fff"});rr(-170,-40,96,110,6,"#dfe5e7",C.ink,4);rr(-50,-30,200,14,4,"#aab5b9");rr(-50,4,160,14,4,"#c7cfd2")});phone(900,325,1.25,()=>{at(0,-20,.32,()=>{rr(-200,-120,400,240,20,"#fff",C.ink,10);rr(-200,-120,400,60,[20,20,0,0],NAVY,C.ink,10)});circ(0,96,20,"#fff",C.ink,4)});arrow(650,320,760,320,{w:9});tx("Take a photo of it",640,560,48)});
};
VID.resume=()=>{
  const pg=(x,y,s,n)=>at(x,y,s,()=>{rr(-190,-240,380,480,4,"#fffdf7",C.ink,5);if(n>0){tx("Your Name",0,-196,46);rr(-110,-164,220,9,4,"#aab5b9")}if(n>1){tx("Shop skills",-160,-118,30,{a:"left",c:C.blue});["Bends 1/2 inch EMT","Wires three-way switches","Reads a plan"].forEach((t,i)=>tx("• "+t,-160,-80+i*34,27,{a:"left"}))}if(n>2){tx("School and work",-160,44,30,{a:"left",c:C.blue});for(let i=0;i<3;i++)rr(-160,72+i*26,300-i*50,8,4,"#c7cfd2")}if(n>3){tx("References",-160,174,30,{a:"left",c:C.blue});for(let i=0;i<2;i++)rr(-160,200+i*20,220,8,4,"#c7cfd2")}});
  fade(T.on(0,0),()=>{pg(400,330,1.02,1+Math.min(3,Math.floor(T.s(0)/.8)));tx("One page",880,280,90);tx("No spelling mistakes",880,380,48)});
  fade(T.on(1,1),()=>{pair(1,{ok:0,t:"Vague",f:x=>chip("Hard worker",x,310,420,130,{z:58})},{ok:1,t:"Something you can prove",z:44,f:x=>chip("Bends 1/2 inch EMT",x,310,480,130,{z:50})},1.6)});
  fade(T.on(2,2),()=>{rows(2,["OSHA 10 card","Driver's license","Jobs, chores, volunteer work"],[.3,1.2,2.1],{x:300,y:200,h:125,size:60})});
  fade(T.on(3,3),()=>{floorAt(560);person(330,390,1.25,{});person(960,390,1.25,{hat:0,shirt:"#5d6b71",glasses:0,back:0});bubble(540,170,"Would you be a reference?",{size:46,tail:-110});fade(T.a(3,1.7),()=>ok(1070,210,1.8))});
  fade(T.on(4),()=>{phone(360,325,1.35,()=>{rr(-66,-130,132,220,6,"#dfe5e7",C.ink,3);rr(-46,-112,92,180,8,PLAS,C.ink,3);[C.gnd,C.neu,C.hot].forEach((c,i)=>{wire([[-26+i*26,-112],[-26+i*26,-20]],c,{w:7});nut(-26+i*26,0,.7,C.yel,Math.PI)})});rows(4,["Neat work, up close","Before and after"],[.4,1.2],{x:660,y:220,h:100,size:52});rows(4,["Faces or addresses"],[2.1],{x:660,y:420,h:100,size:52,mark:no})});
};
VID.talk=()=>{
  fade(T.on(0,0),()=>{clock(260,300,1.35,8,50);tx("10 minutes early",260,480,46);person(690,300,1.15,{hat:0,shirt:C.blue,glasses:0});tx("Clean work clothes",690,530,46);phone(1080,290,.85,()=>tx("OFF",0,-6,64,{c:C.bad}));tx("Phone off",1080,480,46)});
  fade(T.on(1,1),()=>{floorAt(560);person(490,390,1.35,{hat:0,glasses:0,r:[84,-8]});person(790,390,1.35,{hat:0,glasses:0,shirt:"#5d6b71",l:[-84,-8]});bubble(360,140,"Good morning.",{size:48,tail:60})});
  fade(T.on(2,2),()=>{pair(2,{ok:0,t:"Empty",f:x=>chip("I'm good at stuff.",x,310,450,130,{z:52})},{ok:1,t:"Real",f:x=>{rr(x-240,235,480,150,16,"#fff",C.ink,5);tx("In class I wired a room",x,286,46);tx("from a plan.",x,338,46)}},1.7)});
  fade(T.on(3,3),()=>{person(330,370,1.4,{hat:0,glasses:0});bubble(800,210,"I haven't done that yet,\nbut I'd like to learn.",{size:52,tail:-200});ok(800,440,1.8);tx("Honest beats guessing",800,530,48)});
  fade(T.on(4,4),()=>{["What would my first month look like?","What do your best helpers do?"].forEach((t,k)=>fade(T.a(4,.3+k*1.5),()=>{const y=230+k*180;rr(170,y-65,940,130,18,"#fff",C.ink,5);tx("?",240,y+4,90,{c:C.blue});tx(t,310,y+2,54,{a:"left"})}))});
  fade(T.on(5),()=>{phone(420,325,1.4,()=>{rr(-60,-90,130,92,12,C.blue);tx("Thank you",4,-64,24,{c:"#fff"});tx("for meeting",4,-40,24,{c:"#fff"});tx("with me today.",4,-16,24,{c:"#fff"})});tx("Same day",860,290,96);tx("Two lines is plenty",860,390,46)});
};
VID.paths=()=>{
  fade(T.on(0,0),()=>{chip("New Jersey license",640,170,520,110,{z:56,bg:C.yel});[["Class B wireman",330,1],["Class A apprentice",950,1.8]].forEach(([t,x,d])=>fade(T.a(0,d),()=>{poly([[640,226],[640,290],[x,290],[x,360]],null,C.ink,8,1);chip(t,x,420,450,120,{z:50})}))});
  fade(T.on(1,1),()=>{rows(1,["A licensed contractor hires you","They sign your application","You get the license","Then you start electrical work"],[.2,1,1.8,2.6],{x:270,y:160,h:112,size:54,n:1})});
  fade(T.on(2,2),()=>{const p=T.a(2,.3,2);[1,2,3,4].forEach((n,k)=>{const x=250+k*260;fade(clamp(p*4-k),()=>{rr(x-105,400-k*62,210,150+k*62,4,k===3?C.yel:"#fff",C.ink,5);tx("Year "+n,x,440-k*62,44)})});tx("Paid work and classes",420,180,56)});
  fade(T.on(3,3),()=>{tx("8,000 hours",640,200,120);tx("of work with tools",640,290,46,{c:C.soft});fade(T.a(3,1.2),()=>{tx("576 hours",640,410,120,{c:C.blue});tx("of class",640,500,46,{c:C.soft})})});
  fade(T.on(4,4),()=>{rows(4,["18 years old","Diploma or GED","Algebra","Driver's license"],[.2,.9,1.6,2.3],{x:420,y:160,h:112,size:58})});
  fade(T.on(5),()=>{docu(640,325,700,430,"My hours",[],{tz:52});[["March 3","8","ran EMT"],["March 4","8","pulled wire"],["March 5","6","made up boxes"]].forEach(([a,b,c],k)=>fade(T.a(5,.3+k*.7),()=>{const y=250+k*90;tx(a,330,y,46,{a:"left"});tx(b,600,y,52,{c:C.blue});tx(c,660,y,42,{a:"left"})}))});
};
VID.etest=()=>{
  fade(T.on(0,0),()=>{fade(1,()=>{chip("Algebra",360,280,400,190,{z:80});tx("x + 7 = 12",360,430,50,{c:C.blue})});fade(T.a(0,1),()=>{chip("Reading",920,280,400,190,{z:80});for(let i=0;i<3;i++)rr(780,410+i*30,280-i*50,10,4,"#aab5b9")})});
  fade(T.on(1,1),()=>{clock(360,320,1.9,12,(T.s(1)*8)%60);tx("About 1-1/2 minutes",880,270,68);tx("for each math question",880,360,48)});
  fade(T.on(2,2),()=>{tx("3x + 4 = 19",640,170,96);fade(T.a(2,1.1),()=>tx("3x = 15",640,310,96));fade(T.a(2,2.2),()=>tx("x = 5",640,450,110,{c:C.ok}));fade(T.a(2,.7),()=>tx("take away 4",1010,240,38,{c:C.blue}));fade(T.a(2,1.8),()=>tx("divide by 3",1010,380,38,{c:C.blue}))});
  fade(T.on(3,3),()=>{graph(150,150,440,360,T.a(3,.2,1.2));tx("2, 5, 8, 11,",870,240,84);fade(T.a(3,1.6),()=>tx("14",870,350,120,{c:C.ok}));fade(T.a(3,2.4),()=>tx("add 3 each time",870,460,46,{c:C.blue}))});
  fade(T.on(4,4),()=>{["Read the questions first","Then find the answer in the passage"].forEach((t,k)=>fade(T.a(4,.2+k*1.3),()=>{const y=210+k*130;circ(230,y,38,C.yel,C.ink,4);tx(k+1,230,y+2,46);tx(t,296,y+2,58,{a:"left"})}));fade(T.a(4,2.4),()=>lab("Stuck? Skip it and come back.",640,480,52))});
  fade(T.on(5),()=>{tx("V = I × R",640,210,130);fade(T.a(5,1),()=>tx("120 = I × 12",640,350,90));fade(T.a(5,2),()=>tx("I = 10",640,480,100,{c:C.ok}))});
};
VID.pay=()=>{
  fade(T.on(0,0),()=>{sum(0,["40 hours","× $18 =","$720"],[.3,1,1.9],290,110);fade(T.a(0,2.5),()=>tx("This is gross pay",640,430,52,{c:C.soft}))});
  fade(T.on(1,1),()=>{tx("$18 × 1-1/2 = $27 an hour",640,190,64);sum(1,["5 hours","× $27 =","$135"],[1.1,1.8,2.6],330,110);tx("after 40 hours in a week, for most jobs",640,470,42,{c:C.soft})});
  fade(T.on(2,2),()=>{paperStub(640,325,[["Gross pay","$720.00",0,.1],["Social Security","− $44.64",C.bad,.8],["Medicare","− $10.44",C.bad,1.5],["Income tax","− it depends",C.bad,2.2]],{i:2});fade(T.a(2,3),()=>tx("What's left is net pay",640,560,46,{c:C.ok}))});
  fade(T.on(3,3),()=>{docu(360,310,380,340,"W-4",[0,0,0,0],{tz:58,y0:140});docu(920,310,380,340,"I-9",[0,0,0,0],{tz:58,y0:140});tx("How much tax to take out",360,540,42);tx("Proof you can work here",920,540,42)});
  fade(T.on(4,4),()=>{pair(4,{ok:1,t:"Keep every stub",f:x=>{for(let i=0;i<4;i++)rr(x-130+i*14,180+i*26,240,150,4,"#fffdf7",C.ink,4);tx("Hours: 40",x+30,316,40)}},{ok:0,t:"Cash, no paperwork",f:x=>{for(let i=0;i<3;i++){rr(x-120+i*10,230+i*22,230,110,4,"#9cc79f",C.ink,4)}tx("$",x+16,330,70)}},1.6)});
};
VID.mock=()=>{
  fade(T.on(0,0),()=>{floorAt(560);person(300,390,1.25,{hatc:"#fff",shirt:"#5d6b71",r:[70,-10]});for(let i=0;i<3;i++)person(720+i*200,400,1.15,{shirt:[C.blue,C.ok,"#c9742c"][i]});bubble(420,150,"Here's the job.",{size:52,tail:-90})});
  fade(T.on(1,1),()=>{docu(400,325,460,430,"Work order",[0,0,0,0,0,0],{tz:46,y0:120});at(900,300,1,()=>{fade(1,()=>stop8(0,0,1.7,"WAIT"))});tx("Plan it before you pick up a tool",880,510,42)});
  fade(T.on(2,2),()=>{["Safety","On time","Good work","Teamwork","Cleanup"].forEach((t,k)=>fade(T.a(2,.2+k*.6),()=>{const y=130+k*102;tx(t,330,y+2,54,{a:"left"});for(let i=0;i<5;i++){const q=T.a(2,.5+k*.6+i*.08,.2);circ(740+i*62,y,20,q>.5?C.yel:"#fff",C.ink,4)}}))});
  fade(T.on(3,3),()=>{clock(360,310,1.6,1,30);tx("Inspection",880,250,90);tx("1:30",880,370,120,{c:C.bad});tx("It won't move",880,480,46,{c:C.soft})});
  fade(T.on(4),()=>{docu(640,325,640,430,"For tomorrow",[],{tz:52});["Finish box 4","Need 6 connectors","Label circuit 7"].forEach((t,k)=>fade(T.a(4,.3+k*.9),()=>{const y=250+k*92;rr(370,y-20,40,40,5,"#fff",C.ink,4);tx(t,440,y+2,50,{a:"left"})}))});
};
VID.final=()=>{
  fade(T.on(0,0),()=>{person(640,360,1.45,{});tx("Your turn",640,140,76);for(const[x,f]of[[240,()=>recep(240,350,1.2)],[1000,()=>{toggle(960,350,1.1,1);lamp(1130,330,.9,1)}]])f();tx("1 receptacle",240,520,42);tx("1 switch, 1 light",1030,520,42)});
  fade(T.on(1,1),()=>{["Safe","Correct","Neat"].forEach((t,k)=>fade(T.a(1,.2+k*.9),()=>{const y=180+k*145;circ(420,y,46,C.yel,C.ink,5);tx(k+1,420,y+3,56);tx(t,510,y+3,90,{a:"left"})}))});
  fade(T.on(2,2),()=>{["Lock it out","Test it dead","Do the work","Call for power"].forEach((t,k)=>{const x=190+k*300;fade(T.a(2,.2+k*.75),()=>{rr(x-130,235,260,160,16,k===3?C.yel:"#fff",C.ink,5);circ(x,235,32,C.hot,C.ink,4);tx(k+1,x,237,40,{c:"#fff"});tx(t,x,325,44);if(k<3)arrow(x+136,315,x+166,315,{w:7})})})});
  fade(T.on(3,3),()=>{pair(3,{ok:1,t:"Slow is fine",f:x=>clock(x,310,1.5,2,T.s(3)*4)},{ok:0,t:"Skipping steps isn't",f:x=>{[0,1,2].forEach(i=>fade(i===1?.25:1,()=>{circ(x-120+i*120,310,48,i===1?"#fff":C.yel,C.ink,5);tx(i+1,x-120+i*120,313,56)}))}},1.4)});
  fade(T.on(4),()=>{const on=T.s(4)>1?1:0;lamp(640,290,2.4,on);recep(250,320,1.3);toggle(1030,320,1.3,on);if(on){ok(250,500,1.5);ok(1030,500,1.5)}tx(on?"You built that.":"",640,555,56,{c:C.ok})});
};
