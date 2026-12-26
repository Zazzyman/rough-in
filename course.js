/* The course as a whole: the outline to hand out, midterm and final exams, what to order, and classes with more
   than one year in the room. Uses the helpers in app.js and paper.js. The student page doesn't load this file. */

/* ---- the course outline ----
   The teacher's own words are kept in prefs.outline: {grade, bring, touch}. */
const OUTLINE={grade:"Shop work and signed-off skills: 50%\nTests and quick checks: 25%\nWorksheets and notebook: 15%\nReady to work, and cleaning up: 10%",
  bring:"A notebook and a pencil\nClosed shoes with a sturdy sole\nLong pants, and no loose sleeves or jewelry\nHair tied back if it's long"};
PAPER.outline=()=>{const c=S.ready&&!isEx()?cls():null,y=c?lvl(c):seen(null),P=prefs(),o={...OUTLINE,...P.outline},m=mins(c),li=t=>`<ul>${lines(t).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  const what={bell:"A question on the board to start",safety:"What could go wrong today, and how we stop it",demo:"I show the job, step by step",shop:"You do the job, usually in pairs",clean:"Everyone puts tools away and sweeps",exit:"One question before you leave"};
  return{t:"Course outline",use:"To hand out on the first day, or to a student who joins partway through. The grades and what to bring are a starting point. Change them to match your school's rules.",edit:"outline",
    h:head(YEARS.length>1?"Electrical, Year "+y:"Electrical shop",[P.teacher,P.school,schoolYear()].filter(Boolean).map(esc).join("<br>"))
      +`<p>${esc({1:"This class starts from zero. You'll learn to work safely, wire a room, bend pipe and find what's wrong. By the end you'll be ready for a first job as a helper.",2:"This is the second year. You'll build services, bend bigger pipe, light commercial rooms, wire motors and work from real drawings.",3:"This is the third year. You'll size and build for businesses, run a crew, and get ready for an apprenticeship or a job in the trade."}[y])} It doesn't make you a licensed electrician. That takes years of work after school.</p>`
      +`<h2>What you'll learn</h2>`+table(["","Step","When you finish it, you can"],stepsIn(y).map((s,i)=>[`<td>${i+1}</td>`,`<td><b>${esc(s.name)}</b></td>`,`<td>${esc(dot(low(s.can)))}</td>`]),"tight nr")
      +`<div class="cols"><div class="keep"><h2>A normal class, ${m} minutes</h2><ul>${plan(m,1).map(([k,t,n])=>`<li><b>${esc(t)}, ${n} min.</b> ${esc(what[k])}</li>`).join("")}</ul></div><div class="keep"><h2>What to bring</h2>${li(o.bring)}<h2>How grades work</h2>${li(o.grade)}</div></div>`
      +`<div class="keep"><h2>Safety comes first</h2><p>You pass a safety test, sign the shop agreement and show me you can lock out a circuit before you work in the shop. Until then you do your work on paper. Break a safety rule and you're out of the shop until we've talked.</p></div>`
      +`<div class="keep"><h2>If you miss a class</h2><p>See me the day you're back. I'll give you the lesson and what to make up.${online()?` The lessons, videos and practice questions are at ${esc(stuLink("").replace(/^https?:\/\//,""))}.`:""}</p>${o.touch?`<p><b>To reach me:</b> ${esc(o.touch)}</p>`:""}</div>`
      +`<div class="keep" style="margin-top:14pt"><p>We've read this together.</p>${fill(["Student","Date","Parent or guardian","Date"],true)}</div>`}};

/* ---- midterm and final ----
   Questions are shared out evenly over the steps, main lessons first. An answer sheet goes with it, so one set of tests can be used again. */
function examPick(ls,n,rnd){
  const by=new Map();ls.forEach(l=>{if(!by.has(l.unit))by.set(l.unit,[]);by.get(l.unit).push(l)});
  const piles=[...by.values()].map(a=>{const q=mix(a.filter(l=>l.core),rnd).concat(mix(a.filter(l=>!l.core),rnd)).map(l=>mix(askAll(l),rnd)),o=[];for(let i=0;q.some(x=>x[i]);i++)q.forEach(x=>x[i]&&o.push(x[i]));return o}),out=[];
  for(let i=0;out.length<n&&piles.some(p=>p[i]);i++)for(const p of piles)if(p[i]&&out.length<n&&!out.some(x=>x.q===p[i].q))out.push(p[i]);
  const at=new Map(ls.map((l,i)=>[l.id,i]));return out.sort((a,b)=>at.get(a.l.id)-at.get(b.l.id))}
PAPER.exam=(p,key)=>{const c=S.ready&&!isEx()?cls():null,y=+p.id||(c?lvl(c):1),mid=p.what==="mid",v=VER[p.ver||0],steps=stepsIn(y).slice(0,mid?5:10).map(s=>s.name),all=SEQ.filter(l=>steps.includes(l.unit)&&askAll(l).length),had=c?all.filter(l=>state(c.id,l.id)!=="no"):[],some=had.length>4&&had.length<all.length,ls=some&&!p.whole?had:all;
  const qs=examPick(ls,mid?30:50,seeded("exam"+y+mid+v)),t=`Year ${y} ${mid?"midterm":"final exam"}`,ab=qs.map(x=>"ABCD"[mix([x.r,...x.w],seeded(v+x.q)).indexOf(x.r)]);
  const bub=f=>`<ol class="bub">${qs.map((x,i)=>`<li>${f(x,i)}</li>`).join("")}</ol>`;
  return{t,key:true,ver:true,part:some,pick:[["all","Final exam"],["mid","Midterm, steps 1 to 5"]],cur:mid?"mid":"all",
    use:`${qs.length} questions, ${some&&!p.whole?"only from lessons this class has had":"spread over "+(mid?"the first five steps":"all ten steps")}. Print one answer sheet for each student, and you can use the tests again. Students can practice on the student page, so change a few questions if it counts for a lot.`,
    h:key?head(t,"<b>Answer key</b><br>Version "+v)+bub((x,i)=>`<b>${ab[i]}</b>`)+`<h2>If a lot of them miss one, go back to</h2><ul class="back">${[...new Set(qs.map(x=>x.l))].map(l=>`<li><b>${qs.map((x,i)=>x.l===l?i+1:0).filter(Boolean).join(", ")}:</b> ${esc(l.title)}</li>`).join("")}</ul><div class="pb"></div>`+head(t,"With answers<br>Version "+v)+mc(qs,v,true)
      :head(t,"Version "+v)+`<p>Mark your answers on the answer sheet. Don't write on the test.</p>`+mc(qs,v,false)+`<div class="pb"></div>`+head(t,"Answer sheet<br>Version "+v)+fill(["Name","Date","Score, out of "+qs.length])+`<p>Fill in one circle for each question.</p>`+bub(x=>"ABCD".slice(0,1+x.w.length).split("").map(z=>`<i>${z}</i>`).join(""))}};

/* ---- what to order ----
   One list for each of the 30 steps: [things that get used up, things to keep]. Each thing is "name|how many|for whom|unit".
   s is each student, c each pair, g each group of four, 1 the whole class. The amounts are a starting point for a teacher to change. */
const SUPPLY=[
  // Year 1
  [["Lockout tags|1|s","Ear plugs|2|s|pairs"],["Safety glasses|1|s|pairs","Lockout padlock with its own key|1|c","Breaker lockout devices|2|1","Meter rated CAT III, 600 volts or more|1|c","Fiberglass step ladder, 6 ft|2|1","Practice panel, never connected|1|1","Proving unit, or a 24 volt transformer|1|1"]],
  [["Screws and wall anchors, assorted|1|1|box"],["Tape measure, 25 ft|1|c","Lineman's pliers|1|c","Diagonal cutters|1|c","Wire strippers|1|c","Screwdrivers, flat and Phillips|1|c|sets","Hammer|1|c","Torpedo level|1|c","Level, 4 ft|2|1","Chalk line|2|1","Drill and impact driver|2|1|sets","Extension cord, 12 gauge|2|1","Portable GFCI|2|1"]],
  [["9 volt batteries|1|c","AA batteries|2|c","Resistors, assorted|1|1|kit"],["Battery circuit kit: battery holder, three small lamps with holders, a switch and clip leads|1|c","Calculator|1|c"]],
  [["2 × 4 studs, 8 ft|4|c","1/2 inch drywall, 4 × 8 ft|2|1|sheets","Nail-on boxes, one-gang|6|c","Four-square boxes with mud rings|2|c","14-2 NM cable|60|c|ft","12-2 NM cable|40|c|ft","MC cable, 12-2|15|c|ft","MC connectors and bushings|4|c","Cable staples|40|c","Nail plates|6|c","Wire connectors, assorted|50|c","Old-work boxes|1|c"],["Auger bit, 3/4 inch|1|c","Cable ripper|1|c","Rotary armor cutter|2|1","Fish tape|2|1","Jab saw|2|1"]],
  [["Receptacles, 15 amp, marked TR|3|c","Single-pole switches|1|c","Three-way switches|2|c","Four-way switches|1|c","GFCI receptacles|1|c","14-3 NM cable|40|c|ft","14-2 NM cable|40|c|ft","Lampholders|2|c","LED bulbs|2|c","Wall plates|4|c","GFCI receptacles, marked WR|1|c","Silicone sealant|1|1|tube","Duct seal|1|1|pack","Doorbell cable, 18 gauge|50|1|ft"],["Torque screwdriver|2|1","Plug-in receptacle tester|1|c","Needle-nose pliers|1|c","Smoke alarm, hardwired|2|1","Ceiling light and a fan-rated box|1|1","Range and dryer receptacles, 14-50 and 14-30|1|1|of each","Weatherproof box with an in-use cover|1|c","Doorbell transformer, chime and button|1|g|sets","Thermostat to show|1|1"]],
  [["NM connectors, 1/2 inch|4|c","12-3 NM cable|25|1|ft"],["Practice panel, never connected|1|1","15 and 20 amp breakers that fit it|10|1","Two-pole breakers that fit it|2|1","AFCI and GFCI breakers to show|1|1|of each","Torque screwdriver|2|1","Ground rod and clamp to show|1|1","Whole-house surge protector|1|g"]],
  [["EMT, 1/2 inch, 10 ft|6|c|sticks","EMT connectors, 1/2 inch|6|c","EMT couplings, 1/2 inch|4|c","EMT straps, 1/2 inch|10|c","THHN, 12 gauge, black, white and green|60|c|ft of each","PVC conduit, 1/2 inch, 10 ft|1|c|sticks","PVC fittings and cement|1|1|set","Strut, 10 ft|2|1","Threaded rod, 3/8 inch, with nuts and square washers|2|1","Strut straps and spring nuts|4|c","Electrical tape|1|c|rolls","Phase tape, all the colors|1|1|set","Pulling lubricant|1|1|bottle"],["Hand bender, 1/2 inch|1|c","Reamer|1|c","Hacksaw|1|c","Fish tape|2|1","Contactor, 24 volt, with start and stop buttons|1|g"]],
  [["Highlighters|2|c","Sticky tabs|1|c|packs"],["Code book, 2023 NEC|1|c","Scale ruler|1|c"]],
  [["Wire connectors, assorted|10|c","“No Equipment Ground” stickers|1|1|pack"],["Practice board with a hidden fault|5|1","Meter rated CAT III, 600 volts or more|1|c","Flashlight|1|c","Circuit tracer|1|1","Old wiring samples or photos|1|1|set"]],
  [["Notebooks|1|s","OSHA 10 class, with the card|1|s|seats"],["Tool bag to show, packed|1|1"]],
  // Year 2
  [["Lockout tags|1|s","Arc flash labels|1|1|pack"],["Lockout padlock with its own key|1|s","Group lockout box or hasp|2|1","Practice board with two sources|1|1","Harness and lanyard to show|1|1","Rolling scaffold section with rails|1|1","Slings, web and wire rope|3|1","Chain hoist on a tested anchor|1|1"]],
  [["Resistors, assorted|1|1|kit","Graph paper|1|1|pad"],["Power supply, 12 volt|1|c","Control transformer, 120 to 24 volts|2|1","Meter rated CAT III, 600 volts or more|1|c"]],
  [["Plywood, 4 × 8 ft|1|g|sheets","Feeder cable, four-wire, 6 gauge|10|g|ft","Copper wire, 8, 6, 4 and 2 gauge|10|1|ft of each"],["Meter socket|1|g","Main breaker panel|1|g","Weatherhead and service cable|1|g|sets","Small subpanel with a separate ground bar|1|g","Ground rod, acorn clamp, water pipe clamp and bonding bar|1|1|set","Torque screwdriver|2|1","Old panel to take apart|1|g"]],
  [["EMT, 1/2 inch, 10 ft|5|c|sticks","EMT, 3/4 inch, 10 ft|2|c|sticks","EMT straps, 1/2 inch|6|c","Rigid pipe, 1/2 inch, 10 ft|3|1|sticks","Rigid couplings, 1/2 inch|6|1","Cutting oil|1|1|can","Steel box, no holes|1|g","Metal hole plugs|1|1|pack"],["Hand bender, 1/2 inch|1|c","Hand bender, 3/4 inch|1|g","No-dog level|1|g","Pipe vise and hand threader|1|1|set","Pipe wrenches|1|1|pair","Knockout punch set|1|1","Step bit|2|1"]],
  [["Compression lugs, 2 gauge to 4/0|12|1","Wire, 2 gauge or bigger|100|1|ft","PVC conduit, 2 inch, 10 ft|3|1|sticks","Pulling lubricant|1|1|bottle"],["Crimper with dies|1|1","Torque wrench|1|1","Pulling grip and rope|1|1|set","Reel stand|1|1"]],
  [["THHN, 12 gauge, brown, orange, yellow and gray|100|1|ft of each","Low-voltage control cable|100|1|ft","LED tubes with stickers|2|c"],["Commercial LED light, 120 to 277 volts, dimming|1|g","Ceiling sensor with a power pack|1|g","0 to 10 volt dimmer|1|g","Exit sign with a battery|1|g","Old fluorescent light|1|c","Shunt trip breaker or contactor on a board|1|g"]],
  [["Colored pencils|2|1|sets","Tracing paper|1|1|roll","Sticky tabs|1|c|packs","Firestop caulk|1|g|tubes","Mineral wool|1|1|bag","Fire-rated drywall, 4 × 8 ft|1|1|sheets"],["Full drawing set for a small building|1|g","Laser level|1|1","Plumb bob|1|1","Chalk line|2|1"]],
  [["Control wire, 16 gauge|50|c|ft","Wire number tape|1|1|book","Capacitors|1|g"],["Nine-lead, three-phase motor|1|g","Relay, 8-pin, with its socket|1|c","Control supply, 24 volt|1|c","Magnetic starter with overloads|1|g","Start-stop station|1|g","Pilot lights|2|c","Enclosure with a back plate|1|g","DIN rail, wire duct and terminal blocks|1|g|sets","Label maker|1|1","Split-phase motor to take apart|1|g","Air conditioner shutoff and whip|1|g","Baseboard heater and its thermostat|1|1"]],
  [["Scrap NM cable, some good and some nicked|1|1|box"],["Clamp meter|1|g","Insulation tester|1|1","AFCI and GFCI breakers to show|1|1|of each"]],
  [["Metal studs, 8 ft|10|g","MC cable, 12-2|40|c|ft","MC connectors and bushings|8|c","Four-square boxes with mud rings|4|c","EMT, 1/2 inch, 10 ft|4|c|sticks","EMT connectors, 1/2 inch|6|c","Ceiling grid and tile|1|1|small section"],["Commercial LED light, 120 to 277 volts, dimming|1|g","Exit sign with a battery|1|g"]],
  // Year 3
  [["Arc flash labels|1|1|pack"],["Rubber gloves with leather protectors, to inspect|2|1|pairs","Live training receptacle that only you control|1|1","Vacuum with a shroud for a drill or grinder|1|1"]],
  [["Fuses of different kinds|1|1|set"],["Small dry-type transformer|1|1","Small matching transformers, low-voltage output|3|g","Fuse puller|1|1","Torque wrench|1|1","Clamp meter|1|g"]],
  [["Control wire, 16 gauge|50|c|ft","Shielded cable|50|1|ft"],["Reversing starter, or two contactors with an interlock|1|g","Forward, reverse and stop buttons|1|g|sets","Timer relays, on-delay and off-delay|1|1|of each","Limit switch, proximity sensor and photo eye|1|1|of each","Small VFD and a motor that fits it|1|1|set","Code book, 2023 NEC|1|c","PLC trainer, or free simulator software|1|c","4 to 20 milliamp loop simulator|1|g","Control supply, 24 volt|1|c"]],
  [["Fire alarm cable, red|250|1|ft","End-of-line resistors|1|1|pack","Cat 6 cable|1|1|box","Cat 6 jacks|2|s","J-hooks and hook-and-loop straps|10|1"],["Small fire alarm panel or trainer|1|1","Smoke detectors|2|g","Pull station|1|g","Horn strobe|1|g","Punch tool|1|g","Patch panel and cable tester|1|1|of each","Fiber patch cords and a cleaner|1|1|set","Electric strike, card reader and exit button|1|1|set"]],
  [["Solar connectors|2|c|pairs"],["Small solar panel|2|1","Tool for solar connectors|1|1","Small transfer switch|1|1"]],
  [["Solid bare copper, 8 gauge|50|1|ft","Clamps listed for pool bonding|6|1"],["Explosionproof box, seal fitting and union|1|1|set","Hospital-grade receptacles|2|1","Boxes marked 1, 3R, 4 and 4X|1|1|of each","Wet-location covers|1|g"]],
  [["Sticky tabs|1|c|packs"],["Code book, 2023 NEC|1|c","Calculator|1|c"]],
  [["Fuses, one set of three blown and good|1|1|set"],["Clamp meter|1|g","Meter rated CAT III, 600 volts or more|1|c","Thermal camera|1|1"]],
  [["Sticky notes in three colors|1|1|set"],["Label maker|1|1","Insulation tester|1|1","Phase rotation meter|1|1"]],
  [["Folders for portfolios|1|s"],[]]];
PAPER.order=p=>{const c=S.ready?cls():null,own=c&&!isEx(),y=+p.id||(c?lvl(c):1),n=(own&&studs(c.id).length)||18,st=stepsIn(y),open=own?st.filter(s=>SEQ.some(l=>l.unit===s.name&&l.core&&state(c.id,l.id)==="no")):st,some=open.length>0&&open.length<st.length,use=some&&!p.whole?open:st,size={s:n,c:Math.ceil(n/2),g:Math.ceil(n/4),1:1};
  const gather=k=>{const m=new Map();use.forEach(s=>SUPPLY[stepAt(s.name)][k].forEach(x=>{const[t,q,w,u]=x.split("|"),a=m.get(t)||{t,q:0,u:u||"",at:[]},v=+q*size[w];a.q=k?Math.max(a.q,v):a.q+v;a.at.push(stepNo(s.name));m.set(t,a)}));return[...m.values()]};
  const tb=k=>table(["Item","Amount","Have","Order","Step"],gather(k).map(a=>[`<td>${esc(a.t)}</td>`,`<td>${a.q.toLocaleString("en-US")}${a.u?" "+esc(a.u):""}</td>`,"<td></td>","<td></td>",`<td>${a.at.join(", ")}</td>`]),"ord");
  return{t:"What to order",part:some&&["What's left","Whole year"],use:`Amounts for ${plural(n,"student")} in Year ${y}${own&&studs(c.id).length?"":", as an example"}. They're a starting point, so change them to fit your jobs and your storeroom. Ask how early your school needs an order. It can take weeks.`,
    h:head("What to order",(own?esc(c.name)+"<br>":"")+`Year ${y}, ${plural(n,"student")}`)+`<h2>Gets used up</h2>`+tb(0)+`<h2>Tools and equipment to keep</h2>`+tb(1)+`<p class="sm">Tools are counted for pairs, and the bigger equipment for groups of four. Devices and boxes in good shape can be used again.</p>`}};

document.head.append(Object.assign(document.createElement("style"),{textContent:`
.paper table.tight td{height:auto;padding:3pt 6pt;font-size:10.5pt}.paper table.ord td{height:auto;padding:3.500pt 6pt;font-size:10.5pt}.paper table.ord th:nth-child(n+2),.paper table.ord td:nth-child(2){white-space:nowrap}.paper table.ord th:nth-child(3),.paper table.ord th:nth-child(4){width:52pt}
.paper .bub{columns:3;column-gap:26pt;list-style:none;padding:0;counter-reset:b}.paper .bub li{counter-increment:b;display:flex;gap:8pt;align-items:center;margin:0 0 7pt;break-inside:avoid;font-size:11pt}.paper .bub li::before{content:counter(b);width:20pt;text-align:right;font-weight:700}
.paper .bub i{font-style:normal;font-size:9pt;width:16pt;height:16pt;border:1pt solid #111;border-radius:50%;display:grid;place-items:center}
.paper .back{columns:2;column-gap:26pt;font-size:10.5pt}.paper .back li{break-inside:avoid}
@media (max-width:560px){.paper .tw table.ord.ord{min-width:0}.paper table.ord th:nth-child(3),.paper table.ord th:nth-child(4),.paper table.ord td:nth-child(3),.paper table.ord td:nth-child(4){display:none}.paper .bub{columns:2;column-gap:14pt}.paper .back{columns:1}}@media print{.paper .bub{columns:3}.paper .back{columns:2}}`}));

/* ---- more than one year in the room ----
   A student can have their own year: {level: 1, 2 or 3}. The class keeps its place, and each other year has a lesson of its own,
   kept in the year document as grp:{2: "lesson id"}. */
const slv=s=>s&&YEARS.includes(s.level)?s.level:lvl(s.cls),skFor=s=>SKILLS.filter(k=>(k.yr||1)===slv(s));
const groupsIn=c=>YEARS.filter(y=>y!==lvl(c)).map(y=>({y,ss:studs(c).filter(s=>slv(s)===y)})).filter(g=>g.ss.length);
const grpLes=(c,y)=>SEQY[y].find(l=>l.id===(yr(c).grp||{})[y])||SEQY[y][0];
const yearTag=s=>slv(s)===lvl(s.cls)?"":"Year "+slv(s);
function groupCards(c){
  return groupsIn(c).map(({y,ss})=>{const l=grpLes(c,y),a=SEQY[y];
    return`<section class="card stack tight"><p class="soft">Year ${y}: ${esc(ss.map(s=>s.name).join(", "))}</p><h2>${esc(l.title)}</h2><p>${esc(l.goal)}</p>
    <div class="row" style="margin-top:8px"><button class="btn" data-a="openles" data-id="${esc(l.id)}" data-k="go${y}">Open the lesson</button>${sheetBtn(l)}<button class="btn" data-a="grpnext" data-y="${y}" data-k="gn${y}">Done. Next lesson</button></div>
    <details class="mini"${fold("grp"+y,false)?" open":""}><summary data-a="fold" data-id="grp${y}"><span class="t">Change lesson</span>${ic("chev","chev")}</summary><select id="grp${y}" data-c="grp" data-y="${y}" data-k="gs${y}" aria-label="Year ${y} lesson" style="width:100%">${stepsIn(y).map(u=>`<optgroup label="${esc(u.name)}">${a.filter(x=>x.unit===u.name).map(x=>`<option value="${x.id}"${x===l?" selected":""}>${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select></details></section>`}).join("")}
const setGrp=(c,y,id)=>setYr(c,{grp:{...(yr(c).grp||{}),[y]:id}});

/* ---- everything to print, in one place ---- */
function vPrint(){
  const c=S.ready&&!isEx()?cls():null,y=c?lvl(c):seen(null),yy=YEARS.length>1?"Year "+y+" ":"",row=(k,id,t,s)=>`<li><button class="item" data-a="paper" data-p="${k}" data-id="${esc(id)}" data-k="pr${k}${esc(id)}"><span><b>${esc(t)}</b><br><span class="small soft">${esc(s)}</span></span>${ic("right")}</button></li>`;
  const card=(t,a)=>`<section class="card"><h2>${t}</h2><ul class="prints">${a.filter(Boolean).join("")}</ul></section>`,st=stepsIn(y);
  return`<div class="stack" style="margin-bottom:22px">${backBtn("All lessons")}<h1>To print</h1><p class="lead">Worksheets are on each lesson's own page.</p></div><div class="printing">
  ${card("For the first day",[row("outline","","Course outline","What they'll learn, how grades work, what to bring"),row("agree","","Safety agreement","To sign and take home"),row("test",stepAt(st[0].name),"Safety test","Before anyone works in the shop")])}
  ${card("For you",[row("order","","What to order","Sized for your class"),row("need","","What to have ready","The next two weeks"),row("week","","Weekly plan to turn in","With New Jersey's standards"),row("plan","","Plan for the rest of the year","With dates"),row("guide","","Lesson list","Every step and lesson")])}
  ${card("For running the shop",[row("spot","","Emergency card","To post by the phone"),row("look","","Weekly shop check","What to look over, and what to fix"),row("count","","Tool count","So nothing walks away"),row("marks","","How shop work is graded","To hand out, with a score sheet"),row("hurt","","Injury notes","What to write down if someone gets hurt")])}
  ${card("Tests",[row("exam",y,yy+"midterm and final","Three versions, with answer sheets"),...st.slice(1).map((s,i)=>row("test",stepAt(s.name),`Step ${i+2} test`,s.name))])}
  ${c&&studs(c.id).length?card("For each student",[row("records","","Skills lists","One page each, for the whole class"),...studs(c.id).filter(s=>certsFor(s).length).slice(0,40).map(s=>row("cert",s.id,"Certificate for "+s.name,plural(certsFor(s).length,"certificate")+" earned"))]):""}</div>`}

const COURSEDLG={
  outline(){const o={...OUTLINE,...prefs().outline};return{title:"Change the outline",go:"Save",body:inp("grade","How grades work, one per line",o.grade,{area:1,rows:5,hint:"Ask your school whether it already sets these."})+inp("bring","What to bring, one per line",o.bring,{area:1,rows:5})+inp("touch","How to reach you",o.touch||"",{ph:"Your school email, or the best time to call",hint:"Leave it blank to leave it off. Your name and school come from Setup."}),
    save(f){put("prefs",{...prefs(),outline:{grade:f.grade.trim(),bring:f.bring.trim(),touch:f.touch.trim()}});toast("Saved")}}}};
const COURSEA={
  outline(){openDlg("outline");return 0},toprint(){go({les:"print"});top0()},gridyr(d){V.gy=+d.v},
  grpnext(d){const c=cls().id,y=+d.y,a=SEQY[y],l=grpLes(c,y),i=a.indexOf(l),n=a.slice(i+1).find(x=>x.core);if(!n){toast("That was the last main lesson in Year "+y);return 0}setGrp(c,y,n.id);toast("Next for Year "+y+": "+n.title,()=>setGrp(c,y,l.id))}};
document.addEventListener("change",e=>{const el=e.target;if(el.dataset&&el.dataset.c==="grp"){setGrp(cls().id,+el.dataset.y,el.value);render()}});
