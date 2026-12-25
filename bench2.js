/* More jobs for the wiring bench: Years 2 and 3. bench.js follows the wires, draws them and runs the page.
   Each job here adds its own parts:
   st = what can change besides the wires.  now = what's joined to what.  go / off = the power comes on or goes off.
   btns, act = its buttons.  meters = its readings.  chk = what the teacher checks, as [name, what's wrong or ""].  art, top = the drawing under and over the wires. */
"use strict";
BENCH.add(({trace,loose,look,metal,R,L,U,rr,txt,line,paint,pop,cur,REV})=>{
const net=(j,at,more)=>trace(j,at,{},true,more),SHORT={N:"the neutral",G:"ground",H:"the other hot"};
const plate=(x,y,w,h,r=14)=>`<g filter="url(#bSh)">${rr(x,y,w,h,r,"#c7d0d3",'stroke="#f5f8f9" stroke-width="1.500"')}</g>`;
const dark=(x,y,w,h,r=10)=>rr(x,y,w,h,r,"#1a2226",'stroke="#05080a" stroke-width="2"');
const tagText=(x,y,s,c="cl")=>`<text x="${x}" y="${y}" text-anchor="middle" class="${c}">${s}</text>`;
const motorPic=(x,y,on,back,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${rr(-46,-34,84,68,14,"#4f7f9b",'stroke="#0a1a24" stroke-width="2.500"')}${[-22,-8,6,20].map(d=>line(`M${d} -26V26`,"#2f5a73",3)).join("")}${rr(-36,34,64,8,3,"#22323b")}${rr(38,-6,22,12,3,"#c5cfd3")}<g class="fan${on?" on":""}${back?" back":""}" transform="translate(74 0)"><circle r="21" fill="#10181c" stroke="#c5cfd3" stroke-width="3"/><g class="blade"><path d="M0 -17V17M-17 0H17" stroke="#ffd75e" stroke-width="5" stroke-linecap="round"/></g></g></g>`;
// the coil side of a contactor. A press lasts about a second, then the button comes back up
function press(j,id,B,say){
  const st=B.st;if(!B.on){B.msg="Turn on the breaker first. The buttons need power.";B.warn=true;return}
  st.p=id;let s=j.settle(B.at,st);if(s)return pop(s);B.msg=say(st,true);
  clearTimeout(press.t);press.t=setTimeout(()=>{if(cur()!==B||!B.on||st.p!==id)return;st.p="";s=j.settle(B.at,st);if(s)pop(s);else B.msg=say(st,false);paint()},950)}

/* ---- Year 2: a subpanel ---- */
const sub={id:"sub",yr:2,t:"Feed a subpanel",lesson:"y2-sub",amp:60,pole:"two-pole",st:{bond:false},vb:[680,640],goal:"Land a four-wire feeder and one circuit. Keep the white and the bare apart.",
  boxes:[[30,72,620,546]],cables:[{j:"k",n:"from the main panel",m:[160,92]},{j:"y",n:"to a receptacle",m:[470,92]}],
  w:[["fb","b","H",64,196,0],["fr","r","H2",128,216,0],["fw","w","N",192,216,0],["fg","g","G",256,196,0],["ob","b","Ob",412,196,1],["ow","w","Ow",470,216,1],["og","g","Og",528,196,1]],
  p:[["l1",262,316,L,"brass","left main lug"],["l2",418,316,R,"brass","right main lug"],["k1",452,424,R,"brass","screw on the 20 amp breaker"],["nb",150,532,U,"bar","neutral bar",4],["gb",530,532,U,"bar","ground bar",4,"green"]],
  dev:[],loads:[],
  now:(at,st)=>net(sub,at,[["k1","l1"],...(st.bond?[["nb","gb"]]:[])]),
  btns:st=>[["bond",st.bond?"Take out the bonding screw":"Put in the bonding screw"]],hits:()=>[["bond",340,532,24,"Bonding screw"]],
  act(id,B){if(B.on){B.msg="Turn the breaker off first.";B.warn=true;return}B.st.bond=!B.st.bond;B.msg=B.st.bond?"The bonding screw is in. It joins the neutral bar to the metal box.":"The bonding screw is out."},
  meters(at,st,on){const t=sub.now(at,st),k=look(t,{h:"Ob",n:"Ow"}),h=x=>t.src(x).filter(s=>s[0]==="H"),two=h("l1")[0]&&h("l2")[0]&&h("l1")[0]!==h("l2")[0],cur=k!=="dead"&&(t.mixed||k==="gnd");
    return on?[["Main lugs",two?"240 volts":h("l1").length||h("l2").length?"Only 120 volts":"No power",two?"good":"bad"],["Receptacle",{ok:"Has power",rev:"Hot and neutral swapped",gnd:"Coming back on the ground",dead:"No power"}[k],k==="ok"?"good":"bad"],["Bare wire",cur?"Carrying current":"No current",cur?"bad":"good"]]:[["Main lugs","Off"],["Receptacle","Off"]]},
  chk(at,st){const t=sub.now(at,st);if(t.short)return[["Nothing trips the breaker","A hot is touching "+SHORT[t.short]+"."]];
    const h=x=>t.src(x).filter(s=>s[0]==="H"),two=h("l1")[0]&&h("l2")[0]&&h("l1")[0]!==h("l2")[0],k=look(t,{h:"Ob",n:"Ow"});
    return[["240 volts at the main lugs",two?"":t.hot("nb")||t.hot("gb")?"A hot is on one of the bars. The black and red from the main panel go on the two main lugs.":h("l1").length||h("l2").length?"Only one hot is on a main lug. The panel needs both.":loose(sub,at)],
      ["The receptacle works",at.ob==="l1"||at.ob==="l2"?"Its black wire is on a main lug, so the 20 amp breaker can't protect it.":k==="ok"?"":k==="rev"?REV:k==="gnd"?"Its current is going back on the bare wire. The white goes on the neutral bar.":loose(sub,at)],
      ["The metal box and the receptacle are grounded",metal(t,"gb","metal box")||(t.gnd("Og")?"":"The bare wire to the receptacle goes on the ground bar.")],
      ["White and bare stay apart",st.bond?"The bonding screw is in. It belongs at the service and nowhere after it. Here it puts everyday current on the bare wire and the metal.":t.mixed||(t.same("nb","gb")&&t.src("nb").length)?"A white and a bare share a bar. Whites go on the neutral bar and bares go on the ground bar.":""]]},
  art:st=>`${plate(236,262,208,222)}${[290,362].map(x=>rr(x,300,28,166,4,"#9aa5aa",'stroke="#5d696f" stroke-width="1.500"')).join("")}${dark(252,396,176,58,8)}${rr(310,410,52,30,6,"#05080a")}${rr(336,413,23,24,5,"#eef3f4")}${tagText(282,431,"20","dx")}
    ${tagText(150,582,"Neutral bar")}${tagText(530,582,"Ground bar")}${st.bond?rr(224,525,104,14,3,"#c9982d",'stroke="#6b4a08" stroke-width="1.500"')+`<circle cx="340" cy="532" r="17" fill="url(#b-green)" stroke="#05210f" stroke-width="2"/>${line("M331 528l18 8","#05210f",3.500)}`:`<circle cx="340" cy="532" r="13" fill="#0a1c2c" stroke="#6da3cf" stroke-width="2" stroke-dasharray="5 4"/>`}${tagText(340,582,"Bonding screw")}`,
  ans:{fb:"l1",fr:"l2",fw:"nb",fg:"gb",ob:"k1",ow:"nb",og:"gb"},
  how:["Black and red from the main panel go on the two main lugs.","Every white goes on the neutral bar.","Every bare goes on the ground bar.","The receptacle's black goes on the breaker.","Leave the bonding screw out. White and bare only join at the service."],
  bugs:[{say:"Everything works, but there's current on the bare wire.",set:{},st:{bond:true}},{say:"The breaker is on, and the receptacle is dead.",set:{fw:null}},{say:"The receptacle works, but its current comes back on the bare wire.",set:{ow:"gb"}},{say:"Everything works, but a loose hot touched the box and nothing tripped.",set:{fg:null}}]};

/* ---- Year 2: nine motor leads ---- */
const HI={L1:"n1",T1:"n1",L2:"n2",T2:"n2",L3:"n3",T3:"n3",T4:"n4",T7:"n4",T5:"n5",T8:"n5",T6:"n6",T9:"n6"},LO={L1:"n1",T1:"n1",T7:"n1",L2:"n2",T2:"n2",T8:"n2",L3:"n3",T3:"n3",T9:"n3",T4:"n5",T5:"n5",T6:"n5"};
const nine={id:"nine",yr:2,t:"Nine motor leads",lesson:"y2-plate",amp:20,pole:"three-pole",st:{low:false},keep:["low"],vb:[720,722],goal:"Connect a wye motor for the supply you have. It starts at 460 volts.",tip:"Then change the supply and do it again.",trip:"A hot wire is touching",
  boxes:[[20,72,680,556]],cables:[{j:"s",n:"from the starter",m:[126,92]},{j:"k",n:"from the motor",m:[464,92]}],
  w:[["L1","b","L1",62,190,0,"line 1","L1"],["L2","r","L2",126,218,0,"line 2","L2"],["L3","u","L3",190,190,0,"line 3","L3"],...[1,2,3,4,5,6,7,8,9].map((n,i)=>["T"+n,"m","T"+n,264+i*50,i%2?246:190,1,"motor lead "+n,String(n)])],
  p:[["n1",126,376,U,"nut","first wire nut",4],["n2",360,376,U,"nut","second wire nut",4],["n3",594,376,U,"nut","third wire nut",4],["n4",126,526,U,"nut","fourth wire nut",4],["n5",360,526,U,"nut","fifth wire nut",4],["n6",594,526,U,"nut","sixth wire nut",4]],
  dev:[],loads:[],
  joined(at){const t=net(nine,at,[]);return(a,b)=>t.same(a,b)},
  now(at){const s=nine.joined(at),on=B=>["L1","L2","L3"].some(l=>s(l,B));return{hot:on,short:s("L1","L2")||s("L2","L3")||s("L1","L3")?"another hot leg":""}},
  hook(at){ // which way it's connected: "high", "low", or what's wrong first
    const s=nine.joined(at),T=[1,2,3],line=["L1","L2","L3"].map(l=>T.filter(n=>s(l,"T"+n))),each=line.every(a=>a.length===1)&&new Set(line.flat()).size===3,none=(a,b)=>!s("T"+a,"T"+b),apart=none(1,2)&&none(2,3)&&none(1,3),pair=T.every(n=>s("T"+(n+3),"T"+(n+6))),par=T.every(n=>s("T"+n,"T"+(n+6))),star=s("T4","T5")&&s("T5","T6");
    const cross=[4,5,6].some(a=>[4,5,6].some(b=>a<b&&s("T"+a,"T"+b))),far=T.some(n=>T.some(m=>s("T"+n,"T"+(m+3))))||T.some(n=>T.some(m=>n!==m&&(s("T"+n,"T"+(m+6))||s("T"+(n+3),"T"+(m+6)))));
    return{each,far,k:each&&apart&&!far&&pair&&!par&&!cross?"high":each&&apart&&!far&&par&&star&&!pair?"low":"",pair,par,star}},
  btns:st=>[["low",st.low?"Change the supply to 460 volts":"Change the supply to 230 volts"]],
  act(id,B){if(B.on){B.msg="Turn the breaker off first.";B.warn=true;return}B.st.low=!B.st.low;B.msg=`The supply is ${B.st.low?230:460} volts now. Check the plate, then move the leads.`},
  meters(at,st,on){const h=nine.hook(at),v=st.low?"230 volts":"460 volts";if(!on)return[["Supply",v],["Motor","Off"]];
    const[m,c]=h.k===(st.low?"low":"high")?["Runs smooth","good"]:h.k==="low"?["Twice its volts. Smoke","bad"]:h.k==="high"?["Half its volts. Weak and hot","bad"]:h.each&&!h.far?["Growls and runs hot","bad"]:["Hums and won't start","bad"];return[["Supply",v],["Motor",m,c]]},
  chk(at,st){if(nine.now(at).short)return[["No two lines touch","Two lines are under the same nut."]];const h=nine.hook(at),un=nine.w.find(w=>!at[w[0]]),v=st.low?230:460,need=un?`${un[6][0].toUpperCase()+un[6].slice(1)} isn't connected yet.`:"";
    return[["Each line has its own winding",h.each?"":need||"Lines 1, 2 and 3 each go to one of motor leads 1, 2 and 3."],
      st.low?["Both halves of each winding share the line",h.par?"":need||"For 230 volts, lead 7 goes with 1, 8 with 2, and 9 with 3."]:["The two halves are joined end to end",h.pair&&!h.par?"":need||"For 460 volts, join 4 to 7, 5 to 8, and 6 to 9."],
      [st.low?"Leads 4, 5 and 6 make the center":"Nothing extra is joined",st.low?(h.star?"":need||"For 230 volts, leads 4, 5 and 6 go under a nut of their own."):h.k==="high"?"":need||(h.k==="low"?"This is the 230 volt hookup. On 460 volts the motor would burn up.":"Some leads are joined that shouldn't be. Look at the plate again.")],
      [`Matches ${v} volts`,h.k===(st.low?"low":"high")?"":h.k?`This is the ${st.low?460:230} volt hookup.`:need||"Look at the plate again."]]},
  art:(st,on,at)=>`${rr(116,642,488,72,10,"#e7ecee",'stroke="#7d888d" stroke-width="2"')}${[[130,656],[590,656],[130,700],[590,700]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#8d989d"/>`).join("")}<g class="np">${txt(360,671,"460 V: 1-L1, 2-L2, 3-L3, 4-7, 5-8, 6-9","np")}${txt(360,697,"230 V: 1-7-L1, 2-8-L2, 3-9-L3, 4-5-6","np")}</g>`,
  top:(st,on,at)=>nine.p.map(p=>{const a=nine.w.filter(w=>at[w[0]]===p[0]).map(w=>w[7]);const z=innerWidth<560?1.36:1,s=a.join(" + ");return a.length?`<g>${rr(p[1]-(s.length*4.600+11)*z,p[2]+42,(s.length*9.200+22)*z,28*z,8,"rgba(5,9,11,.8)")}${tagText(p[1],p[2]+42+20*z,s)}</g>`:""}).join(""),
  ans:HI,ansOf:st=>st.low?LO:HI,
  how:["Read the plate. It shows both hookups.","For 460 volts: each line goes to 1, 2 or 3. Then join 4 to 7, 5 to 8, and 6 to 9.","For 230 volts: lead 7 joins 1, lead 8 joins 2, and lead 9 joins 3. Leads 4, 5 and 6 go together with no line.","If it turns the wrong way, swap any two lines."],
  bugs:[{say:"Turn it on and it hums, but it won't start.",set:{L2:null}},{say:"It ran for a minute. Then it smoked.",set:{...LO,T4:"n5",T5:"n5",T6:"n5"}},{say:"It growls, and it gets hot fast.",set:{T8:"n6",T9:"n5"}},{say:"It turns, but it's weak and hot. The supply is 230 volts.",set:{},st:{low:true}}]};

/* ---- Year 2: a start-stop station ---- */
const starter={id:"starter",yr:2,t:"Start-stop station",lesson:"y2-starter",amp:15,st:{m:false,p:""},vb:[740,712],goal:"Wire the station to the starter so the motor keeps running when you let go of START.",tip:"Now press START, then STOP.",
  boxes:[[8,150,316,548],[356,150,376,548]],cables:[{j:"s",n:"from the starter",n2:"from the station",lab:"three control wires",m:[166,170],to:[446,170]},{j:"s",n:"from the breaker",m:[632,170],ly:40,side:-150}],
  w:[["s1","b","W1",74,262,0,"black wire 1 in the station","1"],["s2","r","W2",142,280,0,"red wire 2 in the station","2"],["s3","u","W3",210,262,0,"blue wire 3 in the station","3"],["pj","r","pb",250,446,"p","red jumper from the STOP button"],
     ["c1","b","W1",386,262,1,"black wire 1 in the starter","1"],["c2","r","W2",446,280,1,"red wire 2 in the starter","2"],["c3","u","W3",506,262,1,"blue wire 3 in the starter","3"],["fb","b","H",600,262,2,"black wire from the breaker"],["fw","w","N",668,262,2,"white wire from the breaker"]],
  p:[["ta",74,392,L,"brass","left screw on START",2],["tb",250,392,R,"brass","right screw on START"],["pa",74,566,L,"brass","left screw on STOP"],
     ["n1",544,372,U,"nut","wire nut in the starter",4],["m2",410,470,L,"brass","terminal 2",2],["m3",410,560,L,"brass","terminal 3",2],["ol",684,560,R,"silver","overload terminal"]],
  fixed:[["pb",250,566,R,"brass"]],dev:[],loads:[],
  now:(at,st)=>net(starter,at,[...(st.p==="stop"?[]:[["pa","pb"]]),...(st.p==="start"?[["ta","tb"]]:[]),...(st.m?[["m2","m3"]]:[])]),
  settle(at,st){for(let i=0;i<8;i++){const t=starter.now(at,st);if(t.short)return t.short;const on=(t.hot("m3")&&t.neu("ol"))||(t.neu("m3")&&t.hot("ol"));if(on===st.m)return"";st.m=on}st.m=false;return""},
  go(at,st){st.m=false;st.p="";starter.settle(at,st)},off(st){st.m=false;st.p=""},
  btns:()=>[["start","Press START"],["stop","Press STOP"]],hits:()=>[["start",162,392,34,"Press START"],["stop",162,566,34,"Press STOP"]],
  act(id,B){press(starter,id,B,(st,down)=>id==="start"?(down?st.m?"START is down. The motor is running.":"START is down. Nothing happens.":st.m?"You let go, and it keeps running.":"You let go, and it stopped."):down?st.m?"STOP is down, and it's still running.":"STOP is down. The motor is off.":st.m?"The motor is still running.":"It stays off until somebody presses START.")},
  meters:(at,st,on)=>on?[["Coil",st.m?"Pulled in":"Dropped out",st.m?"good":""],["Motor",st.m?"Running":"Stopped",st.m?"good":""]]:[["Coil","Off"],["Motor","Off"]],
  chk(at){const s={m:false,p:""},go=p=>{s.p=p;return starter.settle(at,s)},s0=go(""),early=s.m,s1=s0||go("start"),on=s.m;let s2=s1||go("");const hold=s.m;let off=false;if(hold&&!s2){s2=go("stop");off=!s.m}
    const un=loose(starter,at),bad=/isn't connected|only one wire/.test(un)?un:"";
    return[["It waits for START",s0?"A hot is touching the neutral.":early?"It starts by itself as soon as there's power. After an outage it would start with nobody ready. Wire 3 should only get power through START.":""],
      ["START starts it",s1?"START ties the hot straight to the neutral. The white goes on the overload terminal, on the far side of the coil.":on?"":bad||"Power goes through STOP first, then START, then to terminal 3 and the coil."],
      ["It keeps running when you let go",!on?"Get it to start first.":hold?"":"The starter's own contact has to hold it in. That contact is between terminals 2 and 3, so wire 2 goes on terminal 2."],
      ["STOP stops it",!hold?"Get it to keep running first.":off&&!s2?"":"The coil has a way to get power without going through STOP. Only wire 2 belongs on terminal 2."]]},
  art:(st,on)=>`${plate(98,330,128,300,18)}${[["START",392,"#2a9d5c","#0f5229",st.p==="start"],["STOP",566,"#d2382c","#6d0f08",st.p==="stop"]].map(([t,y,a,b,d])=>`<circle cx="162" cy="${y}" r="35" fill="#8b969b"/><circle cx="162" cy="${y+(d?3:0)}" r="${d?27:30}" fill="${a}" stroke="${b}" stroke-width="3"/>${d?"":`<path d="M144 ${y-14}q18 -12 36 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`}${tagText(162,y-46,t,"bt")}`).join("")}
    ${plate(438,430,224,166)}${dark(456,446,188,72)}${tagText(550,467,"2 to 3 contact","sm")}${line("M470 504H522","#c9982d",6)}${line("M578 504H630","#c9982d",6)}${line(`M518 ${st.m?498:484}H582`,"#ffd75e",7)}${rr(456,532,188,50,8,on&&st.m?"#7a5a10":"#29343a",'stroke="#05080a" stroke-width="2"')}${tagText(550,562,"Coil","dx")}
    ${tagText(410,442,"2","num")}${tagText(410,532,"3","num")}${tagText(684,532,"OL","num")}${motorPic(530,646,on&&st.m,false,.86)}`,
  ans:{s1:"pa",s2:"ta",pj:"ta",s3:"tb",c1:"n1",fb:"n1",c2:"m2",c3:"m3",fw:"ol"},
  how:["Wire 1 brings the hot to STOP. At the starter it joins the black from the breaker.","The jumper goes from STOP to START. Wire 2 lands there too, and runs to terminal 2.","Wire 3 goes from the other side of START to terminal 3, which feeds the coil.","The white goes on the overload terminal, so a trip opens the coil.","Once the coil pulls in, the contact from 2 to 3 holds it."],
  bugs:[{say:"The motor only runs while you hold START.",set:{c2:null}},{say:"It starts by itself as soon as the breaker is on.",set:{s2:"tb",s3:"ta"}},{say:"STOP doesn't stop it.",set:{fb:"m2"}},{say:"The breaker trips when you press START.",set:{fw:"m3"}}]};

/* ---- Year 3: forward and reverse ---- */
const rev={id:"rev",yr:3,t:"Forward and reverse",lesson:"y3-rev",amp:20,pole:"three-pole",st:{f:false,r:false,p:"",buzz:false},vb:[740,680],goal:"Swap two lines on the reverse contactor, then wire each coil so both can never pull in at once.",tip:"Press FORWARD, STOP, then REVERSE.",trip:"A hot wire is touching",
  boxes:[[8,72,724,592]],cables:[{j:"s",n:"from the buttons",m:[112,92]},{j:"s",n:"from the breaker",m:[540,92]}],
  w:[["c3","o","W3",76,196,0,"orange forward wire","F"],["c5","v","W5",148,196,0,"violet reverse wire","R"],["L1","b","L1",470,196,1,"line 1","L1"],["L2","r","L2",540,222,1,"line 2","L2"],["L3","u","L3",610,196,1,"line 3","L3"],
     ["jf","o","rb",364,612,"p","orange jumper from the reverse contact"],["jr","v","fb",364,450,"p","violet jumper from the forward contact"]],
  p:[["r1",470,316,U,"brass","reverse contactor, terminal 1"],["r2",540,316,U,"brass","reverse contactor, terminal 2"],["r3",610,316,U,"brass","reverse contactor, terminal 3"],
     ["fa",66,482,L,"brass","forward contactor's closed contact"],["fc",66,568,L,"dark","forward coil"],["ra",416,482,L,"brass","reverse contactor's closed contact"],["rc",416,568,L,"dark","reverse coil"]],
  fixed:[["fb",314,482,R,"brass"],["rb",664,482,R,"brass"]],dev:[],loads:[],
  joined:(at,st)=>net(rev,at,[...(st.f?[]:[["fa","fb"]]),...(st.r?[]:[["ra","rb"]])]),
  legs(at){const a=["r1","r2","r3"].map(p=>["L1","L2","L3"].findIndex(l=>at[l]===p));if(a.includes(-1))return"miss";const n=a.filter((x,i)=>x===i).length;return n===3?"same":n===1?"swap":"same"},
  now(at,st){const t=rev.joined(at,st),call=[...((st.p==="f"||st.f)&&st.p!=="stop"?["W3"]:[]),...((st.p==="r"||st.r)&&st.p!=="stop"?["W5"]:[])];return{hot:x=>/^L/.test(x)||call.some(c=>t.same(c,x)),short:st.f&&st.r&&rev.legs(at)!=="same"?"another line":""}},
  settle(at,st){st.buzz=false;for(let i=0;i<9;i++){const t=rev.now(at,st);if(t.short)return t.short;const f=t.hot("fc"),r=t.hot("rc");if(f===st.f&&r===st.r)return"";st.f=f;st.r=r}st.f=st.r=false;st.buzz=true;return""},
  go(at,st){st.f=st.r=st.buzz=false;st.p="";},off(st){st.f=st.r=st.buzz=false;st.p=""},
  btns:()=>[["f","FORWARD"],["stop","STOP"],["r","REVERSE"]],
  act(id,B){press(rev,id,B,(st,down)=>{const run=st.f&&st.r?"Both contactors are in.":st.f?"The motor turns forward.":st.r?({swap:"The motor turns backward.",same:"The reverse contactor is in, but the motor still turns forward.",miss:"The reverse contactor is in. One line is missing, so the motor hums."})[rev.legs(B.at)]:"";
    if(st.buzz)return"The contactor chatters like a buzzer.";if(id==="stop")return down?"STOP is down. Both contactors drop out.":"The motor is stopped.";if(!run)return down?"Nothing pulls in.":"Nothing happened.";
    const want=id==="f"?st.f:st.r;return want?run:"The other contactor is in, so this button does nothing. "+run})},
  meters:(at,st,on)=>on?[["Forward",st.f?"In":"Out",st.f?"good":""],["Reverse",st.r?"In":"Out",st.r?"good":""],["Motor",st.buzz?"Chattering":st.f?"Forward":st.r?{swap:"Backward",same:"Still forward",miss:"Humming"}[rev.legs(at)]:"Stopped",st.buzz||(st.r&&rev.legs(at)!=="swap")?"bad":st.f||st.r?"good":""]]:[["Motor","Off"]],
  chk(at){const run=(...a)=>{const s={f:false,r:false,p:"",buzz:false};let e="",b=false;for(const p of a){s.p=p;e=e||rev.settle(at,s);b=b||s.buzz;s.p="";e=e||rev.settle(at,s);b=b||s.buzz}return{...s,e,b}},f=run("f"),r=run("r"),fr=run("f","r"),rf=run("r","f"),lg=rev.legs(at),un=rev.w.filter(w=>w[1]==="o"||w[1]==="v").find(w=>!at[w[0]]),need=un?`The ${un[6]} isn't connected yet.`:"";
    const OWN="A coil is fed through its own contact, so it turns itself off and on. Feed it through the other contactor's contact.";
    return[["FORWARD pulls in forward",f.b?OWN:f.f&&!f.r?"":f.r?"FORWARD pulled in the reverse contactor. The control wires are crossed.":need||"The forward wire has to reach the forward coil."],
      ["REVERSE turns it the other way",r.b?OWN:r.f?"REVERSE pulled in the forward contactor. The control wires are crossed.":!r.r?need||"The reverse wire has to reach the reverse coil.":lg==="miss"?"One line is missing on the reverse contactor.":lg==="same"?"It still turns forward. Swap any two lines, and leave the third where it was.":""],
      ["Both can never be in at once",!(f.f&&r.r)?"Get both buttons working first.":fr.e||rf.e||(fr.f&&fr.r)||(rf.f&&rf.r)?"With one contactor in, the other button still pulls in the second one. That puts two lines together. Run each coil through the other contactor's closed contact.":fr.r||rf.f?"One of them can still cut in on the other. Run each coil through the other contactor's closed contact.":""]]},
  art(st,on){const c=(x,t,live,own)=>`${plate(x,268,276,344)}${dark(x+18,284,240,128)}${tagText(x+138,404,t,"dx")}${[-70,0,70].map(d=>`${line(`M${x+138+d} 332v10`,"#c9982d",6)}${line(`M${x+138+d} 372v12`,"#c9982d",6)}${line(`M${x+138+d-13} ${live?356:350}h26`,"#ffd75e",6)}`).join("")}${dark(x+28,456,220,52,8)}${line(`M${x+42} 482H${x+104}`,"#c9982d",6)}${line(`M${x+172} 482H${x+234}`,"#c9982d",6)}${line(`M${x+100} ${own?470:482}H${x+176}`,"#ffd75e",7)}${tagText(x+138,528,own?"held open":"closed","bt")}${rr(x+28,542,220,52,8,live?"#7a5a10":"#29343a",'stroke="#05080a" stroke-width="2"')}${tagText(x+138,574,"Coil","dx")}`;
    return`${c(52,"Forward",st.f,st.f)}${c(402,"Reverse",st.r,st.r)}${[0,1,2].map(i=>rr(120+i*70-15,304,30,24,3,"#c9982d",'stroke="#0a1116" stroke-opacity=".35"')+tagText(120+i*70+26,322,i+1,"dx")+line(`M${120+i*70} 268V316`,["#15191b","#c5281e","#1f5fc4"][i],9)).join("")}${[0,1,2].map(i=>tagText(470+i*70+29,322,i+1,"dx")).join("")}`},
  ans:{L1:"r3",L2:"r2",L3:"r1",c3:"ra",jf:"fc",c5:"fa",jr:"rc"},
  how:["The forward contactor's lines are already landed 1, 2, 3.","On the reverse contactor, swap any two of them. The motor turns the other way.","The forward wire goes through the reverse contactor's closed contact, then to the forward coil.","The reverse wire goes through the forward contactor's closed contact, then to the reverse coil.","When one pulls in, its contact opens and holds the other one out."],
  bugs:[{say:"Press REVERSE while it's running forward, and the breaker trips.",set:{c5:"rc",jr:null}},{say:"Both buttons turn it the same way.",set:{L1:"r1",L3:"r3"}},{say:"Press either button and it chatters like a buzzer.",set:{c3:"fa",jr:"fc",c5:"ra",jf:"rc"}},{say:"Forward is fine. In reverse it only hums.",set:{L2:null}}]};

/* ---- Year 3: ground a transformer ---- */
const xf={id:"xf",yr:3,t:"Ground a transformer",lesson:"y3-sds",amp:30,pole:"primary",st:{bond:false},vb:[740,680],goal:"Tie the new neutral to the metal in one place only. The hots are already landed.",tip:"",
  boxes:[[8,150,372,514],[412,150,320,514]],cables:[{j:"s",n:"from the main panel",m:[66,170],ly:18,side:26},{j:"g",n:"from building steel",m:[166,170],bare:1,ly:62,side:14,top:56},{j:"s",n:"to the first panel",n2:"from the transformer",lab:"feeder",m:[300,170],to:[560,170]}],
  w:[["pg","n","G",62,262,0,"green wire from the main panel"],["ge","g","E",160,282,1,"bare wire from building steel"],["tw","w","Xw",276,262,2,"white wire in the transformer"],["tg","n","Xg",338,282,2,"green wire in the transformer"],["bj","n","x0s",318,470,"p","green jumper from X0"],
     ["yw","w","Xw",520,262,3,"white wire in the first panel"],["yg","n","Xg",606,262,3,"green wire in the first panel"]],
  p:[["x0",122,470,L,"silver","X0 terminal",2],["tb",194,596,U,"bar","ground bar in the transformer",4,"green"],["pn",572,420,U,"bar","neutral bar in the first panel",4],["pb",572,580,U,"bar","ground bar in the first panel",4,"green"]],
  fixed:[["x0s",266,470,R,"silver"]],dev:[],loads:[],
  now:(at,st)=>{const t=net(xf,at,[["x0","x0s"],...(st.bond?[["pn","pb"]]:[])]);return{...t,hot:()=>false,short:""}},
  btns:st=>[["bond",st.bond?"Take out the panel's bonding screw":"Put in the panel's bonding screw"]],hits:()=>[["bond",572,500,24,"Bonding screw in the first panel"]],
  act(id,B){if(B.on){B.msg="Turn the breaker off first.";B.warn=true;return}B.st.bond=!B.st.bond;B.msg=B.st.bond?"The panel's bonding screw is in. It joins the panel's neutral bar to its metal.":"The panel's bonding screw is out."},
  look(at,st){const t=xf.now(at,st),here=at.bj==="tb",neu=t.same("Xw","x0")&&at.yw==="pn",gr=t.same("Xg","tb")&&at.yg==="pb",there=st.bond&&neu&&gr;return{t,here,there,neu,gr,tied:t.same("x0","tb"),two:here&&st.bond&&neu&&gr}},
  meters(at,st,on){const l=xf.look(at,st);if(!on)return[["Panel","Off"]];return[["Panel",l.neu?"208 and 120 volts":"No good neutral",l.neu?"good":"bad"],["A hot touches the metal",l.tied?"The breaker trips":"Nothing trips",l.tied?"good":"bad"],["Green wire",l.two?"Carrying current":"No current",l.two?"bad":"good"]]},
  chk(at,st){const l=xf.look(at,st),t=l.t,un=xf.w.find(w=>!at[w[0]]),need=un?`The ${un[6]} isn't connected yet.`:"";
    return[["A fault has a way back",l.here?"":l.there?"The panel's bonding screw does it, but the wire to building steel has to land at the same spot. Yours lands at the transformer, so tie X0 to the metal here.":"Nothing ties X0 to the metal. If a hot touched the case, nothing would trip. Run the green jumper from X0 to the ground bar."],
      ["White and green join in one place",l.two||st.bond?"The panel's bonding screw is in too. That puts everyday current on the green wire and the pipe. Take it out.":t.same("Xw","Xg")&&!l.here?"The white and the green share a bar.":""],
      ["Building steel is tied in",t.same("E","tb")&&t.same("E","x0")?"":t.same("E","tb")?"Finish the jumper from X0 first.":need||"The bare wire goes on X0 or on the transformer's ground bar."],
      ["The main panel's green wire is on the metal",t.same("G","tb")&&at.pg!=="x0"?"":need||"It goes on the transformer's ground bar."],
      ["White and green both reach the first panel",l.neu&&l.gr?"":need||(at.yw==="pb"||at.yg==="pn"?"In the panel, white goes on the neutral bar and green goes on the ground bar.":"At the transformer, the white goes on X0 and the green goes on the ground bar.")]]},
  art:st=>`${plate(88,318,212,206)}${[0,1,2].map(i=>`${rr(106+i*62,336,52,84,8,"#b5652c",'stroke="#5b2c0c" stroke-width="2"')}${[352,366,380,394,408].map(y=>line(`M${108+i*62} ${y}h48`,"#e9a469",2.500)).join("")}`).join("")}${rr(124,458,140,24,5,"#aab4b8",'stroke="#4d585d" stroke-width="1.500"')}${tagText(194,476,"X0","num2")}${tagText(194,508,"new neutral","bt")}
    ${tagText(194,644,"Ground bar")}${tagText(632,468,"Neutral bar")}${tagText(572,628,"Ground bar")}${st.bond?rr(565,440,14,124,3,"#c9982d",'stroke="#6b4a08" stroke-width="1.500"')+`<circle cx="572" cy="500" r="17" fill="url(#b-green)" stroke="#05210f" stroke-width="2"/>${line("M563 496l18 8","#05210f",3.500)}`:`<circle cx="572" cy="506" r="13" fill="#0a1c2c" stroke="#6da3cf" stroke-width="2" stroke-dasharray="5 4"/>`}${tagText(661,511,"Bonding screw","cl")}`,
  ans:{pg:"tb",ge:"tb",tw:"x0",tg:"tb",bj:"tb",yw:"pn",yg:"pb"},
  how:["A transformer makes a brand new neutral at X0, so it gets its own tie to ground.","The green jumper joins X0 to the ground bar, right there in the transformer.","The bare wire from building steel lands at the same spot.","Both green wires go on the ground bar.","In the first panel, white and green stay apart. Leave its bonding screw out."],
  bugs:[{say:"Everything works, but the pipe to the panel has current on it.",set:{},st:{bond:true}},{say:"A hot touched the case, and nothing tripped.",set:{bj:null}},{say:"The lights work, but the panel's metal is carrying their current.",set:{yw:"pb",yg:"pn"}},{say:"It all works. The inspector asks where building steel ties in.",set:{ge:null}}]};

/* ---- Year 3: a fire alarm loop ---- */
const fire={id:"fire",yr:3,t:"Fire alarm loop",lesson:"y3-fa",amp:0,volt:"24 volts",pw:"panel",st:{a:false,s:false,d:false},vb:[740,680],goal:"Wire two devices and the end resistor so the panel knows if any wire comes loose.",tip:"Pull the station, then take the detector down.",
  boxes:[[8,150,346,514],[386,150,346,514]],cables:[{j:"r",n:"from the panel",m:[92,170],ly:44},{j:"r",n:"to the detector",n2:"from the pull station",lab:"fire alarm cable",m:[270,170],to:[474,170]}],
  w:[["ip","r","PP",58,262,0,"red wire from the panel"],["im","b","PM",126,280,0,"black wire from the panel"],["op","r","QP",236,280,1,"red wire to the detector"],["om","b","QM",304,262,1,"black wire to the detector"],
     ["jp","r","QP",440,262,2,"red wire from the pull station"],["jm","b","QM",508,280,2,"black wire from the pull station"],["r1","o","e1",654,556,"p","left lead of the resistor"],["r2","o","e2",708,556,"p","right lead of the resistor"]],
  p:[["ap",62,388,L,"brass","IN plus on the pull station",2],["am",62,492,L,"silver","IN minus on the pull station",2],["aq",300,388,R,"brass","OUT plus on the pull station",2],["an",300,492,R,"silver","OUT minus on the pull station",2],
     ["sp",440,388,L,"brass","IN plus on the detector",2],["sm",440,492,L,"silver","IN minus on the detector",2],["sq",678,388,R,"brass","OUT plus on the detector",2],["sn",678,492,R,"silver","OUT minus on the detector",2]],
  fixed:[["e1",630,624,U,"end"],["e2",712,624,U,"end"]],dev:[],loads:[],
  read(at,st,cut,off){const a={...at};if(cut)a[cut]=null;const t=net(fire,a,[...(off==="a"?[]:[["ap","aq"],["am","an"]]),...(st.d||off==="s"?[]:[["sp","sq"],["sm","sn"]]),...(st.a?[["ap","am"]]:[]),...(st.s&&!st.d?[["sp","sm"]]:[])]);
    if(t.same("PP","PM"))return"alarm";return(t.same("PP","e1")&&t.same("PM","e2"))||(t.same("PP","e2")&&t.same("PM","e1"))?"normal":"trouble"},
  now:()=>({hot:()=>false,short:""}),off(st){st.a=st.s=false},go(){},
  btns:st=>[["a",st.a?"Reset the station":"Pull the station"],["s",st.s?"Clear the smoke":"Smoke the detector"],["d",st.d?"Put the detector back":"Take the detector down"]],hits:()=>[["a",181,440,44,"Pull station"],["s",559,440,44,"Smoke detector"]],
  act(id,B){B.st[id]=!B.st[id];if(!B.on){B.msg="The panel is off, so it can't see that. Turn it on.";return}const r=fire.read(B.at,B.st);B.msg={alarm:"ALARM. The horns and strobes go off.",normal:"The panel says normal.",trouble:"TROUBLE. The panel beeps to say a wire is open."}[r]},
  meters(at,st,on){const r=fire.read(at,st);return on?[["Panel",{alarm:"Alarm",normal:"Normal",trouble:"Trouble"}[r],r==="normal"?"good":"bad"]]:[["Panel","Off"]]},
  chk(at){const Z={a:false,s:false,d:false},n=fire.read(at,Z),al=fire.read(at,{...Z,a:true}),sm=fire.read(at,{...Z,s:true}),un=fire.w.find(w=>!at[w[0]]),need=un?`The ${un[6]} isn't connected yet.`:"",weak=fire.w.find(w=>at[w[0]]&&fire.read(at,Z,w[0])!=="trouble"),t=net(fire,at,[]),pol=["ap","sp"].every((p,i)=>net(fire,at,[["ap","aq"],["am","an"],["sp","sq"],["sm","sn"]]).same("PP",p));
    return[["The panel reads normal",n==="normal"?"":n==="alarm"?"Plus and minus are touching, so the panel thinks there's a fire.":need||"The loop has to run through both devices and end at the resistor."],
      ["Both devices set off the alarm",n!=="normal"?"Get it to read normal first.":al==="alarm"&&sm==="alarm"?"":al==="alarm"?"The detector can't reach the panel.":"The pull station can't reach the panel."],
      ["Any loose wire shows trouble",n!=="normal"?"Get it to read normal first.":weak||fire.read(at,Z,"","s")!=="trouble"||fire.read(at,Z,"","a")!=="trouble"?"Part of the loop isn't watched. The resistor goes on the last device, and every wire goes in one side and out the other.":""],
      ["Red is plus all the way",n!=="normal"||pol?"":"Plus and minus swap along the way. A detector may not work backward."]]},
  art(st,on){const dv=(x,t)=>`${plate(x-86,340,172,200,20)}${tagText(x-119,426,"IN +","sm")}${tagText(x-119,530,"IN \u2212","sm")}${tagText(x+119,426,"OUT +","sm")}${tagText(x+119,530,"OUT \u2212","sm")}${tagText(x,570,t)}`;
    return`${dv(181,"Pull station")}${rr(121,366,120,148,12,"#c5281e",'stroke="#6d0f08" stroke-width="3"')}${tagText(181,394,"FIRE","bt2")}${rr(137,st.a?446:412,88,34,7,"#fff",'stroke="#6d0f08" stroke-width="2"')}${tagText(181,(st.a?446:412)+22,"PULL","pull")}
    ${dv(559,"Smoke detector")}${st.d?`<circle cx="559" cy="440" r="58" fill="#aab4b8" stroke="#5d696f" stroke-width="3" stroke-dasharray="8 6"/>${tagText(559,445,"off its base","smd")}`:`<circle cx="559" cy="440" r="64" fill="#fbfcfb" stroke="#aab4b8" stroke-width="3"/><circle cx="559" cy="440" r="42" fill="#e3e8e6" stroke="#b9c2c0" stroke-width="2"/>${[0,45,90,135].map(a=>line("M-34 0H34","#9aa5a2",4,`transform="translate(559 440) rotate(${a})"`)).join("")}<circle cx="559" cy="440" r="13" fill="#fbfcfb"/><circle cx="559" cy="394" r="5.500" fill="${st.s?"#ff3b2a":on?"#35d07f":"#a5adaa"}"/>`}
    ${line("M626 624H720","#b9c2c0",5)}${rr(646,612,54,24,11,"#d8b98a",'stroke="#7a5a2c" stroke-width="2"')}${["#c5281e","#4a3a20","#e0761f"].map((c,i)=>rr(655+i*13,612,6,24,0,c)).join("")}${tagText(559,629,"End resistor")}`},
  ans:{ip:"ap",im:"am",op:"aq",om:"an",jp:"sp",jm:"sm",r1:"sq",r2:"sn"},
  how:["The loop comes in one side of each device and goes out the other.","Red is plus. Black is minus. Keep it that way at every device.","The resistor goes on the last device, across plus and minus.","A little current always flows through the resistor. If it stops, the panel says trouble."],
  bugs:[{say:"The panel says trouble, and it won't clear.",set:{r2:null}},{say:"It says normal. Take the detector down, and it still says normal.",set:{r1:"sp",r2:"sm"}},{say:"The panel goes into alarm as soon as it's on.",set:{jm:"sp"}},{say:"It passes every test, but the detector is wired backward.",set:{jp:"sm",jm:"sp"}}]};
return[sub,nine,starter,rev,xf,fire]});
