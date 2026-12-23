/* Scenes 1 to 11: safety, measuring and how electricity works */
/* a small panel: breaker, neutral bar, ground bar. Wires leave from its right side */
function source(x,y,on=1,o={}){rr(x-80,y-125,160,250,8,"#b9c3c7",C.ink,4);brk(x,y-72,.82,on,o.amps||"15");rr(x-56,y+4,112,22,3,C.silver,C.ink,2.5);tx("NEUTRAL",x,y+16,16);if(o.gnd!==0){rr(x-56,y+68,112,22,3,C.gnd,C.ink,2.5);tx("GROUND",x,y+80,16,{c:"#fff"})}}
const hole=(x,y,s,w)=>w==="n"?[x-16*s,y-47*s]:w==="h"?[x+16*s,y-47*s]:[x,y-22*s];

VID.shock=()=>{
  fade(T.on(0,0),()=>{wire([[326,258],[326,170],[920,170],[920,290]],C.red,{flow:150});wire([[920,410],[920,520],[190,520],[190,170],[274,170],[274,258]],C.hot,{flow:150});battery(300,350,1.25);lamp(920,345,1.25,1,{base:0});tx("A complete path",610,345,48)});
  fade(T.on(1,1),()=>{g.fillStyle="#9fb28a";g.fillRect(0,570,W,40);for(const x of[200,1080]){rr(x-14,190,28,400,3,C.wood2,C.ink,3);rr(x-60,214,120,16,3,C.wood2,C.ink,3)}wire([[80,212],[640,250],[1200,212]],C.hot,{r:400,w:8});
    at(640,196,1.7,()=>{poly([[-36,-6],[-62,-14],[-60,2]],"#5a4a78",C.ink,2.5);g.beginPath();g.ellipse(-8,-4,32,19,-.15,0,7);g.fillStyle="#6d5a92";g.fill();g.strokeStyle=C.ink;g.lineWidth=2.5;g.stroke();circ(24,-20,13,"#6d5a92",C.ink,2.5);poly([[36,-22],[50,-17],[36,-14]],C.yel,C.ink,2);circ(28,-23,2.5,"#fff");poly([[-10,14],[-10,26]],null,C.ink,3,1);poly([[0,14],[0,26]],null,C.ink,3,1)});
    tag("One wire, nothing else. No path.",640,400,{size:38})});
  fade(T.on(2,2),()=>{g.fillStyle="#9c8f78";g.fillRect(0,548,W,64);wire([[120,300],[528,300]],C.hot,{w:14});const p=T.a(2,.8,.8);person(620,383,1.05,{l:[-88,-78],sad:1,glasses:0,hat:0});
    if(p>.5){flow([[120,300],[528,302],[590,365],[618,440],[600,548],[640,588],[1100,588]],{flow:230,w:15,r:30});bolt(500,240,1.1)}tag("HOT",190,250);tag("Ground",980,520,{bg:C.gnd,c:"#fff",line:0});fade(p,()=>tag("You're the path",890,300,{size:42,bg:C.bad,c:"#fff",line:0}))});
  fade(T.on(3,3),()=>{wire([[90,300],[473,300]],C.hot,{w:14});rr(842,215,190,170,8,"#b9c3c7",C.ink,4);tx("Metal box",950,350,26);person(655,390,1.3,{l:[-140,-70],r:[146,-62],sad:1,glasses:0,hat:0});
    flow([[90,300],[473,300],[570,365],[655,385],[745,365],[845,310],[1030,310]],{flow:230,w:15,r:30});heart(655,392,1.9+.18*Math.sin(T.t*9));tag("HOT",170,250);tag("Across the heart",655,140,{size:42,bg:C.bad,c:"#fff",line:0})});
  fade(T.on(4,6),()=>{title("How much is too much?",112);const rows=[[4,"About 10 mA","Muscles lock. You can't let go.",60,C.yel],[5,"About 100 mA","Can kill",170,C.bad],[6,"15,000 mA","What a 15 amp breaker lets through",860,C.steel]];
    rows.forEach(([k,a,b,w,c],i)=>fade(T.a(k,.2),()=>{const y=200+i*130;tx(a,70,y,44,{a:"left"});tx(b,330,y,34,{a:"left",body:1,c:C.soft});rr(70,y+30,Math.max(8,w*1.3*T.a(k,.3,i===2?1.6:.6)),36,4,c,C.ink,3)}))});
  fade(T.on(7),()=>{const y=300;[["Turn it off",()=>brk(270,y,1.5,1-T.a(7,.5,.3))],["Lock it",()=>lock(640,y+4,1.7,T.a(7,1.2,.4))],["Test it",()=>meter(1010,y+4,.82,"0.0",{mode:0,unit:"AC"})]].forEach(([t,f],i)=>grow(T.a(7,.15+i*.75),270+i*370,y,()=>{f();tx(t,270+i*370,470,46)}));fade(T.a(8),()=>tag("Never be the path",640,550,{size:44,bg:C.yel}))});
};

VID.dead=()=>{
  const off=T.a(1,2.4,.3),lk=T.a(2,.8,.5);
  rr(60,120,230,440,10,"#b9c3c7",C.ink,4);tx("PANEL",175,150,26);brk(175,240,1.1,1-off,"20");tag("KITCHEN",175,304,{size:26});brk(175,400,1.1,1,"15");brk(175,490,1.1,1,"15");
  if(lk>0){grow(lk,232,240,()=>lock(236,244,.72,T.a(2,1.4,.3)));grow(T.a(2,1.6),330,290,()=>paperTag(334,290,1))}
  fade(T.on(2,2),()=>grow(T.a(2,2.4),600,350,()=>{person(600,360,1.2,{l:[-66,50],r:[74,-46]});at(690,300,1.3,()=>{circ(0,0,13,null,C.brass,6);rr(11,-4,38,8,2,C.brass,C.ink,2);rr(38,2,6,10,1,C.brass,C.ink,2)});tx("Your lock.\nYour tag.\nYour key.",980,340,64)}));
  fade(T.on(0,1),()=>{recep(1000,345,1.9);tx("KITCHEN",1000,150,40);fade(T.on(0,0),()=>tx("?",1170,340,190,{c:C.bad}));fade(T.on(1,1),()=>grow(T.a(1,.4),600,350,()=>{person(600,400,1.1,{l:[-66,50],r:[92,-54]});tag("Power going off!",600,180,{size:42,bg:C.yel})}))});
  fade(T.on(3),()=>{
    const live=T.is(3)||T.is(6),k5=T.is(5),half=T.s(5)>T.len(5)*.48,nm={h:"Hot",n:"Neutral",g:"Ground"};
    recep(490,290,1.15);tag("KNOWN LIVE",490,418,{size:26,bg:C.yel});recep(1090,290,1.35);tag("KITCHEN",1090,436,{size:26});
    meter(790,290,.95,live?"120":T.i===8?"---":"0.0",{mode:0,unit:"AC"});
    if(live)leads(790,290,.95,hole(490,290,1.15,"h").concat(200),hole(490,290,1.15,"n").concat(220));
    else if(T.i<7){const A=k5&&half?["n","g"]:k5?["h","g"]:["h","n"];leads(790,290,.95,hole(1090,290,1.35,A[0]).concat(215),hole(1090,290,1.35,A[1]).concat(235));tag(nm[A[0]]+" to "+nm[A[1]].toLowerCase()+": 0",1070,112,{size:36})}
    [[3,"LIVE"],[4,"DEAD"],[6,"LIVE"]].forEach(([k,t],i)=>{const x=540+i*250;fade(T.a(k,.3),()=>{tag(t,x,555,{size:36,bg:i===1?C.hot:C.yel,c:i===1?"#fff":C.ink});if(T.s(k)>1)ok(x+80,555,.85)})});
    fade(T.on(7,7),()=>grow(T.a(7,1.4),790,108,()=>tag("Safe to touch",790,108,{size:44,bg:C.ok,c:"#fff",line:0})));fade(T.on(8),()=>tag("Dead meter. Live wire.",790,108,{size:42,bg:C.bad,c:"#fff",line:0}))});
};

function rails(x1,y1,x2,y2,n,w,c,o={}){const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;for(let i=1;i<n;i++){const u=i/n,x=lerp(x1,x2,u),y=lerp(y1,y2,u);g.save();g.lineCap="round";g.strokeStyle=C.ink;g.lineWidth=11;g.beginPath();g.moveTo(x-nx,y-ny);if(o.bent===i)g.quadraticCurveTo(x+6,y+40,x+nx,y+ny);else g.lineTo(x+nx,y+ny);g.stroke();g.strokeStyle=c;g.lineWidth=6;g.stroke();g.restore()}
  for(const s of[-1,1])wire([[x1+nx*s,y1+ny*s],[x2+nx*s,y2+ny*s]],c,{w:9})}
VID.ladder=()=>{
  const F="#ef8a2c",floor=()=>{g.fillStyle="#b9b3a4";g.fillRect(0,560,W,44);g.fillStyle=C.ink;g.fillRect(0,558,W,4)};
  fade(T.on(0,0),()=>{floor();rr(860,90,420,470,0,"#d9d2c2",C.ink,4);rails(740,554,846,130,12,34,F);person(560,394,1.02,{r:[112,-30]});tag("Set it up right",300,170,{size:46,bg:C.yel})});
  fade(T.on(1,1),()=>{rails(330,560,330,90,10,150,F,{bent:4});rr(242,548,28,16,3,C.ink);[[1.6,"Bent rung",330,390],[2.7,"Missing foot",405,556],[3.8,"Broken lock",405,220]].forEach(([d,t,x,y])=>fade(T.a(1,d),()=>{circ(x,y,40,null,C.bad,7);poly([[x+42,y],[590,y]],null,C.bad,6,1);tag(t,590,y,{size:36,bg:C.bad,c:"#fff",line:0,a:"left"})}));rr(390,208,30,24,4,C.steel,C.ink,3);grow(T.a(1,5),1000,330,()=>at(1010,330,2.1,()=>{poly([[0,-60],[46,-36],[46,64],[-46,64],[-46,-36]],"#fff",C.ink,3);circ(0,-38,7,C.bg,C.ink,2);rr(-46,-16,92,30,0,C.bad);tx("DANGER",0,0,24,{c:"#fff"});tx("Out of\nservice",0,38,20)}))});
  fade(T.on(2,3),()=>{floor();const k=33.4,wx=900,gy=556,fx=wx-3*k,ty=gy-12*k;rr(wx,84,380,474,0,"#d9d2c2",C.ink,4);rails(fx-14,gy-4,wx-14,ty,12,30,F);
    if(T.is(2)){dim(fx-14,gy+24,wx-4,gy+24,"1",{p:T.a(2,.5),dx:-90,dy:-2,size:36});dim(wx+50,gy-2,wx+50,ty,"4",{p:T.a(2,1.4),dx:46,size:36});fade(T.a(2,1.6),()=>tx("1 foot out\nfor every\n4 feet up",430,320,66))}
    else{dim(wx+50,gy-2,wx+50,ty,"12 feet up",{p:T.a(3,.3),dx:110,size:38});dim(fx-14,gy+24,wx-4,gy+24,"3 feet out",{p:T.a(3,1.8),dx:-160,dy:-2,size:38});fade(T.a(3,1.8),()=>tx("12 ÷ 4 = 3",400,320,80))}});
  fade(T.on(4,4),()=>{floor();rr(860,270,420,290,0,"#d9d2c2",C.ink,4);poly([[830,270],[1290,270],[1290,170]],"#7c5a48",C.ink,4);rails(724,554,838,154,12,34,F);dim(960,268,960,156,"3 feet past the edge",{p:T.a(4,.9),dx:0,dy:-90,size:36});poly([[850,156],[980,156]],null,C.blue,3,1);tx("Something to hold\nas you step off",390,300,54)});
  const climb=(x,dx,l,r)=>{rails(x,600,x,80,11,150,F);person(x+dx,330,1.15,{l,r,back:1})};
  fade(T.on(5,5),()=>{climb(420,0,[-62,-52],[62,-98]);[[420-71,270,-1],[420+71,217,1],[420-26,512,-1]].forEach(([x,y,d],i)=>grow(T.a(5,1.3+i*.6),x,y,()=>{circ(x,y,30,null,C.ok,8);tag(String(i+1),x+d*(i===2?120:66),y,{size:36,bg:C.ok,c:"#fff",line:0})}));tx("Three points\nalways touching",890,310,70)});
  fade(T.on(6,6),()=>{const belt=x=>{rr(x-44,404,88,14,3,"#3a2c20",C.ink,2);rr(x-13,399,26,24,3,C.brass,C.ink,3)};climb(350,0,[-62,-52],[62,-98]);belt(350);ok(500,150,1.3);tag("Buckle between the rails",350,566,{size:32});fade(T.a(6,2.4),()=>{climb(880,100,[-112,-40],[108,-80]);belt(980);no(1080,150,1.3);tag("Too far. Move the ladder.",930,566,{size:32})})});
  fade(T.on(7),()=>{rails(330,540,330,110,9,130,F);rails(900,540,900,110,9,130,"#cfd6d8");tag("Fiberglass",330,562,{size:38});tag("Aluminum",900,562,{size:38});ok(480,200,1.6);fade(T.a(7,2),()=>{no(1050,200,1.6);bolt(1050,350,2+.15*Math.sin(T.t*20));flow([[835,110],[835,530]],{flow:260,w:12});flow([[965,110],[965,530]],{flow:260,w:12})})});
};

VID.tape=()=>{
  const X=200,K=880,Y=215,HGT=250,hs={8:150,4:115,2:85,1:55},lvOf=i=>i%8===0?8:i%4===0?4:i%2===0?2:1;
  const inch=(n0,f)=>{rr(-20,Y,W+40,HGT,0,"#f7cf35",C.ink,4);const line=(u,h,p,c=C.ink,w=6)=>{if(p<=0)return;const x=X+u*K;g.strokeStyle=c;g.lineWidth=w;g.lineCap="butt";g.beginPath();g.moveTo(x,Y);g.lineTo(x,Y+h*p);g.stroke()};[0,1].forEach(u=>{line(u,195,1,C.ink,8);tx(String(n0+u),X+u*K+32,Y+205,60)});f(line)};
  fade(T.on(0,6),()=>{inch(0,line=>{for(let i=1;i<16;i++){const lv=lvOf(i),k={8:1,4:2,2:3,1:4}[lv];line(i/16,hs[lv],T.i===0?1:T.a(k,.2+(i%5)*.05),T.i===k?C.bad:C.ink,lv===8?7:5)}});
    const lab=(k,arr)=>fade(T.on(k,k),()=>arr.forEach(([i,t],j)=>grow(T.a(k,.5+j*.12),X+i/16*K,Y-36,()=>tag(t,X+i/16*K,Y-36,{size:k===4?20:36,lw:k===4?1.5:2.5}))));
    lab(1,[[8,"1/2"]]);lab(2,[[4,"1/4"],[8,"2/4"],[12,"3/4"]]);lab(3,[...Array(7)].map((_,i)=>[2*i+2,(i+1)+"/8"]));lab(4,[...Array(15)].map((_,i)=>[i+1,(i+1)+"/16"]));
    fade(T.on(0,0),()=>tx("One inch, up close",640,140,50));
    fade(T.on(1,4),()=>tx(["","2 halves","4 quarters","8 eighths","16 sixteenths"][clamp(T.i,1,4)],640,535,54));
    fade(T.on(5,6),()=>{const x=X+9/16*K;poly([[x,Y+72],[x-20,Y+112],[x+20,Y+112]],C.bad,C.ink,3);fade(T.a(5,1.4),()=>tag("1/2",X+.5*K-20,Y-40,{size:40}));fade(T.on(6),()=>{arrow(X+.5*K+6,Y+175,x+4,Y+175,{c:C.bad,p:T.a(6,.3)});tag("9/16",x+50,Y-40,{size:46,bg:C.bad,c:"#fff",line:0});tx("1/2 is 8/16. One more makes 9/16.",640,535,46)})})});
  fade(T.on(7,7),()=>{inch(3,line=>{for(let i=1;i<16;i++)line(i/16,hs[lvOf(i)],1,C.ink,i===8?7:5)});[2,4,6].forEach((i,j)=>fade(T.a(7,1.5+j*.45),()=>tag(String(j+1),X+i/16*K,Y-36,{size:38,bg:C.yel})));const x=X+6/16*K;poly([[x,Y+120],[x-20,Y+160],[x+20,Y+160]],C.bad,C.ink,3);fade(T.a(7,3),()=>tx("3 inches + 3/8 = 3-3/8",640,535,58))});
  fade(T.on(8),()=>{[0,1,2,3].forEach(i=>stud(190+i*285,130,46,380));rr(150,230,980,50,3,"#f7cf35",C.ink,3);[0,1,2,3].forEach(i=>{const x=213+i*285;poly([[x,232],[x,278]],null,C.bad,5,1);tx(String(i*16),x+(i?28:20),256,30,{c:C.bad})});[0,1,2].forEach(i=>dim(213+i*285,390,213+(i+1)*285,390,"16 in",{p:T.a(8,.6+i*.4),size:38}));tx("16 inches on center",640,556,48)});
};

VID.volts=()=>{
  const nar=T.is(3)||T.is(5)?T.a(T.i,.7,.8):0,hi=T.is(4)?T.a(4,.5,.9):0,lv=lerp(150,60,hi),sp=T.is(3)||T.is(5)?lerp(1,.35,nar):lerp(1,1.9,hi);
  fade(T.on(0,5),()=>{rr(170,90,230,360,6,"#eef2f3",C.ink,5);g.fillStyle="#5fa9dc";g.fillRect(173,90+lv,224,357-lv);rr(396,376,700,70,0,"#5fa9dc",C.ink,5);g.fillRect(386,379,20,64);g.fillStyle="#5fa9dc";g.fillRect(386,379,20,64);
    const q=26*nar;if(nar>0){poly([[690,374],[725,376+q],[795,376+q],[830,374]],C.steel,C.ink,4);poly([[690,448],[725,446-q],[795,446-q],[830,448]],C.steel,C.ink,4)}
    /* the clock below adds up speed over time, so a change in speed never makes the dots jump */
    const base=T.t*120,extra=T.is(4)?T.s(4)*108*hi:(T.is(3)||T.is(5))?-T.s(T.i)*78*nar:0,off=((base+extra)%60+60)%60;
    for(let x=410+off;x<1090;x+=60){const k=x>690&&x<830?1-nar*.8*Math.min(1,(70-Math.abs(x-760))/40):1;[-18,18].forEach((d,i)=>circ(x-i*26,411+d*k,7,"#fff",C.blue,3))}
    for(let i=0;i<9;i++){const u=((T.t*1.3+i/9)%1);circ(1100+u*70*sp,411+u*u*170,9*(.5+sp/2),"#5fa9dc",C.blue,2)}
    const L=(k,t,s,x,y)=>fade(T.i>=k?T.a(k,.2):0,()=>{tag(t,x,y,{size:46,bg:T.i===k||(T.i===4&&k<3)||(T.i===5&&k>1)?C.yel:C.door});tx(s,x,y+60,30,{body:1})});
    L(1,"VOLTS","the push",285,500);L(2,"AMPS","how much flows",980,280);L(3,"OHMS","what slows it down",760,500);
    if(T.is(4))arrow(125,300,125,150,{c:C.bad,w:9,p:T.a(4,.4)});if(T.is(1))arrow(285,270,285,370,{c:C.bad,w:9,p:T.a(1,.6)})});
  fade(T.on(6),()=>{fade(T.on(6,6),()=>{tx("VOLTS  =  AMPS  ×  OHMS",640,170,84);[["the push",335],["the flow",625],["what slows it",935]].forEach(([t,x])=>tx(t,x,236,32,{body:1,c:C.soft}))});
    const tri=(x,y,hl)=>{poly([[x,y-140],[x+165,y+130],[x-165,y+130]],C.door,C.ink,6);poly([[x-84,y],[x+84,y]],null,C.ink,5,1);poly([[x,y],[x,y+130]],null,C.ink,5,1);tx("V",x,y-48,74);tx("A",x-62,y+70,74,{c:hl?C.bad:C.ink});tx("Ω",x+62,y+70,74)};
    if(T.i===6)tri(640,440);fade(T.on(7),()=>{tri(290,340,1);const row=(k,v,o,a,y)=>fade(T.a(k,1.2),()=>{tx(v+" volts  ÷  "+o+" ohms",880,y,58);tx("=  "+a,880,y+74,72,{c:C.bad})});row(7,12,6,"2 amps",190);row(8,12,12,"1 amp",410)})});
};

VID.circuit=()=>{
  const shut=T.i===2?1-T.a(2,.3,.35):1,short=T.is(4,5),trip=T.i===6?T.a(6,.3,.25):0,lit=T.is(0,1)?1:T.i===2?1-T.a(2,.45,.12):0;
  fade(T.on(0,6),()=>{
    const run=lit>.9?150:0,h1=[[280,258],[470,258]],h2=[[610,258],[1000,258],[1000,290]],n=[[1000,400],[1000,480],[380,480],[380,346],[280,346]],hot=!(T.i===6&&trip>.3);
    source(200,330,lerp(1,.5,trip),{gnd:0});wire(h1,C.hot,{flow:run});
    if(T.i===3){wire([[610,258],[780,258]],C.hot);wire([[850,276],[930,262],[1000,262],[1000,290]],C.hot,{r:14})}else wire(h2,C.hot,{flow:run});wire(n,C.neu,{flow:run});gapSwitch(470,610,258,shut);lamp(1000,345,1.05,lit,{base:0});
    fade(T.on(0,0),()=>{tag("Source",200,500,{size:34});tag("Switch",540,190,{size:34});tag("Load",1145,345,{size:34})});
    fade(T.on(1,1),()=>tag("CLOSED",660,375,{size:60,bg:C.ok,c:"#fff",line:0}));fade(T.on(2,2),()=>tag("OPEN",660,375,{size:60,bg:C.hot,c:"#fff"}));fade(T.on(3,3),()=>{circ(815,265,52,null,C.bad,7);tag("Also OPEN",660,375,{size:60,bg:C.hot,c:"#fff"})});
    if(short||T.i===6){const p=T.i>4?1:T.a(4,1.6,.4);wire([[690,258],[690,480]],C.red,{p,w:12});if(p>=1&&hot){const f={flow:520,w:12};flow([[280,258],[690,258]],f);flow([[690,258],[690,480]],f);flow([[690,480],[380,480],[380,346],[280,346]],f);spark(690,258,1.1);spark(690,480,1.1)}fade(T.i===6?trip:T.a(4,2),()=>tag(T.i===6?"Breaker trips":"SHORT",T.i===6?540:830,T.i===6?400:375,{size:T.i===6?46:52,bg:T.i===6?C.ok:C.bad,c:"#fff",line:0}))}
    if(T.i===6)circ(200,258,80*(1+.04*Math.sin(T.t*8)),null,C.yel,8)});
  fade(T.on(7),()=>[[340,"Light won't come on?",()=>{wire([[170,330],[290,330]],C.hot,{w:16});wire([[390,330],[510,330]],C.hot,{w:16})},"OPEN",.1],[940,"Trips right away?",()=>{wire([[770,300],[1110,300]],C.hot,{w:16});wire([[770,366],[1110,366]],C.neu,{w:16});spark(940,333,1.5)},"SHORT",2.4]].forEach(([x,t,f,r,d])=>fade(T.a(7,d),()=>{rr(x-270,120,540,430,12,C.door,C.ink,4);tx(t,x,185,48);f();tag("Think "+r,x,480,{size:52,bg:r==="OPEN"?C.hot:C.bad,c:"#fff",line:0})})));
};

VID.series=()=>{
  const plug=(x,y,on)=>lamp(x,y,.95,on,{base:0}),sock=(x,y,dx=-70,dy=0)=>{rr(x-26,y-26,52,52,8,C.door,C.ink,3);tx("empty",x+dx,y+dy,28,{c:C.bad})};
  fade(T.on(0,2),()=>{const out=T.i===2?T.a(2,.4,.4):0,run=out>.3?0:90;title("SERIES: one path",116);source(190,330,1,{gnd:0});wire([[270,258],[560,258]],C.hot,{flow:run});wire([[560,258],[900,258]],C.hot,{flow:run});wire([[900,258],[1080,258],[1080,490],[360,490],[360,346],[270,346]],C.neu,{flow:run});
    if(out<.5)plug(560,258,.35*(1-out));else sock(560,258,0,48);plug(900,258,out>.3?0:.35);fade(T.on(1,1),()=>{tag("60 V",560,370,{size:48,bg:C.yel});tag("60 V",900,370,{size:48,bg:C.yel})});if(out>.5)tag("Both dark",730,400,{size:50,bg:C.hot,c:"#fff"})});
  fade(T.on(3,5),()=>{const out=T.i===5?T.a(5,.4,.4):0,f={flow:140,w:10};title("PARALLEL: a path for each",116);source(190,330,1,{gnd:0});
    wire([[600,258],[940,258],[940,320]],C.hot,{flow:140});wire([[940,420],[940,500],[600,500]],C.neu,{flow:140});wire([[600,258],[600,320]],C.hot,out<.5?f:{});wire([[600,420],[600,500]],C.neu,out<.5?f:{});wire([[270,258],[600,258]],C.hot,{flow:140});wire([[600,500],[360,500],[360,346],[270,346]],C.neu,{flow:140});
    if(out<.5)plug(600,368,1-out);else sock(600,368);plug(940,368,1);fade(T.on(4),()=>{if(out<.5)tag("120 V",720,368,{size:48,bg:C.yel});tag("120 V",1060,368,{size:48,bg:C.yel})})});
  fade(T.on(6,6),()=>{title("Every one gets its own path: PARALLEL",116);source(170,330,1,{gnd:0});wire([[250,258],[1130,258]],C.hot);wire([[250,346],[300,346],[300,500],[1130,500]],C.neu);flow([[250,258],[1130,258]],{flow:120,w:10});flow([[1130,500],[300,500],[300,346],[250,346]],{flow:120,w:10});[450,690,910].forEach(x=>{wire([[x+26,258],[x+26,330]],C.hot);wire([[x-26,500],[x-26,420]],C.neu);recep(x,376,.74)});wire([[1130,258],[1130,330]],C.hot);wire([[1130,410],[1130,500]],C.neu);lamp(1130,372,.85,1,{base:0})});
  fade(T.on(7),()=>{const sh=1-T.a(7,2.8,.35),r=sh>.9?120:0;title("Switches and breakers: in SERIES with the load",116);source(170,330,1,{gnd:0});wire([[250,258],[470,258]],C.hot,{flow:r});wire([[610,258],[1000,258],[1000,310]],C.hot,{flow:r});gapSwitch(470,610,258,sh);wire([[1000,410],[1000,500],[350,500],[350,346],[250,346]],C.neu,{flow:r});lamp(1000,360,1.05,sh>.9?1:0,{base:0})});
};

VID.meter=()=>{
  const h2=T.len(2)*.5,dial=T.i<2?0:T.i===2?T.a(2,h2,.4):T.i===3?1:T.i===4?1+T.a(4,.4,.6):T.i<7?3:0,mode=Math.round(dial),beep=T.is(5)&&T.s(5)>1.6,s=1.32,mx=310,my=300,y=my+112*s;
  const rd=T.i<3?"0.0":T.i===3?(T.s(3)>1.8?"9.1":"0.0"):T.i===4?"OL":beep?"0.2":T.i<7?"OL":"---";
  meter(mx,my,s,rd,{mode,dial,beep,unit:["AC","DC","Ω","Ω"][mode]});const far=(a,b)=>leads(mx,my,s,a,b);
  fade(T.on(0,0),()=>{fade(T.a(0,.3),()=>{wire([[mx,y],[mx,y+80],[560,y+90],[720,500]],C.hot,{w:7,r:50});tag("Black: COM",860,500,{size:48,bg:C.hot,c:"#fff"})});fade(T.a(0,1.7),()=>{wire([[mx+52*s,y],[mx+52*s,y+34],[600,y+10],[720,370]],C.red,{w:7,r:50});tag("Red: V",820,350,{size:48,bg:C.red,c:"#fff"})})});
  fade(T.on(1,1),()=>{circ(mx,my+18*s,102,null,C.bad,8);arrow(620,my+24,430,my+24,{c:C.bad,w:9,p:T.a(1,.4)});tx("Setting first.\nThen touch the leads.",920,my+24,60)});
  fade(T.on(2,2),()=>{fade(T.a(2,.3),()=>{tx("V ~",680,215,90,{c:T.s(2)>h2?C.soft:C.bad});recep(880,215,.95);tx("AC: the building",1100,215,38,{body:1})});fade(T.a(2,h2),()=>{tx("V ⎓",680,450,90,{c:C.bad});battery(880,450,1.05);tx("DC: a battery",1100,450,38,{body:1})})});
  fade(T.on(3,3),()=>{battery(940,300,1.9);far([980,160,200],[900,160,235]);tag("DC",640,160,{size:52,bg:C.yel})});
  fade(T.on(4,4),()=>{brk(900,240,2.1,1-T.a(4,2.4,.3));tx("Power off first",900,400,72);tag("Ohms and continuity",900,490,{size:40})});
  fade(T.on(5,6),()=>{const cut=T.i===6;if(cut){wire([[700,300],[870,300]],C.red,{w:20});wire([[970,318],[1140,300]],C.red,{w:20});circ(920,304,62,null,C.bad,7)}else wire([[700,300],[1140,300]],C.red,{w:20});for(const x of[690,1150])rr(x-26,292,52,16,3,C.cu,C.ink,3);if(cut||T.s(5)>1.3)far([1160,300,240],[680,300,220]);tag(cut?"OL = open":"Beep = there's a path",920,170,{size:52,bg:cut?C.hot:C.ok,c:"#fff",line:0})});
  fade(T.on(7),()=>{recep(860,310,1.35);circ(mx-52*s,y,34,null,C.bad,8);wire([[mx-52*s,y],[mx-52*s,y+76],[660,y+84],[882,247]],C.red,{w:7,r:50});wire([[mx,y],[mx,y+40],[600,y+46],[838,247]],C.hot,{w:7,r:50});spark(860,240,1.3);no(1070,310,2.2);tag("Red in A on a live circuit = a short",880,130,{size:44,bg:C.bad,c:"#fff",line:0})});
};

function heater(x,y,s,on=1){at(x,y,s,()=>{rr(-70,-60,140,120,12,"#4a565b",C.ink,4);for(let i=0;i<4;i++)rr(-52,-42+i*22,104,10,5,on?"#ff6a3a":"#7d898e",C.ink,2);rr(-60,60,24,12,2,C.ink);rr(36,60,24,12,2,C.ink)})}
function micro(x,y,s,on=1){at(x,y,s,()=>{rr(-90,-54,180,108,8,"#dfe5e7",C.ink,4);rr(-76,-40,112,80,5,on?"#ffe08a":"#59666b",C.ink,3);rr(48,-40,30,20,3,"#2f3a3e");for(let i=0;i<3;i++)circ(63,-6+i*17,5,C.steel,C.ink,2)})}
VID.watts=()=>{
  const amps=T.i<2?0:T.i===2?12.5*T.a(2,3,1):T.i===3?8.3*T.a(3,2.2,1):T.i===4?lerp(0,20.8,T.a(4,.4,1.2)):T.i===5?20.8:0,over=amps>15,trip=over&&(T.i===5||T.s(4)>2.6);
  fade(T.on(0,5),()=>{brk(220,170,1.7,trip?.5:1,"15");const x=430,w=740,u=a=>x+a/24*w;rr(x,130,w,80,6,C.door,C.ink,4);const f=clamp(amps/24)*w;if(f>7){g.fillStyle=over?C.bad:C.ok;g.fillRect(x+3,133,f-6,74)}poly([[u(15),124],[u(15),216]],null,C.bad,7,1);tag("Limit: 15 amps",u(15),94,{size:30,bg:C.bad,c:"#fff",line:0});if(amps>.3)tx(amps.toFixed(1)+" amps",over?u(15)-12:amps>10?u(amps)-14:u(amps)+12,171,42,{a:over||amps>10?"right":"left",c:over||amps>10?"#fff":C.ink});
    fade(T.on(1,1),()=>tx("amps  =  watts  ÷  volts",640,400,92));
    if(T.is(2,5)){const h=T.i!==3,m=T.i>=3;if(h)fade(T.a(2,.2),()=>{heater(T.i===2?300:270,390,1.35,!trip);tx("1,500 W",T.i===2?300:270,515,44)});if(m)fade(T.a(3,.2),()=>{micro(T.i===3?300:610,390,1.3,!trip);tx("1,000 W",T.i===3?300:610,515,44)});
      fade(T.on(2,2)*T.a(2,1.6),()=>tx("1,500 ÷ 120 = 12.5",830,400,84));fade(T.on(3,3)*T.a(3,1.4),()=>tx("1,000 ÷ 120 = 8.3",830,400,84));fade(T.on(4,4),()=>{tx("12.5 + 8.3",990,360,68);tx("= 20.8 amps",990,440,80,{c:C.bad})});fade(T.on(5,5),()=>{ok(990,350,2);tx("Doing its job",990,450,62)})}});
  fade(T.on(6,6),()=>{[0,1].forEach(i=>{const y=200+i*230;brk(200,y,1.4,1,"15");wire([[312,y],[800,y]],C.hot,{flow:130,w:12});i?micro(930,y,1.15):heater(930,y,1.15);tx(i?"8.3 A":"12.5 A",1120,y,54)});tag("Two circuits",560,315,{size:50,bg:C.yel})});
  fade(T.on(7),()=>{tx("Runs 3 hours or more?",640,140,64);rr(240,240,800,90,6,C.door,C.ink,4);const p=T.a(7,2.4,1);g.fillStyle=C.ok;g.fillRect(243,243,Math.max(0,794*.8*p),84);poly([[880,226],[880,344]],null,C.ink,6,1);tx("15 amps",1040,212,34,{a:"right"});fade(p,()=>{tag("80% = 12 amps",880,385,{size:42,bg:C.yel});tx("15 × 0.80 = 12",640,500,80)})});
};

function coil(x,y,h,n){g.save();const s=h/n;for(const[w,c]of[[14,C.ink],[8,C.cu]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();for(let i=0;i<n;i++)g.arc(x,y+s*(i+.5),s/2,-Math.PI/2,Math.PI/2);g.stroke()}g.restore()}
VID.split=()=>{
  const Y=[170,330,490];
  fade(T.on(0,4),()=>{rr(80,100,220,450,12,"#a9b5ba",C.ink,5);tx("TRANSFORMER",190,128,28);[[0,C.hot,1],[2,C.red,1],[1,C.neu,2]].forEach(([i,c,k],j)=>{const lit=T.i===0||T.i>=k;fade(lit?1:.22,()=>wire([[i===1?216:204,Y[i]],[1010,Y[i]]],c,{p:T.i===0?T.a(0,.5+j*.5,.8):1,w:14}))});coil(200,Y[0],Y[2]-Y[0],8);
    house(1120,350,1.15);if(T.i>=1){tag("Leg A: HOT",440,Y[0]-40,{size:32});tag("Leg B: HOT",440,Y[2]+42,{size:32})}if(T.i>=2)tag("NEUTRAL",420,Y[1]-40,{size:32});
    fade(T.on(3,3),()=>{dim(620,Y[0]+10,620,Y[1]-10,"120 V",{size:52,p:T.a(3,.3),dx:100});dim(620,Y[1]+10,620,Y[2]-10,"120 V",{size:52,p:T.a(3,1),dx:100});fade(T.a(3,T.len(3)*.5),()=>{lamp(890,245,.6,1);recep(890,412,.58)})});
    fade(T.on(4,4),()=>dim(680,Y[0]+10,680,Y[2]-10,"240 V",{size:72,p:T.a(4,.3),dx:140,dy:-75,c:C.bad}))});
  fade(T.on(5,5),()=>{rr(230,90,820,480,10,"#b9c3c7",C.ink,5);tx("LEG A",460,125,34);tx("LEG B",820,125,34);rr(440,150,40,390,3,C.silver,C.ink,3);rr(800,150,40,390,3,C.silver,C.ink,3);fade(T.a(5,.2),()=>{brk(460,220,1.5,1,"15");tag("One leg: 120 V",460,300,{size:36,bg:C.yel})});fade(T.a(5,2.2),()=>{rr(330,360,630,84,6,C.hot,C.ink,3);rr(400,368,120,68,5,"#454f53");rr(760,368,120,68,5,"#454f53");rr(462,376,40,52,3,"#f3f6f6",C.ink,2);rr(822,376,40,52,3,"#f3f6f6",C.ink,2);poly([[500,402],[824,402]],null,"#f3f6f6",10,1);tx("30",368,402,32,{c:"#fff"});tag("Both legs: 240 V",645,496,{size:36,bg:C.yel})})});
  fade(T.on(6),()=>{wire([[560,200],[90,200],[90,420],[560,420]],C.hot,{w:14});tag("Same leg",240,310,{size:42});for(const v of[200,420])rr(556,v-8,40,16,3,C.cu,C.ink,3);if(T.i===6){meter(880,290,1.05,"0.0",{mode:0,unit:"AC"});leads(880,290,1.05,[590,200,330],[590,420,60]);fade(T.a(6,2.8),()=>{tag("Both still HOT",330,130,{size:46,bg:C.bad,c:"#fff",line:0});bolt(640,165,1.1);bolt(640,385,1.1)})}
    else{wire([[90,530],[560,530]],C.gnd,{w:14});rr(556,522,40,16,3,C.cu,C.ink,3);tx("Ground",200,566,30);meter(900,290,1.05,"120",{mode:0,unit:"AC"});const b=T.s(7)>1.8;leads(900,290,1.05,[590,b?420:200,b?60:330],[590,530,20]);tag("120 to ground. It's hot.",330,130,{size:42,bg:C.bad,c:"#fff",line:0})}});
};

VID.wire=()=>{
  const G=[["14","15",26],["12","20",34],["10","30",44]];
  fade(T.on(0,2),()=>{G.forEach(([n,a,r],i)=>{const x=280+i*360,k=T.i===0?T.a(0,.4+i*.4):i===0?1:T.i===2?.2+.8*T.a(2,.2+(i-1)*2):.2;fade(k,()=>{circ(x,260,r*2.3,C.hot,C.ink,4);circ(x,260,r*1.65,C.cu,C.ink,4);circ(x-r*.5,260-r*.5,r*.28,"rgba(255,255,255,.4)");tx(n+" gauge",x,116,56);if(T.i>0){brk(x,430,1.3,1,a);tx(a+" amps",x,520,52)}})});fade(T.on(0,0),()=>{arrow(250,460,1050,460,{w:10,c:C.bad,p:T.a(0,2.4)});tx("Smaller number, thicker wire",640,530,56)})});
  fade(T.on(3,3),()=>{const h=T.a(3,1.2,2.4),c=`rgb(${Math.round(lerp(27,225,h))},${Math.round(lerp(32,60,h))},${Math.round(lerp(34,25,h))})`;brk(210,290,1.5,1,"30");wire([[328,290],[1010,290]],c,{w:14,flow:420});for(let i=0;i<9;i++){const x=400+i*70,u=(T.t*.8+i*.37)%1;fade(h*(1-u),()=>{g.strokeStyle="#7c878b";g.lineWidth=6;g.beginPath();g.moveTo(x,270-u*90);g.quadraticCurveTo(x+16,250-u*90,x,232-u*90);g.stroke()})}heater(1090,290,1.1);tag("14 gauge",660,360,{size:46});no(660,450,1.8);tx("Too hot, and the breaker is still on",660,540,50)});
  fade(T.on(4,5),()=>[[C.hot,"HOT",4,1],[C.red,"HOT",4,1.5],[C.neu,"NEUTRAL",5,.3],["#a6b0b4","NEUTRAL",5,.9],[C.gnd,"GROUND",5,2.2],[C.cu,"GROUND (bare)",5,2.6]].forEach(([c,t,k,d],i)=>fade(T.a(k,d),()=>{const y=120+i*82;wire([[180,y],[700,y]],c,{w:28});rr(696,y-8,54,16,3,C.cu,C.ink,2.5);tx(t,800,y+1,50,{a:"left"})})));
  fade(T.on(6,6),()=>{[["#7a4a26","brown"],["#ef8a2c","orange"],["#f4d03a","yellow"]].forEach(([c,t],i)=>{const y=180+i*100;wire([[110,y],[520,y]],c,{w:30});tx(t,560,y,48,{a:"left"})});tag("277 / 480 volts",980,170,{size:56,bg:C.bad,c:"#fff",line:0});bolt(980,290,2.2);fade(T.a(6,4),()=>{at(980,460,1.1,()=>{const p=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;p.push([Math.cos(a)*76,Math.sin(a)*76])}poly(p,C.bad,"#fff",6);tx("STOP",0,2,48,{c:"#fff"})});tx("Get your lead",400,510,64)})});
  fade(T.on(7),()=>{wire([[110,250],[520,250]],C.neu,{w:28});rr(516,242,70,16,3,C.cu,C.ink,3);tx("White. Neutral?",330,170,56);wire([[110,470],[520,470]],C.gnd,{w:22});rr(516,462,70,16,3,C.cu,C.ink,3);meter(890,290,1.1,T.s(7)>1.8?"120":"",{mode:0,unit:"AC"});leads(890,290,1.1,[580,250,280],[580,470,40]);fade(T.a(7,2),()=>tag("It's hot",330,350,{size:56,bg:C.bad,c:"#fff",line:0}))});
};
