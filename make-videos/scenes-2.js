/* Scenes 12 to 20: rough-in, devices and the service */
const PLAS="#2f6fae",NMW="#f4f1e6",NMY="#f2cf3a",NMO="#ef8a2c";
/* floor plan symbols */
function symR(x,y,s=1,rot=0,c=C.ink){at(x,y,s,()=>{circ(0,0,20,C.door,c,4);poly([[-7,-32],[-7,32]],null,c,4,1);poly([[7,-32],[7,32]],null,c,4,1)},rot)}
function symS(x,y,s=1,t="",c=C.ink){tx("S",x,y,54*s,{c});if(t)tx(t,x+20*s,y+20*s,28*s,{c})}
function symL(x,y,s=1,c=C.ink){at(x,y,s,()=>{circ(0,0,22,C.door,c,4);for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;poly([[Math.cos(a)*22,Math.sin(a)*22],[Math.cos(a)*34,Math.sin(a)*34]],null,c,4,1)}})}
/* a single-gang plastic box from the front */
function pbox(x,y,s=1,c=PLAS){at(x,y,s,()=>{rr(-44,-70,88,140,8,c,C.ink,4);rr(-34,-60,68,120,5,"#1f4e7c",C.ink,2.5)})}
const stop8=(x,y,s,t="STOP")=>at(x,y,s,()=>{const p=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;p.push([Math.cos(a)*76,Math.sin(a)*76])}poly(p,C.bad,"#fff",6);tx(t,0,2,48,{c:"#fff"})});

VID.boxes=()=>{
  const floor=y=>{g.fillStyle="#b9b3a4";g.fillRect(0,y,W,604-y);g.fillStyle=C.ink;g.fillRect(0,y-2,W,4)},Y=505,ft=40;
  fade(T.on(0,0),()=>{rr(330,120,620,420,0,"#fff",C.ink,10);g.fillStyle="#fff";g.fillRect(420,530,110,20);g.strokeStyle=C.ink;g.lineWidth=4;g.beginPath();g.moveTo(420,540);g.lineTo(420,430);g.arc(420,540,110,-Math.PI/2,0);g.stroke();
    [[345,330,Math.PI/2],[640,135,0],[935,330,Math.PI/2],[760,525,0]].forEach(([x,y,r],i)=>grow(T.a(0,.5+i*.35),x,y,()=>symR(x,y,1.1,r)));grow(T.a(0,2),580,500,()=>symS(580,500,1));grow(T.a(0,2.4),640,330,()=>symL(640,330,1.4))});
  const wall=()=>{floor(Y);rr(100,110,1080,Y-110,0,"#efe9db",C.ink,4)};
  fade(T.on(1,1),()=>{wall();recep(640,Y-60,.6);dim(640-6*ft,Y-140,640,Y-140,"6 ft",{p:T.a(1,.5),size:44});dim(640,Y-140,640+6*ft,Y-140,"6 ft",{p:T.a(1,.5),size:44});const u=Math.sin(T.s(1)*1.5)*6*ft;arrow(640+u,190,640+u,240,{c:C.bad,w:8});tag("Any spot",640+u,165,{size:36})});
  fade(T.on(2,2),()=>{wall();rr(100,150,120,Y-150,0,"#8a6a4c",C.ink,4);circ(204,340,7,C.brass,C.ink,2);const x1=220+6*ft,x2=x1+12*ft;fade(T.a(2,.7),()=>recep(x1,Y-60,.6));dim(220,Y-150,x1,Y-150,"6 ft",{p:T.a(2,.7),size:46});fade(T.a(2,3),()=>recep(x2,Y-60,.6));dim(x1,Y-150,x2,Y-150,"12 ft",{p:T.a(2,3),size:46})});
  fade(T.on(3,3),()=>{floor(Y);rr(100,110,1080,Y-110,0,"#efe9db",C.ink,4);for(const x of[230,740]){rr(x,150,300,Y-150,0,"#5f6c72",C.ink,4)}dim(530,250,740,250,"2 ft",{p:T.a(3,.3),size:46,dy:-46});grow(T.a(3,1.2),635,420,()=>recep(635,420,.8))});
  fade(T.on(4,4),()=>{floor(Y);rr(100,90,1080,Y-90,0,"#efe9db",C.ink,4);rr(450,130,260,Y-130,0,"#8a6a4c",C.ink,5);circ(685,330,13,C.brass,C.ink,3);for(const y of[190,440])rr(440,y-22,18,44,2,C.steel,C.ink,2.5);grow(T.a(4,.4),810,320,()=>toggle(810,320,.9,1));grow(T.a(4,.9),810,215,()=>tag("Handle side",860,205,{size:42,bg:C.ok,c:"#fff",line:0}));grow(T.a(4,2),310,320,()=>{fade(.55,()=>toggle(330,320,.9,1));no(330,320,1.7);tag("Hinge side",300,205,{size:42})})});
  fade(T.on(5,5),()=>{floor(560);[0,1,2,3].forEach(i=>{const x=180+i*290;stud(x,80,54,480);grow(T.a(5,.3+i*.35),x+98,370,()=>pbox(x+98,370,.95))});const p=T.a(5,1.6,1);if(p>0){g.save();g.setLineDash([16,12]);poly([[120,370],[120+1090*p,370]],null,C.bad,5,1);g.restore()}dim(150,372,150,558,"Same height",{p:T.a(5,1),size:34,dx:0,dy:0})});
  fade(T.on(6),()=>{const p=T.a(7,.1,.8);tx("Looking down from above",640,105,40,{c:C.soft});rr(400,170,110,240,2,C.wood,C.ink,4);poly([[400,170],[510,410]],null,C.wood2,3,1);poly([[510,170],[400,410]],null,C.wood2,3,1);tx("Stud",455,290,36);
    rr(514,190,240,262,0,PLAS,C.ink,4);rr(530,206,208,250,0,"#1f4e7c");rr(530,446,208,10,0,C.bg);tx("Box",634,300,40,{c:"#fff"});
    if(p>0)fade(p,()=>{const d=(1-p)*60;rr(120,412+d,394,42,0,"#f6f4ee",C.ink,3.5);rr(754,412+d,400,42,0,"#f6f4ee",C.ink,3.5);tx("Drywall",250,433+d,30);tx("Drywall",980,433+d,30)});
    if(T.i===6){poly([[514,410],[840,410]],null,C.blue,3,1);poly([[754,452],[840,452]],null,C.blue,3,1);dim(820,410,820,452,"Drywall thickness",{p:T.a(6,.8),size:38,dx:180})}else fade(p,()=>{ok(560,530,1.2);tx("Flush",660,532,54)})});
};

VID.nm=()=>{
  const cable=(pts,c,o={})=>wire(pts,c,{w:26,r:50,...o});
  fade(T.on(0,0),()=>{wire([[560,240],[900,190]],C.hot,{w:18});wire([[560,300],[900,300]],C.cu,{w:12});wire([[560,360],[900,410]],C.neu,{w:18});rr(60,215,520,170,34,NMW,C.ink,5);tx("14-2 WITH GROUND",310,300,52);
    [[2,"14 gauge",310,460],[3,"Insulated wire 1",1085,190],[3.4,"Insulated wire 2",1085,410],[5,"Plus a ground",1085,300]].forEach(([d,t,x,y])=>fade(T.a(0,d),()=>tag(t,x,y,{size:44,bg:C.yel})));});
  fade(T.on(1,1),()=>[[NMW,"14 gauge",.2],[NMY,"12 gauge",1.8],[NMO,"10 gauge",3]].forEach(([c,t,d],i)=>fade(T.a(1,d),()=>{const y=180+i*150;cable([[80,y],[760,y]],c,{w:64});tx(t,980,y,72)})));
  const face=()=>{rr(465,80,350,516,0,C.wood,C.ink,4);g.strokeStyle=C.wood2;g.lineWidth=2.5;for(let i=1;i<7;i++){g.beginPath();g.moveTo(465+i*50,82);g.lineTo(465+i*50+(i%2?6:-6),594);g.stroke()}};
  fade(T.on(2,2),()=>{face();const p=T.a(2,.3,.5);circ(640,300,37*p,"#5a4327",C.ink,4);at(lerp(1130,1060,p),300,1.4,()=>{g.scale(-1,1);drill(0,0,1)});fade(T.a(2,.9),()=>tx("Center",640,200,46));dim(465,490,603,490,"1-1/4 in or more",{p:T.a(2,1.8),size:44,dx:-240});dim(677,490,815,490,"1-1/4 in or more",{p:T.a(2,1.8),size:44,dx:230});for(const x of[603,677])fade(T.a(2,1.8),()=>poly([[x,335],[x,505]],null,C.blue,3,1))});
  fade(T.on(3,3),()=>{face();circ(530,300,37,"#5a4327",C.ink,4);circ(530,300,24,NMY,C.ink,3);const p=T.a(3,1.3,.5);if(p>0)rr(447-(1-p)*70,190,18,220,2,C.steel,C.ink,3.5);const q=T.a(3,2.6,.7),x=lerp(180,444,q);if(q>0){poly([[x-190,288],[x-190,312],[x-170,304],[x-26,304],[x,300],[x-26,296],[x-170,296]],"#3c4549",C.ink,2.5);for(let i=0;i<8;i++)poly([[x-150+i*16,292],[x-144+i*16,308]],null,C.ink,2.5,1);if(q>.95)spark(442,300,.5)}fade(p,()=>tag("Steel plate",300,150,{size:46,bg:C.yel}));fade(T.a(3,.3),()=>tag("Cable",670,300,{size:42}))});
  const row=(y,bad)=>{[0,1,2].forEach(i=>stud(200+i*340,y-90,60,180));if(bad){cable([[90,y],[420,y],[470,y-60],[440,y+50],[520,y+6],[1040,y]],NMW,{r:14})}else cable([[90,y],[1040,y]],NMW,{p:T.a(4,.1,.8)})};
  fade(T.on(4,4),()=>{row(180);ok(1150,180,1.6);fade(T.a(4,.9),()=>{row(430,1);no(1150,430,1.6)})});
  fade(T.on(5,5),()=>{stud(560,70,90,526);cable([[790,470],[790,410],[605,380],[605,70]],NMW,{r:60});pbox(790,510,.95);const st=y=>{rr(580,y-8,50,16,4,C.steel,C.ink,3)};fade(T.a(5,.6),()=>{st(340);dim(500,340,500,440,"Within 8 in",{size:46,dx:-160,p:T.a(5,.8)})});fade(T.a(5,3.4),()=>{st(130);dim(500,130,500,336,"4-1/2 ft or less",{size:46,dx:-190,p:T.a(5,3.4)})});fade(T.a(5,.8),()=>poly([[500,440],[745,440]],null,C.blue,3,1));tx("Single-gang\nplastic box",1010,510,46)});
  fade(T.on(6,6),()=>{[[340,0],[940,1]].forEach(([x,b])=>fade(b?T.a(6,.7):1,()=>{stud(x-60,90,120,400);if(b){wire([[x,95],[x,250]],NMW,{w:46,cap:"butt"});wire([[x,330],[x,485]],NMW,{w:46,cap:"butt"});poly([[x-23,250],[x-9,290],[x-23,330],[x+23,330],[x+9,290],[x+23,250]],NMW,C.ink,3);rr(x-26,280,52,20,4,C.steel,C.ink,3)}else{wire([[x,95],[x,485]],NMW,{w:46,cap:"butt"});rr(x-34,280,68,20,4,C.steel,C.ink,3)}(b?no:ok)(x+130,290,1.7);tx(b?"Crushed":"Snug",x,545,56)}))});
  fade(T.on(7),()=>{pbox(380,330,2.6);[[-40,C.hot],[0,C.cu],[40,C.neu]].forEach(([d,c],i)=>wire([[380+d*.4,300+d],[560,300+d],[lerp(560,900,T.a(7,.3,.8)),300+d*1.6]],c,{w:i===1?10:16,r:20}));dim(498,470,900,470,"At least 6 inches",{p:T.a(7,1),size:54,dy:60});poly([[900,380],[900,486]],null,C.blue,3,1)});
};

VID.makeup=()=>{
  const BX=640,G=[[450,C.cu,2,2.4],[640,C.neu,3,.1],[830,C.hot,3,1.3]];
  const box=(done)=>{rr(330,150,620,430,14,PLAS,C.ink,5);rr(350,170,580,392,8,"#1f4e7c",C.ink,3);
    G.forEach(([x,c],i)=>{const j=done(i),y0=150;[[560,-13],[720,13]].forEach(([cx,d])=>wire([[cx+(i-1)*12,y0],[cx+(i-1)*12,190],[lerp(cx+(i-1)*36,x+d,j),270],[lerp(cx+(i-1)*36,x+d,j),350]],c,{w:i?12:8,r:26}));if(j>0)fade(j,()=>{wire([[x,350],[x,540]],c,{w:i?12:8});nut(x,370,1.25,i===0?C.gnd:i===1?C.yel:C.red,Math.PI)})});
    for(const x of[560,720])wire([[x,72],[x,166]],NMY,{w:52,cap:"butt"})};
  fade(T.on(0,0),()=>{box(()=>0);tag("In",470,105,{size:36});tag("Out",815,105,{size:36})});
  fade(T.on(1,1),()=>{wire([[120,250],[760,250]],C.hot,{w:70,cap:"butt"});rr(760,230,300,40,4,C.cu,C.ink,4);dim(760,350,1060,350,"Strip length",{p:T.a(1,.4),size:50,dy:64});for(const x of[760,1060])poly([[x,285],[x,366]],null,C.blue,3,1);rr(170,390,370,150,8,C.door,C.ink,4);nut(240,465,1.8);tx("Check the\npackage",410,465,46)});
  fade(T.on(2,3),()=>{box(i=>i===0?(T.i>2?1:T.a(2,.3)):T.a(3,i===1?.1:1.3));fade(T.a(2,.5),()=>tag("Grounds",210,370,{size:42,bg:C.gnd,c:"#fff",line:0}));fade(T.on(2,2)*T.a(2,3.4),()=>{tag("Pigtail",210,500,{size:42,bg:C.yel});arrow(285,500,430,500,{c:C.yel,w:8})});fade(T.a(3,.2),()=>tag("Neutrals",1070,300,{size:42}));fade(T.a(3,1.4),()=>tag("Hots",1070,400,{size:42,bg:C.hot,c:"#fff"}))});
  fade(T.on(4,4),()=>{const on=T.a(4,.9,.6),pull=T.s(4)>2.8?Math.sin(T.t*14)*7:0;[-30,0,30].forEach((d,i)=>{wire([[640+d*3.6,570+(i===0?pull:0)],[640+d*2.6,470+(i===0?pull:0)],[640+d,360]],C.hot,{w:26,r:40});rr(640+d-7,250,14,112,3,C.cu,C.ink,2.5)});if(on<.6){poly([[570,250],[710,250]],null,C.blue,4,1);tag("Ends even",860,250,{size:42})}at(640,lerp(130,275,on),5,()=>nut(0,0,1,C.yel));if(on>.9&&T.s(4)<2.9){const a=T.t*7;g.strokeStyle=C.bad;g.lineWidth=9;g.lineCap="round";g.beginPath();g.ellipse(640,200,120,26,0,a,a+4);g.stroke()}fade(T.a(4,2.8),()=>{arrow(470,440,470,570,{c:C.bad,w:10});tag("Tug every one",300,500,{size:46,bg:C.yel})})});
  fade(T.on(5,5),()=>[[350,0],[930,1]].forEach(([x,b])=>fade(b?1:T.a(5,1.6),()=>{[-24,24].forEach(d=>{wire([[x+d*2.6,560],[x+d*1.8,460],[x+d*.8,b?385:330]],C.hot,{w:26,r:40});if(b)rr(x+d*.8-7,300,14,86,3,C.cu,C.ink,2.5)});at(x,230,4.4,()=>nut(0,0,1,C.yel));if(b)circ(x,356,62,null,C.bad,7);(b?no:ok)(x+170,240,1.8);tx(b?"Bare copper":"All covered",x,102,50)})));
  fade(T.on(6,6),()=>{tx("From the side",640,105,40,{c:C.soft});rr(300,140,24,420,0,PLAS,C.ink,4);rr(300,140,560,24,0,PLAS,C.ink,4);rr(300,536,560,24,0,PLAS,C.ink,4);tx("Back",230,350,40);tx("Front",980,350,40);[[1,C.cu,"Grounds",330,.2],[2,C.neu,"Neutrals",510,2.2],[3,C.hot,"Hots",690,3.4]].forEach(([k,c,t,x,d],i)=>fade(T.a(6,d),()=>{const o=(1-T.a(6,d))*200;wire([[x+30+o,190],[x+130+o,250],[x+30+o,310],[x+130+o,370],[x+30+o,430]],c,{w:i?18:12,r:40});tag(t,x+80+o,495,{size:36})}))});
  fade(T.on(7),()=>{source(150,300,1,{gnd:0});wire([[230,228],[1130,228]],C.hot,{});wire([[230,316],[280,316],[280,500],[1130,500]],C.neu,{});flow([[230,228],[1130,228]],{flow:130,w:10});flow([[1130,500],[280,500],[280,316],[230,316]],{flow:130,w:10});wire([[1130,228],[1130,310]],C.hot);wire([[1130,410],[1130,500]],C.neu);lamp(1130,360,1,1,{base:0});[480,800].forEach((x,i)=>{wire([[x+24,228],[x+24,300]],C.hot);wire([[x-24,500],[x-24,420]],C.neu);nut(x+24,238,.8,C.red,Math.PI);nut(x-24,490,.8,C.yel);recep(x,364,.95,{dead:i===0})});fade(T.a(7,1),()=>{no(480,364,1.8);tag("Failed",480,135,{size:42,bg:C.bad,c:"#fff",line:0});tag("Still working",960,135,{size:42,bg:C.ok,c:"#fff",line:0})})});
};

VID.fill=()=>{
  const cnt=[[1,"2 hots",2,1.4],[1,"2 neutrals",2,2.4],[2,"All grounds",1,.4],[3,"1 receptacle",2,.2]];
  const box=()=>{for(const x of[270,450])wire([[x,72],[x,190]],NMY,{w:46,cap:"butt"});rr(120,170,480,400,14,PLAS,C.ink,5);rr(140,190,440,360,8,"#1f4e7c",C.ink,3);const hl=k=>T.i===k?1+.25*Math.sin(T.t*7):1;
    [270,450].forEach(x=>{wire([[x-14,190],[x-14,250],[x-60,300],[x-60,330]],C.hot,{w:12*hl(1),r:20});wire([[x+14,190],[x+14,250],[x+50,300],[x+50,330]],C.neu,{w:12*hl(1),r:20});wire([[x,190],[x,330]],C.cu,{w:7*hl(2)})});recep(360,440,1.05*(T.i===3?1+.05*Math.sin(T.t*7):1))};
  fade(T.on(0,0),()=>{at(640,310,1,()=>{rr(-190,-220,380,460,22,PLAS,C.ink,6);rr(-160,-190,320,400,12,"#1f4e7c",C.ink,4);fade(T.a(0,2.8),()=>{rr(-120,-70,240,130,8,"rgba(255,255,255,.12)","#9cc4e8",3);tx("18.0 CU IN",0,-5,52,{c:"#fff"})})});fade(T.a(0,3.6),()=>{arrow(1010,305,780,305,{c:C.bad,w:9});tx("Size is\ninside",1110,305,56)})});
  fade(T.on(1,4),()=>{box();cnt.forEach(([k,t,n,d],i)=>fade(T.a(k,d),()=>{const y=130+i*88;tx(t,700,y,50,{a:"left"});tx(String(n),1160,y,60)}));fade(T.a(4,3.6),()=>{poly([[700,470],[1190,470]],null,C.ink,5,1);tx("Total",700,530,60,{a:"left"});tx("7",1160,530,84,{c:C.bad})})});
  fade(T.on(5,5),()=>{tx("12 gauge = 2.25 cubic inches each",640,190,60);fade(T.a(5,3),()=>tx("7 × 2.25 = 15.75",640,360,120));fade(T.a(5,5.4),()=>tag("The box must hold at least 15.75",640,510,{size:50,bg:C.yel}))});
  fade(T.on(6,6),()=>{tx("You need 15.75",640,115,56);[[370,"18",1,.2,1.15],[900,"14",0,2.7,.95]].forEach(([x,t,g1,d,s])=>fade(T.a(6,d),()=>{rr(x-120*s,330-150*s,240*s,300*s,14,PLAS,C.ink,5);rr(x-100*s,330-130*s,200*s,260*s,8,"#1f4e7c",C.ink,3);tx(t,x,315,110*s,{c:"#fff"});tx("cu in",x,390,40,{c:"#fff"});(g1?ok:no)(x+170*s,220,1.8);tx(g1?"Works":"Too small",x,545,54)}))});
  fade(T.on(7),()=>{tx("14 gauge = 2 cubic inches each",640,170,64);fade(T.a(7,2.4),()=>{wire([[330,370],[330,520]],C.cu,{w:12});wire([[290,280],[322,330]],C.cu,{w:12});wire([[370,280],[338,330]],C.cu,{w:12});nut(330,345,1.7,C.gnd,Math.PI);tag("Pigtail",190,460,{size:42});arrow(262,460,318,460,{w:6});tx("Doesn't count",800,400,84)})});
};

VID.recep=()=>{
  const S=2.45,X=640,Y=335,sc=(dx,dy)=>[X+dx*S,Y+dy*S],br=sc(51,-36),sv=sc(-51,-36),gr=sc(-44,80);
  fade(T.on(0,0),()=>{[["Off",()=>brk(270,300,1.5,0)],["Locked",()=>lock(640,304,1.7,1)],["Tested",()=>meter(1010,304,.82,"0.0",{mode:0,unit:"AC"})]].forEach(([t,f],i)=>grow(T.a(0,.4+i*.7),270+i*370,300,()=>{f();tx(t,270+i*370,475,54)}))});
  fade(T.on(1,1),()=>{recep(X,Y,S,{screws:1});[[1.6,"Brass: HOT",br,900,C.hot,"#fff"],[3,"Silver: NEUTRAL",sv,190,C.door,C.ink],[4.4,"Green: GROUND",gr,190,C.gnd,"#fff"]].forEach(([d,t,p,x,b,c])=>fade(T.a(1,d),()=>{arrow(x>640?x-50:x+(t[0]==="S"?160:150),p[1],p[0]+(x>640?26:-26),p[1],{c:C.bad,w:8});tag(t,x+(x>640?80:0),p[1],{size:46,bg:b,c})}))});
  fade(T.on(2,2),()=>{const hook=(x,cw)=>{const p=[];for(let i=0;i<=20;i++){const a=(cw?1:-1)*(i/20*4.7)+(cw?Math.PI:0);p.push([x+Math.cos(a)*78,300+Math.sin(a)*78])}wire([[x+(cw?-78:78),560],...p],C.cu,{w:22,r:4});circ(x,300,56,C.brass,C.ink,4);poly([[x-36,300],[x+36,300]],null,C.ink,9,1);const q=(T.t*1.6)%(Math.PI*2);g.strokeStyle=C.bad;g.lineWidth=9;g.lineCap="round";g.beginPath();g.arc(x,300,118,q,q+1.6);g.stroke();const e=q+1.75;poly([[x+Math.cos(e+.08)*118,300+Math.sin(e+.08)*118],[x+Math.cos(e-.14)*102,300+Math.sin(e-.14)*102],[x+Math.cos(e-.14)*134,300+Math.sin(e-.14)*134]],C.bad)};
    fade(T.a(2,.2),()=>{hook(350,1);ok(530,200,1.7);tx("Clockwise.\nPulls in.",590,470,48)});fade(T.a(2,2.8),()=>{hook(960,0);no(780,200,1.7);tx("Backwards.\nPushes out.",830,470,48)})});
  fade(T.on(3,7),()=>{
    const k4=T.a(4,.2,.6),k4b=T.a(4,1.6,.6),g3=T.i>3?1:T.a(3,.2,.7),set=T.i===6?T.a(6,.5,.8):T.i>6?1:0;
    if(T.i<6){wire([[640,72],[640,96],[290,96],[290,gr[1]],[gr[0],gr[1]]],C.cu,{w:11,p:g3,r:40});wire([[618,72],[618,120],[400,120],[400,sv[1]],[sv[0],sv[1]]],C.neu,{w:15,p:k4,r:40});wire([[662,72],[662,120],[950,120],[950,br[1]],[br[0],br[1]]],C.hot,{w:15,p:k4b,r:40})}
    if(T.i<6){recep(X,Y+8,S*.94,{screws:1});rr(580,40,120,60,0,NMW,C.ink,4)}
    if(T.i===3||T.i===4){fade(T.on(3),()=>tag("Bare to green",140,500,{size:42,bg:C.gnd,c:"#fff",line:0}));fade(T.a(4,.4),()=>tag("White to silver",140,300,{size:42}));fade(T.a(4,1.8),()=>tag("Black to brass",1090,300,{size:42,bg:C.hot,c:"#fff"}))}
    fade(T.on(5,5),()=>{const a=Math.sin(T.t*3)*.12;at(br[0]+6,br[1]+6,1,()=>{rr(4,-7,130,14,3,C.steel,C.ink,3);rr(130,-26,170,52,16,C.red,C.ink,4);circ(166,0,18,"#fff",C.ink,3);poly([[166,0],[166+Math.cos(a-1.2)*13,Math.sin(a-1.2)*13]],null,C.ink,3,1)});tx("Tighten to the\ntorque it calls for",1060,440,46)});
    if(T.i>=6){fade(T.on(6,6),()=>{jbox(490,100,300,480,PLAS);rr(510,120,260,440,6,"#1f4e7c",C.ink,3);if(set<.95){[[C.cu,-60],[C.neu,-20],[C.hot,40]].forEach(([c,d],i)=>{const q=[[640+d,560]];for(let j=0;j<4;j++)q.push([640+d+(j%2?26:-26)*(1+set),480-j*70]);wire(q,c,{w:12,r:24})})}at(640,330,lerp(1.5,2.05,set),()=>recep(0,0,1));fade(set,()=>{ok(930,330,2);tx("Straight",930,430,54)})});
      fade(T.on(7),()=>{const n=T.i===7?Math.min(2,Math.floor(T.s(7)/T.len(7)*3)):0,R=[["Hot to neutral","120","h","n"],["Hot to ground","120","h","g"],["Neutral to ground","0.0","n","g"]];recep(860,310,2);meter(330,300,1.2,R[n][1],{mode:0,unit:"AC"});leads(330,300,1.2,hole(860,310,2,R[n][2]).concat(200),hole(860,310,2,R[n][3]).concat(230));tag(R[n][0]+": "+(n<2?"120":"0"),610,540,{size:42,bg:C.yel})})}
  });
};

VID.switch=()=>{
  const p1=T.i>1?1:T.a(1,.3,.9),p2=T.i>2?1:T.a(2,.2,1.1),p3=T.i>3?1:T.a(3,.2,1.6),on=T.is(4)?T.a(4,.5,.2):T.is(5)?1-T.a(5,.3,.2):0,run=on>.9?150:0;
  fade(T.on(0,5),()=>{source(170,330,1,{gnd:0});const g0=T.i===0?.22:1,all=T.i===0;
    fade(all?.22:1,()=>{wire([[250,258],[500,258]],C.hot,{p:all?1:p1,flow:run});wire([[640,258],[1010,258],[1010,310]],C.red,{p:all?1:p2,flow:run});wire([[1010,410],[1010,500],[360,500],[360,346],[250,346]],C.neu,{p:all?1:p3,flow:run})});
    gapSwitch(500,640,258,on);toggle(500,140,.62,on);lamp(1010,360,1.05,on,{base:0});
    fade(T.on(0,0),()=>tag("Hot goes through the switch",640,420,{size:46,bg:C.yel}));fade(T.on(1,1),()=>tag("Hot from the panel",400,325,{size:40,bg:C.hot,c:"#fff"}));fade(T.on(2,2),()=>tag("Switched hot",830,200,{size:40,bg:C.red,c:"#fff"}));fade(T.on(3,3),()=>tag("Neutral. No stop at the switch.",680,430,{size:42}));fade(T.on(4,4),()=>tag("ON",640,400,{size:64,bg:C.ok,c:"#fff",line:0}));fade(T.on(5,5),()=>{tag("OFF",640,400,{size:64,bg:C.hot,c:"#fff"});fade(T.a(5,2),()=>{ok(1130,300,1.2);tx("No power\nhere",1160,390,40)})})});
  fade(T.on(6),()=>{const s=1-T.a(6,.9,.3);source(170,330,1,{gnd:0});wire([[250,258],[1010,258],[1010,310]],C.hot,{flow:s>.9?150:0});wire([[1010,410],[1010,500],[640,500]],C.neu,{flow:s>.9?150:0});wire([[500,500],[360,500],[360,346],[250,346]],C.neu,{flow:s>.9?150:0});gapSwitch(500,640,500,s);lamp(1010,360,1.05,s>.9?1:0,{base:0});
    fade(T.on(6,6)*T.a(6,1.6),()=>{no(570,400,1.5);tag("Wrong: neutral switched",590,330,{size:38})});fade(T.a(6,3),()=>{circ(1010,360,64+4*Math.sin(T.t*8),null,C.bad,8);tag("Off, but still HOT",790,185,{size:46,bg:C.bad,c:"#fff",line:0})});
    fade(T.on(7),()=>{person(1175,440,.95,{l:[-112,-80],sad:1,glasses:0,hat:0});bolt(1085,285,1.2);fade(T.a(7,2.5),()=>tag("Always switch the hot",650,350,{size:52,bg:C.ok,c:"#fff",line:0}))})});
};

VID.threeway=()=>{
  const c1=[370,278],a1=[500,215],b1=[500,341],c2=[910,278],a2=[780,215],b2=[780,341],BL="#2b6fb5";
  const f1=T.i===6?T.a(6,.5,.25):T.i>6?1:0,f2=T.i===6?T.a(6,T.len(6)*.58,.25):T.i>6?1:0,same=Math.abs(f1-f2)<.05,on=T.is(5,6)&&same,run=on?150:0;
  const sw=(x1,c,a,b,f)=>{rr(x1,170,190,216,12,C.door,C.ink,4);const e=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];poly([c,e],null,C.ink,13,1);poly([c,e],null,"#6a777c",8,1);circ(...c,13,"#23282a",C.ink,3);circ(...a,12,C.brass,C.ink,3);circ(...b,12,C.brass,C.ink,3)};
  fade(T.on(0,0),()=>{const st=[];for(let i=0;i<8;i++)st.push([300+i*80,560-i*44],[380+i*80,560-i*44]);poly([[300,596],...st,[1280,560-7*44],[1280,596]],"#d3c6a8",C.ink,4);toggle(200,400,.8,1);tag("Bottom",200,300,{size:40});toggle(1090,160,.7,1);tag("Top",1190,160,{size:40});lamp(620,190,1.1,.5+.5*Math.sin(T.t*3)>.5?1:0)});
  fade(T.on(1),()=>{
    const sim=T.i<2,swp=T.on(7);if(!sim){source(130,350,1,{gnd:0});wire([[210,278],c1],C.hot,{p:T.i>2?1:T.a(2,.3,.8),flow:run});
      const t=T.i>3?1:T.a(3,.1,.8);wire([a1,a2],C.red,{p:t,flow:on&&f1<.5?150:0});wire([b1,b2],BL,{p:t,flow:on&&f1>.5?150:0});
      wire([c2,[1130,278],[1130,320]],C.hot,{p:T.i>4?1:T.a(4,.3,.8),flow:run});wire([[1130,420],[1130,530],[280,530],[280,366],[210,366]],C.neu,{p:T.i>4?1:T.a(4,2.6,1.2),flow:run});lamp(1130,370,1.05,on?1:0,{base:0})}
    fade(sim?1:1,()=>{sw(340,c1,a1,b1,f1);sw(750,c2,a2,b2,f2)});
    fade(T.on(1,1),()=>{fade(T.a(1,1.4),()=>{tag("Common",250,460,{size:46,bg:C.hot,c:"#fff"});arrow(290,425,c1[0]-6,c1[1]+22,{c:C.bad,w:7});arrow(985,425,c2[0]+8,c2[1]+22,{c:C.bad,w:7});tag("Common",1020,460,{size:46,bg:C.hot,c:"#fff"})});fade(T.a(1,3),()=>{tag("Travelers",640,278,{size:46,bg:C.brass});for(const p of[a1,b1])arrow(560,278,p[0]+16,p[1]+(p===a1?10:-10),{c:C.bad,w:6});for(const p of[a2,b2])arrow(720,278,p[0]-16,p[1]+(p===a2?10:-10),{c:C.bad,w:6})})});
    fade(T.on(2,2),()=>tag("Hot to common",420,450,{size:46,bg:C.hot,c:"#fff"}));fade(T.on(3,3),()=>tag("Two travelers",640,450,{size:46,bg:C.yel}));fade(T.on(4,4),()=>tag("Common to the light",850,450,{size:46,bg:C.hot,c:"#fff"}));
    fade(T.on(5,6),()=>tag(on?"Same traveler: ON":"Different: OFF",640,450,{size:52,bg:on?C.ok:C.hot,c:"#fff",line:0}));fade(swp,()=>{tag("Works only sometimes?",640,440,{size:46,bg:C.yel});fade(T.a(7,2),()=>{circ(...c1,30,null,C.bad,7);circ(...a1,30,null,C.bad,7);arrow(390,235,466,205,{c:C.bad,w:7,both:1});tag("Swapped?",430,125,{size:42,bg:C.bad,c:"#fff",line:0})})})});
};

/* the front of a GFCI receptacle */
function gfciFront(x,y,s=1,o={}){at(x,y,s,()=>{rr(-60,-110,120,220,12,C.door,C.ink,4);[-62,62].forEach(v=>{rr(-21,v-20,7,24,1,C.ink);rr(14,v-18,7,20,1,C.ink);g.beginPath();g.arc(0,v+18,7,Math.PI,0);g.lineTo(7,v+24);g.lineTo(-7,v+24);g.closePath();g.fillStyle=C.ink;g.fill()});rr(-40,-20,80,17,3,o.press?"#8b9498":"#2b3336",C.ink,2);tx("TEST",0,-11,13,{c:"#fff"});rr(-40,4-(o.out?0:0),80,17,3,C.red,C.ink,2);tx("RESET",0,13,13,{c:"#fff"});circ(48,-96,4,o.lit?"#39d07a":"#7d898e",C.ink,1.5)})}
VID.gfci=()=>{
  const trip=T.i===3?T.a(3,2.2,.15):T.i===4?1:0,leak=T.is(2)?T.a(2,.7,.4):T.is(3)?1:T.is(4)?0:0,run=trip>.5?0:110;
  fade(T.on(0,4),()=>{source(130,330,1,{gnd:0});const L=430,R=690;
    wire([[210,258],[L+40,258]],C.hot,{flow:run});wire([[R-40,258],[1080,258],[1080,300]],C.hot,{flow:run});wire([[1080,400],[1080,470],[830,470],[830,346],[R-40,346]],C.neu,{flow:run});wire([[L+40,346],[210,346]],C.neu,{flow:run});lamp(1080,350,1.05,trip>.5?0:1,{base:0});
    rr(L,150,R-L,270,14,"#eef2f2",C.ink,5);tx("GFCI",560,182,36);gapSwitch(470,540,258,1-trip);gapSwitch(470,540,346,1-trip);wire([[548,258],[650,258]],C.hot,{flow:run});wire([[548,346],[650,346]],C.neu,{flow:-run});g.strokeStyle=C.ink;g.lineWidth=17;g.beginPath();g.ellipse(610,302,20,78,0,0,7);g.stroke();g.strokeStyle=C.yel;g.lineWidth=11;g.stroke();
    if(T.i<4){const b=leak>.5;tag("Out: 5.000 A",322,205,{size:34,bg:C.door});tag(b?"Back: 4.994 A":"Back: 5.000 A",322,400,{size:34,bg:b?C.bad:C.door,c:b?"#fff":C.ink,line:b?0:undefined});fade(T.on(1,1),()=>{ok(560,480,1.4);tx("They match",560,545,46)});fade(T.on(2,3)*leak*(1-trip),()=>tx("Not a match",560,545,46,{c:C.bad}));if(T.i===3)fade(trip,()=>tag("OFF",560,480,{size:56,bg:C.hot,c:"#fff"}))}
    if(leak>0)fade(leak,()=>{person(910,420,.92,{l:[-40,-150],sad:1,glasses:0,hat:0});g.fillStyle="#9c8f78";g.fillRect(840,570,430,34);if(trip<.5){flow([[873,262],[880,340],[905,420],[892,550],[930,588],[1260,588]],{flow:140,w:10,r:20});bolt(850,210,1)}});
    if(T.i===4){tx("A 15 amp breaker",560,480,46);tx("trips far above 0.006 A",560,540,46,{c:C.bad});circ(130,258,74,null,C.yel,8)}});
  fade(T.on(5,5),()=>{tx("From the back",640,108,40,{c:C.soft});rr(520,140,240,430,14,"#dfe5e7",C.ink,5);[[210,"LINE",1.2],[430,"LOAD",2.9]].forEach(([y,t,d],i)=>{rr(560,y,160,76,6,i?C.yel:C.door,C.ink,3);tx(t,640,y+39,50);rr(500,y+24,22,28,4,C.brass,C.ink,3);rr(758,y+24,22,28,4,C.silver,C.ink,3);fade(T.a(5,d),()=>{const Y=y+38;wire([[i?500:120,Y],[i?120:500,Y]],C.hot,{w:13,flow:110});wire([[i?780:1160,Y],[i?1160:780,Y]],C.neu,{w:13});tag(i?"To what's next":"From the panel",290,Y-60,{size:42,bg:i?C.yel:C.door});if(i)tag("Protected too",980,Y-60,{size:42,bg:C.ok,c:"#fff",line:0})})})});
  fade(T.on(6,6),()=>{gfciFront(260,330,1.9,{lit:1});["Outside","Kitchens","Baths","Garages","Basements"].forEach((t,i)=>grow(T.a(6,[1.2,2.4,3.2,3.9,4.5][i]),760+(i%2)*300,160+Math.floor(i/2)*150,()=>tag(t,i===4?900:750+(i%2)*300,160+Math.floor(i/2)*150,{size:60})))});
  fade(T.on(7),()=>{const k=T.s(7)>.6;gfciFront(420,335,2.1,{press:k&&T.s(7)<1.3,lit:!k});fade(T.a(7,.2),()=>arrow(730,312,520,312,{c:C.bad,w:11}));tx("Press TEST\nonce a month",970,240,66);fade(T.a(7,2),()=>tag("Won't trip? Replace it.",960,440,{size:50,bg:C.yel}))});
};

VID.service=()=>{
  const k=T.i,off=T.i>=6?T.a(6,.5,.25):0,live=C.red,hl=i=>k===i;
  g.fillStyle="#9fb28a";g.fillRect(0,570,560,34);g.fillStyle="#d9d2c2";g.fillRect(560,70,720,534);g.fillStyle=C.ink;g.fillRect(556,70,5,534);
  rr(88,96,26,500,3,C.wood2,C.ink,4);rr(40,120,122,16,3,C.wood2,C.ink,3);rr(120,190,76,130,14,"#aeb9bd",C.ink,4);wire([[0,112],[60,112]],C.hot,{w:7});wire([[60,112],[140,140],[150,190]],C.hot,{w:6});
  const drop=[[196,240],[330,275],[450,190],[480,190],[480,262]];wire(drop,C.hot,{w:18,r:40,flow:off>.5?0:120});rr(456,176,48,26,6,C.steel,C.ink,3);
  rr(425,262,110,140,12,"#c2ccd0",C.ink,4);circ(480,322,40,"#eef5f7",C.ink,4);const w=(T.t*2)%(Math.PI*2);poly([[480,322],[480+Math.cos(off>.5?0:w)*28,322+Math.sin(off>.5?0:w)*28]],null,C.bad,5,1);
  wire([[480,402],[480,440],[610,440],[610,120],[845,120]],C.hot,{w:18,r:30,flow:off>.5?0:120});
  rr(660,90,370,490,10,"#b9c3c7",C.ink,5);
  for(const x of[800,890]){rr(x-11,176,22,330,2,off>.5?C.silver:C.cu,C.ink,3)}
  brk(845,140,1.2,1-off,"200");
  [[755,250],[755,325],[755,400],[755,475],[935,250],[935,325],[935,400]].forEach(([x,y],i)=>brk(x,y,.72,1,["15","20","20","15","15","20","15"][i]));rr(715,530,260,24,3,C.silver,C.ink,3);tx("NEUTRAL",845,543,19);
  const r=off>.5?0:120;wire([[991,250],[1150,250],[1150,190]],C.hot,{flow:k>=5?r:0});wire([[991,400],[1190,400],[1190,440]],C.hot,{flow:0});wire([[1100,150],[1060,150],[1060,543],[975,543]],C.neu,{flow:k>=5?r:0});wire([[1160,500],[1060,500]],C.neu);lamp(1150,150,.95,k>=5&&off<.5?1:0,{base:0});recep(1190,490,.75);
  const ring=(i,x,y,rad,t,tx1,ty)=>fade(T.on(i,i),()=>{circ(x,y,rad+4*Math.sin(T.t*6),null,C.bad,8);tag(t,tx1,ty,{size:42,bg:C.yel})});
  ring(1,158,255,92,"Transformer",340,130);ring(2,480,332,92,"Meter",480,500);fade(T.on(3,3),()=>{rr(738,95,214,90,10,null,C.bad,8);tag("Main breaker",460,125,{size:42,bg:C.yel})});
  fade(T.on(4,4),()=>{for(const x of[800,890])rr(x-18,170,36,342,4,null,C.bad,7);tag("Two hot bars",420,520,{size:42,bg:C.yel});arrow(530,520,776,498,{c:C.bad,w:8})});
  fade(T.on(5,5),()=>tag("Out and back",1165,335,{size:42,bg:C.yel}));
  if(k>=6){fade(T.a(6,1),()=>tag("Dead",1165,335,{size:42,bg:C.hot,c:"#fff"}));fade(T.a(6,2.6),()=>{wire([[480,440],[610,440],[610,120],[750,120]],live,{w:18,r:30});wire(drop,live,{w:18,r:40});rr(456,176,48,26,6,C.steel,C.ink,3);rr(425,262,110,140,12,"#c2ccd0",C.ink,4);circ(480,322,40,"#eef5f7",C.ink,4);if(k<8)circ(610,250,56+4*Math.sin(T.t*8),null,C.bad,8);tag("Still LIVE",330,125,{size:50,bg:C.bad,c:"#fff",line:0})});fade(T.on(7,7),()=>{no(845,340,3.4)});
    fade(T.on(8),()=>{const cut=T.a(8,2.4,.25);fade(cut,()=>wire([[540,440],[610,440],[610,120],[750,120]],C.hot,{w:18,r:30}));rr(400,412,160,84,10,"#c2ccd0",C.ink,4);brk(480,454,.9,1-cut,"200");grow(T.a(8,1),350,535,()=>tag("EMERGENCY DISCONNECT",350,535,{size:36,bg:C.bad,c:"#fff",line:0}))})}
};
