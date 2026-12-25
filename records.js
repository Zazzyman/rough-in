/* The teacher's records: scores, attendance, certificates and the weekly plan to turn in.
   Uses the helpers in app.js and paper.js. The student page doesn't load this file. */

/* ---- scores ----
   One document per score sheet: {t:"mark", cls, name, kind, date, out, got:{student: score}}. A blank means not graded, so it doesn't count. */
const KINDS=["Test","Quick check","Worksheet","Shop work","Other"];
const since=c=>(get(c)||{}).from||"";
const marks=c=>all("mark").filter(m=>m.cls===c&&m.date>=since(c)).sort((a,b)=>b.date.localeCompare(a.date)||(b.at||0)-(a.at||0));
const pct=(m,id)=>m.got&&m.got[id]!==undefined?m.got[id]/m.out*100:null;
const avgOf=a=>{const x=a.filter(v=>v!==null);return x.length?Math.round(x.reduce((p,v)=>p+v,0)/x.length):null};
const stuAvg=s=>avgOf(marks(s.cls).map(m=>pct(m,s.id)));
const showPct=v=>v===null?"–":v+"%";

/* ---- attendance: days this class was taught in the app, newest first ---- */
const metDays=c=>all("day").filter(d=>d.cls===c&&(d.lesson||d.met||(d.absent||[]).length||(d.late||[]).length)&&(d.done||!d.plan&&!(d.only&&d.date===today()))&&d.date>=since(c)&&d.date<=today()).sort((a,b)=>b.date.localeCompare(a.date));
const wasAt=(d,id)=>(d.absent||[]).includes(id)?"A":(d.late||[]).includes(id)?"L":"";
function turnAt(d,id){ // here, then absent, then late, then here again
  const w=wasAt(d,id),no=a=>(a||[]).filter(x=>x!==id);
  return{absent:w===""?[...no(d.absent),id]:no(d.absent),late:w==="A"?[...no(d.late),id]:no(d.late)}}
const inOn=(s,x)=>x>=(s.since||"")&&!(s.away||[]).some(a=>a.cls===s.cls&&a.to&&x>=a.from&&x<a.to); // was the student in this class that day?
function attOf(s){const a=metDays(s.cls).filter(d=>inOn(s,d.date));return{n:a.length,gone:a.filter(d=>wasAt(d,s.id)==="A"),late:a.filter(d=>wasAt(d,s.id)==="L")}}

const SVIEWS=[["","Everyone"],["scores","Scores"],["days","Attendance"]];
const svSeg=()=>`<div class="seg" role="group" aria-label="What to show">${SVIEWS.map(([v,t])=>`<button data-a="sview" data-v="${v}" data-k="sv${v}" aria-pressed="${(V.sv||"")===v}">${t}</button>`).join("")}</div>`;
function vScores(c,ss){
  const ms=marks(c.id);
  if(!ms.length)return`<section class="card stack" style="max-width:640px"><h2>No scores yet</h2><p>Add a test, a worksheet or a grade for shop work. Type down the list of names, and the averages fill in.</p><div><button class="btn go" data-a="scores" data-k="sc0">${ic("plus")}Add scores</button></div></section>`;
  return`<div class="row" style="margin-bottom:14px"><button class="btn go" data-a="scores" data-k="sc0">${ic("plus")}Add scores</button><button class="btn" data-a="copyscores" data-k="scc">Copy for gradebook</button></div>
  <div class="scroll"><table class="marks"><thead><tr><th scope="col">Student</th><th scope="col" class="av">Average</th>${ms.map(m=>`<th scope="col"><button data-a="scores" data-id="${esc(m.id)}" data-k="mk${esc(m.id)}" aria-label="Change ${esc(m.name)}"><b>${esc(m.name)}</b><span>${fmt(m.date)}, out of ${m.out}</span></button></th>`).join("")}</tr></thead>
  <tbody>${ss.map(s=>{const v=stuAvg(s);return`<tr><th scope="row"><button data-a="openstu" data-id="${esc(s.id)}">${esc(s.name)}</button></th><td class="av"><b${v!==null&&v<65?' class="lowmark"':""}>${showPct(v)}</b></td>${ms.map(m=>`<td>${m.got[s.id]===undefined?'<span class="soft">–</span>':m.got[s.id]}</td>`).join("")}</tr>`}).join("")}</tbody>
  <tfoot><tr><th scope="row">Class</th><td class="av">${showPct(avgOf(ss.map(stuAvg)))}</td>${ms.map(m=>`<td>${showPct(avgOf(ss.map(s=>pct(m,s.id))))}</td>`).join("")}</tr></tfoot></table></div>
  <p class="small soft" style="margin-top:12px">Every score counts the same. Blanks don't count.</p>`}
function vDays(c,ss){
  const ds=metDays(c.id).slice(0,30),W={A:"absent",L:"late","":"here"};
  if(!ds.length)return`<section class="card stack" style="max-width:640px"><h2>No classes yet</h2><p>Mark who's here on the Today page. Each class you teach shows up here.</p><div><button class="btn go" data-a="look">Open Today</button></div></section>`;
  return`<p class="small soft" style="margin-bottom:12px">Tap a square to change it: here, absent or late. Your school's system has the official record.</p>
  <div class="scroll"><table class="marks att"><thead><tr><th scope="col">Student</th><th scope="col" class="av">Absent</th><th scope="col" class="av2">Late</th>${ds.map(d=>`<th scope="col"><span class="dd">${pd(d.date).toLocaleDateString("en-US",{weekday:"short"})}<b>${pd(d.date).getMonth()+1}/${pd(d.date).getDate()}</b></span></th>`).join("")}</tr></thead>
  <tbody>${ss.map(s=>{const a=attOf(s);return`<tr><th scope="row"><button data-a="openstu" data-id="${esc(s.id)}">${esc(s.name)}</button></th><td class="av">${a.gone.length||""}</td><td class="av2">${a.late.length||""}</td>${ds.map(d=>{const w=wasAt(d,s.id);return!inOn(s,d.date)?`<td><span class="soft" aria-label="Not in the class then">–</span></td>`:`<td><button class="at${w}" data-a="setday" data-id="${esc(s.id)}" data-d="${esc(d.id)}" data-k="at${esc(s.id+d.date)}" aria-label="${esc(s.name)}, ${fmt(d.date)}: ${W[w]}">${w}</button></td>`}).join("")}</tr>`}).join("")}</tbody></table></div>`}
function recCards(s){ // the scores and attendance parts of one student's page
  const ms=marks(s.cls).filter(m=>pct(m,s.id)!==null),a=attOf(s),v=stuAvg(s);
  return(ms.length?`<section class="card"><div class="row between"><h3>Scores</h3><b style="font-size:20px">${showPct(v)}</b></div>${ms.slice(0,6).map(m=>`<div class="toolrow"><span>${esc(m.name)}<br><span class="small soft">${fmt(m.date)}</span></span><span class="num">${m.got[s.id]} of ${m.out}</span></div>`).join("")}${ms.length>6?`<p class="small soft">${plural(ms.length-6,"older score")} on the Scores page.</p>`:""}</section>`:"")
  +(a.n?`<section class="card"><h3>Attendance</h3><p>Here for ${a.n-a.gone.length} of ${a.n===1?"1 class":a.n+" classes"}${a.late.length?`, late to ${a.late.length}`:""}.</p>${a.gone.length?`<p class="small soft">Absent ${esc(a.gone.slice(0,8).map(d=>fmt(d.date)).join(", "))}${a.gone.length>8?" and earlier":""}</p>`:""}</section>`:"")}

const RECDLG={
  scores(a){const c=cls(),m=a.id?get(a.id):null,ss=studs(c.id);let extra="";return{title:m?"Change scores":"Add scores",go:"Save scores",
    body:inp("name","What was it?",m?m.name:a.name||"",{ph:"Step 4 test, box layout, daily shop work"})+`<div class="two"><label class="field"><span>Kind</span><select name="kind" id="f-kind" style="width:100%">${KINDS.map(k=>`<option${k===(m?m.kind:a.kind||"Shop work")?" selected":""}>${k}</option>`).join("")}</select></label>${inp("out","Out of",m?m.out:a.out||10,{type:"number"})}</div>${inp("date","Date",m?m.date:today(),{type:"date"})}`
      +(ss.length?`<div class="scorelist"><p class="small soft">Type a score and press Enter to go to the next name. Leave it blank if they didn't do it yet.</p>${ss.map(s=>`<label><span>${esc(s.name)}</span><input type="number" inputmode="decimal" step="any" min="0" class="sc" name="g_${esc(s.id)}" id="f-g_${esc(s.id)}" value="${m&&m.got[s.id]!==undefined?m.got[s.id]:""}" autocomplete="off"></label>`).join("")}</div>`:`<p>Add students to this class first.</p>`),
    extra:m?`<button type="button" class="btn bare danger" data-a="delscores" data-id="${esc(m.id)}">Delete these scores</button>`:"",
    save(f){const out=+f.out,got={},odd=[...dlg.querySelectorAll(".sc")].find(e=>e.validity&&e.validity.badInput),high=[];if(odd){odd.focus();return`The score for ${odd.parentNode.firstChild.textContent} isn't a number.`}if(!f.name.trim())return"Say what it was, so you can find it later.";if(!(out>0&&out<=1000))return"“Out of” has to be a number above zero.";if(!f.date)return"Pick a date.";
      for(const s of ss){const x=String(f["g_"+s.id]||"").trim();if(x==="")continue;const n=+x;if(!(n>=0&&n<=out*2))return`Check the score for ${s.name}. It should be between 0 and ${out}.`;if(n>out)high.push(s.name+": "+x);got[s.id]=n}
      if(high.length&&high.join()!==extra){extra=high.join();return`That's more than ${out}. ${high.join(", ")}. If it's extra credit, press Save scores again.`}
      if(!Object.keys(got).length)return"Type at least one score.";
      put(m?m.id:uid("k"),{t:"mark",cls:c.id,name:f.name.trim(),kind:f.kind,date:f.date,out,got:{...Object.fromEntries(Object.entries(m?m.got:{}).filter(([i])=>!ss.some(s=>s.id===i))),...got},at:m?m.at:Date.now()});
      if(V.paper===null&&V.tab==="students"){V.sv="scores"}toast("Scores saved. The class averaged "+showPct(avgOf(ss.map(s=>got[s.id]===undefined?null:got[s.id]/out*100)))+".")}}}
};
const RECA={
  sview(d){V.sv=d.v||""},scores(d){openDlg("scores",{id:d.id||"",name:d.name||"",out:d.out||"",kind:d.kind||""});const e=dlg.querySelector(d.id||d.name?".sc":"#f-name");if(e)e.focus();return 0},
  delscores(d,el){if(!twice(el,"Tap again to delete"))return 0;const m=get(d.id);del(d.id);dlg.close();toast("Scores deleted",()=>put(m.id,m))},
  setday(d){const x=get(d.d);put(d.d,{...x,...turnAt(x,d.id),plan:false,only:false,was:null,met:true})},
  async copyscores(){const c=cls(),ss=studs(c.id),ms=marks(c.id),row=a=>a.join("\t");
    const t=[row(["Student","Average",...ms.map(m=>`${m.name} (${fmt(m.date)}, out of ${m.out})`)]),...ss.map(s=>row([s.name,showPct(stuAvg(s)),...ms.map(m=>m.got[s.id]===undefined?"":m.got[s.id])]))].join("\n");
    toast(await copy(t)?"Copied. Paste it into a spreadsheet.":"Couldn't copy it");return 0}
};
document.addEventListener("keydown",e=>{ // Enter and the arrows move through the list of names. Enter on the last one saves
  const w={Enter:1,ArrowDown:1,ArrowUp:-1}[e.key];if(!w||!e.target.classList||!e.target.classList.contains("sc"))return;const a=[...document.querySelectorAll(".sc")],n=a[a.indexOf(e.target)+w];if(n||e.key!=="Enter")e.preventDefault();if(n){n.focus();n.select()}});

/* ---- certificates ---- */
function certsFor(s){const on=k=>s.skills&&s.skills[k.id]&&s.skills[k.id].s===2,o=[],was=(s.before||[]).some(b=>SAFETY.every(k=>b.safety&&b.safety[k.id]&&b.safety[k.id].s===2));if(!SAFETY.every(on)&&!was)return o; // was: passed safety in an earlier year
  o.push({id:"safe",t:"Shop safety",x:"passed the shop safety test, signed the safety agreement, and showed how to lock out a circuit and prove it's dead"});
  STEPS.forEach((st,i)=>{if(!i)return;const a=SKILLS.filter(k=>stepOf(k)===st.name);if(a.length&&a.every(on))o.push({id:String(i),t:st.name,x:"showed these skills in the shop: "+a.map(k=>low(k.name)).join(", ")})});
  const T={1:["Ready for a first job","from hand tools to finding a fault, and is ready to start work as an electrical helper"],2:["Year 2 complete","from locking out as a crew to wiring a motor starter"],3:["Ready for the trade","from leading a safety talk to finding a fault in a control panel"]};
  YEARS.forEach(y=>{const a=SKILLS.filter(k=>(k.yr||1)===y);if(a.length&&a.every(on))o.push({id:y>1?"all"+y:"all",t:T[y][0],x:`signed off all ${a.length} ${y>1?"Year "+y+" ":""}shop skills, ${T[y][1]}`})});
  return o}
const certYear=id=>id==="safe"?0:/^all/.test(id)?+id.slice(3)||1:STEPS[+id].yr||1;
PAPER.cert=p=>{const s=get(p.id),a=certsFor(s),x=a.find(z=>z.id===p.what)||a[a.length-1],P=prefs();
  if(!x)return{t:"Certificate for "+s.name,use:"Certificates open up as you sign off skills. The first one is for safety.",h:"<p>Nothing to print yet.</p>"};
  return{t:"Certificate for "+s.name,use:"Print it sideways, on heavier paper if you have it.",pick:[...a].sort((p,q)=>certYear(p.id)-certYear(q.id)||/^all/.test(q.id)-/^all/.test(p.id)).map(z=>[z.id,z.t,certYear(z.id)?"Year "+certYear(z.id):"Safety"]),cur:x.id,wide:true,
    h:`<div class="cert"><svg class="run" viewBox="0 0 1000 720" preserveAspectRatio="none" aria-hidden="true"><rect x="9" y="9" width="982" height="702" rx="26" fill="none" stroke="#8a6400" stroke-width="12"/><rect x="9" y="9" width="982" height="702" rx="26" fill="none" stroke="#f3bd17" stroke-width="8.500"/><rect x="8" y="8" width="984" height="704" rx="27" fill="none" stroke="#fff3bf" stroke-width="1.600"/></svg>
      ${certLamps(x.id)}<p class="k">${P.school?esc(P.school)+", electrical shop":"Electrical shop certificate"}</p><h1>${esc(x.t)}</h1><p class="by">Earned by</p><p class="nm">${esc(s.name)}</p><p class="wd">${esc(x.x.charAt(0).toUpperCase()+x.x.slice(1))}.</p><div class="sg"><span></span><span>${esc(pd(today()).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}))}</span><i>${esc(P.teacher||"Teacher")}</i><i>Date</i></div></div>`}};
// ten lamps on a cable, one for each step. The ones this certificate is for are lit
const certLamps=id=>{const all=/^all(\d?)$/.exec(id),g=id==="safe"?0:+id,y=all?+all[1]||1:STEPS[g].yr;return`<svg class="lampline" viewBox="0 0 1000 118" aria-hidden="true"><path d="M8 12H992" stroke="#8a6400" stroke-width="13" stroke-linecap="round"/><path d="M8 12H992" stroke="#f3bd17" stroke-width="9.500" stroke-linecap="round"/>${stepsIn(y).map((s,i)=>{const x=50+i*100,on=!!all||stepAt(s.name)===g;return`<path d="M${x} 18v16" stroke="#111" stroke-width="3"/><rect x="${x-9}" y="34" width="18" height="15" rx="3" fill="#a87b1c"/><path d="M${x-9} 49c0 8-13 12-13 27a22 22 0 0 0 44 0c0-15-13-19-13-27z" fill="${on?"#ffcf3f":"#fff"}" stroke="${on?"#a87008":"#999"}" stroke-width="${on?3:2}"/>${on?[-60,-30,30,60].map(a=>`<path d="M${x} 44v-13" stroke="#f3bd17" stroke-width="4" stroke-linecap="round" transform="rotate(${a} ${x} 76)"/>`).join(""):""}`}).join("")}</svg>`};

/* ---- the weekly plan to turn in ----
   The numbers are New Jersey's own career standards for construction (9.3, 2014), copied from
   nj.gov/education/standards/clicks. The state's page still listed that edition when it was checked in December 2026. */
const NJ={"AC.1":"Use vocabulary, symbols and formulas common to architecture and construction.","AC.3":"Comply with regulations and applicable codes to establish and manage a legal and safe workplace.","AC.5":"Describe the roles, responsibilities, and relationships found in the architecture and construction trades and professions, including labor/management relationships.","AC.6":"Read, interpret and use technical drawings, documents and specifications to plan a project.","AC.7":"Describe career opportunities and means to achieve those opportunities in each of the Architecture & Construction Career Pathways.",
  "AC-CST.3":"Implement testing and inspection procedures to ensure successful completion of a construction project.","AC-CST.5":"Apply practices and procedures required to maintain jobsite safety.","AC-CST.7":"Compare and contrast the building systems and components required for a construction project.","AC-CST.8":"Demonstrate the construction crafts required for each phase of a construction project.","AC-CST.9":"Safely use and maintain appropriate tools, machinery, equipment and resources to accomplish construction project goals."};
const STD_OF=[["AC-CST.5","AC.3"],["AC-CST.9","AC.1"],["AC.1","AC-CST.7"],["AC-CST.8","AC.3"],["AC-CST.8","AC-CST.3"],["AC-CST.7","AC.3"],["AC-CST.8","AC-CST.9"],["AC.6","AC.3"],["AC-CST.3","AC-CST.9"],["AC.7","AC.5"], // Year 1, one pair for each step
  ["AC-CST.5","AC.3"],["AC.1","AC-CST.7"],["AC-CST.8","AC.3"],["AC-CST.8","AC-CST.9"],["AC-CST.8","AC.3"],["AC-CST.8","AC-CST.3"],["AC.6","AC.3"],["AC-CST.7","AC-CST.8"],["AC-CST.3","AC-CST.9"],["AC-CST.8","AC.6"], // Year 2
  ["AC-CST.5","AC.3"],["AC-CST.7","AC.1"],["AC-CST.8","AC-CST.7"],["AC-CST.8","AC.3"],["AC-CST.7","AC-CST.8"],["AC.3","AC-CST.7"],["AC.3","AC.1"],["AC-CST.3","AC-CST.9"],["AC.6","AC-CST.3"],["AC.7","AC.5"]]; // Year 3
const stdsFor=l=>STD_OF[stepAt((lesson(baseId(l.id))||l).unit)]||["AC-CST.5"];
const monday=s=>{const d=pd(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return dstr(d)},plus=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dstr(d)};
function weekOf(c,wk){ // what the plan has for one week: [{l, days:[dates], from: which day of the lesson the first one is, of, title}]
  const ds=classDays(c),h=hist(c),at=[];
  h.forEach(x=>at.push({date:x.d.date,id:x.id,n:x.n,of:Math.max(x.of,x.n),l:lesson(x.d.lesson)}));
  const d=day(c),now=d.lesson&&!d.done&&ds[0]===today()&&lesson(d.lesson)?baseId(d.lesson):"";let i=0; // now: the lesson picked for today
  if(now){const T=todayInfo(c);at.push({date:today(),id:now,n:T.n,of:T.of,l:lesson(d.lesson)});i=1}
  planItems(c).forEach(it=>{const g=it.going?h[h.length-1].n:0;for(let j=it.id===now?1:0;j<it.n;j++){const date=ds[i++];if(date&&!at.some(z=>z.date===date))at.push({date,id:it.id,n:g+j+1,of:g+it.n,l:it.lesson?ver(it.id):null,title:it.title})}});
  const o=[];at.filter(z=>z.date>=wk&&z.date<plus(wk,7)).sort((a,b)=>a.date.localeCompare(b.date)).forEach(z=>{const p=o[o.length-1];if(p&&p.id===z.id)p.days.push(z);else o.push({id:z.id,l:z.l,title:z.l?z.l.title:z.title,days:[z]})});
  return o}
const up1=s=>s.charAt(0).toUpperCase()+s.slice(1);
PAPER.week=p=>{const c=cls(),next=classDays(c.id)[0]||today(),cur=monday(today()),base=weekOf(c.id,cur).length?cur:monday(next),wk=plus(base,7*(p.wk||0)),a=weekOf(c.id,wk),P=prefs(),m=mins(c),used=[...new Set(["AC-CST.5",...a.filter(x=>x.l).flatMap(x=>stdsFor(x.l))])].sort();
  const dn=d=>pd(d).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),row=(t,b)=>b?`<tr><th scope="row">${t}</th><td>${b}</td></tr>`:"",li=x=>`<ul>${x.map(y=>`<li>${esc(y)}</li>`).join("")}</ul>`;
  return{t:"Weekly plan to turn in",use:"For your supervisor or the office, if they collect plans. It comes from your year plan, so it changes when the plan does.",week:[p.wk||0,"Week of "+fmt(wk)],
    h:head("Weekly lesson plan",`${P.teacher?esc(P.teacher)+"<br>":""}${isEx()?"":esc(c.name)+"<br>"}Week of ${pd(wk).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}`)
      +(P.school?`<p><b>${esc(P.school)}</b></p>`:"")+(a.length?"":"<p>No classes are planned this week.</p>")
      +a.map(x=>{const l=x.l,f=x.days[0],e=x.days[x.days.length-1],ds=x.days.map(d=>dn(d.date)),when=ds.length>1?ds.slice(0,-1).join(", ")+" and "+ds[ds.length-1]:ds[0];if(!l)return`<div class="keep"><h2>${esc(x.title)}</h2><p>${esc(when)}</p></div>`;const qz=quizOf(l).length,s=sheetOf(l);
        const flow=f.n===1?[`Bell work: ${l.bell.q}`,`Safety talk: ${l.safety}`,`Demo: ${l.demo.slice(0,3).map(dot).join(" ")}`,`Student job: ${l.task}`]:["Bell work: recall from last class","Recap: students walk through last class's steps",`Student job: ${l.task}`];
        return`<section class="wkl"><h2>${esc(l.title)}</h2><p>${esc(when)}${f.of>1?`. ${e.n>f.n?`Days ${f.n}${e.n>f.n+1?" to ":" and "}${e.n}`:"Day "+f.n} of ${f.of}`:""}. ${m} minutes a class.</p><table class="wk"><tbody>${row("Students will be able to",esc(low(dot(l.goal))))}${row("In class",li([...flow,...(e.n>=e.of?[`Exit question: ${l.exit.q}`]:["Exit question: what did you finish, and what's your first job next class?"])]))}${row("How I'll check",li([...l.done,...(e.n>=e.of&&qz?["Quick check, "+plural(qz,"question")]:[])]))}${row("Materials",esc(up1([...l.bring.map(low),...(s?["the worksheet “"+s.t+"”"]:[])].join(", ")+".")))}${row("Extra help",l.help?esc(l.help):"")}${row("Going further",esc(l.up||l.early||""))}${row("Standards",stdsFor(l).map(z=>"9.3.12."+z).join(", "))}</tbody></table></section>`}).join("")
      +(a.length?`<div class="keep"><h2>Standards this week</h2><ul>${used.map(z=>`<li><b>9.3.12.${z}</b> ${esc(NJ[z])}</li>`).join("")}</ul><p class="sm">New Jersey Student Learning Standards, 9.3 Career and Technical Education, Architecture and Construction. Ask your supervisor which standards and what format your school wants.</p></div>`:"")}};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.paper .wkl{break-inside:avoid;margin-bottom:12pt}.paper .wkl h2{margin-top:0}.paper table.wk{margin:0}.paper table.wk th{width:88pt;font-size:9.5pt;padding:3pt 6pt}.paper table.wk td{height:auto;font-size:9.8pt;line-height:1.35;padding:3pt 6pt}.paper table.wk ul{margin:0;padding-left:14pt}.paper table.wk li{margin:0 0 1pt}
.paper:has(.cert){max-width:11in;padding:.3in}
.cert{position:relative;aspect-ratio:10/7.2;display:grid;align-content:center;justify-items:center;text-align:center;padding:5% 9%;gap:1%;container-type:inline-size;page:cert}
.cert .run{position:absolute;inset:0;width:100%;height:100%;margin:0;max-width:none}
.paper .cert .lampline{width:88%;margin:0 0 2.200cqw}
.paper .cert p{margin:0}.paper .cert .k{font:600 2.100cqw/1.3 "Mona Sans","Segoe UI",Arial,sans-serif;color:#444}
.paper .cert h1{font-size:7cqw;font-weight:780;letter-spacing:-.04em;line-height:1.05}
.paper .cert .by{font-size:2cqw;color:#444;margin-top:1.600cqw}
.paper .cert .nm{font:720 4.800cqw/1.1 "Mona Sans","Segoe UI",Arial,sans-serif;font-stretch:108%;letter-spacing:-.03em}
.paper .cert .wd{font-size:2.150cqw;line-height:1.45;max-width:34em;margin-top:.6cqw;text-wrap:balance}
.cert .sg{display:grid;grid-template-columns:1fr 1fr;gap:0 7cqw;width:82%;margin-top:3.200cqw}.cert .sg span{border-bottom:1.200pt solid #111;min-height:4.600cqw;font-size:2cqw;display:grid;align-content:end;padding-bottom:.4cqw}.cert .sg i{font-style:normal;font-size:1.700cqw;color:#444;padding-top:.5cqw}
@page cert{size:11in 8.5in;margin:.4in}
@media print{.paper:has(.cert){padding:0}}`}));
