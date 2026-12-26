/* The guided set-up for a first class, and the box that finds anything. Uses the helpers in app.js. */

/* ================= GUIDED SET-UP =================
   Five short screens. Nothing is saved to the planner until the last one, but what's typed is kept if they stop partway. */
const wiz=document.getElementById("wiz");let W=null;
const WZ0={i:0,teacher:"",school:"",name:"",level:1,start:"",end:"",names:"",mid:null,next:"",safe:false,back:"",last:"",meets:[1,2,3,4,5],alt:false};
const wSeq=()=>SEQY[YEARS.includes(+W.level)?+W.level:1],wNext=()=>wSeq().find(l=>l.id===W.next)||wSeq()[0],wDone=()=>W.mid?wSeq().indexOf(wNext()):0;
const wField=(k,l,o={})=>`<label class="field"><span>${esc(l)}</span>${o.area?`<textarea id="w-${k}" data-w="${k}" style="min-height:${o.rows*26}px" placeholder="${esc(o.ph||"")}">${esc(W[k])}</textarea>`:`<input type="${o.type||"text"}" id="w-${k}" data-w="${k}" value="${esc(W[k])}" placeholder="${esc(o.ph||"")}" autocomplete="off">`}${o.hint?`<small id="w-${k}-h">${esc(o.hint)}</small>`:""}</label>`;
const wCount=()=>{const n=lines(W.names).length;return n?plural(n,"student"):"First name and last initial is enough. You can also do this later."};
const WIZ=[
  ()=>({h:"Let's set up your shop",p:"Five quick questions. You can change any of it later.",b:wField("teacher","What do students call you?",{ph:"Mr. or Ms. Rivera"})+wField("school","Your school",{ph:"Leave it blank if you like",hint:"Goes on certificates and weekly plans."})}),
  ()=>({h:"Tell me about one class",p:"If you teach more than one, start with whichever meets next. You can add the others from Setup.",b:wField("name","Class name",{ph:"Period 2, Electrical 1"})+(YEARS.length>1?`<div class="stack tight"><b>Which year of the course are they in?</b>${yearSeg(+W.level,"wy","wlevel")}<small class="soft">Mixed class? Pick the year most of them are in. You can set the others later.</small></div>`:"")+`<div class="two">${wField("start","Starts",{type:"time"})}${wField("end","Ends",{type:"time"})}</div><small class="soft">The class timer and each day's plan fit these times. Not sure yet? Leave them blank and it uses 60 minutes.</small>`,
    ok(){if(!W.name.trim())return"Give the class a name.";if((W.start||W.end)&&!(hm(W.end)-hm(W.start)>=20))return"Fill in both times, with the end at least 20 minutes after the start. Or leave both blank."}}),
  ()=>({h:"Who's in it?",p:"Paste your roster, one name on each line.",b:`<label class="field"><span>Students</span><textarea id="w-names" data-w="names" style="min-height:230px" placeholder="Maria G.\nDevon T.\nAisha P.">${esc(W.names)}</textarea><small id="w-count" role="status">${wCount()}</small></label>`}),
  ()=>({h:"Where are they now?",p:"The plan picks up from wherever you say.",wide:true,b:`<div class="pickrow" role="radiogroup" aria-label="Where are they now?">${[[false,"Just starting","Begin with the first safety lesson."],[true,"Partway through the year","Mark what you've taught and go from there."]].map(([v,t,x])=>`<button type="button" role="radio" aria-checked="${W.mid===v}" data-a="wmid" data-v="${v?1:""}" data-k="wm${v}"><b>${t}</b><span>${x}</span></button>`).join("")}</div>`
      +(W.mid?(()=>{const n=wNext(),u=stepNo(n.unit)-1;return`<div class="stack"><p><b>Tap the step they're on.</b> Now: ${u+1}, ${esc(low(n.unit))}</p><div class="stage warm wlamps">${KIT.lamps(stepsIn(yrOf(n.unit)).map((s,i)=>({n:s.name,lit:i<u?2:i===u?1:0,now:i===u,at:`type="button" data-a="wstep" data-id="${stepAt(s.name)}" data-k="ws${i}"`,tip:""})))}</div>
        <label class="field"><span>The next new lesson for this class</span><select id="w-next" data-w="next" style="width:100%">${SEQ.filter(l=>l.unit===n.unit).map(l=>`<option value="${l.id}"${l===n?" selected":""}>${esc(l.title)}</option>`).join("")}</select><small id="w-had">${wHad()}</small></label>
        <label class="check"><input type="checkbox" id="w-safe" data-w="safe"${W.safe?" checked":""}><span>Everyone has passed a safety test, turned in a signed agreement, and shown me lockout. <span class="soft">If not, leave this off. You can mark each student later.</span></span></label></div>`})():""),
    ok(){if(W.mid===null)return"Pick one to go on."}}),
  ()=>({h:"When do you meet?",p:"This turns the lessons into a plan with real dates.",b:`<div class="two">${wField("back","Next class",{type:"date"})}${wField("last","Last day of school",{type:"date"})}</div><small class="soft">A close guess is fine. Snow days and holidays can go in later.</small><div class="stack tight"><b>Days this class meets</b><div class="radio">${[1,2,3,4,5].map(i=>`<label><input type="checkbox" data-w="m${i}" id="w-m${i}"${W.meets.includes(i)?" checked":""}>${DOW[i]}</label>`).join("")}</div></div><label class="check"><input type="checkbox" id="w-alt" data-w="alt"${W.alt?" checked":""}><span>We alternate days (A/B), so I see them every other school day.</span></label>`,go:"Build my plan",
    ok(){if(!W.meets.length)return"Pick at least one day the class meets.";if(!W.last)return"Add the last day of school. A close guess is fine.";if(W.last<=(W.back||today()))return"The last day has to come after the next class.";if(W.last>ago(-450))return"That last day is more than a year away. Check the year."}}),
  ()=>{const c=W.cls,y=yr(c),left=classDays(c).length,need=planItems(c).reduce((a,x)=>a+x.n,0),t=need>left?trim(c):null,n=wDone(),li=(i,b,s)=>`<li>${ic(i)}<span><b>${b}</b>${s?`<br><span class="soft">${s}</span>`:""}</span></li>`,nx=todayInfo(c).l;
    return{h:"You're ready"+(W.teacher.trim()?", "+esc(W.teacher.trim()):""),p:"",end:true,wide:true,b:`<ul class="wsum">${li("people",esc(W.name.trim())+", "+(studs(c).length?plural(studs(c).length,"student"):"no students yet"),studs(c).length?"":"Add them from the Students page.")}${li("book","Next lesson: "+esc(nx.title),n?plural(n,"lesson")+" marked as taught. "+(nx.id===wNext().id?"":"After the review, new lessons start at “"+esc(wNext().title)+"”."):"Starting from the first one")}${li("cal",plural(left,"class day")+" until "+fmt(y.end),W.fit||(t?`The whole list runs ${plural(need-left,"day")} longer than that.`:"Everything fits."))}</ul>
      ${t&&!W.fit&&(t.gone.length||t.pace<y.pace)?`<div class="say row between" style="gap:12px"><p style="flex:1 1 260px">${t.gone.length?`Leave out ${plural(t.gone.length,"extra lesson")}`+(t.pace<y.pace?" and pick up the pace":""):"Pick up the pace"}, so the main lessons fit? ${t.gone.length?"You can put any of them back.":"You can change it on the Year page."}</p><button type="button" class="btn go" data-a="wfit" data-k="wfit">Make it fit</button></div>`:""}
      ${standalone()?`<p class="small soft">Your classes are saved on this device only${iOS&&!navigator.standalone?". On an iPhone or iPad, add this page to your home screen and open it from there, or Safari can erase them":""}. Save a backup from Setup every week or two.</p>`:""}
      <div class="row"><button type="button" class="btn go big" data-a="wopen" data-id="today" data-k="wt">Open Today</button><button type="button" class="btn big" data-a="wopen" data-id="year">See my year</button></div>`}}
];
const wHad=()=>{const n=wDone();return n?plural(n,"lesson")+" before it "+(n===1?"gets":"get")+" marked as taught. You can fix any one of them on the Year page.":"Nothing gets marked as taught yet."};
function drawWiz(first){
  const x=WIZ[W.i](),n=WIZ.length-1,k=!first&&document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.k:"";
  wiz.innerHTML=`<div class="stage warm wizstage"></div><form class="wizin${x.wide?" wide":""}" novalidate><div class="row between"><span class="brand">${KIT.mark}Rough-In</span>${x.end?"":`<button type="button" class="btn bare" data-a="wclose">Finish later</button>`}</div>
    <div class="wizbar" role="img" aria-label="${x.end?"Finished":"Question "+(W.i+1)+" of "+n}"><i style="width:${(x.end?n:W.i+.5)/n*100}%"></i></div>
    <div class="wizhead"><h1 tabindex="-1">${x.h}</h1>${x.p?`<p class="lead">${esc(x.p)}</p>`:""}</div><div class="card stack wizcard">${x.b}<p class="lk" id="w-err" role="alert" hidden style="font-size:16px"></p></div>
    ${x.end?"":`<div class="row between">${W.i?`<button type="button" class="btn big" data-a="wback">${ic("back")}Back</button>`:"<span></span>"}<button class="btn go big">${x.go||"Next"}</button></div>`}</form>`;
  Show.walls();
  if(k){const e=wiz.querySelector(`[data-k="${CSS.escape(k)}"]`);if(e){e.focus({preventScroll:true});return}}
  if(first){wiz.scrollTop=0;const e=wiz.querySelector(matchMedia("(pointer:fine)").matches&&!x.end?"input:not([type=checkbox]),textarea,h1":"h1");(e||wiz).focus({preventScroll:true});wiz.querySelector(".wizin").classList.add("in")}}
function openWiz(){
  const n=lsGet("roughin.setup"),p=prefs();W={...WZ0,teacher:p.teacher||"",school:p.school||"",back:guessBack(),...(n||{})};if(W.i>4)W.i=0;if(W.back<today())W.back=guessBack();
  if(!wiz.open)wiz.showModal();drawWiz(true)}
const wKeep=()=>{const{cls,fit,...o}=W;lsSet("roughin.setup",o)};
function wizSave(){ // make the class, its students and its year
  const id=uid("c"),at=Date.now(),n=wDone(),st={};if(W.mid)wSeq().slice(0,n).forEach(l=>{st[l.id]={s:"done",at}});
  put("prefs",{...prefs(),teacher:W.teacher.trim(),school:W.school.trim()},true);
  put(id,{t:"class",name:W.name.trim(),start:W.start,end:W.end,level:+W.level||1},true);V.yr=0;
  const skills=W.mid&&W.safe?Object.fromEntries(SAFETY.map(k=>[k.id,{s:2,d:""}])):{};
  lines(W.names).forEach(x=>put(uid("s"),{t:"stu",cls:id,name:x,goal:"",helps:"",skills},true));
  put("year_"+id,{...YR,t:"year",cls:id,v:BATCH,mid:!!W.mid,st,back:W.back,end:W.last,meets:W.meets,alt:W.alt},true);
  R=null;saveRun();V.cls=id;V.stu="";V.les="";V.paper=null;saveView();lsSet("roughin.setup",null);W.cls=id;
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch{}
  if(!lsGet("roughin.backup"))lsSet("roughin.backup",today())}
wiz.addEventListener("submit",e=>{e.preventDefault();const x=WIZ[W.i](),r=x.ok&&x.ok();if(r){const p=document.getElementById("w-err");p.textContent=r;p.hidden=false;p.scrollIntoView({block:"nearest"});return}
  if(W.i===4)wizSave();W.i++;if(W.i<5)wKeep();else render();drawWiz(true)});
wiz.addEventListener("input",e=>{const k=e.target.dataset.w;if(!k||!W)return;const el=e.target;
  if(/^m\d$/.test(k)){const n=+k[1];W.meets=el.checked?[...W.meets,n].sort():W.meets.filter(z=>z!==n)}else W[k]=el.type==="checkbox"?el.checked:el.value;
  if(k==="names")document.getElementById("w-count").textContent=wCount();if(k==="next")document.getElementById("w-had").textContent=wHad();wKeep()});
wiz.addEventListener("cancel",e=>{if(W&&W.cls){wizOpen("today")}});
wiz.addEventListener("close",()=>{if(wiz.open)return;wiz.innerHTML="";W=null;render()});
function wizOpen(t){go({tab:t,les:"",stu:"",paper:null});wiz.close();top0()}
const SETA={
  wclose(){wKeep();wiz.close();toast("Saved where you stopped. Press “Set up my class” to go on.");return 0},wback(){W.i--;wKeep();drawWiz(true);return 0},
  wmid(d){W.mid=!!d.v;if(W.mid&&!W.next)W.next=wSeq()[0].id;wKeep();drawWiz();return 0},wstep(d){W.next=SEQ.find(l=>l.unit===STEPS[+d.id].name).id;wKeep();drawWiz();return 0},
  wlevel(d){W.level=+d.v;W.next="";wKeep();drawWiz();return 0},
  wfit(){const c=W.cls,y=yr(c),t=trim(c);setYr(c,{skip:[...y.skip,...t.gone],pace:t.pace});W.fit=(t.gone.length?plural(t.gone.length,"extra")+" left out. ":"")+(t.over?"It still runs "+plural(t.over,"day")+" over, so teach what you can in order.":"It all fits now.");drawWiz();return 0},
  wopen(d){wizOpen(d.id);return 0}
};

/* ================= FIND ANYTHING ================= */
const fbox=document.getElementById("find-box");let fi=0,fl=[];
function findAll(q){
  const w=plain(q).split(" ").filter(Boolean),has=(t,x)=>t.includes(" "+x)||!!ALSO[x]&&t.includes(" "+ALSO[x]),hit=(t,more="")=>{const a=plain(t),b=plain(t+" "+more);return w.every(x=>has(a,x))?2:w.every(x=>has(b,x))?1:0};
  const c=S.ready?cls():null,own=S.ready&&!isEx(),nx=c?todayInfo(c.id).l:null,o=[],add=(g,ic,t,s,f,more,k=0)=>{const h=w.length?hit(t,more):k?2:0;if(h)o.push({g,ic,t,s,f,h:h+k})};
  const at=(tab,x={})=>()=>{go({tab,les:"",stu:"",paper:null,...x});top0()},pp=(k,id="")=>()=>{go({paper:{k,id,from:null,back:0}});top0()};
  add("Go to","clock","Today",nx?"Next: "+nx.title:"Start class",at("today"),"class timer plan attendance start projector",.5);
  add("Go to","cal","Year","Your plan with dates",at("year"),"schedule calendar pace days off dates",.4);
  add("Go to","panel","Sign-offs","Skills on the breaker panel",at("sign-offs"),"skills breaker safety lockout",.3);
  add("Go to","people","Students","Notes and progress",at("students",{}),"roster names notes");
  add("Go to","list","Scores","Tests, worksheets and shop work",()=>{V.sv="scores";at("students")()},"grades gradebook marks average",.2);
  add("Go to","flag","Certificates","Open a student, then press Certificate",()=>{V.sv="";at("students")()},"certificate award diploma print");
  add("Go to","check","Attendance","Who missed what",()=>{V.sv="days";at("students")()},"absent late");
  add("Go to","bolt","Wiring bench","Wire it on screen, then turn it on",at("lessons",{les:"bench"}),"simulator practice switch receptacle three-way gfci circuit",.2);
  add("Go to","film","Videos","One for every lesson",at("lessons",{les:"videos"}),"watch");
  add("Go to","words","Word list","What every word means",at("lessons",{les:"words"}),"glossary vocabulary");
  add("Go to","cards","Flashcards","Practice the words",at("lessons",{les:"cards"}),"vocabulary");
  add("Go to","print","To print","Handouts, tests, plans and lists",at("lessons",{les:"print"}),"paper worksheets forms",.1);
  add("Go to","gear","Setup","Classes, backup and your name",()=>openDlg("settings"),"settings backup restore classes school");
  if(online())add("Go to","phone","Student page","A link and a code to scan",()=>openDlg("qr",{id:""}),"qr phones share");
  add("Go to","talk","Team game","Questions on the projector",()=>openDlg("game",{id:""}),"review quiz jeopardy play");
  if(c)add("Go to","people","Stations","Crews switch jobs on a timer",()=>openDlg("stations"),"rotate rotation centers groups share crews timer projector");
  if(w.length){Object.entries(KIT.calcs).forEach(([k,x])=>add("Calculators","calc",x.t,x.d,()=>{KIT.setCalc(k);at("lessons",{les:"calc"})()},"calculator math"));
    if(c)studs(c.id).forEach(s=>add("Students","people",s.name,signed(s)+" of "+skFor(s).length+" skills",at("students",{stu:s.id}),s.goal));
    if(own)classes().filter(x=>x.id!==c.id).forEach(x=>studs(x.id).forEach(s=>add("Students","people",s.name,x.name,()=>{V.cls=x.id;saveView();at("students",{stu:s.id})()})));
    lessons().forEach(l=>add("Lessons",stepIcon(l.unit),l.title,l.goal,at("lessons",{les:l.id}),[l.unit,...l.bring,...(l.words||[]).map(x=>x.w),...(l.know||[]),l.task].join(" ")));
    KIT.words().forEach(x=>add("Words","words",x.w,x.d,()=>{V.wfind=x.w;at("lessons",{les:"words"})()}));
    add("Print","print","Weekly plan to turn in","This week or next",pp("week"),"lesson plans office supervisor standards");add("Print","print","The lesson list","Every step in each year",pp("guide"),"curriculum scope sequence");add("Print","print","Safety agreement","For students to sign",pp("agree"),"form parents contract");add("Print","print","Course outline","To hand out on the first day",pp("outline"),"syllabus grading grades parents rules welcome");
    YEARS.forEach(y=>add("Print","print",`Year ${y} midterm and final`,"Three versions, with answer sheets",pp("exam",String(y)),"exam test semester answer sheet bubble"));add("Print","print","Emergency card","To post by the phone",pp("spot"),"911 address nurse poison fire shock poster");add("Print","print","Weekly shop check","What to look over, and what to fix",pp("look"),"inspection checklist safety plan extinguisher eyewash ladder cords");add("Print","print","Tool count","So nothing walks away",pp("count"),"inventory missing lost crib cage sign out");add("Print","print","How shop work is graded","To hand out, with a score sheet",pp("marks"),"rubric grading grades marks points scoring");add("Print","print","Injury notes","What to write down if someone gets hurt",pp("hurt"),"accident incident report hurt nurse doctor form");add("Print","print","What to order","Sized for your class",pp("order"),"materials supplies shopping buy purchase budget inventory tools");
    if(c){add("Print","print","Plan for the rest of the year","With dates",pp("plan"));add("Print","print","What to have ready","The next two weeks",pp("need"),"materials shopping supplies")}
    STEPS.forEach((s,g)=>{const i=stepNo(s.name),y=s.yr>1?"Year "+s.yr+", ":"";add("Print","print",i>1?`${y}${y?"step":"Step"} ${i} test: ${s.name}`:y?y+"safety test":"Safety test","Three versions, with keys",pp("test",String(g)),"exam quiz")});
    lessons().forEach(l=>{const s=sheetOf(l);if(s)add("Print","print","Worksheet: "+s.t,l.title,pp("sheet",l.id),"")})}
  const G=["Go to","Students","Lessons","Words","Calculators","Print"],top={};o.sort((a,b)=>b.h-a.h);const best=o.length?Math.max(...o.map(x=>Math.floor(x.h))):0;
  return G.map(g=>{const a=o.filter(x=>x.g===g);return{g,m:a.length?Math.floor(a[0].h):0,a:a.filter(x=>best<2||Math.floor(x.h)===2||g==="Lessons"||a.length<3).slice(0,g==="Lessons"?10:w.length?4:9)}}).filter(x=>x.a.length).sort((x,y)=>w.length?y.m-x.m:0)}
function drawFind(){const q=fbox.querySelector("input").value,gs=findAll(q);fl=gs.flatMap(g=>g.a);fi=Math.min(fi,Math.max(0,fl.length-1));let n=0;
  fbox.querySelector(".fr").innerHTML=gs.map(g=>`<div role="group" aria-label="${g.g}"><p class="fg">${g.g}</p>${g.a.map(x=>{const i=n++;return`<button type="button" class="fi" id="f${i}" data-n="${i}" tabindex="-1" role="option" aria-selected="${i===fi}">${ic(x.ic)}<span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></button>`}).join("")}</div>`).join("")||`<p class="soft" style="padding:18px">Nothing matches. Try one word, such as breaker or a student's first name.</p>`;
  fbox.querySelector("input").setAttribute("aria-activedescendant",fl.length?"f"+fi:"")}
function openFind(){if(dlg.open||wiz.open||fbox.open||boardOn)return;fi=0;fbox.innerHTML=`<label class="search">${ic("search")}<input type="search" placeholder="Lesson, student or word…" aria-label="Find anything" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="fres"></label><div class="fr" id="fres" role="listbox" aria-label="Results"></div>`;fbox.showModal();fbox.querySelector("input").focus();drawFind()}
const pickFind=i=>{const x=fl[i];if(!x)return;fbox.close();x.f();render()};
fbox.addEventListener("input",()=>{fi=0;drawFind();fbox.querySelector(".fr").scrollTop=0});
fbox.addEventListener("click",e=>{const b=e.target.closest(".fi");if(b)pickFind(+b.dataset.n);else if(e.target===fbox)fbox.close()});
fbox.addEventListener("keydown",e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d&&fl.length){e.preventDefault();fi=(fi+d+fl.length)%fl.length;fbox.querySelectorAll(".fi").forEach((b,i)=>{b.setAttribute("aria-selected",i===fi);if(i===fi)b.scrollIntoView({block:"nearest"})});fbox.querySelector("input").setAttribute("aria-activedescendant","f"+fi)}if(e.key==="Enter"){e.preventDefault();pickFind(fi)}});
addEventListener("keydown",e=>{if((e.key==="k"&&(e.ctrlKey||e.metaKey))||(e.key==="/"&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName||"")))){if(dlg.open||wiz.open||boardOn)return;e.preventDefault();openFind()}});
SETA.find=()=>{openFind();return 0};
