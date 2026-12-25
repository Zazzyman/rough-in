/* Worksheets and answer keys for Year 2, for the teacher's page only. Written the same way as sheets.js. */

/* ---- drawings ---- */
/* Control drawings. Each rung is a list of parts: [kind, name, [kind, name] side by side with it].
   Kinds: no, nc (contacts), pbno, pbnc (push buttons), ol, coil, lamp, float, ton (closes after a wait) */
function RUNGS(rows,label,o={}){
  const W=700,L=40,R=660,H=104,y0=66,out=[],tx=(s,x,y,z=16)=>out.push(`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="#111" stroke="none">${s}</text>`),
    p=d=>out.push(`<path d="${d}"/>`),dot=(x,y)=>out.push(`<circle cx="${x}" cy="${y}" r="4.500" fill="#fff"/>`);
  let y=y0;const ys=[];
  const part=(k,t,x,y)=>{ // drawn from x-32 to x+32
    if(k==="no"||k==="nc"||k==="ol"){p(`M${x-32} ${y}H${x-9}M${x+9} ${y}H${x+32}M${x-9} ${y-16}V${y+16}M${x+9} ${y-16}V${y+16}`);if(k!=="no")p(`M${x-17} ${y+18}L${x+17} ${y-18}`);tx(t,x,y-26)}
    if(k==="pbno"){p(`M${x-32} ${y}H${x-24}M${x+24} ${y}H${x+32}M${x-28} ${y-14}H${x+28}M${x} ${y-14}V${y-28}`);dot(x-20,y);dot(x+20,y);tx(t,x,y-36)}
    if(k==="pbnc"){p(`M${x-32} ${y}H${x-24}M${x+24} ${y}H${x+32}M${x-28} ${y+7}H${x+28}M${x} ${y+7}V${y-24}`);dot(x-20,y);dot(x+20,y);tx(t,x,y-32)}
    if(k==="float"||k==="ton"){p(`M${x-32} ${y}H${x-24}M${x+24} ${y}H${x+32}M${x-17} ${y}L${x+17} ${y+15}`);dot(x-20,y);dot(x+20,y);p(k==="float"?`M${x} ${y+8}V${y+22}`:`M${x} ${y+8}V${y+24}M${x-8} ${y+24}L${x} ${y+17}L${x+8} ${y+24}`);if(k==="float")out.push(`<circle cx="${x}" cy="${y+28}" r="6" fill="#fff"/>`);tx(t,x,y-18)}
    if(k==="coil"||k==="lamp"){out.push(`<circle cx="${x}" cy="${y}" r="24" fill="#fff"/>`);p(`M${x-32} ${y}H${x-24}M${x+24} ${y}H${x+32}`);if(k==="lamp")p(`M${x-17} ${y-17}L${x-27} ${y-27}M${x+17} ${y-17}L${x+27} ${y-27}M${x-17} ${y+17}L${x-27} ${y+27}M${x+17} ${y+17}L${x+27} ${y+27}`);tx(t,x,y+6,17)}};
  rows.forEach((r,ri)=>{ys.push(y);const n=r.length,xs=r.map((_,i)=>n===1?W/2:120+i*(460/(n-1)));let at=L,deep=false;
    r.forEach(([k,t,b],i)=>{const x=xs[i];p(`M${at} ${y}H${x-32}`);part(k,t,x,y);at=x+32;if(b){deep=true;p(`M${x-50} ${y}V${y+66}H${x-32}M${x+32} ${y+66}H${x+50}V${y}`);part(b[0],b[1],x,y+66)}});
    p(`M${at} ${y}H${R}`);tx(ri+1,L-20,y+6,14);y+=deep?H+58:H});
  const h=y-34;return`<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto" role="img" aria-label="${label}" font-family="Arial,sans-serif"><g fill="none" stroke="#111" stroke-width="2.600"><path d="M${L} 18V${h-6}M${R} 18V${h-6}"/>${out.join("")}</g>${o.a?`<text x="${L}" y="13" font-size="14" text-anchor="middle">${o.a}</text><text x="${R}" y="13" font-size="14" text-anchor="middle">${o.b}</text>`:""}</svg>`}

/* A practice store, 40 by 24 feet. what: power, ceiling, trades */
function STORE(what){
  const f=19,X=x=>52+x*f,Y=y=>58+y*f,o=[],ln=(a,b,c,d,w=6,x="")=>o.push(`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="#111" stroke-width="${w}" ${x}/>`),
    tx=(t,x,y,s=13,w=400,a="middle")=>o.push(`<text x="${X(x)}" y="${Y(y)}" font-size="${s}" font-weight="${w}" text-anchor="${a}" dominant-baseline="middle" stroke="#fff" stroke-width="${t.length>2?5:0}" paint-order="stroke">${t}</text>`),
    rec=(x,y,c,dx=0,dy=-1.1,t="")=>{o.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="7.500" fill="#fff" stroke="#111" stroke-width="2"/><path d="M${X(x)-3} ${Y(y)-7}v14M${X(x)+3} ${Y(y)-7}v14" stroke="#111" stroke-width="1.800"/>`);tx(c+(t?" "+t:""),x+dx,y+dy,11.5,700)},
    lt=(x,y,c)=>{o.push(`<rect x="${X(x)-1.9*f}" y="${Y(y)-.8*f}" width="${3.8*f}" height="${1.6*f}" fill="#fff" stroke="#111" stroke-width="2"/>`);tx(c,x,y,12,700)},
    ex=(x,y)=>{o.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="11" fill="#111"/><text x="${X(x)}" y="${Y(y)+1}" font-size="12" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="middle">X</text>`)},
    sen=(x,y)=>{o.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="10" fill="#fff" stroke="#111" stroke-width="2"/>`);tx("OS",x,y+.05,10,700)};
  // grid lines
  [[0,"1"],[20,"2"],[40,"3"]].forEach(([x,t])=>{ln(x,-1.4,x,24.8,1.2,'stroke-dasharray="14 5 3 5"');o.push(`<circle cx="${X(x)}" cy="${Y(-2.2)}" r="14" fill="#fff" stroke="#111" stroke-width="1.800"/>`);tx(t,x,-2.15,14,700)});
  [[0,"A"],[12,"B"],[24,"C"]].forEach(([y,t])=>{ln(-.9,y,40.7,y,1.2,'stroke-dasharray="14 5 3 5"');o.push(`<circle cx="${X(-1.7)}" cy="${Y(y)}" r="14" fill="#fff" stroke="#111" stroke-width="1.800"/>`);tx(t,-1.7,y+.05,14,700)});
  // walls. The front is at the bottom
  [[0,0,40,0],[0,0,0,24],[40,0,40,4],[40,7,40,24],[0,24,3,24],[13,24,15,24],[18,24,40,24],[28,0,28,6],[28,9,28,24],[28,15,33,15],[36,15,40,15]].forEach(q=>ln(...q));ln(3,24,13,24,2);
  o.push(`<path d="M${X(15)} ${Y(24)}v${-3*f}a${3*f} ${3*f} 0 0 1 ${3*f} ${3*f}M${X(40)} ${Y(4)}h${-3*f}a${3*f} ${3*f} 0 0 0 ${3*f} ${3*f}M${X(28)} ${Y(9)}h${-3*f}a${3*f} ${3*f} 0 0 1 ${3*f} ${-3*f}M${X(33)} ${Y(15)}v${3*f}a${3*f} ${3*f} 0 0 0 ${3*f} ${-3*f}" fill="none" stroke="#777" stroke-width="1.500"/>`);
  tx("SALES FLOOR",10,what==="power"?11:what==="trades"?20.5:12.2,14,700);tx("BACK ROOM",33.6,what==="power"?7.5:12.6,14,700);tx("RESTROOM",35.6,what==="power"?19.3:22.7,13,700);tx("Front door",16.5,25,11.5);tx("Show window, 10 ft",8,25,11.5);
  if(what!=="ceiling"){o.push(`<rect x="${X(28)+4}" y="${Y(1)}" width="9" height="${2*f}" fill="#111"/>`);tx("LP",29.6,2,13,700)}
  if(what==="power"){rec(1,5,"LP-2",1.9,0);rec(1,17,"LP-2",1.9,0);rec(9,1,"LP-2",0,1.2);rec(19,1,"LP-4",0,1.2);rec(27,12,"LP-4",-1.9,0);rec(27,20,"LP-4",-1.9,0);rec(5.5,23,"LP-10");rec(10.5,23,"LP-10");
    rec(39,2,"LP-6",-1.9,0);rec(39,11,"LP-6",-1.9,0);rec(30,14,"LP-6",0,-1.2);rec(29,21,"LP-8",2.6,0,"GFCI");o.push(`<rect x="${X(21)}" y="${Y(23)-8}" width="16" height="16" fill="#fff" stroke="#111" stroke-width="2"/>`);tx("J",21.42,23,11,700);tx("Sign, LP-12",24.6,22.9,11.5,700);
    o.push(`<rect x="${X(18)}" y="${Y(4.6)}" width="${7*f}" height="${4*f}" fill="none" stroke="#111" stroke-width="1.800" stroke-dasharray="7 5"/>`);tx("RTU-1, on the roof",21.5,5.8,11.5,700);tx("40 A. LP-1, 3, 5",21.5,7.1,11.5);rec(16.5,6.6,"LP-7",0,-1.2);tx("roof, WP, GFCI",14.1,8,10.5)}
  if(what==="ceiling"){[[5,4.5],[14,4.5],[23,4.5],[5,9.2],[23,9.2]].forEach(([x,y])=>lt(x,y,"A"));[[5,18.5],[14,18.5],[23,18.5]].forEach(([x,y])=>lt(x,y,"B"));lt(34,4.5,"C");lt(34,9.5,"C");lt(34,18.6,"D");ex(16.5,22.6);ex(38.2,5.5);sen(30.4,11.9);sen(38.4,21);tx("A and B: sales floor, LP-9",14,14.8,12);tx("C and D: LP-11",33.6,1.2,12)}
  if(what==="trades"){const r=(x,y,w,h,t,s,fs=12)=>{o.push(`<rect x="${X(x)}" y="${Y(y)}" width="${w*f}" height="${h*f}" fill="${s}" stroke="#111" stroke-width="1.600"/>`);if(t)tx(t,x+w/2,y+h/2,fs,700)};
    r(3,5,25,2.4,"DUCT, bottom at 9 ft 0 in","#dde3e4");r(20,7.4,2.4,12,"","#dde3e4");o.push(`<text x="${X(21.2)}" y="${Y(13.4)}" font-size="12" font-weight="700" text-anchor="middle" transform="rotate(-90 ${X(21.2)} ${Y(13.4)})">DUCT, 9 ft 0 in</text>`);
    ln(0,10.6,28,10.6,2,'stroke-dasharray="4 5"');tx("Sprinkler, 10 ft 0 in",11,9.8,11.5);ln(37,15,37,22,5);ln(30,22,37,22,5);tx("Drain, 9 ft 6 in",33.2,20.9,11.5);
    o.push(`<circle cx="${X(3)}" cy="${Y(20)}" r="9" fill="#fff" stroke="#111" stroke-width="3"/>`);tx("Your new box",3,21.6,12,700)}
  return`<svg viewBox="0 0 834 ${what==="trades"||what==="ceiling"||what==="power"?548:530}" style="width:100%;height:auto" role="img" aria-label="Plan of a small store with a sales floor, a back room and a restroom" font-family="Arial,sans-serif">${o.join("")}</svg>`}
const SCHED={t:["Circuit","What it feeds","Breaker","Circuit","What it feeds","Breaker"],r:[["1, 3, 5","RTU-1, rooftop unit","30 A, 3-pole","2","Sales receptacles","20 A"],["7","Roof receptacle","20 A","4","Sales receptacles","20 A"],["9","Sales lights and exit sign","20 A","6","Back room receptacles","20 A"],["11","Back room and restroom lights, back exit sign","20 A","8","Restroom receptacle","20 A"],["13","Spare","20 A","10","Show window receptacles, 3","20 A"],["15","Space","","12","Sign","20 A"]]};

Object.assign(SHEETS,{
"y2-jha":{t:"Job hazard form and cards",use:"One form for each crew, one set of cards",p:[
  {f:["Crew","Date","Job"]},{t:["Step","What could go wrong?","What we'll do about it"],r:Array.from({length:7},()=>["","",""])},
  {f:["Signed","Signed","Signed","Signed"]},{br:1},"Job cards. Cut them out and give one to each crew.",
  {cards:[["Replace a light over a stairway","The ladder has to sit on two levels.","Best fix: turn it off and lock it, and use a ladder or scaffold made for stairs."],["Cut strut with a band saw","Six pieces, each two feet long.","Clamp it, guard down, glasses, no gloves near the blade."],["Pull wire above a drop ceiling","The store is open and people walk under you.","Block off the area, or do it after closing."],["Drill through a concrete wall","You don't know what's inside it.","Scan first. Wet drill or a vacuum for dust. Hearing protection."],["Carry ten pipes up one floor","The stairs turn twice.","Two people, fewer at a time, a spotter at the turns."],["Swap a panel cover in a school","Students walk by all day.","Do it after hours, lock it out, put up a barrier."]]}]},
"y2-group":{t:"Group lockout record",use:"One for each crew",p:[
  {f:["Crew","Lead","Date"]},{t:["Every source we found","Where it shuts off","Crew lock on?","Tested dead?"],r:[["","","",""],["","","",""],["","","",""],["","","",""]]},
  {t:["Name","My lock went on","My lock came off"],r:Array.from({length:6},()=>["","",""])},
  {q:[["The next shift is here. Who moves a lock first, and why?","The new shift puts theirs on first. Then the old shift takes theirs off. The box is never open."],["A worker went home with their lock still on. What happens now?","Only the boss can remove it, after checking the person is out and telling them before they come back."]],n:2}]},
"y2-arc":{t:"Read the label",use:"One for each pair",desk:true,p:[
  {cards:[["Label 1: panel LP","WARNING. Arc flash and shock hazard. 208 V. Arc flash boundary 1 ft 7 in. Incident energy 1.4 cal/cm² at 18 in. Limited approach 3 ft 6 in."],["Label 2: panel MDP","WARNING. Arc flash and shock hazard. 480 V. Arc flash boundary 7 ft 2 in. Incident energy 11.8 cal/cm² at 18 in. Limited approach 3 ft 6 in."]]},
  {t:["","Label 1","Label 2"],r:[["Voltage","=208 V","=480 V"],["Arc flash boundary","=1 ft 7 in","=7 ft 2 in"],["Energy, or the gear it calls for","=1.4 cal/cm²","=11.8 cal/cm²"],["How far back you stay","=3 ft 6 in. It's the bigger number","=7 ft 2 in. It's the bigger number"]]},
  {q:[["Who may cross the limited approach line?","A qualified person, trained on that equipment."],["Someone has worked here 20 years but never trained on this gear. Are they qualified?","No. Years on the job don't count by themselves."],["What's the first choice, before any gear?","Turn it off, lock it and test it."]],n:1}]},
"y2-height":{t:"Scaffold checklist",use:"One for each crew",p:[
  {f:["Crew","Checked by","Date"]},{c:["Feet or wheels on something solid, not on blocks or bricks","Every wheel locked","Level and square","All the braces on and pinned","Platform fully planked, no gaps","Top rail, middle rail and toe boards on","A proper ladder to climb","Nothing overhead that could shock you","Tag signed for today"]},
  {t:["What's wrong with the one your teacher set up?","How to fix it"],r:[["",""],["",""],["",""]]},
  {q:[["How high can you work on most job sites before you need fall protection?","6 feet."],["How high on a scaffold?","10 feet."],["You're 17 and the boss says to run the scissor lift. What do you say?","I'm not allowed to until I'm 18. What else can I do?"]],n:1}]},
"y2-ac":{t:"Peak and RMS",use:"One for each student",desk:true,p:[
  {t:["Your meter reads","Work","Peak"],r:[["24 V","=24 × 1.414","=34 V"],["120 V","=120 × 1.414","=170 V"],["208 V","=208 × 1.414","=294 V"],["240 V","=240 × 1.414","=339 V"],["277 V","=277 × 1.414","=392 V"],["480 V","=480 × 1.414","=679 V"]]},
  "Draw two full cycles of 120 volts here. Mark zero, the peak, RMS, and one full cycle.",{box:210},
  {q:[["How many cycles go by in half a second?","30."],["A capacitor is marked 150 volts DC. Is it safe on 120 volt AC?","No. The peak is about 170."]],n:1}]},
"y2-combo":{t:"Four mixed circuits",use:"One for each student",desk:true,p:[
  "Squash the parallel part first. Redraw it after every step.",
  {q:[["4 ohms in series with a pair in parallel, 6 ohms and 3 ohms. 12 volts.","6 ohms, 2 amps. 8 V across the 4 ohm part, 4 V across the pair."],["8 ohms in series with a pair in parallel, 12 ohms and 4 ohms. 22 volts.","11 ohms, 2 amps. 16 V and 6 V. The 12 ohm part gets 0.5 A, the 4 ohm part 1.5 A."],["5 ohms, then a pair of 10 ohm parts in parallel, then 2 ohms. 24 volts.","12 ohms, 2 amps. 10 V, 10 V and 4 V."],["Two branches in parallel. One has 2 ohms and 4 ohms in series. The other has 12 ohms. 12 volts.","4 ohms, 3 amps. 2 A in the first branch, 1 A in the second."]],box:1}]},
"y2-xfmr":{t:"Both sides of six transformers",use:"One for each student",desk:true,p:[
  "All six are single phase. Amps = VA ÷ volts.",
  {t:["Transformer","Amps in","Amps out"],r:[["5 kVA, 480 to 120 V","=10.4 A","=41.7 A"],["100 VA, 120 to 24 V","=0.83 A","=4.2 A"],["10 kVA, 480 to 240 V","=20.8 A","=41.7 A"],["25 kVA, 480 to 240 V","=52.1 A","=104.2 A"],["3 kVA, 240 to 120 V","=12.5 A","=25 A"],["1 kVA, 480 to 120 V","=2.1 A","=8.3 A"]]},
  {h:"Can a 75 VA control transformer carry it?"},{q:[["One starter coil at 30 VA, two relays at 8 VA each, three lights at 3 VA each.","30 + 16 + 9 = 55 VA. Yes."],["The same panel with a second starter coil at 30 VA.","85 VA. No. Go to 100 VA."],["Which side of a step-down transformer has the bigger wires, and why?","The low volt side. It has more amps."]],n:1}]},
"y2-phase":{t:"Eight loads, single or three-phase",use:"One for each student",desk:true,p:[
  "Say which kind it is first. Then find the amps.",
  {t:["Load","Single or three-phase?","Work","Amps"],r:[["10 kW heater, 208 V, three-phase","=Three","=10,000 ÷ 360","=27.8"],["15 kW heater, 480 V, three-phase","=Three","=15,000 ÷ 831","=18.1"],["5 kW heater, 240 V, two hots","=Single","=5,000 ÷ 240","=20.8"],["45 kVA transformer, 208 V side","=Three","=45,000 ÷ 360","=125"],["The same transformer, 480 V side","=Three","=45,000 ÷ 831","=54.2"],["7.5 kVA transformer, 120 V side, single phase","=Single","=7,500 ÷ 120","=62.5"],["Panel with 72 kVA on it, 208Y/120","=Three","=72,000 ÷ 360","=200"],["Panel with 200 kVA on it, 480Y/277","=Three","=200,000 ÷ 831","=240.7"]]},
  {t:["My cheat sheet",""],r:[["208 × 1.732","=360"],["480 × 1.732","=831"],["Three-phase amps","=VA ÷ (volts × 1.732)"],["Single-phase amps","=VA ÷ volts"]]}]},
"y2-calc":{t:"Size this service",use:"One for each student",desk:true,p:[
  "A 2,400 square foot house with gas heat and a gas range. Use the optional method, NEC 220.82.",
  {t:["Load","VA"],r:[["General lighting: 2,400 × 3","=7,200"],["Two kitchen circuits and one laundry: 3 × 1,500","=4,500"],["Dryer","5,000"],["Water heater","4,500"],["Dishwasher","1,200"],["Disposal","800"],["Microwave, fastened in place","1,500"],["Total","=24,700"],["First 10,000 in full","=10,000"],["40 percent of the rest","=14,700 × 0.4 = 5,880"],["Air conditioner, 5,000, in full","=5,000"],["Add them up","=20,880"],["Divide by 240","=87 amps"],["Service size","=100 amps"]]},
  {q:[["Now they want an electric range, 12,000 VA. What's the new answer?","36,700 total. 10,000 + 10,680 + 5,000 = 25,680. ÷ 240 = 107 amps. Go to 125 amps or more."],["Why don't you add the furnace heat and the AC together?","They never run at the same time. Count the bigger one."]],n:3}]},
"y2-service":{t:"Service build sheet",use:"One for each crew",p:[
  {f:["Crew","Date"]},{t:["House service","Copper","Aluminum"],r:[["100 amps","=4 gauge","=2 gauge"],["200 amps","=2/0","=4/0"]]},
  "Put these in order from the street to the panel: meter, outside shutoff, weatherhead, service drop, panel, service wires.",{t:["1","2","3","4","5","6"],r:[["=Service drop","=Weatherhead","=Service wires","=Meter","=Outside shutoff","=Panel"]]},
  {c:["Level and tight to the wall","Drip loop left at the weatherhead","Strapped within 12 inches of the top and the box, then every 30 inches","Line on top, load on the bottom","Neutral bonded at the service disconnect, and nowhere after it","Torqued to the number on the label","Every part labeled"]},{l:2,s:"What's still live when the main is off, and why?"},{key:"Everything ahead of it: the drop, the service wires and the meter. The main can't shut those off."}]},
"y2-gec":{t:"Find every electrode",use:"One for each student",desk:true,p:[
  "The basement has these things in it. The service wire is 2/0 copper.",
  {t:["What's there","Is it an electrode?","Wire to it"],r:[["Metal water pipe, 40 ft in the ground","=Yes","=4 copper"],["Rebar in the footing, 60 ft of it","=Yes","=4 copper"],["Two 8 ft rods outside","=Yes","=6 copper is enough"],["Steel frame bolted to that rebar, none of it in the ground","=No","=None needed as an electrode. But it still gets bonded"],["Gas pipe","=No. Never use it","=None. But it still gets bonded"],["Plastic water pipe","=No","=None"]]},
  {t:["Copper service wire","Smallest copper wire to the electrodes, Table 250.66"],r:[["2 gauge or smaller","=8"],["1 or 1/0","=6"],["2/0 or 3/0","=4"],["Bigger than 3/0, up to 350 kcmil","=2"]]},
  {q:[["The house has only a metal water pipe. Is that enough?","No. It needs another electrode with it, such as a rod."],["How far apart do two rods go?","At least 6 feet."],["What's the bonding bar outside for?","Phone, cable and satellite grounds, so everything is tied together."]],n:1}]},
"y2-sub":{t:"Subpanel check",use:"One for each pair",p:[
  {t:["Check it dead","What it should be","What you found"],r:[["Neutral bar to the box, before the feeder neutral goes on","=Open, OL",""],["Ground bar to the box","=Close to zero ohms",""],["Hot to hot, breakers off","=Open, OL",""],["Hot to neutral, breakers off","=Open, OL",""]]},
  {c:["Green bonding screw or strap is out, and saved in the envelope","Four wires in the feeder: two hots, a neutral and a ground","Neutrals on one bar, grounds on the other","Feeder torqued and marked","Labels at both ends"]},
  {q:[["Why does the bonding screw come out here but stay in at the service disconnect?","If it's in twice, neutral current runs on the ground wire and the metal boxes."],["What does a shed with its own panel need as well?","Its own rods, a shutoff, and the ground wire back to the first panel."]],n:2}]},
"y2-kick":{t:"Saddle math",use:"One for each student",desk:true,p:[
  "All bends are 30 degrees. Add 1/2 inch to the height so the pipe clears it. That's the rise. Multiply the rise by 2 for the space between marks. Each offset shortens the run by 1/4 inch for each inch of rise.",
  {t:["Obstacle","Rise","Marks for each offset","Middle space","Shrink for each offset"],r:[["4 high, 12 wide","=4-1/2 in","=9 in","=12 in and a little extra","=1-1/8 in"],["3 high, 10 wide","=3-1/2 in","=7 in","=10 in and a little extra","=7/8 in"],["5 high, 8 wide","=5-1/2 in","=11 in","=8 in and a little extra","=1-3/8 in"],["2-1/2 high, 16 wide","=3 in","=6 in","=16 in and a little extra","=3/4 in"]]},
  {q:[["You bend one four-point saddle at 30 degrees. How many degrees have you used, and how many are left?","120 used, 240 left."],["Can you add three 90s to that run?","No. 120 + 270 = 390. The most is 360."]],n:1},
  {t:["My saddle","Planned","Measured","Off by"],r:[["Height","","",""],["Gap on the left","","",""],["Gap on the right","","",""]]}]},
"y2-parallel":{t:"Shift the marks",use:"One for each crew",p:[
  "Shift = spacing, center to center, × the number for the angle. Round to the nearest 1/16.",
  {t:["Spacing","22-1/2° (0.2)","30° (0.27)","45° (0.41)"],r:[["2 in","=3/8 in","=9/16 in","=13/16 in"],["3 in","=5/8 in","=13/16 in","=1-1/4 in"],["4 in","=13/16 in","=1-1/16 in","=1-5/8 in"]]},
  {t:["Check the gap","Spot 1","Spot 2","Spot 3","Spot 4","Spot 5"],r:[["Pipe 1 to 2","","","","",""],["Pipe 2 to 3","","","","",""]]},{l:2,s:"If the gap closes up in the bend, what went wrong?"},{key:"The marks weren't shifted, or they were shifted the wrong way."}]},
"y2-pullbox":{t:"Five pull boxes",use:"One for each student",desk:true,p:[
  "All the wire is 4 gauge or bigger.",
  {t:["Pipes","Straight or corner?","Work","Smallest size"],r:[["2 in on the left, 2 in on the right","=Straight","=8 × 2","=16 in long"],["3 in and 2 in on the left, the same on the right","=Straight","=8 × 3","=24 in long"],["2 in on the left, 2 in on the bottom","=Corner","=6 × 2","=12 × 12 in"],["3 in and 2 in on the left, the same on the bottom","=Corner","=6 × 3 + 2","=20 × 20 in"],["3 in and two 2 in on the left, the same on the bottom","=Corner","=6 × 3 + 2 + 2","=22 × 22 in"]]},
  {q:[["In the last box, how far apart are the two 3 inch pipes that share wires?","At least 6 × 3 = 18 inches."],["The wire is 10 gauge. Do you use these rules?","No. Use box fill."]],n:1}]},
"y2-derate":{t:"What can it really carry?",use:"One for each student",desk:true,p:[
  "Copper THHN, 90 degree column: 14 is 25 amps, 12 is 30, 10 is 40. The most you can put on a breaker is still 15, 20 and 30.",
  {t:["Current-carrying wires","How hot?","Work","It can carry","Breaker"],r:[["Five 14s","Normal","=25 × 0.8","=20 A","=15 A"],["Six 12s","Normal","=30 × 0.8","=24 A","=20 A"],["Nine 12s","Normal","=30 × 0.7","=21 A","=20 A"],["Twelve 12s","Normal","=30 × 0.5","=15 A","=15 A"],["Twelve 10s","Normal","=40 × 0.5","=20 A","=20 A"],["Three 12s","110°F","=30 × 0.87","=26 A","=20 A"],["Six 12s","110°F","=30 × 0.8 × 0.87","=20.9 A","=20 A"],["Nine 12s","110°F","=30 × 0.7 × 0.87","=18.3 A","=Too low for a 20 A receptacle circuit"]]},
  {q:[["How would you fix the last one?","Use 10 gauge: 40 × 0.7 × 0.87 = 24 A. Or use two pipes."],["Three of nine wires are grounds. How many do you count?","Six."]],n:1}]},
"y2-lugs":{t:"Torque record",use:"One for each pair",p:[
  {t:["Inch-pounds","Foot-pounds"],r:[["120","=10"],["250","=21"],["375","=31"],["=45","3.75"],["=600","50"]]},
  {t:["Where","Wire: size and metal","Torque on the label","Set to","Marked?"],r:Array.from({length:5},()=>["","","","",""])},
  {t:["Check each lug","Copper","Aluminum"],r:[["Stamped for this wire and size","",""],["No cut strands","",""],["Right die, right number of crimps","",""],["No bare wire past the lug","",""]]}]},
"y2-tray":{t:"Fill it, or choose another way",use:"One for each student",desk:true,p:[
  {t:["Wireway, inside size","Area","20 percent"],r:[["4 × 4 in","=16 sq in","=3.2 sq in"],["6 × 6 in","=36 sq in","=7.2 sq in"],["8 × 8 in","=64 sq in","=12.8 sq in"]]},
  {q:[["One 4/0 THHN takes up 0.3237 square inches. How many fit in the 4 × 4?","3.2 ÷ 0.3237 = 9.9, so 9."]],n:2},{h:"Tray, wireway or pipe?"},
  {t:["Job","Your choice","Why"],r:[["Forty data cables across a warehouse ceiling","=Tray","=Lots of cable, easy to add more"],["Four shutoffs side by side, all fed from one place","=Wireway","=You can splice and tap in it"],["One circuit to a machine where forklifts drive","=Rigid pipe","=It takes a hit"],["Twelve MC feeders along a factory ceiling","=Tray","=MC is allowed in it"],["Three wires to a light on an office wall","=Pipe or MC","=Too small for a tray"]]}]},
"y2-277":{t:"OK for 277 or not?",use:"One for each pair",desk:true,p:[
  {t:["What the label says","OK on 277?","Why"],r:[["Switch: 20 A, 120/277 V","=Yes","=It says 277"],["Switch: 15 A, 125 V","=No","=Too low"],["LED driver: 120-277 V","=Yes","=277 is in the range"],["LED driver: 347-480 V","=No","=277 is too low for it"],["Dimmer: 120 V","=No","=Too low"],["Wire: THHN, 600 V","=Yes","=600 is more than 277"]]},
  {q:[["How many 40 watt lights fit on a 20 amp, 277 volt circuit?","277 × 16 = 4,432. ÷ 40 = 110."],["The same lights on 120 volts?","120 × 16 = 1,920. ÷ 40 = 48."],["Two switches in one box are on brown and orange. How many volts between them, and what does the box need?","480. A barrier between them."]],n:2}]},
"y2-controls":{t:"Sensor set-up record",use:"One for each pair",p:[
  {t:["Wire","What it does"],r:[["Red","=24 volts to the sensor"],["Black, low voltage","=Common"],["Blue","=The signal that turns the lights on"],["Purple and pink","=0 to 10 volt dimming"]]},
  {t:["Setting","For the test","When you're done"],r:[["Time until off","Shortest",""],["Light level","",""],["On by itself, or by hand?","",""]]},
  "Draw the room. Mark where the sensor sees you with a check, and where it doesn't with an X.",{box:220},{q:[["The dimmer signal is at zero but the lights are still on, very low. Is something broken?","No. The signal only dims. A relay or switch turns them off."]],n:1}]},
"y2-exit":{t:"Emergency light log",use:"One for each pair",p:[
  {t:["Test","What should happen","What did happen","Initials"],r:[["Room switch off","=Nothing. It stays on normal power","",""],["Breaker off","=The lamps come on","",""],["Test button","=The lamps come on","",""]]},
  {t:["Month","30 second test","Fixed anything?","Initials"],r:["1","2","3","4","5","6"].map(n=>[n,"","",""])},
  {q:[["Why does it have to be ahead of the switch?","So turning off the lights at night doesn't drain the battery, and it still knows when power fails."],["How long does it have to last?","At least 90 minutes."]],n:1}]},
"y2-commrec":{t:"Three rooms, what do they need?",use:"One for each student",desk:true,p:[
  {t:["Room","Where a receptacle has to be, or what kind","GFCI or tamper-resistant?"],r:[["Clothing store with a 30 ft show window","=Window: 30 ÷ 12 = 2.5, so 3, within 18 inches of the top","="],["Its rooftop unit","=One within 25 ft, on the roof","=GFCI, weather-resistant"],["The room with the service gear","=One within 25 ft, in the same room or area","="],["Restaurant kitchen","=As the plans show","=GFCI on every one"],["Break room sink, receptacle 4 ft away","=As the plans show","=GFCI. It's within 6 ft"],["Kindergarten classroom","=As the plans show","=Tamper-resistant"]]},
  {q:[["An office has 34 receptacles. How many 20 amp circuits, at the least?","34 ÷ 13 = 2.6, so 3."],["How many receptacles fit on a 15 amp circuit at 180 watts each?","1,800 ÷ 180 = 10."]],n:1}]},
"y2-set":{t:"Ten questions, four sheets",use:"One for each crew",desk:true,p:[
  {h:"Sheet E-0: notes. Rev C, March 14"},{n:["Receptacles are 18 inches above the finished floor, to the center, unless noted.","All pipe is EMT, 3/4 inch or bigger.","Smallest wire is 12 gauge copper.","Lights are 2 × 4 foot LED, 40 watts, 120 volts."]},
  {h:"Sheet E-1: power"},{svg:()=>STORE("power")},{br:1},{h:"Sheet E-2: ceiling"},{svg:()=>STORE("ceiling")},{h:"Sheet E-3: panel LP. 208Y/120, three-phase, 100 amp main, fed from MDP in the main electric room"},SCHED,{br:1},
  {h:"Answer these, and write the sheet number"},
  {t:["Question","Answer","Sheet"],r:[["How high do the receptacles go?","=18 inches to the center","=E-0"],["What's the smallest pipe you can use?","=3/4 inch","=E-0"],["Which circuit feeds the sign?","=LP-12","=E-1, E-3"],["How many lights are on the sales floor?","=8","=E-2"],["What kind of receptacle goes in the restroom?","=GFCI, on LP-8","=E-1"],["How big is the main in panel LP?","=100 amps","=E-3"],["Where does LP get its power?","=MDP, in the main electric room","=E-3"],["What's an X in a black circle?","=An exit sign","=E-2, E-3"],["What size breaker feeds RTU-1?","=They don't agree: 40 A and 30 A","=E-1, E-3"],["How many receptacles are in the show window?","=They don't agree: 2 and 3","=E-1, E-3"]]},
  {l:4,s:"RFI: what doesn't match, which sheets, and what you need to know"}]},
"y2-layout":{t:"Six points from the grid",use:"One for each pair",p:[
  "Snap two lines on the floor that cross square: line 2 runs north and south, line B runs east and west. Measure every point from those two lines.",
  {t:["Point","From line 2","From line B","What it is","Off by"],r:[["P1","6 ft 4 in east","2 ft 0 in north","Floor box, 4 × 4",""],["P2","3 ft 0 in east","4 ft 0 in north","Pipe up, 3/4 in",""],["P3","2 ft 6 in west","1 ft 9 in north","Pipe up, 1 in",""],["P4","5 ft 0 in west","3 ft 0 in south","Column receptacle, 18 in AFF",""],["P5","4 ft 3 in east","2 ft 8 in south","Pipe up, 3/4 in",""],["P6","0","5 ft 0 in south","Panel, center line",""]]},
  {q:[["Check your corner. 3 feet one way, 4 feet the other. What's the slant?","5 feet. That's also the straight line from where the lines cross to P2."],["The floor will be 1/2 inch thicker when it's finished. You're standing on the bare floor. Where's the center of an 18 inch receptacle?","18-1/2 inches up."],["Why not measure P3 from P2?","Small errors add up. Always go back to the grid."]],n:1}]},
"y2-trades":{t:"Find a way through",use:"One for each crew",desk:true,p:[
  "The ceiling will be at 8 feet 6 inches. Draw your pipe from panel LP to the new box on tracing paper. Write its height wherever it crosses something.",
  {svg:()=>STORE("trades")},{t:["Where it crosses","Over or under?","Your height","Who did you ask?"],r:[["","","",""],["","","",""],["","","",""]]},
  {q:[["Could you run under the duct?","There are 6 inches between the ceiling and the duct. It fits, but check for lights and ask first."],["The plumber wants to run a drain over panel LP. What do you say?","No. That space belongs to the panel, from the floor to 6 feet above it."],["Can you hang your pipe from the duct straps?","No. Use your own supports."]],n:1}]},
"y2-asbuilt":{t:"Change order",use:"One for each student",p:[
  {f:["Job","Date","Change order number"]},{l:3,s:"What's changing, and why:"},
  {t:["","How many","Price each","Total"],r:[["Labor hours","","",""],["Boxes and rings","","",""],["Receptacles and plates","","",""],["Pipe or cable","","",""],["Wire","","",""],["Total price","","",""]]},
  {f:["Days this adds","Asked for by"]},{f:["Approved by","Date"]},{c:["Priced before the work was done","Signed before the work was done","Marked in red on the plan the same day","Photo taken before it was covered, with a tape measure in it"]}]},
"y2-plate":{t:"Copy the plate",use:"One for each pair",p:[
  {t:["On the plate","Practice plate","Your motor"],r:[["Horsepower","5",""],["Volts","230 / 460",""],["Amps","13.2 / 6.6",""],["Phase and hertz","3, 60",""],["Speed","1,745 rpm",""],["Service factor","1.15",""]]},
  {t:["Nine leads, wye motor","Lines go on","Join together"],r:[["High voltage","=1, 2, 3","=4 to 7, 5 to 8, 6 to 9"],["Low voltage","=1 and 7, 2 and 8, 3 and 9","=4, 5 and 6"]]},
  {t:["Dead test, ohms","Line 1 to 2","2 to 3","1 to 3"],r:[["High voltage","","",""],["Low voltage","","",""]]},
  {q:[["The practice motor is on 460 volts. How many amps at full load?","6.6."],["One reading is far from the other two. What does that tell you?","A lead is joined wrong or a winding is bad."],["It spins the wrong way. What do you do?","Turn it off, lock it, and swap any two lines."]],n:1}]},
"y2-relay":{t:"Relay test",use:"One for each pair",p:[
  {t:["8-pin relay","At rest","Pulled in"],r:[["1 to 3","=Open","=Closed"],["1 to 4","=Closed","=Open"],["8 to 6","=Open","=Closed"],["8 to 5","=Closed","=Open"],["2 to 7, the coil","=Some ohms","=Don't measure. It has 24 volts on it"]]},
  {t:["Relay","Coil ohms","Contacts at rest","Contacts pulled in","Good or bad?"],r:["A","B","C","D","E"].map(x=>[x,"","","",""])},
  {q:[["The coil reads OL. What's wrong?","The coil is open. The relay is bad."],["A 24 volt coil gets 120 volts. What happens?","It burns out."]],n:1}]},
"y2-ladder":{t:"Read four ladder drawings",use:"One for each student",desk:true,p:[
  "For each one: what turns on when you press start, and what happens when you let go?",
  {h:"A"},{svg:()=>RUNGS([[["pbnc","STOP"],["pbno","START",["no","M"]],["coil","M"],["ol","OL"]]],"Stop button, start button with an M contact around it, coil M, overload")},{l:1},{key:"M pulls in and stays in. The M contact holds it. Stop or an overload drops it."},
  {h:"B"},{svg:()=>RUNGS([[["pbno","PB1"],["coil","CR"]],[["no","CR"],["lamp","G"]],[["nc","CR"],["lamp","R"]]],"PB1 feeds relay CR. A CR contact feeds a green light, a closed CR contact feeds a red light")},{l:1},{key:"Red is on at rest. Hold PB1: green on, red off. Let go: back to red. Nothing holds it in."},{br:1},
  {h:"C"},{svg:()=>RUNGS([[["pbnc","STOP 1"],["pbnc","STOP 2"],["pbno","START 1",["pbno","START 2"]],["coil","M"]]],"Two stop buttons in line, two start buttons side by side, coil M")},{l:1},{key:"Either start pulls M in. It drops when you let go, because there's no M contact around the starts. Either stop drops it."},
  {h:"D"},{svg:()=>RUNGS([[["pbnc","STOP"],["float","FLOAT"],["coil","M"],["ol","OL"]],[["no","M"],["lamp","G"]]],"Stop button, float switch, coil M and overload. An M contact feeds a green light")},{l:1},{key:"When the water lifts the float, M pulls in and the green light comes on. When the water drops, both go off."},
  "Now draw your own: two start buttons, one stop, one motor that stays on.",{box:190},{key:"Stop in line. Start 1, start 2 and an M contact, all three side by side. Then coil M and the overload."}]},
"y2-starter":{t:"Starter test sheet",use:"One for each pair",p:[
  {svg:()=>RUNGS([[["pbnc","STOP"],["pbno","START",["no","M"]],["coil","M"],["ol","OL"]]],"Stop button, start button with an M contact around it, coil M, overload")},
  {t:["Test the control before you add the motor","What should happen","Pass?"],r:[["Press start, let go","=M pulls in and stays in",""],["Press stop","=M drops out",""],["Press the overload's test button","=M drops out",""],["Cut the power, then bring it back","=M stays off until you press start",""]]},
  {q:[["M pulls in but drops when you let go of start. Where do you look?","The seal-in contact, or the wire to it."],["The motor plate says 6.6 amps on this voltage. What do you set the overload to?","Start with the plate amps, 6.6, and follow the chart on the overload."],["Why don't we want it to restart by itself after a power failure?","Someone could have their hands in the machine."]],n:1}]},
"p2-control":{t:"Control panel drawing and test log",use:"One for each crew",p:[
  {svg:()=>RUNGS([[["pbnc","STOP"],["pbno","START",["no","M"]],["coil","M"],["ol","OL"]],[["no","M"],["lamp","G"]],[["no","OL"],["lamp","R"]]],"Start-stop control with a green running light and a red overload light")},
  {t:["Stage","What we checked","Pass?","Initials"],r:[["Layout","Teacher OK before drilling","",""],["Wiring","Every wire numbered at both ends, every ferrule tugged","",""],["Dead test","No shorts, every rung beeps out","",""],["24 volts","Start, hold, stop, overload, power loss","",""],["Motor","Right way around, amps match the plate","",""],["Handover","Drawing matches, one-page guide written","",""]]},{l:3,s:"What we changed from the drawing:"}]},
"y2-half":{t:"Three tests or fewer",use:"One for each pair",p:[
  "Write down each test before you move on.",
  {t:["Break","Test 1: where, good or bad","Test 2","Test 3","It was at"],r:["1","2","3","4","5"].map(n=>[n,"","","",""])},
  {q:[["There are 16 boxes in the string. What's the most tests you'd need?","4. Each test cuts it in half: 8, 4, 2, 1."],["Good power at box 4, none at box 8. Where next?","Box 6."],["Before any of this, what easy things do you check?","The breaker, the switch, the plug and the bulb."]],n:1}]},
"y2-clamp":{t:"Work it out, then clamp it",use:"One for each pair",p:[
  "All on 120 volts.",{t:["Load","Work","Should pull","Clamp reads","OK?"],r:[["1,500 watt heater","=1,500 ÷ 120","=12.5 A","",""],["1,000 watt work light","=1,000 ÷ 120","=8.3 A","",""],["600 watt vacuum","=600 ÷ 120","=5 A","",""],["100 watt lamp, 10 wraps","=100 ÷ 120 × 10","=8.3 on the screen, 0.83 A real","",""]]},
  {t:["Cord","Hot and neutral together","Good or leaking?"],r:[["1","",""],["2","",""],["3","",""]]},
  {q:[["You clamp the whole cord and read zero. Is it dead?","No. The two currents cancel. Clamp one wire, and test for volts."],["Hot reads 9 amps, neutral reads 6. What does that mean?","3 amps are getting back another way. Find out where."]],n:1}]},
"y2-megger":{t:"Insulation test record",use:"One for each pair",p:[
  {c:["Off, locked and tested dead","Both ends taken off everything","Anything with electronics unhooked","Someone is guarding the far end"]},
  {t:["What we tested","Test volts","To ground","To the next wire","Good or bad?","Discharged?"],r:Array.from({length:6},()=>["","","","","",""])},
  {q:[["A reading starts at 200 megohms and keeps falling. What do you think?","Damp or weak insulation. Don't turn it on. Find out why."],["Why wait after the test?","The wire holds a charge that can shock you."]],n:1}]},
"y2-nuisance":{t:"Service calls",use:"One set for each crew",desk:true,p:[
  {cards:[["Call 1","\"The bathroom outlet trips when I plug in the hair dryer. Only that dryer.\"","Try another dryer. The GFCI is likely fine and the dryer is leaking."],["Call 2","\"The new breaker trips the second I turn it on. Nothing is plugged in.\"","It's in the wiring. With the whole panel off, locked and tested, take the load wires off that breaker. If it holds, look for a neutral touching ground or two neutrals mixed up."],["Call 3","\"The bedroom breaker trips after we hung a picture.\"","A nail in the cable. The AFCI did its job."],["Call 4","\"It trips every time it rains.\"","Water in an outdoor box or cover. Dry it, seal it, replace what's rusted."],["Call 5","\"It trips with the wires off it.\"","The breaker is bad. Replace it with the same kind."],["Call 6","\"Just put in a regular one so it stops.\"","No. Explain what it protects them from, then find the fault."]]},{l:3,s:"Two sentences to the customer about what you found:"}]},
"y2-crew":{t:"Plan the day",use:"One for each lead",p:[
  {f:["Lead","Date","Job"]},{l:2,s:"What we're building today:"},{t:["Who","Their job","What done looks like","Checked at"],r:[["","","",""],["","","",""],["","","",""]]},
  {l:2,s:"What could hurt us, and what we'll do:"},{t:["Material","Have it?"],r:[["",""],["",""],["",""],["",""]]},{h:"End of the day"},{l:2,s:"What's done:"},{l:1,s:"What's next:"},{l:1,s:"What to order:"}]},
"y2-summer":{t:"Three places to ask",use:"One for each student",desk:true,p:[
  {t:["You're 16 or 17 in New Jersey. OK or not?","Answer"],r:[["Working the counter at a supply house","=OK, with working papers"],["Helping on a house being built","=No, unless it's an allowed school or apprentice program"],["Running a scissor lift","=No. Not until 18"],["45 hours a week in July","=OK. Up to 50 in summer"],["Wiring a neighbor's shed for cash","=No. You need a license, at any age"]]},
  {t:["Place","Phone or address","Who I asked for","What they said"],r:[["","","",""],["","","",""],["","","",""]]},
  {l:3,s:"What I'll say: my name, my school, what I can do, and when I can work"}]},
"p2-store":{t:"The store: drawings and inspections",use:"One for each crew",p:[
  {h:"Power"},{svg:()=>STORE("power")},{key:"Settle the two mismatches first. The unit says 40 A and the panel says 30 A. The plan has two window receptacles and the schedule says three."},{h:"Ceiling"},{svg:()=>STORE("ceiling")},{br:1},{h:"Panel LP. 208Y/120, three-phase, 100 amp main"},SCHED,
  {h:"Rough inspection"},{c:["Boxes at the right height, flush with the finished wall","Pipe strapped within 3 feet of each box, then every 10 feet","No more than 360 degrees between pull points","Every pipe reamed and tight","Room around the panel is clear"]},{l:2,s:"Fix before the walls close:"},
  {h:"Final inspection"},{c:["Every receptacle tested, GFCIs trip","Sensors and dimming set and written down","Exit signs come on with the breaker off","Panel schedule filled in and correct","As-builts marked in red, dated and signed"]},{l:2,s:"Punch list:"}]},
"p2-final":{t:"Second-year score sheet",use:"One for each student",p:[
  {f:["Name","Date"]},"Two points for each box. A pass is 8 out of 10 at a station, and nothing unsafe.",
  {t:["Station","What gets checked","Points","Pass?"],r:[["Four-point saddle","Math written down · clears the block · 1/4 to 3/4 inch of room · lies flat · no dogs","",""],["Torqued lug","Right lug · no cut strands · right die · right torque · marked","",""],["Subpanel","Bond screw out · neutrals apart from grounds · four-wire feeder · labels · neutral bar tested open before the feeder went on","",""],["Sensor","Right wires · low voltage apart · turns on · turns off · settings written down","",""],["Start-stop","Starts · holds · stops · overload drops it · no restart after power loss","",""],["Find the fault","Easy checks first · tests written down · middle first · found it · said why","",""]]},{l:2,s:"What I'd fix with five more minutes:"},{f:["Retry date","Signed"]}]},
});
