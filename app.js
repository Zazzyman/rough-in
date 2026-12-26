/* The class planner: saving, the school year, the pages, the class timer, the projector and the pop-ups.
   The pages are the functions that start with v (vToday, vLessons and so on). */
"use strict";
const ALLSK=[...SAFETY,...SKILLS];

/* ================= HELPERS ================= */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=p=>p+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const p2=n=>String(n).padStart(2,"0");
const dstr=d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
const today=()=>dstr(new Date());
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return dstr(d)};
const pd=s=>{const[a,b,c]=String(s).split("-").map(Number);return new Date(a,b-1,c)};
const fmt=s=>pd(s).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const clock=t=>new Date(t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
const days=s=>Math.round((pd(today())-pd(s))/864e5);
const first=n=>{const s=String(n).trim(),i=s.indexOf(",");return(i>0&&s.slice(i+1).trim()||s).split(/\s+/)[0]}; // "Maria G." or "Garcia, Maria"
const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const ol=a=>`<ol>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`;
const lines=s=>String(s||"").split("\n").map(x=>x.replace(/^\s*(?:[-*•]|\d+[.)])\s+/,"").trim()).filter(Boolean);
const hm=s=>{const[h,m]=String(s||"").split(":").map(Number);return h*60+m};
const plain=s=>" "+String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," "); // for searching: no accents or punctuation
const ALSO={outlet:"receptacle",outlets:"receptacle",plug:"receptacle",plugs:"receptacle",romex:"nm",conduit:"pipe",emt:"pipe",bx:"mc",fuse:"breaker",bulb:"light",voltage:"volt",amperage:"amp"};
const plural=(n,w)=>n+" "+w+(n===1?"":"s");
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const lsSet=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};

/* ================= STORAGE =================
   One document per class, student, note, day and lesson.
   Shared link + signed in: the viewer's own private rows. Opened as a file: this browser. */
let HC={},stale=false; // HC: per-render cache of what each class has done. stale: another window saved something while a box was open here
const S={mode:"boot",ready:false,docs:new Map(),err:"",slow:false,sample:null,downloads:null,col:null,queue:new Map(),busy:new Set(),lost:new Set()};
const EX=new Map(), EXT=new Set(["class","stu","note","day","year","out","mark"]), LK="roughin.doc.";
const isEx=()=>{if(!S.ready)return false;for(const d of S.docs.values())if(d.t==="class"&&!d.archived)return false;return true};
const src=t=>isEx()&&EXT.has(t)?EX:S.docs;
const all=t=>{const o=[];for(const[id,d]of src(t))if(d.t===t)o.push({id,...d});return o};
const get=id=>{const d=(isEx()&&EX.get(id))||S.docs.get(id);return d?{id,...d}:null};
function put(id,doc,real){
  HC={};
  const d={...doc};delete d.id;
  if(!real&&isEx()&&EXT.has(d.t)){EX.set(id,d);return}
  S.docs.set(id,d);persist(id,d);
}
function del(id){HC={};if(isEx()&&EX.has(id)){EX.delete(id);return}S.docs.delete(id);persist(id,null)}
function persist(id,d){
  if(S.mode==="cloud"){S.queue.set(id,d);pump(id);return}
  if(!lsSet(LK+id,d)){S.lost.add(id);S.err=NOSAVE;return}
  S.lost.delete(id);
  for(const x of S.lost)if(lsSet(LK+x,S.docs.get(x)||null))S.lost.delete(x); // there may be room again for what didn't fit before
  if(!S.lost.size&&S.err===NOSAVE)S.err="";
}
const NOSAVE="This browser isn't letting the app save. Changes will be lost when you close it.";
async function pump(id){
  if(S.busy.has(id))return;S.busy.add(id);
  try{while(S.queue.has(id)){
    const d=S.queue.get(id);
    try{await send(id,d)}catch(e){
      if(e&&(e.code==="unavailable"||e.code==="resource_exhausted")){await new Promise(r=>setTimeout(r,900+Math.random()*900));await send(id,d)}else throw e}
    if(S.queue.get(id)===d)S.queue.delete(id);
    if(S.err){S.err="";render()}
  }}catch(e){
    S.err=e&&e.code==="quota_exceeded"?"Storage is full, so new changes aren't saving. Delete old notes in Students."
      :"Your last change didn't save. If someone shared this app with you, ask them to give you Editor access, then reload. Until then, save a backup from Setup.";
    render()
  }finally{S.busy.delete(id)}
}
const send=(id,d)=>d===null?S.col.doc(id).delete():S.col.doc(id).set(d);
function bootLocal(){
  S.mode="local";
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(LK)){const v=lsGet(k);if(v&&v.t)S.docs.set(k.slice(LK.length),v)}}}catch{}
  if(!lsGet("roughin.backup"))lsSet("roughin.backup",today());
  try{if(S.docs.size&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch{}
  settle();S.ready=true;fresh();render();
  addEventListener("storage",e=>{ // another window of the app saved something
    if(!e.key)return;
    if(e.key.startsWith(LK)){const id=e.key.slice(LK.length),d=lsGet(e.key);if(S.lost.has(id))return;d&&d.t?S.docs.set(id,d):S.docs.delete(id)}
    else if(e.key==="roughin.run")R=lsGet(e.key);else if(e.key==="roughin.stations")stLoad();else return;
    HC={};if(dlg.open)stale=true;else render()});
}
async function bootCloud(){
  const c=window.claude;
  c.use("sample").then(x=>{S.sample=x}).catch(()=>{});
  c.use("downloads").then(x=>{S.downloads=x}).catch(()=>{});
  const slow=setTimeout(()=>{S.slow=true;render()},10000);
  let db=null,id=null;
  try{const[a,u]=await Promise.all([c.use("db"),c.use("user")]);db=a;id=u?await u.id():null}catch{}
  if(!db||!id){clearTimeout(slow);S.slow=false;bootLocal();return}
  S.mode="cloud";S.col=db.collection("data/users/"+id);
  S.col.onSnapshot(snap=>{
    const m=new Map();for(const d of snap.docs)m.set(d.id,d.data());
    for(const[k,v]of S.queue)v===null?m.delete(k):m.set(k,v);
    S.docs=m;HC={};
    const sure=!snap.metadata.fromCache;
    if(sure||[...m.values()].some(d=>d.t==="class")){const f=!S.ready;S.ready=true;if(f){settle();fresh()}}
    if(sure){clearTimeout(slow);S.slow=false}
    render();
  },()=>{clearTimeout(slow);S.slow=false;S.err="Lost the connection to your saved classes. Reload the page to get it back.";render()});
}

function endYear(){const d=new Date();return d.getMonth()>4?d.getFullYear()+1:d.getFullYear()}
/* Example class, held in memory only */
(function(){
  const c="ex_c";EX.set(c,{t:"class",name:"Example class",start:"09:00",end:"10:30"});
  const names=["Andre M.","Bella R.","Caleb T.","Destiny W.","Eli S.","Fatima K.","Gabe L.","Hannah P.","Isaiah B.","Jocelyn V.","Kai N.","Luis O."];
  const pace=[9,8,8,9,7,8,5,9,8,8,3,7],order=SKILLS.map(s=>s.id);
  names.forEach((n,i)=>{const sk={};
    SAFETY.forEach((s,j)=>{if(!((i===10&&j===1)||(i===6&&j===2)))sk[s.id]={s:2,d:ago(95-j*6)}});
    if(i!==10&&i!==6)order.forEach((k,j)=>{if(j<pace[i]+5)sk[k]={s:2,d:ago(Math.max(2,70-j*5-i%3))};else if(j===pace[i]+5)sk[k]={s:1,d:ago(1)}});
    EX.set("ex_s"+i,{t:"stu",cls:c,name:n,goal:["Apprenticeship","Not sure yet","College","Straight to work","Military","Apprenticeship"][i%6],helps:i===1?"Seeing it done once more, up close, before starting.":"",skills:sk})});
  [[0,"win","Stayed after to help Kai rack the benders. Didn't ask for anything.",3],[1,"win","Got the three-way drawing right on the first try.",5],[2,"concern","Rushed the staples again. Try a partner check before the next one.",6],[3,"home","Called home to say how good the box layout was. It was the first good call the family had gotten.",8],[4,"win","Asked why the breaker trips, then answered it before I could.",4],[5,"win","Explained box fill to the whole table.",2],[7,"win","Cleanest box make-up in the room.",9],[8,"win","Caught a reversed receptacle before I did.",7],[11,"concern","Quiet all week. Check in.",10]]
   .forEach(([i,k,x,n],j)=>EX.set("ex_n"+j,{t:"note",stu:"ex_s"+i,kind:k,text:x,date:ago(n),at:Date.now()-n*864e5}));
  EX.set("day_"+c+"_"+ago(2),{t:"day",cls:c,date:ago(2),lesson:"l-switch",done:true,more:true,good:"Coloring the drawing first made it click.",change:"Check drawings at the door so nobody waits in line.",absent:["ex_s11"]});
  [["Safety test","Test",95,20,[19,18,17,20,18,17,null,19,18,20,null,16]],["Box layout","Shop work",24,10,[9,8,7,10,8,9,null,10,8,9,null,7]],["Quick check: Wire a receptacle","Quick check",6,3,[3,2,3,3,2,2,null,3,3,2,null,null]]].forEach(([name,kind,n,out,a],j)=>EX.set("ex_k"+j,{t:"mark",cls:c,name,kind,date:ago(n),out,got:Object.fromEntries(a.map((v,i)=>["ex_s"+i,v]).filter(x=>x[1]!==null)),at:Date.now()-n*864e5}));
  [4,5,6,7,8].forEach((n,j)=>{const w=pd(ago(n)).getDay();if(w%6)EX.set("day_"+c+"_"+ago(n),{t:"day",cls:c,date:ago(n),lesson:j<2?"l-recep":"l-makeup",done:true,more:j!==0&&j!==2,absent:j===1?["ex_s4"]:j===3?["ex_s11","ex_s2"]:[],late:j===2?["ex_s8"]:[]})});
  EX.set("ex_o0",{t:"out",cls:c,stu:"ex_s2",item:"Meter 4",date:today(),at:Date.now()-36e5});
  const st={},at=Date.now()-40*864e5;LESSONS.slice(0,LESSONS.findIndex(l=>l.id==="l-switch")).map(l=>l.id).forEach(k=>st[k]={s:k==="l-fill"?"shaky":"done",at});
  const y=endYear();EX.set("year_"+c,{t:"year",v:9,cls:c,mid:true,st,back:"",end:y+"-06-04",meets:[1,2,3,4,5],off:[{name:"Spring break",from:y+"-04-12",to:y+"-04-16"}],pace:1.5});
})();

/* ================= VIEW STATE ================= */
const V=Object.assign({tab:"lessons",cls:"",stu:"",les:"",skill:"",grid:false,pick:"",wfind:"",sv:"",paper:null,open:{},crewSize:2},lsGet("roughin.view")||{});
V.stu="";V.les="";V.pick="";V.paper=null;
let R=lsGet("roughin.run");
const saveView=()=>lsSet("roughin.view",{cls:V.cls,grid:V.grid,crewSize:V.crewSize});
const classes=()=>all("class").filter(c=>!c.archived).sort((a,b)=>(hm(a.start)||0)-(hm(b.start)||0)||a.name.localeCompare(b.name));
const cls=()=>{const c=classes();return c.find(x=>x.id===V.cls)||c[0]||null};
const studs=c=>all("stu").filter(s=>s.cls===c).sort((a,b)=>a.name.localeCompare(b.name));
const notes=s=>all("note").filter(n=>n.stu===s).sort((a,b)=>b.at-a.at);
const ownQ=(o,q,a)=>o&&o.q?{q:o.q,a:o.a||"See what they say, then talk it through."}:{q,a}; // a question to use when a lesson the teacher wrote has none
const lessons=()=>[...all("lesson").map(l=>({bring:[],demo:[],watch:[],done:[],...l,bell:ownQ(l.bell,"Write down three things you did last class, in order.","Use what they miss to decide what to show again."),exit:ownQ(l.exit,"What did you finish today, and what was the hardest part?","Listen for the same trouble from more than one student."),unit:"Your lessons",mine:true})),...LESSONS];
const lesson=id=>lessons().find(l=>l.id===id)||null;
const ver=id=>{const m=all("lesson").filter(l=>l.base===id).sort((a,b)=>a.id.localeCompare(b.id)).pop();return m?{...m,unit:"Your lessons",mine:true}:lesson(id)}; // your own version of a lesson, if you made one
const prefs=()=>get("prefs")||{t:"prefs",teacher:""};
const dayId=c=>"day_"+c+"_"+today();
const day=c=>get(dayId(c))||{t:"day",cls:c,date:today(),absent:[],late:[],lesson:""};
const setDay=(c,o)=>put(dayId(c),{...day(c),...o});
function meetsOn(c,s){ // does this class meet on that date?
  const y=yr(c),first=y.back||guessBack(s),ok=x=>y.meets.includes(pd(x).getDay())&&!y.off.some(o=>x>=o.from&&x<=o.to);if(s<first||y.end&&s>y.end||!ok(s))return false;
  let k=0;if(y.alt)for(const d=pd(first);dstr(d)<s;d.setDate(d.getDate()+1))if(ok(dstr(d)))k++;return k%2===0}
/* A day remembers how its lesson got there. only: it was picked, but class wasn't started and nobody was marked. plan: and class didn't meet that day, so the
   lesson is for the next class. That's decided when it's picked, so changing the class's dates later doesn't change what was taught.
   then: picked after class was finished, so it's for the next class too. */
const taught=d=>!!d.lesson&&(!d.plan||!!d.done);
function replan(c,from,to){ // days off were added or removed, so look again at what was only picked on those dates
  all("day").filter(d=>d.cls===c&&d.only&&!d.done&&d.date>=from&&d.date<=to&&d.date<=today()).forEach(d=>{const plan=!meetsOn(c,d.date);if(plan!==!!d.plan)put(d.id,{...d,plan})})}
function settle(){ // versions 15 and 16 worked it out again every time. Decide it once for the days they saved
  for(const[id,d]of[...S.docs])if(d.t==="day"&&d.plan&&d.only===undefined&&!d.done)put(id,{...d,plan:!meetsOn(d.cls,d.date),only:true},true);
  // a class that hasn't started yet gets every lesson, and that shouldn't change once it does start
  for(const[id,d]of[...S.docs])if(d.t==="year"&&d.v>=2&&d.v<BATCH&&!begun(d.cls))put(id,{...d,v:BATCH},true)}
/* since: a student's first day in the class they're in now. sinceBy: the same for classes they were in before, and away: the days they were out of them */
function moveTo(s,to){const by={...s.sinceBy,[s.cls]:s.since||""},T=today();
  return{since:to in by?by[to]:T,sinceBy:by,away:[...(s.away||[]).map(a=>a.cls===to&&!a.to?{...a,to:T}:a),{cls:s.cls,from:T,to:""}].filter(a=>a.from!==a.to)}}
const missing=s=>SAFETY.filter(k=>!(s.skills&&s.skills[k.id]&&s.skills[k.id].s===2));
const stateOf=(s,k)=>{const safe=SAFETY.some(x=>x.id===k);if(!safe&&missing(s).length)return"x";return String((s.skills&&s.skills[k]&&s.skills[k].s)||0)};
const signed=s=>skFor(s).filter(k=>s.skills&&s.skills[k.id]&&s.skills[k.id].s===2).length;
function fresh(){ // open on the class that's meeting now
  const n=new Date(),m=n.getHours()*60+n.getMinutes(),c=classes().find(x=>m>=hm(x.start)-10&&m<hm(x.end));if(c)V.cls=c.id}
/* ---- the school year: what's been taught, what's left, and when ---- */
const SEQ=LESSONS.filter(l=>yrOf(l.unit)),SEQY=Object.fromEntries(YEARS.map(y=>[y,SEQ.filter(l=>yrOf(l.unit)===y)]));
/* Each class is in one year of the course: {level: 1, 2 or 3}. Classes from before there were three years have none, and count as Year 1. */
const lvl=c=>{const x=typeof c==="string"?get(c):c;return x&&YEARS.includes(x.level)?x.level:1},seqOf=c=>SEQY[lvl(c)],skOf=c=>SKILLS.filter(k=>(k.yr||1)===lvl(c));
const extra=l=>!!l&&!l.core&&!!stepNo(l.unit);
const GAP=45*864e5; // a longer break than this is a summer, so a half-finished lesson starts over
const YR={mid:false,st:{},skip:[],days:{},extra:[],off:[],meets:[1,2,3,4,5],alt:false,pace:1.5,back:"",end:"",order:null};
const yr=c=>({...YR,...(get("year_"+c)||{})});
const setYr=(c,o)=>put("year_"+c,{...yr(c),...(oldPlan(c)?{}:{v:BATCH}),...o,t:"year",cls:c});
/* Lessons added after the app first went out are marked since:2 or since:3, one number for each batch. A class that was already under way
   keeps its plan as it was, and the teacher picks which of the new ones to add. The v in a year says which batches it has been through. */
const BATCH=3;
const begun=c=>{const y=get("year_"+c);return!!(y&&(Object.keys(y.st||{}).length||y.order||(y.skip||[]).length||Object.keys(y.days||{}).length))||all("day").some(d=>d.cls===c&&d.lesson)};
function batch(c){const y=get("year_"+c),v=y&&y.v>=2?y.v:1;if(v>=BATCH)return v;const k="p"+c;if(HC[k]===undefined)HC[k]=begun(c);return HC[k]?v:BATCH}
const oldPlan=c=>batch(c)<BATCH;
const isNew=(c,l)=>!!(l&&l.since)&&l.since>batch(c)&&state(c,l.id)==="no";
const newOnes=c=>oldPlan(c)?seqOf(c).filter(l=>isNew(c,l)):[],newFor=c=>newOnes(c).length;
/* a step's lamp: 0 not started, 1 partway, 2 every first-job lesson in it is taught or left out */
function stepLit(c,i){const y=yr(c),a=SEQ.filter(l=>l.unit===STEPS[i].name&&!isNew(c,l)),x=a.map(l=>state(c,l.id));if(x.every(z=>z==="no"))return 0;
  return a.every((l,j)=>!l.core||x[j]==="done"||y.skip.includes(l.id))&&x.includes("done")?2:1}
const timed=c=>hm(c.end)-hm(c.start)>=20;
const mins=c=>c&&timed(c)?hm(c.end)-hm(c.start):60;
function est(l,total){ // class periods a lesson's shop time takes, allowing it to run a little tight
  if(!l||l.id==="l-sub")return 1;
  const need=(l.need||45)*.87,a=plan(total,1)[3][2],b=plan(total,2)[3][2];return need<=a?1:Math.min(40,1+Math.ceil((need-a)/b))}
function planned(c,id,review,pace){const y=yr(c),l=ver(id);if(y.days[id])return y.days[id];if(!l)return 1;
  const n=est(l,mins(get(c)));return review?Math.max(1,Math.round(n/2)):l.fix||l.id==="l-sub"?n:Math.ceil(n*(pace||y.pace))}
function hist(c){ // each class day in order: which lesson, which day of it, and whether it carries over
  if(HC[c])return HC[c];const y=yr(c),out=[];let prev=null;
  all("day").filter(d=>d.cls===c&&taught(d)&&d.lesson!=="l-sub"&&(d.date<today()||(d.date===today()&&d.done))).sort((a,b)=>a.date.localeCompare(b.date)).forEach(d=>{
    const id=baseId(d.lesson),n=prev&&prev.id===id&&prev.more&&pd(d.date)-pd(prev.d.date)<GAP?prev.n+1:1,of=planned(c,id,(y.st[id]||{}).s==="shaky"),at=d.at||+pd(d.date)+432e5;
    prev={d,id,n,of,at,more:!!lesson(d.lesson)&&(d.more===undefined?n<of:d.more)};out.push(prev)});
  return HC[c]=out}
function stateAt(c,id){const s=yr(c).st[id];let t=0;for(const h of hist(c))if(h.id===id&&!h.more)t=h.at;return t&&(!s||t>s.at)?["done",t]:s?[s.s,s.at]:["no",0]}
const state=(c,id)=>stateAt(c,id)[0];
function chosen(c){ // the day whose lesson was picked for the next class (or for today, before class), if it's still to come
  for(const d of all("day").filter(x=>x.cls===c&&x.date<=today()&&pd(today())-pd(x.date)<21*864e5).sort((a,b)=>b.date.localeCompare(a.date))){
    const id=d.then||(d.lesson&&!d.done&&(d.plan||d.date===today())?d.lesson:"");
    if(id){const[s,t]=lesson(id)?stateAt(c,baseId(id)):["done",9e15];return s==="done"&&t>=(d.at2||0)?null:{d,id:baseId(id)}}
    if(taught(d))return null}
  return null}
const goingOn=(c,h)=>{const x=h[h.length-1];return x&&x.more&&pd(today())-pd(x.d.date)<GAP&&state(c,x.id)!=="done"&&!yr(c).skip.includes(x.id)?x:null};
function autoIds(c){const y=yr(c),is=(id,x)=>state(c,id)===x,f=(a,x)=>a.filter(l=>is(l.id,x)).map(l=>l.id);
  const s0=stepsIn(lvl(c))[0].name,mine=seqOf(c),also=SEQ.filter(l=>!mine.includes(l)&&(y.st[l.id]||{}).later); // also: something from another year to review
  const safe=mine.filter(l=>l.unit===s0&&!is(l.id,"done")).map(l=>l.id),rest=[...also,...mine.filter(l=>l.unit!==s0)],mid=id=>y.mid&&!is(id,"done")?[id]:[];
  // "review it later" waits until three more lessons are done, then comes to the front
  const wait=id=>y.st[id].later?Math.max(0,3-hist(c).filter(h=>!h.more&&h.at>y.st[id].at).length):0,again=f(rest,"shaky"),a=[...mid("l-back"),...safe,...mid("l-check"),...again.filter(id=>!wait(id)),...f(y.extra,"shaky"),...f(mine.filter(l=>l.unit!==s0),"no")],fresh=a.filter(id=>is(id,"no"));
  again.filter(wait).forEach(id=>{const k=a.indexOf(fresh[wait(id)-1]);a.splice(k<0?a.length:k+1,0,id)});
  return a}
function planItems(c){
  const y=yr(c),ok=id=>(lesson(id)||y.extra.some(e=>e.id===id))&&state(c,id)!=="done"&&!y.skip.includes(id)&&!isNew(c,lesson(id)),auto=autoIds(c).filter(ok);
  let ids=auto;
  if(y.order){ids=y.order.filter(ok);auto.forEach((id,i)=>{if(ids.includes(id))return;const nx=auto.slice(i+1).find(a=>ids.includes(a));nx?ids.splice(ids.indexOf(nx),0,id):ids.push(id)})}
  const going=goingOn(c,hist(c)),pick=chosen(c);if(going)ids=[going.id,...ids.filter(i=>i!==going.id)];if(pick&&pick.id!=="l-sub")ids=[pick.id,...ids.filter(i=>i!==pick.id)];
  return ids.map(id=>{const l=lesson(id),review=state(c,id)==="shaky",all=planned(c,id,review),g=!!going&&going.id===id;
    return{id,lesson:!!l,title:l?ver(id).title:y.extra.find(e=>e.id===id).title,review,pick:!!pick&&pick.id===id,unit:l?l.unit:"",core:!!l&&!!l.core,project:!!l&&!!l.project,n:g?Math.max(1,all-going.n):all,going:g}})}
function guessBack(s=today()){ // over winter break, guess the first Monday after New Year's
  const d=pd(s),m=d.getMonth(),n=d.getDate();if(!((m===11&&n>=19)||(m===0&&n<=3)))return s;
  const b=new Date(m===11?d.getFullYear()+1:d.getFullYear(),0,2);while(b.getDay()!==1)b.setDate(b.getDate()+1);return dstr(b)}
function classDays(c){ // dates this class still meets
  const y=yr(c),first=y.back||guessBack(),t=day(c).done?ago(-1):today(),from=first>t?first:t,out=[],d=pd(y.alt&&first<from?first:from);let k=0;
  for(let i=0;i<460;i++,d.setDate(d.getDate()+1)){const x=dstr(d);if(y.end&&x>y.end)break;
    if(!y.meets.includes(d.getDay())||y.off.some(o=>x>=o.from&&x<=o.to))continue;
    if(y.alt&&k++%2)continue;if(x>=from)out.push(x)}
  return out}
function planRows(c,days){let i=0;return planItems(c).map(it=>{const a=days[i],b=days[i+it.n-1];i+=it.n;return{...it,a,b}})}
function trim(c){ // fit a plan to the days left: extras go first, then the pace picks up. Must-haves always stay
  const y=yr(c),room=classDays(c).length,it=planItems(c),go=goingOn(c,hist(c));let r;
  for(const p of[2,1.5,1].filter(p=>p<=y.pace)){
    const cost=x=>{const a=planned(c,x.id,x.review,p);return x.going?Math.max(1,a-go.n):a},gone=[];let sum=it.reduce((a,x)=>a+cost(x),0);
    for(const x of[...it].reverse()){if(sum<=room)break;if(x.lesson&&!x.going&&!x.review&&!x.pick&&extra(lesson(x.id))){gone.push(x.id);sum-=cost(x)}}
    r={pace:p,gone,over:Math.max(0,sum-room)};if(!r.over)break}
  return r}
const endOf=c=>seqOf(c).filter(l=>l.unit===stepsIn(lvl(c))[9].name&&l.id!=="l-customer"),READY=c=>endOf(c).filter(l=>!l.project).map(l=>l.id); // getting hired comes last
function todayInfo(c){
  const d=day(c),h=hist(c).filter(x=>x.d.date<today()),last=h[h.length-1],items=planItems(c),blocks=[];
  const going=last&&last.more&&baseId(d.lesson)===last.id?last:goingOn(c,h);
  let next=going?going.id:"";
  const pre=d.lesson?null:chosen(c);if(pre)next=pre.id;
  if(!next){for(const it of items){if(it.pick)continue;if(it.lesson){next=it.id;break}blocks.push(it)}
    if(last&&!get("year_"+c)){const q=seqOf(c),o=q.findIndex(l=>l.id===last.id),a=items.find(it=>q.findIndex(l=>l.id===it.id)>o);if(a)next=a.id}}
  const l=d.lesson&&lesson(d.lesson)||ver(next||seqOf(c)[seqOf(c).length-1].id),id=baseId(l.id),n=going&&going.id===id?going.n+1:1,review=(yr(c).st[id]||{}).s==="shaky";
  return{l,n,of:Math.max(n,planned(c,id,review)),review,blocks,miss:n>1?last.d.absent||[]:[],after:items.find(it=>it.lesson&&(it.id!==id||it.pick&&d.done))}}
function owing(c){ // who missed a lesson or got stuck on one, until they catch up or the skill is signed off
  if(HC["o"+c])return HC["o"+c];const out=new Map(),ss=studs(c);
  all("day").filter(d=>d.cls===c&&taught(d)&&d.lesson!=="l-sub"&&(d.done||d.date<today())).sort((a,b)=>a.date.localeCompare(b.date)).forEach(d=>{
    const id=baseId(d.lesson),l=lesson(d.lesson),ly=l&&yrOf((lesson(id)||l).unit);if(!l)return;
    ss.forEach(s=>{if(ly&&ly!==slv(s)&&slv(s)!==lvl(c))return;const m=out.get(s.id)||new Map(),gone=(d.absent||[]).includes(s.id),stuck=(d.stuck||[]).includes(s.id);
      if(gone){if(!m.has(id))m.set(id,{id,l,date:d.date,why:"Missed"})}else if(stuck)m.set(id,{id,l,date:d.date,why:"Needed more help"});else if((m.get(id)||{}).why==="Missed")m.delete(id);
      out.set(s.id,m)})});
  ss.forEach(s=>{const a=[...(out.get(s.id)||new Map()).values()].filter(x=>{const k=s.skills&&s.skills[x.l.skill];return!((s.made||{})[x.id]>=x.date)&&!(k&&k.s===2&&(!k.d||k.d>=x.date))}).reverse();a.length?out.set(s.id,a):out.delete(s.id)});
  return HC["o"+c]=out}
function dayView(l,n,of){ // later days of a lesson open with recall and close with a plan
  const w=l.words||[],x=n>1&&w.length?w[(n-2)%w.length]:null;
  return{bell:n===1?l.bell:x&&x.d?{q:`From memory: what does “${x.w}” mean?`,a:x.d+"."}:{q:"Write down three things you did last class, in order.",a:"Use what they miss to decide what to show again."},
    exit:n>=of?l.exit:{q:"What did you finish today, and what's your first job next class?",a:"Listen for anyone who's further behind than they look."}}}
const mmss=n=>Math.floor(n/60)+":"+p2(Math.round(n%60));
const vidOf=l=>l&&l.vid&&VIDEOS[l.vid]?l.vid:"";
const vidHtml=(l,cap)=>vidOf(l)?`<figure class="vid">${KIT.player(l.vid,l.title)}${cap?`<figcaption>${cap}</figcaption>`:""}</figure>`:"";
const wordsHtml=l=>l.words&&l.words.length?`<dl class="words">${l.words.map(x=>`<div><dt>${esc(x.w)}</dt><dd>${esc(x.d)}</dd></div>`).join("")}</dl>`:"";
function plan(total,n=1){ // shop time takes whatever the fixed parts leave. Later days swap the demo for a short recap
  const p={bell:Math.max(4,Math.round(total*.08)),safety:Math.max(3,Math.round(total*.05)),demo:n>1?Math.max(3,Math.round(total*.06)):Math.max(5,Math.round(total*.17)),clean:Math.max(5,Math.round(total*.1)),exit:Math.max(4,Math.round(total*.06))};
  const shop=Math.max(5,total-p.bell-p.safety-p.demo-p.clean-p.exit);
  return[["bell","Bell work",p.bell],["safety","Safety talk",p.safety],["demo",n>1?"Recap":"Demo",p.demo],["shop","Work time",shop],["clean","Clean up",p.clean],["exit","Exit question",p.exit]]}
function phaseEnd(run,i,now){ // seconds-accurate end for phase i, keeping cleanup on time
  const after=run.ph.slice(i+1).reduce((a,p)=>a+p[2]*6e4,0),k=run.ph[i][0];
  if(k==="shop"||k==="exit")return Math.max(now+6e4,run.endAt-after);
  return now+run.ph[i][2]*6e4}

/* ================= RENDER ================= */
const TABS=["lessons","today","year","sign-offs","students"],ic=KIT.ic;
let held=false,exFits=false,lastKey=""; // held: a redraw that's waiting for a full screen video to end
const fullVideo=()=>{const f=document.fullscreenElement;return!!(f&&f.classList.contains("player"))||[...document.querySelectorAll("video")].some(v=>v.webkitDisplayingFullscreen)};
function swap(root,html){ // redraw without stopping a video that's playing
  const no=()=>{const c={};return p=>{const v=p.dataset.vid;c[v]=(c[v]||0)+1;return v+c[v]}},a=no(),b=no(); // the same video can be on a page twice
  const old=new Map([...root.querySelectorAll(".player[data-vid]")].map(p=>[a(p),p,p.querySelector("video")]).filter(([,,v])=>v.currentTime>0&&!v.ended).map(([k,p,v])=>[k,[p,v,!v.paused]]));
  root.innerHTML=html;
  if(old.size)root.querySelectorAll(".player[data-vid]").forEach(n=>{const o=old.get(b(n));if(!o)return;n.replaceWith(o[0]);if(o[2])o[1].play().catch(()=>{});KIT.refresh(o[0])})}
setInterval(()=>{if(held&&!fullVideo()){held=false;render()}},500);
function render(){
  if(fullVideo()){held=true;return}
  const m=$("#main"),k=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.k:"";
  if(!m)return; // the page is closing
  drawn=today();
  if(isEx()&&!exFits){exFits=true;const t=trim("ex_c");setYr("ex_c",{skip:t.gone,pace:t.pace})} // the made-up class gets a plan that fits
  document.querySelectorAll("nav.tabs a").forEach(a=>a.getAttribute("href")==="#"+V.tab?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  let h="";HC={};stale=false;
  if(S.err)h+=`<div class="note-bar bad" role="alert"><p>${esc(S.err)}</p></div>`;
  const needs=["today","year","sign-offs","students"].includes(V.tab);
  const gone=V.paper&&(["record","cert"].includes(V.paper.k)?S.ready&&!get(V.paper.id):["sheet","check","les","sub","tick"].includes(V.paper.k)&&!lesson(V.paper.id));if(gone)V.paper=null;
  if(V.paper&&(S.ready||!["tick","record","records","need","plan","week","cert"].includes(V.paper.k)))h+=vPaper();
  else if(!S.ready&&(needs||V.paper)){h+=`<div class="stack"><h1>${S.slow?"Still trying to reach your classes":"Opening your classes"}</h1><p>${S.slow?"The connection is slow. Lessons and videos work in the meantime.":"One moment."}</p></div>`}
  else{
    if(isEx()&&needs)h+=`<div class="note-bar"><p><b>This is a made-up class so you can look around.</b> Tap anything. Changes to it aren't saved.</p><button class="btn go" data-a="class" data-k="setup">Set up my class</button></div>`;
    h+=V.tab==="today"?vToday():V.tab==="year"?vYear():V.tab==="lessons"?vLessons():V.tab==="sign-offs"?vPanel():vStudents();
  }
  const key=[V.tab,V.les,V.stu,V.paper?V.paper.k+V.paper.id:"",S.ready].join("|");m.classList.toggle("enter",key!==lastKey);lastKey=key;
  swap(m,h);
  if(k&&!(boardOn&&G)){const e=m.querySelector(`[data-k="${CSS.escape(k)}"]`);if(e){e.focus({preventScroll:true});if(e.type==="search")e.setSelectionRange(e.value.length,e.value.length)}}
  Show.walls();drawBoard();tick();
}
function clsPick(){const c=classes(),cur=cls();return c.length<2?"":`<div class="chips" role="group" aria-label="Class">${c.map(x=>`<button class="chip cls" data-a="cls" data-id="${esc(x.id)}" data-k="c${esc(x.id)}" aria-pressed="${x.id===cur.id}">${esc(x.name)}</button>`).join("")}</div>`}
const pbtn=(k,id,t,c="btn")=>`<button class="${c}" data-a="paper" data-p="${k}" data-id="${esc(id)}" data-k="pp${k}${esc(id)}">${esc(t)}</button>`;
const sheetBtn=l=>sheetOf(l)?pbtn("sheet",l.id,"Worksheet"):"";
const backBtn=t=>`<div><button class="btn bare back" data-a="back">${ic("back")}${t}</button></div>`;
const lk=s=>missing(s).length?` <span class="lk">locked out</span>`:"";
const running=c=>R&&R.cls===c&&R.date===today()?R:null;
const fold=(key,cur)=>V.open[key]===undefined?cur:V.open[key];
const online=()=>standalone()&&/^https?:$/.test(location.protocol);
const toolsOut=c=>all("out").filter(o=>o.cls===c).sort((a,b)=>a.at-b.at).map(o=>({...o,who:(get(o.stu)||{}).name||"someone"}));
function cleanHtml(c,d,ss){
  const a=d.crews&&d.crews.length?d.crews.map((g,i)=>g.map(id=>first((ss.find(s=>s.id===id)||{}).name||"")).filter(Boolean).join(", ")+": "+(JOBS[i]||"help the crew next to you")):JOBS,o=toolsOut(c);
  return ul(a)+(o.length?`<p><b>Still out:</b> ${esc(o.map(x=>x.item+" ("+first(x.who)+")").join(", "))}</p>`:"")}

/* Put a class in a year of the course. What's been taught stays marked. Each year keeps its own order, so switching back loses nothing. */
function setLevel(id,lv,quiet){const c=get(id),from=lvl(c),y=get("year_"+id);put(id,{...c,level:lv},quiet);V.yr=0;
  if(lv===from||!y||!(y.order||(y.orders||{})[lv]))return;
  const own=(y.order||[]).filter(x=>!SEQ.some(l=>l.id===x)); // things the teacher added stay in the plan
  setYr(id,{orders:{...y.orders,[from]:y.order},order:(y.orders||{})[lv]||(own.length?[...autoIds(id),...own]:null)})}

/* ---- lessons ---- */
const shelf=u=>u==="Starting mid-year"?"Any day":u; // these few lessons sit together at the bottom of the list
const stepIcon=u=>KIT.STEPIC[stepAt(u)]||(u==="Any day"?"clock":u==="Your lessons"?"talk":"flag");
const UNITS=y=>["Your lessons",...stepsIn(y).map(s=>s.name),"Starting mid-year","Any day"];
const lampsOf=(c,y=lvl(c))=>stepsIn(y).map((s,i)=>c?stepLit(c.id,stepAt(s.name)):i?0:1);
const seen=c=>YEARS.includes(V.yr)?V.yr:lvl(c); // the year of the course on the Lessons and Videos pages
const yearSeg=(y,k="yr",a="yr")=>YEARS.length<2?"":`<div class="seg yrs" role="group" aria-label="Year of the course">${YEARS.map(n=>`<button type="button" data-a="${a}" data-v="${n}" data-k="${k}${n}" aria-pressed="${n===y}">Year ${n}</button>`).join("")}</div>`;
function lampRow(c,now,y){const a=lampsOf(c,y);return KIT.lamps(stepsIn(y).map((s,i)=>({n:s.name,lit:a[i],now:s.name===now,at:`data-a="step" data-id="${stepAt(s.name)}" data-k="lm${i}"`,tip:(c?["Not started.","Partway through.","Done."][a[i]]+" ":"")+"Open its lessons."})))}
const reel=(l,h)=>vidOf(l)?`<div class="heroes"><div class="hero">${h}</div><div class="reel">${KIT.player(l.vid,l.title)}<p class="small soft">${mmss(VIDEOS[l.vid])}, no sound</p></div></div>`:`<div class="hero">${h}</div>`; // the lesson's video beside its name
function vLessons(){
  const page={videos:vVideos,words:vWords,cards:vCards,calc:vCalc,bench:vBench,print:vPrint}[V.les];if(page)return page();
  if(V.les&&lesson(V.les))return vLesson(lesson(V.les));
  const c=S.ready&&!isEx()?cls():null,nx=c?todayInfo(c.id).l:null,st=l=>c?state(c.id,baseId(l.id)):"no",lv=seen(c),nu=nx?(lesson(baseId(nx.id))||nx).unit:"",cur=yrOf(nu)===lv?nu:stepsIn(lv)[0].name;
  const row=l=>{const x=st(l),on=c&&l.id!=="l-sub"&&x!=="no",h=on&&x==="done"?hist(c.id).filter(e=>e.id===baseId(l.id)&&!e.more).pop():null,v=vidOf(l);
    const more=[on&&(x==="done"?"Taught"+(h?" "+fmt(h.d.date):""):"Needs review"),extra(l)&&"Extra",l.project&&"Project",c&&isNew(c.id,l)&&"New"].filter(Boolean).map((t,i)=>i?low(t):t).join(", ");
    return`<li><button class="les${nx&&nx.id===l.id?" on":""}" data-a="openles" data-id="${esc(l.id)}" data-k="l${esc(l.id)}"><span class="pic">${v?`<img src="videos/${v}.jpg" alt="" loading="lazy"><i>${mmss(VIDEOS[v])}</i>`:ic(stepIcon(l.unit))}${on&&x==="done"?ic("check","tick"):""}</span><span><b>${esc(l.title)}</b>${more?`<span class="g ${on?x:""}">${more}</span>`:""}</span></button></li>`};
  const sect=u=>{if(u==="Starting mid-year")return"";const a=lessons().filter(l=>shelf(l.unit)===u),i=stepNo(u);if(!a.length)return"";const n=a.filter(l=>st(l)==="done").length;
    return`<details class="step" id="step-${i||u.replace(/\W+/g,"")}"${fold("u"+u,u===cur||u==="Your lessons")?" open":""}><summary data-a="fold" data-id="${esc("u"+u)}"><span class="stepno${c&&i&&n===a.length?" full":""}" style="--p:${c&&i?Math.round(n/a.length*100):0}">${i||ic(stepIcon(u))}</span><span><h2>${u==="Any day"?"Other days":esc(u)}</h2><span class="small soft can">${i?esc(STEPS[stepAt(u)].can):u==="Your lessons"?"Lessons you built or changed.":"Your first day back, a sub, or a day the shop is closed."}</span></span><span class="count"><span class="c">${c&&i?(n?n+" of "+a.length:plural(a.length,"lesson")):plural(a.length,"lesson")}</span>${ic("chev","chev")}</span></summary><ul class="lessons">${a.map(row).join("")}</ul>${i?`<div class="row stepmore">${pbtn("test",stepAt(u),i===1?"Safety test":"Step test")}${i===1?pbtn("agree","","Safety agreement"):""}<button class="btn" data-a="game" data-id="${esc(u)}" data-k="g${i}">Review game</button></div>`:""}</details>`};
  const must=c?seqOf(c).filter(l=>l.core&&!isNew(c.id,l)):[],got=must.filter(l=>st(l)==="done").length;
  const hero=nx?`<p class="soft">Next for ${esc(c.name)}</p><h1>${esc(nx.title)}</h1><p class="lead">${esc(nx.goal)}</p><div class="row"><button class="btn go big" data-a="teach" data-id="${esc(nx.id)}">Teach this today</button><button class="btn big" data-a="openles" data-id="${esc(nx.id)}">Look it over</button></div><p class="small soft">${got} of ${must.length} main lessons taught</p>`
    :`<h1>From zero to a first job</h1><p class="lead">${{1:"One year",2:"Two years",3:"Three years"}[YEARS.length]} and ${SEQ.length} lessons that take students from knowing nothing to ready for work.</p><div class="row"><button class="btn go big" data-a="class" data-k="setup">Set up my class</button><button class="btn big" data-a="look">Look around</button></div>`;
  const tile=(a,i,t,x="")=>`<button class="tile" data-a="${a}" ${x}>${ic(i)}<b>${t}</b></button>`;
  return`<section class="stage warm">${nx?reel(nx,hero):`<div class="hero">${hero}</div>`}<div class="yearhead">${yearSeg(lv)}<p><b>${esc(COURSE[lv].t)}</b> <span>${esc(COURSE[lv].d)}</span></p></div>${lampRow(c,cur,lv)}</section>
  ${c?"":`${standalone()&&iOS&&!navigator.standalone?`<div class="note-bar"><p><b>On an iPhone or iPad, add this page to your home screen before you set up your class,</b> and open it from there. Safari can erase what you save here.</p></div>`:""}<ol class="how"><li><b>Set up your class</b><span>Add names and class times, then mark what you've already taught.</span></li><li><b>Open Today</b><span>The lesson, a timer and the questions are ready. Press Start class.</span></li><li><b>Sign off skills</b><span>Tap a breaker when a student shows you they can do it.</span></li></ol>`}
  <div class="tiles">${tile("videos","film","Videos")}${tile("bench","bolt","Wiring bench",'data-id=""')}${tile("words","words","Word list")}${tile("calc","calc","Calculators")}${online()?tile("qr","phone","Student page",'data-id=""'):""}${tile("toprint","print","To print")}</div>
  ${UNITS(lv).map(sect).join("")}
  <section class="card row between" style="margin-top:22px;gap:18px"><div style="flex:1 1 300px"><h2>Teach a job you've done</h2><p class="soft">Turn a real job into a lesson.</p></div><button class="btn" data-a="newles">${ic("plus")}Build a lesson</button></section>`}
function vVideos(){
  const c=S.ready&&!isEx()?cls():null,l=c?todayInfo(c.id).l:null,lv=seen(c),nu=l?(lesson(baseId(l.id))||l).unit:"",now=yrOf(nu)===lv?nu:stepsIn(lv)[0].name;
  return`<div class="stack" style="margin-bottom:22px">${backBtn("All lessons")}<h1>Videos</h1><p class="lead">Under a minute each, with no sound, so you do the talking.</p>${yearSeg(lv)}</div>
  ${stepsIn(lv).map((s,i)=>{const a=SEQ.filter(l=>l.unit===s.name&&vidOf(l));return a.length?`<details class="step"${fold("v"+s.name,s.name===now)?" open":""}><summary data-a="fold" data-id="${esc("v"+s.name)}"><span class="stepno">${i+1}</span><h2>${esc(s.name)}</h2><span class="count"><span class="c">${plural(a.length,"video")}</span>${ic("chev","chev")}</span></summary><div class="vids">${a.map(l=>vidHtml(l,`<button data-a="openles" data-id="${esc(l.id)}" aria-label="Open the lesson: ${esc(l.title)}">${esc(l.title)}</button><span>${mmss(VIDEOS[l.vid])}</span>`)).join("")}</div></details>`:""}).join("")}`}
const wordLink=x=>`<button data-a="openles" data-id="${x.id}" title="Lesson: ${esc(lesson(x.id).title)}">${esc(x.w)}</button>`;
// the step the word list and flashcards open on: where the class is now, or the first step of the year on screen
function nowStep(){const c=S.ready&&!isEx()?cls():null,l=c?todayInfo(c.id).l:null,u=l?(lesson(baseId(l.id))||l).unit:"",y=seen(c);return stepAt(yrOf(u)===y?u:stepsIn(y)[0].name)}
function vWords(){return`<div class="stack" style="margin-bottom:22px">${backBtn("All lessons")}<h1>Word list</h1><p class="lead">Tap a word to open its lesson.</p><div><button class="btn go" data-a="cards">${ic("cards")}Flashcards</button></div></div>${KIT.wordlist(V.wfind,wordLink,nowStep())}`}
function vCards(){return`<div class="stack" style="margin-bottom:22px">${backBtn("All lessons")}<h1>Flashcards</h1><p>Say the meaning out loud, then turn the card over.</p></div>${KIT.cards(nowStep())}`}
function vCalc(){return`<div class="stack" style="margin-bottom:24px">${backBtn("All lessons")}<h1>Calculators</h1><p>Each one shows its steps. They follow the 2023 NEC, so check anything you build against your own code book.</p></div>${KIT.calc(seen(S.ready&&!isEx()?cls():null))}`}
function vBench(){return`<div class="benchtop">${backBtn("All lessons")}<h1>Wiring bench</h1><p>Tap a wire, then tap where it goes. Then turn on the power.</p></div>${BENCH.html(seen(S.ready&&!isEx()?cls():null))}`}
function vLesson(l){
  const sk=ALLSK.find(s=>s.id===l.skill),ns=all("day").filter(d=>baseId(d.lesson)===baseId(l.id)&&(d.good||d.change)).sort((a,b)=>b.date.localeCompare(a.date));
  const c=S.ready?cls():null,nd=c?est(l,mins(c)):0,at=SEQ.findIndex(x=>x.id===baseId(l.id)),pub=at>=0,pv=at>0?SEQ[at-1]:null,nx=pub?SEQ[at+1]:null,no=stepNo(l.unit),v=vidOf(l);
  const help=(k,t,b)=>b?`<details class="mini"${fold("h"+k,false)?" open":""}><summary data-a="fold" data-id="h${k}"><span class="t">${t}</span>${ic("chev","chev")}</summary><div class="stack tight">${b}</div></details>`:"",part=(i,t,b)=>b?`<li>${ic(i)}<div><h3>${t}</h3>${b}</div></li>`:"",side=(t,b,k="")=>b?`<section class="card ${k}"><h3>${t}</h3>${b}</section>`:"";
  return`<div class="stack" style="margin-bottom:26px">${backBtn("All lessons")}<h1>${esc(l.title)}</h1><p class="lead">${esc(l.goal)}</p>
  <p class="soft">${[no&&(YEARS.length>1?"Year "+yrOf(l.unit)+", step ":"Step ")+no+", "+esc(l.unit),l.id!=="l-sub"&&(c&&timed(c)?(nd===1?"One class":"About "+nd+" classes"):(l.need||45)+" minutes of work"),no&&(l.core?"Main lesson":"Extra, if you have time")].filter(Boolean).join(". ")}</p>
  <div class="row acts"><button class="btn go big" data-a="teach" data-id="${esc(l.id)}">Teach this today</button>${sheetBtn(l)}${quizOf(l).length?`<button class="btn" data-a="quiz" data-id="${esc(l.id)}" data-k="quiz">Quick check</button>`:""}${BENCH.of(baseId(l.id))?`<button class="btn" data-a="bench" data-id="${BENCH.of(baseId(l.id))}">Wiring bench</button>`:""}${KIT.calcOf(baseId(l.id))?`<button class="btn" data-a="calc" data-id="${KIT.calcOf(baseId(l.id))}">Calculator</button>`:""}</div>
  <details class="mini"${fold("more",false)?" open":""}><summary data-a="fold" data-id="more"><span class="t">Print, share or change</span>${ic("chev","chev")}</summary><div class="row" style="padding:2px 0 10px">${pbtn("les",l.id,"Print the lesson plan")}${pbtn("sub",l.id,"Plan for a sub")}${quizOf(l).length?pbtn("check",l.id,"Quick check on paper"):""}${l.done.length?pbtn("tick",l.id,"Check-off sheet"):""}${sk?`<button class="btn" data-a="signoff" data-id="${sk.id}">Sign off students</button>`:""}${online()&&pub?`<button class="btn" data-a="qr" data-id="${esc(baseId(l.id))}">Code for students to scan</button>`:""}<button class="btn" data-a="copystu" data-id="${esc(l.id)}">Copy for students</button><button class="btn" data-a="copyles" data-id="${esc(l.id)}">Copy all of it</button><button class="btn" data-a="editles" data-id="${esc(l.id)}">${l.mine?"Edit it":"Make my own version"}</button></div></details></div>
  ${v?`<div style="margin-bottom:26px">${KIT.theater(v,l.title)}</div>`:""}
  <div class="detail"><ol class="parts">
    ${part("bell","Bell work",`<p>${esc(l.bell.q)}</p><p class="ans">Answer: ${esc(l.bell.a)}</p>`)}
    ${part("talk","Your story",l.story?`<p>${esc(l.story)}</p>`:"")}
    ${part("shield","Safety talk",l.safety?`<p>${esc(l.safety)}</p>`:"")}
    ${part("eye","Demo",l.demo.length?ol(l.demo):"")}
    ${part("hammer","Student job",`<p>${esc(l.task)}</p>${l.watch.length?`<p style="margin-top:6px"><b>Watch for</b></p>${ul(l.watch)}`:""}`)}
    ${part("door","Exit question",`<p>${esc(l.exit.q)}</p><p class="ans">Answer: ${esc(l.exit.a)}</p>`)}
  </ol><div class="side">
    ${side("Your notes",ns.length?ns.map(d=>`<p><b>${fmt(d.date)}</b> ${esc([d.good,d.change&&"Next time: "+d.change].filter(Boolean).join(" "))}</p>`).join(""):"")}
    ${side("For their notebooks",l.know&&l.know.length?ul(l.know):"","know")}
    ${side("Have ready",l.bring.length?ul(l.bring):"")}
    ${side("Words to know",wordsHtml(l))}
    ${side("Sign off when",(l.done.length?ul(l.done):"")+(sk?`<p class="small soft">Counts toward: ${esc(sk.name)}</p>`:""))}
    ${(h=>h?`<section class="card folds">${h}</section>`:"")(help("stuck","If someone's stuck",l.help?`<p>${esc(l.help)}</p>`:"")+help("early","If someone's done early",l.early?`<p>${esc(l.early)}</p>`:"")+help("up","For older or returning students",l.up?`<p>${esc(l.up)}</p>`:"")+help("code","Code",l.code?`<p>${esc(l.code)}</p><p class="small soft">These follow the 2023 NEC, the edition New Jersey uses. Check them in your own code book.</p>`:""))}
  </div></div>${pv||nx?`<div class="pager">${pv?`<button class="btn" data-a="openles" data-id="${pv.id}">${ic("back")}${esc(pv.title)}</button>`:"<span></span>"}${nx?`<button class="btn" data-a="openles" data-id="${nx.id}">${esc(nx.title)}${ic("right")}</button>`:""}</div>`:""}`}

/* ---- today ---- */
const newBar=c=>`<div class="note-bar"><p><b>Rough-In has ${plural(newFor(c),"new lesson")}.</b> Your plan hasn't changed. Pick the ones you want in it.</p><button class="btn go" data-a="newones" data-k="newones">See the new lessons</button></div>`;
function notices(c,T,run){
  const bar=(t,b)=>`<div class="note-bar"><p>${t}</p>${b}</div>`,bk=lsGet("roughin.backup");if(run||isEx())return"";
  if(!c.level&&YEARS.length>1)return bar(`<b>Rough-In now covers all three years.</b> Which year is this class in? Your plan and marks stay as they are.`,yearSeg(0,"lv","level"));
  if(!get("year_"+c.id))return bar(`<b>Partway through the year?</b> Mark what you've already taught and the plan picks up from there.`,`<button class="btn" data-a="goyear">Plan my year</button>`);
  if(newFor(c.id))return newBar(c.id);
  if(T.blocks.length)return bar(`<b>Also on your plan now:</b> ${esc(T.blocks[0].title)}`,`<button class="btn" data-a="finish" data-id="${esc(T.blocks[0].id)}">Mark it done</button>`);
  if(!timed(c))return bar("This plan assumes a 60 minute class. Add the real times and it adjusts.",`<button class="btn" data-a="class" data-id="${esc(c.id)}">Set class times</button>`);
  if(S.mode==="local"&&bk&&days(bk)>=14)return bar(`Your classes are saved only in this browser, and it's been ${days(bk)} days without a backup.`,`<button class="btn" data-a="backup">Save a backup</button>`);
  return""}
function vToday(){
  const c=cls(),ss=studs(c.id),d=day(c.id),T=todayInfo(c.id),{l,n,of}=T,W=dayView(l,n,of),run=running(c.id),ph=run?run.ph:plan(mins(c),n);
  const missed=T.miss.map(i=>ss.find(s=>s.id===i)).filter(Boolean).map(s=>s.name);
  const here=ss.filter(s=>!d.absent.includes(s.id)),out=here.filter(s=>missing(s).length);
  const past=all("day").filter(x=>baseId(x.lesson)===baseId(l.id)&&(x.good||x.change)&&x.date<=today()&&!(x.cls===c.id&&x.date===today())).sort((a,b)=>b.date.localeCompare(a.date))[0];
  const sk=ALLSK.find(k=>k.id===l.skill);
  const body={
    bell:`<p>${esc(W.bell.q)}</p><p class="ans">Answer: ${esc(W.bell.a)}</p>`,
    safety:`<p>${esc(l.safety)}</p>${out.length?`<p class="lk">Not cleared for the shop, so give them a paper job: ${esc(out.map(s=>s.name).join(", "))}</p>`:""}`,
    demo:n>1?`<p>Have two students walk the class through last time's steps. Step in only where they slip.</p>${missed.length?`<p><b>Missed last class:</b> ${esc(missed.join(", ").replace(/\.$/,""))}. ${vidOf(l)?"Have them watch the video, then pair":"Pair"} them with someone who was here.</p>`:""}${ol(l.demo)}${vidHtml(l)}`
      :(T.review?`<p>You marked this as needing review. Try the exit question first, and only redo the parts they miss.</p>`:l.story?`<p>${esc(l.story)}</p>`:"")+(vidOf(l)?`<p><b>Show the video</b> (${mmss(VIDEOS[l.vid])}, no sound), then do it for real.</p>${vidHtml(l)}`:"")+ol(l.demo)+(l.words&&l.words.length?`<p><b>Words to know:</b> ${esc(l.words.map(x=>x.w).join(", "))}</p>`:""),
    shop:`<p>${esc(l.task)}</p><div class="row">${sheetBtn(l)}${sk?`<button class="btn" data-a="signoff" data-id="${sk.id}" data-k="so">Sign off this skill</button>`:""}</div>${l.watch.length?`<div><b>Watch for</b>${ul(l.watch)}</div>`:""}${l.help?`<p><b>If someone's stuck:</b> ${esc(l.help)}</p>`:""}${l.early?`<p><b>Done early:</b> ${esc(l.early)}</p>`:""}`,
    clean:cleanHtml(c.id,d,ss),
    exit:`<p>${esc(W.exit.q)}</p><p class="ans">Answer: ${esc(W.exit.a)}</p>${quizOf(l).length?`<div class="row"><button class="btn" data-a="quiz" data-id="${esc(l.id)}" data-k="quiz">Quick check</button></div>`:""}`};
  const peek={bell:W.bell.q,safety:l.safety,demo:n>1?"Students walk through last time's steps":vidOf(l)?"Show the video, then do it for real":l.demo[0]||"",shop:l.task,clean:d.crews?"Each crew has a job":JOBS.slice(0,3).map((x,i)=>i?low(x):x).join(", "),exit:W.exit.q};
  const got=d.got||[],tools=toolsOut(c.id),owe=[...owing(c.id)].map(([i,a])=>({s:ss.find(s=>s.id===i),a})).filter(x=>x.s).sort((a,b)=>b.a.length-a.a.length||b.a[0].date.localeCompare(a.a[0].date));
  const quiet=ss.map(s=>({s,n:notes(s.id)[0]})).filter(x=>!x.n||days(x.n.date)>=14).sort((a,b)=>(a.n?a.n.at:0)-(b.n?b.n.at:0)).slice(0,3);
  const date=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}),noted=d.good||d.change;
  const stage=run?`<section class="stage warm"><div class="live"><div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="tr" cx="50" cy="50" r="46"/><circle class="fg" data-ring cx="50" cy="50" r="46" stroke-dasharray="289.030"/></svg><div class="t" data-clock></div></div><div class="stack"><div><p class="soft">${esc(l.title)}</p><h1>${esc(ph[run.i][1])}</h1></div><p class="soft" data-sub></p><div class="row"><button class="btn go big" data-a="next" data-k="next">${run.i<ph.length-1?"Next: "+esc(ph[run.i+1][1].toLowerCase()):"Finish class"}</button><button class="btn big" data-a="board" data-k="board">Show on projector</button><button class="btn" data-a="more" data-k="more">+2 minutes</button><button class="btn bare" data-a="stop">Stop</button></div></div></div></section>`
    :`<section class="stage warm todays">${classes().length>1?`<div style="margin-bottom:18px">${clsPick()}</div>`:""}${reel(l,`<p class="soft">${date}${classes().length<2?", "+esc(c.name):""}</p><h1>${esc(l.title)}</h1><p class="lead">${esc(l.goal)}</p>${of>1||T.after?`<p class="soft">${of>1?`Day ${n} of about ${of}. `:""}${T.after?"Next: "+esc(T.after.title.replace(/([^?!.])$/,"$1.")):""}</p>`:""}
      <div class="row"><button class="btn go big" data-a="start" data-id="${esc(l.id)}" data-k="start">${ic("play")}Start class</button><button class="btn big" data-a="openles" data-id="${esc(l.id)}">Look it over</button><span class="duo"><button class="btn bare" data-a="choose" data-k="choose">Change lesson</button>${pbtn("sub",l.id,"Plan for a sub","btn bare")}</span></div>`)}</section>`;
  return`${notices(c,T,run)}${stage}
  <div class="today"><div class="stack">
    ${past?`<div class="card stack tight"><h3>Your note from ${fmt(past.date)}</h3><p>${esc([past.good,past.change&&"Next time: "+past.change].filter(Boolean).join(" "))}</p></div>`:""}
    ${run||!l.bring.length?"":`<details class="mini card" style="padding-block:8px"${fold("ready",true)?" open":""}><summary data-a="fold" data-id="ready"><span class="t">Have ready</span><span>${got.length?got.length+" of "+l.bring.length+" set out":plural(l.bring.length,"thing")}${ic("chev","chev")}</span></summary>${l.bring.map((x,i)=>`<label class="check"><input type="checkbox" id="got${i}" data-c="got" data-v="${esc(x)}"${got.includes(x)?" checked":""}><span>${esc(x)}</span></label>`).join("")}<button class="btn bare small back" data-a="paper" data-p="need" data-id="" data-k="need">See the next two weeks</button></details>`}
    ${run?"":groupCards(c.id)}
    <h2 style="margin-top:10px">${run?"The plan":"The plan, "+ph.reduce((a,p)=>a+p[2],0)+" minutes"}</h2>
    <ol class="phases">${ph.map((p,i)=>`<li class="${run?(i<run.i?"done":i===run.i?"now":""):""}"><details class="phase"${(run?i===run.i:fold("ph"+p[0],false))?" open":""}><summary data-a="fold" data-id="ph${p[0]}"><span class="min">${run&&i<run.i?ic("check"):p[2]+"<small>min</small>"}</span><span style="min-width:0"><h3>${esc(p[1])}</h3><span class="peek">${esc(peek[p[0]])}</span></span>${ic("chev","chev")}</summary><div class="txt">${body[p[0]]}</div></details></li>`).join("")}</ol>
    <section class="card row between" style="gap:16px"><div style="flex:1 1 280px"><h3>How did it go?</h3><p class="small soft">${noted?esc([d.good,d.change&&"Next time: "+d.change].filter(Boolean).join(" ")):"Say whether they finished, and the plan adjusts."}</p></div><button class="btn" data-a="reflect" data-id="${esc(l.id)}" data-k="reflect">${noted?"Edit":"Write it down"}</button></section>
  </div>
  <div class="side">
    <section class="card"><div class="row between"><h2>Who's here</h2><span class="soft num">${here.length} of ${ss.length}</span></div>
      ${ss.length?`<p class="small soft">Tap once for absent, twice for late.</p><div class="chips">${ss.map(s=>{const w=wasAt(d,s.id);return`<button class="chip${w==="L"?" tardy":""}" data-a="absent" data-id="${esc(s.id)}" data-k="a${esc(s.id)}" aria-pressed="${w==="A"}" aria-label="${esc(s.name)}, ${{A:"absent",L:"late","":"here"}[w]}">${esc(s.name)}${w==="L"?"<i>late</i>":""}</button>`}).join("")}</div>`:`<p>No students yet.</p><div><button class="btn go" data-a="addstu">Add students</button></div>`}</section>
    <section class="card"><h2>Class tools</h2>${ss.length?`${V.pick?`<div class="picked" role="status">${esc(V.pick)}</div>`:""}
      <div class="toolrow"><b>Call on someone</b><button class="btn" data-a="pick" data-k="pick">Pick a name</button></div>
      <div class="toolrow"><b>Crews of</b><span class="row"><span class="seg" role="group" aria-label="Crew size">${[2,3,4].map(n=>`<button data-a="size" data-n="${n}" data-k="z${n}" aria-pressed="${V.crewSize===n}">${n}</button>`).join("")}</span><button class="btn" data-a="crews" data-k="crews">${d.crews?"Shuffle":"Make"}</button></span></div>
      ${d.crews?`<div class="crews">${d.crews.map((g,i)=>`<div><b>Crew ${i+1}</b>${g.map(id=>{const s=ss.find(x=>x.id===id);return s?esc(s.name)+lk(s):""}).filter(Boolean).join("<br>")}</div>`).join("")}</div>`:""}`:""}
      <div class="toolrow"><b>Review</b><span class="row"><button class="btn" data-a="review" data-k="review">5 questions</button><button class="btn" data-a="game" data-k="game">Team game</button></span></div>
      ${stRow(c.id)}
      ${ss.length?`<div class="toolrow"><b>Tools out${tools.length?", "+tools.length:""}</b><button class="btn" data-a="checkout" data-k="checkout">Sign out a tool</button></div>${tools.map(o=>`<div class="toolrow sub"><span>${esc(o.item)} <span class="small soft">${esc(o.who)}${o.date!==today()?", since "+fmt(o.date):""}</span></span><button class="btn bare" data-a="toolback" data-id="${esc(o.id)}">It's back</button></div>`).join("")}`:""}</section>
    ${owe.length||quiet.length?`<section class="card"><h2>Check in with</h2>${owe.length?`<div>${owe.slice(0,5).map(x=>`<button class="item" data-a="openstu" data-id="${esc(x.s.id)}" data-k="o${esc(x.s.id)}"><span><b>${esc(x.s.name)}</b><br><span class="small soft">${esc(x.a[0].why)}: ${esc(low(x.a[0].l.title))}${x.a.length>1?", and "+(x.a.length-1)+" more":""}</span></span>${ic("right")}</button>`).join("")}</div>`:""}${owe.length>5?`<p class="small soft">${plural(owe.length-5,"more student")} on the Students page.</p>`:""}${quiet.length?`<p class="small soft">No note in two weeks. Tap a name to add one.</p><div class="chips">${quiet.map(x=>`<button class="chip" data-a="note" data-id="${esc(x.s.id)}" data-k="n${esc(x.s.id)}">${esc(x.s.name)}</button>`).join("")}</div>`:""}</section>`:""}
  </div></div>`}

/* ---- sign-offs ---- */
let snap=""; // the breaker that was just tapped
function vPanel(){
  const c=cls(),ss=studs(c.id),l=todayInfo(c.id).l;
  const k=ALLSK.find(s=>s.id===V.skill)||ALLSK.find(s=>s.id===(l&&l.skill))||skOf(c)[0];
  const st=ss.map(s=>stateOf(s,k.id)),n=x=>st.filter(y=>y===x).length,safe=SAFETY.includes(k);
  const word={"0":"Not yet","1":"Practicing","2":"Signed off","x":"Locked out"};
  const group=(t,a)=>a.length?`<optgroup label="${esc(t)}">${a.map(s=>`<option value="${s.id}"${s===k?" selected":""}>${esc(s.name)}</option>`).join("")}</optgroup>`:"";
  const pickSk=`<select id="skill" class="plate" data-c="skill" data-k="sel" aria-label="Skill"><optgroup label="Safety">${SAFETY.map(s=>`<option value="${s.id}"${s===k?" selected":""}>${esc(s.name)}</option>`).join("")}</optgroup>${stepsIn(lvl(c)).map(u=>group(u.name,SKILLS.filter(s=>stepOf(s)===u.name))).join("")}${YEARS.filter(y=>y!==lvl(c)).map(y=>group("Year "+y+" skills",SKILLS.filter(s=>(s.yr||1)===y))).join("")}</select>`,gs=groupsIn(c.id),gy=V.grid&&gs.some(g=>g.y===V.gy)?V.gy:lvl(c),row=V.grid&&gs.length?ss.filter(s=>slv(s)===gy):ss,cols=[...SAFETY,...SKILLS.filter(s=>(s.yr||1)===gy)];
  const head=`<div class="stack" style="margin-bottom:20px">${clsPick()}<h1>Sign-offs</h1><p>${V.grid?"Every skill for the whole class. Tap a square to change it.":"Tap a breaker when a student shows you the skill. All three safety items come first."}</p>
  <div class="row between"><div class="seg" role="group" aria-label="View"><button data-a="grid" data-v="" data-k="g0" aria-pressed="${!V.grid}">One skill</button><button data-a="grid" data-v="1" data-k="g1" aria-pressed="${V.grid}">All skills</button></div>${ss.length?`<button class="btn" data-a="catchup" data-sk="${V.grid?"":k.id}" data-k="cu">Set everyone</button>`:""}</div></div>`;
  if(!ss.length)return head+`<p style="margin-bottom:12px">No students in this class yet.</p><button class="btn go" data-a="addstu">Add students</button>`;
  if(V.grid)return head+(gs.length?`<div class="seg" role="group" aria-label="Which students" style="margin-bottom:14px">${[lvl(c),...gs.map(g=>g.y)].sort().map(y=>`<button data-a="gridyr" data-v="${y}" data-k="gy${y}" aria-pressed="${y===gy}">Year ${y}</button>`).join("")}</div>`:"")+`<div class="scroll"><table class="grid"><thead><tr><th></th>${cols.map((s,i)=>`<th class="${i===2?"cut":""}"><span>${esc(s.short||s.name)}</span></th>`).join("")}</tr></thead><tbody>${row.map(s=>`<tr><th scope="row">${esc(s.name)}</th>${cols.map((x,i)=>{const v=stateOf(s,x.id);return`<td class="${i===2?"cut":""}"><button data-a="cycle" data-id="${esc(s.id)}" data-sk="${x.id}" data-k="${esc(s.id+x.id)}" data-s="${v}" aria-label="${esc(s.name+", "+x.name+": "+word[v])}">${v==="2"?"✓":""}</button></td>`}).join("")}</tr>`).join("")}</tbody></table></div><p class="small soft" style="margin:12px 0">Check: signed off. Half: practicing. Red dashes: locked out until safety is done.</p>${pbtn("records","","Print everyone's skills list")}`;
  return head+`<div class="panel"><div class="panel-head">${pickSk}<div class="key"><span><b>${n("2")}</b> signed off</span>${safe?"":`<span><b>${n("1")}</b> practicing</span>`}<span><b>${n("0")}</b> not yet</span>${n("x")?`<span style="color:#8d150d;font-weight:650">${n("x")} locked out</span>`:""}</div></div>
  <div class="panel-in"><ol class="bus">${ss.map((s,i)=>{const v=st[i],r=s.skills&&s.skills[k.id],sub=v==="x"?"Needs "+missing(s)[0].short.toLowerCase():v==="2"&&r?(r.d?`Signed off <i>${fmt(r.d)}</i>`:"Signed off"):word[v];
    const num=`<span class="n">${i+1}</span>`,who=`<span class="who"><b>${esc(s.name)}</b><span>${sub}</span></span>`,b=`<span class="brk"><i></i></span>`;
    return`<li><button class="ckt${snap===s.id+k.id?" snap":""}" data-a="cycle" data-id="${esc(s.id)}" data-sk="${k.id}" data-k="b${esc(s.id)}" data-s="${v}">${i%2?b+who+num:num+who+b}</button></li>`}).join("")}</ol></div></div>
  ${sectionDone(k)}`}
function sectionDone(k){const l=LESSONS.find(x=>x.skill===k.id),i=SAFETY.indexOf(k);
  if(i>=0)return`<section class="card stack tight" style="margin-top:20px"><h3>${["Give the test","Get it signed","Watch them do it"][i]}</h3><p>${["Every student passes a safety test before working in the shop.","Each student signs the shop rules and takes them home for a parent or guardian to sign.","Each student locks out a circuit and tests it dead while you watch."][i]}</p><div class="row" style="margin-top:6px">${[pbtn("test",stepAt(stepsIn(lvl(cls()))[0].name),"Safety test"),pbtn("agree","","Safety agreement"),pbtn("sheet","l-dead","Lockout and test card")][i]}</div></section>`;
  return l?`<section class="card stack tight" style="margin-top:20px"><h3>Sign off when</h3>${ul(l.done)}<div class="row" style="margin-top:6px"><button class="btn" data-a="openles" data-id="${l.id}">Open the lesson</button>${pbtn("tick",l.id,"Check-off sheet")}</div></section>`:""}

/* ---- students ---- */
const initials=n=>String(n).trim().split(/\s+/).map(x=>x[0]).filter(x=>/\p{L}/u.test(x||"")).slice(0,2).join("").toUpperCase()||"?";
const face=s=>`<span class="face" style="--p:${Math.round(signed(s)/skFor(s).length*100)}" aria-hidden="true">${esc(initials(s.name))}</span>`;
function vStudents(){
  const s=V.stu&&get(V.stu);if(s)return vStudent(s);
  const c=cls(),ss=studs(c.id),ow=owing(c.id);
  return`<div class="stack" style="margin-bottom:22px">${clsPick()}<div class="row between"><h1>Students</h1><button class="btn${ss.length?"":" go"}" data-a="addstu">${ic("plus")}Add students</button></div>${ss.length?svSeg():""}</div>
  ${ss.length&&V.sv==="scores"?vScores(c,ss):ss.length&&V.sv==="days"?vDays(c,ss):ss.length?`<ul class="people">${ss.map(s=>{return`<li><button class="pers" data-a="openstu" data-id="${esc(s.id)}" data-k="s${esc(s.id)}">${face(s)}<span style="min-width:0"><b>${esc(s.name)}</b><span class="n">${yearTag(s)?yearTag(s)+", ":""}${signed(s)} of ${skFor(s).length} skills${stuAvg(s)===null?"":", "+stuAvg(s)+"% average"}</span>${missing(s).length?`<span class="n lk">Locked out until safety is done</span>`:ow.has(s.id)?`<span class="n on">${plural(ow.get(s.id).length,"lesson")} to catch up on</span>`:""}</span></button></li>`}).join("")}</ul>`:`<p>Paste your roster to add everyone at once.</p>`}`}
const KIND={win:"Win",concern:"Concern",home:"Contact with home"};
function vStudent(s){
  const ns=notes(s.id),m=missing(s),has=k=>(s.skills&&s.skills[k.id]||{}).s,got=SKILLS.filter(k=>has(k)===2),wip=SKILLS.filter(k=>has(k)===1),ow=owing(s.cls).get(s.id)||[],lv=slv(s),by=[...STEPS].sort((a,b)=>(b.yr===lv)-(a.yr===lv)).map(u=>[u.yr===lv?u.name:"Year "+u.yr+", "+u.name,got.filter(k=>stepOf(k)===u.name)]).filter(x=>x[1].length),tools=toolsOut(s.cls).filter(o=>o.stu===s.id);
  return`<div class="stack" style="margin-bottom:26px">${backBtn("All students")}<div class="row" style="gap:18px;flex-wrap:nowrap">${face(s)}<div><h1>${esc(s.name)}</h1>${m.length&&!yearTag(s)?"":`<p class="soft">${[yearTag(s),m.length?"":"Cleared for the shop"].filter(Boolean).join(". ")}</p>`}</div></div>
  <div class="row acts"><button class="btn go" data-a="note" data-id="${esc(s.id)}" data-k="note">Add a note</button><button class="btn" data-a="home" data-id="${esc(s.id)}">Update for home</button>${pbtn("record",s.id,"Skills list")}${certsFor(s).length?pbtn("cert",s.id,"Certificate"):""}<button class="btn" data-a="editstu" data-id="${esc(s.id)}">Edit</button></div></div>
  <div class="detail"><div class="stack"><section class="card"><h2 style="margin-bottom:8px">Notes</h2>${ns.length?ns.map(n=>`<div class="noteitem"><div class="row between"><span class="kind ${esc(n.kind)}">${esc(KIND[n.kind]||"Note")}, ${fmt(n.date)}</span><button class="btn bare small" data-a="delnote" data-id="${esc(n.id)}" aria-label="Delete this note">Delete</button></div><p>${esc(n.text)}</p></div>`).join(""):`<p class="soft">Nothing yet. One specific thing you saw is enough.</p>`}</section>
    <section class="card stack tight"><h2>Signed off, ${signed(s)} of ${skFor(s).length}</h2>${got.length?by.map(([u,a])=>`<p class="small soft" style="margin-top:8px"><b>${esc(u)}</b></p><ul class="dated">${a.map(k=>`<li><span>${esc(k.name)}</span>${s.skills[k.id].d?`<span class="small soft">${fmt(s.skills[k.id].d)}</span>`:""}</li>`).join("")}</ul>`).join(""):`<p class="soft">None yet.</p>`}${wip.length?`<p class="small" style="margin-top:8px"><b>Practicing:</b> ${esc(wip.map(k=>k.name).join(", "))}</p>`:""}</section></div>
  <div class="side">
    ${ow.length?`<section class="card"><h3>To catch up on</h3>${ow.map(x=>`<div class="toolrow" style="flex-wrap:wrap"><span style="flex:1 1 150px">${esc(x.l.title)}<br><span class="small soft">${esc(x.why)}, ${fmt(x.date)}</span></span><span class="row"><button class="btn bare small" data-a="openles" data-id="${esc(x.l.id)}">Open</button><button class="btn" data-a="caught" data-id="${esc(s.id)}" data-l="${esc(x.id)}" data-k="ct${esc(x.id)}">Caught up</button></span></div>`).join("")}<div><button class="btn" data-a="makeup" data-id="${esc(s.id)}" data-k="mk">Copy make-up work</button></div></section>`:""}
    ${m.length?`<section class="card"><h3>Safety</h3><p class="lk" style="font-size:16px">Locked out. Still needs: ${esc(m.map(x=>x.name.toLowerCase()).join(", "))}.</p><div><button class="btn" data-a="safety" data-id="${esc(s.id)}">Update safety items</button></div></section>`:""}
    ${tools.length?`<section class="card"><h3>Has signed out</h3>${tools.map(o=>`<div class="toolrow"><span>${esc(o.item)}</span><button class="btn" data-a="toolback" data-id="${esc(o.id)}">It's back</button></div>`).join("")}</section>`:""}
    ${recCards(s)}
    <section class="card"><h3>After graduation</h3><p>${esc(s.goal||"Ask them. Then write it here.")}</p></section>
    ${s.helps?`<section class="card"><h3>What helps</h3><p>${esc(s.helps)}</p></section>`:""}
  </div></div>`}

/* ---- the year ---- */
const WORD={done:"Taught",shaky:"Needs review",no:"Not yet"},DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const span=(a,b)=>!a?"":a===b||!b?fmt(a):pd(a).getMonth()===pd(b).getMonth()?fmt(a)+"–"+pd(b).getDate():fmt(a)+"–"+fmt(b);
function vYear(){
  const c=cls(),y=yr(c.id),ss=studs(c.id),left=classDays(c.id),rows=planRows(c.id,left),open=left.length-rows.reduce((a,x)=>a+x.n,0);
  const lv=lvl(c),mine=SEQY[lv],seq=mine.filter(l=>!isNew(c.id,l)),left0=y.skip.filter(id=>!SEQ.some(l=>l.id===id)||mine.some(l=>l.id===id)),next=seq.find(l=>state(c.id,l.id)==="no"),taught=seq.filter(l=>state(c.id,l.id)!=="no").length,past=y.extra.filter(e=>e.past),touched=y.order||left0.length||Object.keys(y.days).length;
  const mark=(id,t,nw)=>{const x=state(c.id,id);return`<button class="mark" data-a="mark" data-id="${esc(id)}" data-k="m${esc(id)}"><span>${esc(t)}${nw?` <span class="tag new">New</span>`:""}</span><span class="pill ${x}">${WORD[x]}</span></button>`};
  const locked=ss.filter(s=>missing(s).length).length,cutTo=open<0&&y.end?trim(c.id):null,ready=rows.map((x,i)=>READY(c).includes(x.id)?i:-1).filter(i=>i>=0),bunched=ready.length>3&&ready[0]>8&&ready[ready.length-1]-ready[0]<=ready.length+1;
  const months=[];rows.forEach(x=>{const m=!x.a?"After the last day":pd(x.a).toLocaleDateString("en-US",{month:"long"}),g=months[months.length-1];g&&g.m===m?g.a.push(x):months.push({m,a:[x]})});
  const line=x=>`<li><button class="srow${y.end&&!x.b?" late":""}" data-a="item" data-id="${esc(x.id)}" data-k="i${esc(x.id)}"><span class="when">${x.a?span(x.a,x.b):"No room"}</span><span><b>${esc(x.title)}</b><span class="small soft">${plural(x.n,"day")}${x.going?" to finish":""}${x.review?", review":x.project?", project":x.lesson&&extra(lesson(x.id))?", extra":""}</span></span>${ic("right")}</button></li>`;
  const list=months.map((g,i)=>`<details class="mini"${fold("mo"+g.m,!i)?" open":""}><summary data-a="fold" data-id="mo${g.m}"><span class="t">${g.m}</span><span>${plural(g.a.length,"lesson")}${ic("chev","chev")}</span></summary><ol class="sched">${g.a.map(line).join("")}</ol></details>`).join("");
  const fit=!y.end?`<p>Add your last day of school above to see whether it all fits.</p>`
    :open<0?`<p><b>This runs ${plural(-open,"day")} past your last day.</b> ${cutTo.over&&!cutTo.gone.length&&cutTo.pace===y.pace?`Only main lessons are left, so teach what you can in order.</p>`:`The app can drop some extras and pick up the pace. Main lessons always stay.</p><div><button class="btn go" data-a="fit" data-k="fit">Make it fit</button></div>`}`
    :!open?`<p><b>It all fits, with no days to spare.</b> A snow day would push something out.</p>`:`<p><b>${plural(open,"day")} left open.</b> ${open<left.length*.15?"That's tight. Snow days and testing will use those up.":open>left.length*.35?"There's room to add a project or more practice.":"That's a good cushion for snow days and testing."}</p>`;
  return`${newFor(c.id)?newBar(c.id):""}<section class="stage warm">${classes().length>1?`<div style="margin-bottom:18px">${clsPick()}</div>`:""}<div class="hero"><h1>Your school year</h1><p class="lead">Mark what you've taught, and the app plans the rest.</p>
    <div class="row">${yearSeg(lv,"lv","level")}<div class="seg" role="group" aria-label="Where this class is"><button data-a="mid" data-v="1" data-k="y1" aria-pressed="${!!y.mid}">Partway through</button><button data-a="mid" data-v="" data-k="y0" aria-pressed="${!y.mid}">From the start</button></div></div></div>
    <dl class="stats" style="margin-top:30px"><div><dt>of ${seq.length} lessons taught</dt><dd>${taught}</dd></div><div><dt>class days left</dt><dd>${y.end?left.length:"–"}</dd></div><div><dt>${open<0?"days over":"days left open"}</dt><dd${open<0&&y.end?` style="color:#ff9c91"`:""}>${y.end?Math.abs(open):"–"}</dd></div></dl></section>
  <div class="year">
    <section class="card bigstep"><span class="no">1</span><div><h2>What have you taught?</h2>
      <label class="field"><span>The next new lesson for this class</span><select id="upto" data-c="upto" data-k="upto" style="width:100%">${stepsIn(lv).map(u=>`<optgroup label="${esc(u.name)}">${mine.filter(l=>l.unit===u.name).map(l=>`<option value="${l.id}"${next&&l.id===next.id?" selected":""}>${esc(l.title)}</option>`).join("")}</optgroup>`).join("")}</select><small>Everything before it gets marked as taught.</small></label>
      ${ss.length&&locked?`<div class="say"><p>${locked===1?"One student is":locked+" students are"} locked out until their safety items are marked.</p><button class="btn" style="margin-top:8px" data-a="catchup" data-sk="" data-k="cy">Catch up sign-offs</button></div>`:""}
      <details class="mini"${fold("oneby",false)?" open":""}><summary data-a="fold" data-id="oneby"><span class="t">Change lessons one at a time</span>${ic("chev","chev")}</summary>
      <div class="units">${stepsIn(lv).map(s=>s.name).map(u=>{const a=mine.filter(l=>l.unit===u);return`<details class="mini"${fold("y"+u,!!next&&next.unit===u)?" open":""}><summary data-a="fold" data-id="${esc("y"+u)}"><span class="t">${stepNo(u)}. ${esc(u)}</span><span>${a.filter(l=>state(c.id,l.id)!=="no").length} of ${a.length}${ic("chev","chev")}</span></summary>${a.map(l=>mark(l.id,l.title,isNew(c.id,l))).join("")}</details>`}).join("")}</div>
      ${past.length?`<div><h3 style="margin:14px 0 4px">Also taught</h3>${past.map(e=>mark(e.id,e.title)).join("")}</div>`:""}
      <div class="row" style="padding:14px 0 6px"><button class="btn" data-a="addpast">${ic("plus")}Something else you taught</button>${ss.length&&!locked&&taught?`<button class="btn" data-a="catchup" data-sk="" data-k="cy">Catch up sign-offs</button>`:""}</div></details></div></section>
    <section class="card bigstep"><span class="no">2</span><div><h2>When do you meet?</h2>
      <p>${y.alt?"Every other school day, ":""}${y.meets.length===5?"Monday to Friday":y.meets.map(i=>DOW[i]).join(", ")}${y.end&&left.length?`, ${fmt(left[0])} to ${fmt(y.end)}`:""}.${y.back||!left[0]?"":` The ${fmt(left[0])} start is a guess.`}</p>
      ${y.off.length?`<div>${y.off.map((o,i)=>`<div class="toolrow"><span>${esc(o.name)}, ${span(o.from,o.to)}</span><button class="btn bare small" data-a="deloff" data-i="${i}" aria-label="Remove ${esc(o.name)}">Remove</button></div>`).join("")}</div>`:""}
      <div class="row"><button class="btn${y.end?"":" go"}" data-a="dates" data-k="dates">${y.end?"Change dates":"Set your dates"}</button><button class="btn" data-a="addoff" data-k="off">${ic("plus")}Add days off</button></div></div></section>
    <section class="card bigstep"><span class="no">3</span><div><h2>Your plan for the rest of the year</h2>${fit}
      <div class="row between"><span class="row"><b>Pace</b><span class="seg" role="group" aria-label="Pace">${[[1,"Quick"],[1.5,"Normal"],[2,"Slow"]].map(([v,t])=>`<button data-a="pace" data-v="${v}" data-k="p${v}" aria-pressed="${y.pace===v}">${t}</button>`).join("")}</span></span><button class="btn" data-a="additem" data-k="add">${ic("plus")}Add to the plan</button></div>
      ${bunched?`<div class="say"><p><b>Any seniors?</b> Résumés and interviews come last. Spread them out so seniors can apply before they graduate.</p><button class="btn" style="margin-top:8px" data-a="spread" data-k="spread">Spread them out</button></div>`:""}
      ${rows.length?`<div class="months">${list}</div>`:`<p>Everything is marked as taught. Add a project or anything else you want to do.</p>`}
      ${left0.length?`<p class="small soft">${plural(left0.length,"lesson")} left out. “Add to the plan” puts one back.</p>`:""}
      <div class="row"><b>Print</b>${pbtn("week","","Weekly plan")}${pbtn("plan","","Whole plan")}${pbtn("need","","What to have ready")}${pbtn("order","","What to order")}${touched&&!isEx()?`<button class="btn bare" data-a="resetplan">Undo my changes to the plan</button>`:""}</div></div></section>
    <details class="mini card"${fold("nextyear",false)?" open":""}><summary data-a="fold" data-id="nextyear"><span class="t">Start a new school year</span>${ic("chev","chev")}</summary><div class="stack" style="padding:4px 0 12px"><p>Start over with new students, or move the same ones up a year. Your lessons and notes stay.</p><div><button class="btn" data-a="newyear">Start a new school year</button></div></div></details>
  </div>`}

/* ================= CLASS TIMER + PROJECTOR ================= */
let beeped="",audio=null,boardOn=false,boardVid=false;
function chime(){try{if(!audio)return;[880,1175].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.28;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.55);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.6)})}catch{}}
const unlock=()=>{try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}};
function tick(){
  if(!R)return;const left=Math.round((R.phEnd-Date.now())/1000),o=left<0,a=Math.abs(left),t=(o?"+":"")+Math.floor(a/60)+":"+p2(a%60);
  document.querySelectorAll("[data-clock]").forEach(e=>{if(e._t!==t||!e.firstChild){e._t=t;e.innerHTML=[...t].map(c=>c>="0"&&c<="9"?`<i>${c}</i>`:c).join("")}e.classList.toggle("over",o)});
  const ln=Math.max(1,R.phEnd-(R.phFrom||R.phEnd-R.ph[R.i][2]*6e4)),fr=Math.max(0,Math.min(1,(R.phEnd-Date.now())/ln));document.querySelectorAll("[data-ring]").forEach(e=>{e.style.strokeDashoffset=(289.03*(1-fr)).toFixed(2)});
  const tail=R.ph.slice(-2).reduce((x,p)=>x+p[2],0)*6e4,s=o?"Time's up. Move on when you're ready.":R.i<4?`Cleanup starts at ${clock(R.endAt-tail)}. Class ends at ${clock(R.endAt)}.`:`Class ends at ${clock(R.endAt)}.`;
  document.querySelectorAll("[data-sub]").forEach(e=>{if(e.textContent!==s)e.textContent=s});
  if(o&&left>-3&&beeped!==R.i+":"+R.phEnd){beeped=R.i+":"+R.phEnd;chime()}}
setInterval(()=>{tick();stayOn();if(drawn&&drawn!==today()&&!dlg.open&&!fullVideo()){fresh();render()}},500);
let drawn=""; // the day the page was drawn
let lamp=null,lampAt=0; // keeps the screen from going to sleep while a timer or the projector is up, where the browser can
function stayOn(){
  const want=document.visibilityState==="visible"&&(boardOn||!!(R&&R.date===today()&&Date.now()<R.endAt+6e5)||!!(ST&&!ST.wait));
  if(!want){if(lamp&&lamp.release)lamp.release().catch(()=>{});lamp=null;return}
  if(lamp||!navigator.wakeLock||Date.now()<lampAt)return;lampAt=Date.now()+15e3;
  lamp={};navigator.wakeLock.request("screen").then(l=>{lamp=l;l.addEventListener("release",()=>{if(lamp===l)lamp=null})},()=>{lamp=null})}
function drawBoard(){if(boardOn&&!R&&!G&&!(stOn&&ST)){closeBoard();return} // the class or the stations ended in another window
  // the button that had the focus keeps it, so the projector works from a keyboard
  const b=$("#board"),e=document.activeElement,was=b.contains(e)?e.dataset.a||null:b.hidden||e===document.body?"next":null;paintBoard(b);
  if(was!==null&&!b.hidden&&!dlg.open&&!G&&!boardVid){const n=b.querySelector(`[data-a="${was}"]`)||b.querySelector(".btn.go");if(n&&n!==document.activeElement)n.focus({preventScroll:true})}}
function paintBoard(b){
  if(boardOn&&G){drawQuiz(b);return}if(boardOn&&stOn&&ST){drawStations(b);return}if(!boardOn||!R){boardVid=false;b.hidden=true;b.innerHTML="";return}
  const l=lesson(R.lesson),k=R.ph[R.i][0],d=day(R.cls),ss=studs(R.cls);if(!l){b.hidden=true;return}
  const n=R.n||1,W=dayView(l,n,R.of||1),t={bell:`<p>${esc(W.bell.q)}</p>`,safety:`<p>Safety talk. Eyes up, hands empty.</p>`,demo:n>1?`<p>Who can walk us through last class?</p>${wordsHtml(l)}`:`<p>Watch now. You're doing this next.</p><ul><li>${esc(l.goal)}</li></ul>${wordsHtml(l)}`,shop:`<p>${esc(l.task)}</p>${l.done.length?ul(l.done):""}`,clean:cleanHtml(R.cls,d,ss).replace("<ul>",'<ul style="font-size:1em;color:inherit">'),exit:`<p>${esc(W.exit.q)}</p>`}[k];
  if(!vidOf(l))boardVid=false;
  b.hidden=false;swap(b,`<div class="bh"><h2>${esc(R.ph[R.i][1])}</h2><div class="bt" data-clock></div></div><div class="bb"${boardVid?` style="max-width:none;align-self:stretch;align-content:center"`:""}>${boardVid?vidHtml(l):t}</div><div class="row"><button class="btn go" data-a="next">${R.i<R.ph.length-1?"Next: "+esc(R.ph[R.i+1][1].toLowerCase()):"Finish class"}</button>${vidOf(l)&&(boardVid||k==="demo"||k==="shop")?`<button class="btn" data-a="boardvid">${boardVid?"Back to the plan":"Play the video"}</button>`:""}${k==="exit"&&quizOf(l).length?`<button class="btn" data-a="quiz" data-id="${esc(l.id)}">Quick check</button>`:""}${k==="shop"&&stHere(R.cls)?`<button class="btn" data-a="stshow">Stations</button>`:""}<button class="btn" data-a="more">+2 minutes</button><button class="btn" data-a="pickboard">Pick a name</button><b id="bp">${esc(V.pick)}</b><span style="flex:1"></span><button class="btn" data-a="closeboard">Close</button></div>`);tick()}
// each part of class opens with its name across the projector
const scenesOff=()=>!!KIT.get("roughin.show",{}).off;
function titleCard(){if(!boardOn||!R||scenesOff())return;const p=R.ph[R.i],l=lesson(R.lesson);Show.card({t:p[1],s:p[0]==="shop"&&l?l.title:plural(p[2],"minute")})}
const saveRun=()=>lsSet("roughin.run",R);
const goFull=()=>{try{const p=!document.fullscreenElement&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}catch{}};
function closeBoard(){boardOn=boardVid=stOn=stOver=false;G=null;try{if(document.fullscreenElement)document.exitFullscreen()}catch{}drawBoard()}

/* ================= DIALOGS ================= */
const dlg=$("#dlg");let D=null;
const inp=(n,l,v,o={})=>`<label class="field"><span>${esc(l)}</span>${o.area?`<textarea name="${n}" id="f-${n}" ${o.rows?`style="min-height:${o.rows*26}px"`:""} placeholder="${esc(o.ph||"")}">${esc(v)}</textarea>`:`<input type="${o.type||"text"}" name="${n}" id="f-${n}" value="${esc(v)}" placeholder="${esc(o.ph||"")}" autocomplete="off">`}${o.hint?`<small>${esc(o.hint)}</small>`:""}</label>`;
const DLG={
  class(a){const c=a.id?get(a.id):null;return{title:c?"Edit class":"Set up a class",go:c?"Save":"Create class",
    body:inp("name","Class name",c?c.name:"",{ph:"Period 2, Electrical 1"})+(YEARS.length>1?`<div class="stack tight"><b>Which year of the course?</b><div class="radio" role="radiogroup" aria-label="Which year of the course?">${YEARS.map(y=>`<label><input type="radio" name="level" id="f-level-${y}" value="${y}"${y===lvl(c)?" checked":""}>Year ${y}</label>`).join("")}</div><small class="soft">Mixed class? Pick the year most of them are in. Then open each of the others and press Edit to set theirs.</small></div>`:"")+`<div class="stack tight"><div class="two">${inp("start","Starts",c?c.start:"",{type:"time"})}${inp("end","Ends",c?c.end:"",{type:"time"})}</div><small class="soft">Don't know yet? Leave these blank and plans use 60 minutes until you add them.</small></div>`
    +(c?"":`<div class="stack tight"><b>Where is this class in the year?</b><div class="radio one" role="radiogroup" aria-label="Where is this class in the year?">${[["mid","Partway through"],["new","Starting from the beginning"]].map(([v,t])=>`<label><input type="radio" name="when" id="f-when-${v}" value="${v}"${(new Date().getMonth()>8||new Date().getMonth()<6)===(v==="mid")?" checked":""}>${t}</label>`).join("")}</div></div>`)
    +(c?"":inp("names","Students, one per line","",{area:1,rows:6,ph:"Maria G.\nDevon T.",hint:"First name and last initial is enough. You can add more later."})),
    extra:c?`<button type="button" class="btn bare danger" data-a="delcls" data-id="${esc(c.id)}">Delete class</button>`:"",
    save(f){const name=f.name.trim();if(!name)return"Give the class a name.";if((f.start||f.end)&&!(hm(f.end)-hm(f.start)>=20))return"Fill in both times, with the end at least 20 minutes after the start. Or leave both blank.";
      const id=c?c.id:uid("c");const lv=+f.level||1;put(id,{...(c&&get(c.id)||c||{}),t:"class",name,start:f.start,end:f.end,...(c?{}:{level:lv})},true);if(c&&(lv!==lvl(c)||!c.level))setLevel(id,lv,true);V.yr=0;
      if(!c){lines(f.names).forEach(n=>put(uid("s"),{t:"stu",cls:id,name:n,goal:"",helps:"",skills:{}},true));put("year_"+id,{t:"year",cls:id,mid:f.when==="mid",v:BATCH},true);R=null;saveRun();if(f.when==="mid"){V.tab="year";hash();top0()}}
      V.cls=id;V.stu="";saveView();toast(c?"Class saved":f.when==="mid"?"Class created. Now mark what you've taught.":"Class created")}}},
  addstu(){return{title:"Add students",go:"Add",body:inp("names","Names, one per line","",{area:1,rows:8,ph:"Maria G.\nDevon T.",hint:"Paste from your roster. First name and last initial is enough."}),
    save(f){const a=lines(f.names);if(!a.length)return"Type at least one name.";const c=cls(),late=metDays(c.id).some(d=>d.date<today())?{since:today()}:{};a.forEach(n=>put(uid("s"),{t:"stu",cls:c.id,name:n,goal:"",helps:"",skills:{},...late}));toast(plural(a.length,"student")+" added")}}},
  editstu(a){const s=get(a.id);return{title:"Edit "+s.name,go:"Save",body:inp("name","Name",s.name)+inp("goal","What do they want to do after graduation?",s.goal,{ph:"Apprenticeship, college, work, military, not sure"})+inp("helps","What helps them learn?",s.helps,{area:1,hint:"Keep IEP, 504 and medical details in the school's own system."})+(classes().length>1?`<label class="field"><span>Class</span><select name="cls" id="f-cls" style="width:100%">${classes().map(x=>`<option value="${esc(x.id)}"${x.id===s.cls?" selected":""}>${esc(x.name)}</option>`).join("")}</select><small>Moving a student keeps their sign-offs and notes. Scores and attendance start fresh in the new class, and come back if they do.</small></label>`:"")+(YEARS.length>1?`<div class="stack tight"><b>Which year of the course?</b><div class="radio" role="radiogroup" aria-label="Which year of the course?">${YEARS.map(y=>`<label><input type="radio" name="level" id="f-level-${y}" value="${y}"${y===slv(s)?" checked":""}>Year ${y}</label>`).join("")}</div><small class="soft">If it isn't the same as the class, Today shows a lesson for them too.</small></div>`:""),
    extra:`<button type="button" class="btn bare danger" data-a="delstu" data-id="${esc(s.id)}">Remove student</button>`,
    save(f){if(!f.name.trim())return"The name can't be empty.";const now=get(s.id)||s,moved=f.cls&&f.cls!==now.cls;put(s.id,{...now,...(moved?moveTo(now,f.cls):{}),name:f.name.trim(),goal:f.goal.trim(),helps:f.helps.trim(),cls:f.cls||s.cls,level:+f.level===lvl(f.cls||s.cls)?0:+f.level||0});toast("Saved")}}},
  note(a){const s=get(a.id);return{title:"Note about "+s.name,go:"Save note",body:`<div class="radio" role="radiogroup" aria-label="Kind of note">${Object.entries(KIND).map(([k,v],i)=>`<label><input type="radio" name="kind" id="f-kind-${k}" value="${k}"${i?"":" checked"}>${v}</label>`).join("")}</div>`+inp("text","What did you see?","",{area:1,rows:4,ph:"Helped a partner find the open neutral without grabbing the meter."}),
    save(f){if(!f.text.trim())return"Write a few words first.";put(uid("n"),{t:"note",stu:s.id,kind:f.kind||"win",text:f.text.trim(),date:today(),at:Date.now()});toast("Note saved for "+first(s.name))}}},
  reflect(a){const c=cls(),d=day(c.id),T=todayInfo(c.id),more=d.more===undefined?T.n<T.of:d.more,id=baseId(d.lesson||a.id||T.l.id),now=more?"yes":d.done&&d.more===false&&state(c.id,id)==="shaky"?"review":"no",ss=studs(c.id).filter(s=>!d.absent.includes(s.id));return{title:"How did it go?",go:"Save",body:`<div class="stack tight"><b>Did they finish “${esc(T.l.title)}”?</b><div class="radio one" role="radiogroup" aria-label="Did they finish?">${[["no","Yes, move on"],["review","Yes, but review it later"],["yes","Needs another day"]].map(([v,t])=>`<label><input type="radio" name="more" id="f-more-${v}" value="${v}"${v===now?" checked":""}>${t}</label>`).join("")}</div></div>`+(ss.length?`<div class="stack tight"><b>Who needs more help?</b><div class="radio">${ss.map(s=>`<label><input type="checkbox" name="k_${esc(s.id)}" id="f-k_${esc(s.id)}"${(d.stuck||[]).includes(s.id)?" checked":""}>${esc(s.name)}</label>`).join("")}</div></div>`:"")+inp("good","What worked?",d.good||"",{area:1})+inp("change","What would you change next time?",d.change||"",{area:1}),
    save(f){const was=lampsOf(c),at=Date.now(),y=yr(c.id);setDay(c.id,{plan:false,only:false,was:null,lesson:d.lesson||a.id,good:f.good.trim(),change:f.change.trim(),stuck:ss.filter(s=>f["k_"+s.id]).map(s=>s.id),done:true,more:f.more==="yes",at});
      if(f.more==="review")setYr(c.id,{st:{...y.st,[id]:{s:"shaky",at,later:true}},order:y.order?y.order.filter(z=>z!==id):null});
      lightUp(c,was);toast(f.more==="yes"?"Saved. This lesson carries over to next class.":f.more==="review"?"Saved. It comes back after a few more lessons.":"Saved. The plan moves on.")}}},
  safety(a){const s=get(a.id);return{title:s.name+" is locked out",go:"Save",body:`<p>Check off what's done. All three open the shop.</p><div>${SAFETY.map(k=>`<label class="check"><input type="checkbox" name="${k.id}" id="f-${k.id}"${s.skills&&s.skills[k.id]&&s.skills[k.id].s===2?" checked":""}><span>${esc(k.name)}</span></label>`).join("")}</div>`,
    save(f){const now=get(s.id)||s,sk={...now.skills};SAFETY.forEach(k=>{const had=sk[k.id]&&sk[k.id].s===2;if(f[k.id]&&!had)sk[k.id]={s:2,d:today()};if(!f[k.id])delete sk[k.id]});put(s.id,{...now,skills:sk});toast(missing({skills:sk}).length?"Saved. Still locked out.":first(s.name)+" is cleared for the shop")}}},
  home(a){const s=get(a.id),n=first(s.name),got=SKILLS.filter(k=>(s.skills&&s.skills[k.id]||{}).s===2).sort((x,y)=>(s.skills[y.id].d||"").localeCompare(s.skills[x.id].d||"")),w=notes(s.id).find(x=>x.kind==="win"),t=prefs().teacher;
    const all=skFor(s),now=signed(s),msg=`Hi, this is ${t||"[your name]"}, ${n}'s electrical teacher. I wanted to share how ${n} is doing.\n\n${got.length?`${n} has signed off ${now} of ${all.length} ${YEARS.length>1?"Year "+slv(s)+" ":""}shop skills so far. The latest: ${got[0].name.toLowerCase()}.`:`${n} is working through safety training and the first shop skills.`}${w?`\n\nSomething I wrote down on ${fmt(w.date)}: ${w.text}`:""}\n\nIf you have any questions, just reply here.`;
    return{title:"Update for home",wide:1,go:"Copy message",body:inp("msg","Read it over and change anything you like",msg,{area:1,rows:11,hint:"Copy it into your school's email or messaging app. Copying also logs it on the student's page."}),
    async save(f){const ok=await copy(f.msg);if(!ok)return"Couldn't copy. Select the text and copy it by hand.";put(uid("n"),{t:"note",stu:s.id,kind:"home",text:"Wrote an update for home.",date:today(),at:Date.now()});toast("Copied")}}},
  game(a){return{title:"Review game",go:"Start",body:`<p>Questions go up on the projector. Teams talk it over and hold up one, two or three fingers. You show the answer and tap a team to give it a point.</p><div class="stack tight"><b>Teams</b><div class="radio" role="radiogroup" aria-label="Teams">${[["0","None"],["2","2"],["3","3"],["4","4"]].map(([v,t])=>`<label><input type="radio" name="teams" id="f-teams-${v}" value="${v}"${v==="2"?" checked":""}>${t}</label>`).join("")}</div></div><div class="stack tight"><b>Questions</b><div class="radio" role="radiogroup" aria-label="Questions">${["5","10","15","20"].map(v=>`<label><input type="radio" name="n" id="f-n-${v}" value="${v}"${v==="10"?" checked":""}>${v}</label>`).join("")}</div></div>
    <label class="field"><span>From</span><select name="from" id="f-from" style="width:100%"><option value="taught">Every lesson this class has had</option>${KIT.stepOpts(s=>s.name,a.id)}</select><small>Lessons marked “needs review” come up more often.</small></label>`,
    save(f){dlg.close();const go=()=>quizStart(reviewList(+f.n,f.from),{teams:+f.teams,again:go});go()}}},
  qr(a){const l=a.id?lesson(a.id):null,u=stuLink(a.id);return{title:l?"Open “"+l.title+"” on a phone":"The student page",go:"Copy the link",body:`<p>${l?"Students point a phone camera at this.":"Videos, key points and practice questions for every lesson. Show this code on the projector, or post the link for your class."}</p>${qrSvg(u)}<p class="small" style="overflow-wrap:anywhere">${esc(u)}</p><p class="small soft">It doesn't show your classes or notes. The answer keys are on this same public site, so use your own questions for a grade that matters.</p>`,
    async save(){if(!await copy(u))return"Couldn't copy it. Select the link above and copy it by hand.";toast("Link copied")}}},
  choose(){const c=cls(),T=todayInfo(c.id),cur=day(c.id).done&&T.after?ver(T.after.id).id:T.l.id,lv=lvl(c),us=[...UNITS(lv).map(u=>[u,u]),...YEARS.filter(y=>y!==lv).flatMap(y=>stepsIn(y).map(s=>[s.name,"Year "+y+", "+s.name]))];return{title:day(c.id).done?"Pick a lesson":"Pick today's lesson",go:"Use this lesson",body:(day(c.id).done?`<div class="stack tight"><b>Today's class is finished. What's this for?</b><div class="radio one" role="radiogroup" aria-label="What's this for?">${[["next","My next class"],["did","Today. This is what we really did"]].map(([v,t],i)=>`<label><input type="radio" name="when" id="f-when-${v}" value="${v}"${i?"":" checked"}>${t}</label>`).join("")}</div></div>`:"")+`<label class="field"><span>Lesson</span><select name="les" id="f-les" style="width:100%">${us.map(([u,t])=>{const x=lessons().filter(l=>l.unit===u);return x.length?`<optgroup label="${esc(t)}">${x.map(l=>`<option value="${esc(l.id)}"${l.id===cur?" selected":""}>${esc(l.title)}</option>`).join("")}</optgroup>`:""}).join("")}</select></label>`,
    save(f){setFor(setLesson(c.id,f.les,f.when==="did"),"Lesson changed")}}},
  lesson(a){const o=a.id?lesson(a.id):null,mine=o&&o.mine,l=mine?{...o,bell:{},exit:{},...get(o.id)}:o||{title:"",goal:"",story:"",bring:[],bell:{q:"",a:""},safety:"",demo:[],task:"",watch:[],done:[],exit:{q:"",a:""},early:"",code:"",skill:""};
    return{title:o?(mine?"Edit lesson":"Your version of "+o.title):"Build a lesson from a job",wide:1,go:"Save lesson",
    body:(o?"":inp("job","What was the job?","",{area:1,rows:4,ph:"Customer's kitchen lights kept flickering. Turned out to be a loose neutral in a box behind the fridge.",hint:"Tell it the way you'd tell another electrician. Leave out student names."})+(S.sample?`<div class="row"><button type="button" class="btn go" data-a="draft">Draft the lesson for me</button><span class="small soft" id="draft-msg" role="status">Claude fills in the rest. You check and fix it.</span></div>`:""))
      +inp("title","Lesson name",l.title,{ph:"The flickering kitchen"})+inp("goal","By the end, students can…",l.goal)+inp("task","Student job, written to them",l.task,{area:1})+inp("demo","Demo steps, one per line",l.demo.join("\n"),{area:1,rows:5})+inp("safety","Safety talk",l.safety,{area:1})+inp("bring","Have ready, one per line",l.bring.join("\n"),{area:1})
      +`<details class="mini" id="f-more"><summary><span class="t">Add questions, words and extra help</span>${ic("chev","chev")}</summary><div class="stack" style="gap:18px;padding:6px 0 10px">`+inp("bellq","Bell question",l.bell.q)+inp("bella","Answer",l.bell.a)+inp("story","The story you'll tell",l.story,{area:1})+inp("watch","Mistakes to watch for, one per line",l.watch.join("\n"),{area:1})
      +inp("done","Sign off when, one per line",l.done.join("\n"),{area:1})+inp("exitq","Exit question",l.exit.q)+inp("exita","Answer",l.exit.a)+inp("words","Words to know, one per line",(l.words||[]).map(x=>x.w+(x.d?": "+x.d:"")).join("\n"),{area:1,ph:"Splice: two or more wires joined together"})+inp("know","Key points for their notebooks, one per line",(l.know||[]).join("\n"),{area:1})+inp("help","If someone's stuck",l.help||"")+inp("early","If someone's done early",l.early)+inp("up","For older or returning students",l.up||"")+inp("need","Minutes of work time it needs",l.need||45,{type:"number"})+inp("quiz","Quick check questions, one per line",(l.quiz||[]).map(q=>[q.q,q.r,...q.w].join(" | ")).join("\n"),{area:1,rows:4,ph:"What holds up a light? | The box | The wires | The drywall",hint:"Put the right answer first, then the wrong ones, with a | between them. The app shuffles them."+(o&&(!mine||o.base)?" Leave this blank to use the questions that came with the lesson.":"")})
      +`<label class="field"><span>Counts toward</span><select name="skill" id="f-skill" style="width:100%"><option value="">No skill</option>${ALLSK.map(k=>`<option value="${k.id}"${k.id===l.skill?" selected":""}>${esc(k.name)}</option>`).join("")}</select></label></div></details>`,
    extra:mine?`<button type="button" class="btn bare danger" data-a="delles" data-id="${esc(o.id)}">Delete lesson</button>`:"",
    save(f){if(!f.title.trim())return"Give the lesson a name.";if(!f.task.trim())return"Write the student job. It's the part they do themselves.";
      const quiz=lines(f.quiz).map(x=>x.split("|").map(z=>z.trim()).filter(Boolean)),bad=quiz.find(q=>q.length<3||q.length>5);if(bad){const m=$("#f-more");if(m)m.open=true;return`This quick check question needs a right answer and at least one wrong one, with a | between them: ${bad.join(" | ")}`}
      const id=mine?o.id:uid("m"),t=x=>String(x||"").trim();
      put(id,{t:"lesson",title:t(f.title),goal:t(f.goal),story:t(f.story),bring:lines(f.bring),bell:{q:t(f.bellq),a:t(f.bella)},safety:t(f.safety),demo:lines(f.demo),task:t(f.task),watch:lines(f.watch),done:lines(f.done),exit:{q:t(f.exitq),a:t(f.exita)},early:t(f.early),help:t(f.help),up:t(f.up),need:Math.min(1200,Math.max(5,Math.round(+f.need)||45)),words:lines(f.words).map(x=>{const i=x.indexOf(":");return i>0?{w:x.slice(0,i).trim(),d:x.slice(i+1).trim()}:{w:x,d:""}}),know:lines(f.know),quiz:quiz.map(([q,r,...w])=>({q,r,w})),base:o?(mine?o.base||"":o.id):"",vid:l.vid||"",code:l.code||"",skill:f.skill||""});
      V.tab="lessons";V.les=id;hash();toast("Lesson saved")}}},
  settings(){const c=S.ready&&!isEx()?classes():[],old=real("class").filter(x=>x.archived);return{title:"Setup",go:"Save",body:inp("teacher","Your name, as families know you",prefs().teacher||"",{ph:"Mr. or Ms. Rivera"})+inp("school","Your school",prefs().school||"",{ph:"For certificates and weekly plans"})
    +`<div class="stack tight"><h3>Classes</h3>${c.map(x=>`<div class="row between" style="flex-wrap:nowrap"><span>${esc(x.name)} <span class="soft small">${timed(x)?esc(clock(+pd(today())+hm(x.start)*6e4)+" to "+clock(+pd(today())+hm(x.end)*6e4)):"no times yet"}</span></span><button type="button" class="btn" data-a="class" data-id="${esc(x.id)}">Edit</button></div>`).join("")}<div><button type="button" class="btn" data-a="class">Add a class</button></div></div>${old.length?`<div class="stack tight"><h3>Past classes</h3>${old.map(x=>`<div class="row between"><span>${esc(x.name)} <span class="soft small">${esc(x.year||"")}</span></span><span class="row"><button type="button" class="btn" data-a="unarchive" data-id="${esc(x.id)}">Bring back</button><button type="button" class="btn bare danger" data-a="delcls" data-id="${esc(x.id)}">Delete</button></span></div>`).join("")}</div>`:""}
    <div class="stack tight"><h3>Backup</h3><p>${S.mode==="local"?"Your classes are saved only on this device. Save a backup every week or two.":"Your classes are saved to your Claude account."}</p>
    <div class="row"><button type="button" class="btn" data-a="backup">Save a backup</button><label class="btn" style="cursor:pointer">Restore a backup<input type="file" id="restore-file" accept=".json,application/json" data-c="restore" style="position:absolute;opacity:0;width:1px;height:1px;min-height:0"></label></div>
    <details class="mini"><summary><span class="t">How your information is kept</span>${ic("chev","chev")}</summary><div class="stack tight" style="padding-bottom:8px"><p class="small">${S.mode==="cloud"?"Saved to your Claude account, so it follows you between phone and computer. Other people who open this link, including whoever shared it, don't see your classes or notes.":S.mode==="local"?"Saved only in this browser, on this device. Your classes and notes aren't sent anywhere. Clearing the browser's data erases it, so save a backup every week or two. To move to another device, restore the backup there."+(standalone()?" On an iPhone or iPad, tap Share, then Add to Home Screen, and always open it from there. Safari can erase a site's saved data after a week without a visit.":""):"Still connecting."}</p><p class="small">Check your school's rules on student records before adding full names.</p></div></details></div>
    <div class="row between" style="flex-wrap:nowrap"><label class="check"><input type="checkbox" name="scenes" id="f-scenes"${scenesOff()?"":" checked"}><span>Play the short opening and lamp scenes</span></label><button type="button" class="btn bare" data-a="playshow" style="white-space:nowrap">Play now</button></div>`,
    save(f){put("prefs",{...prefs(),teacher:f.teacher.trim(),school:f.school.trim()});KIT.set("roughin.show",{...KIT.get("roughin.show",{}),off:!f.scenes});toast("Saved")}}},
  restore(){const n=(a,t)=>a.filter(d=>d.t===t&&!d.archived).length,s=a=>plural(n(a,"class"),"class").replace(/classs$/,"classes")+" and "+plural(n(a,"stu"),"student"),t=BK.saved?new Date(BK.saved):null;
    return{title:"Restore this backup?",go:"Restore it",body:`<p>The backup${t&&!isNaN(t)?" from "+t.toLocaleDateString("en-US",{month:"long",day:"numeric"}):""} has ${s(BK.a.map(x=>x[1]))}. This device has ${s([...S.docs.values()])}.</p><div class="radio one" role="radiogroup" aria-label="How to restore"><label><input type="radio" name="how" id="f-how-swap" value="swap" checked>Replace what's on this device</label><label><input type="radio" name="how" id="f-how-add" value="add">Add to it, and use the backup where both have the same thing</label></div>`,
    save(f){restore(f.how==="swap")}}},
  checkout(){const c=cls(),ss=studs(c.id),d=day(c.id),had=[...new Set([...all("out").map(o=>o.item),"Meter","Fish tape","Hand bender","Drill","Hole saw kit","Impact driver","Level","Cable stripper","Non-contact tester","Ladder"])];return{title:"Sign out a tool",go:"Sign it out",body:`<label class="field"><span>Who has it</span><select name="stu" id="f-stu" style="width:100%">${ss.filter(s=>!d.absent.includes(s.id)).map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}</select></label><label class="field"><span>Tool</span><input type="text" name="item" id="f-item" list="toolnames" placeholder="Meter 4" autocomplete="off"><datalist id="toolnames">${had.map(x=>`<option value="${esc(x)}">`).join("")}</datalist><small>If your tools are numbered, add the number.</small></label>`,
    save(f){if(!f.item.trim())return"Say which tool.";if(!f.stu)return"Nobody is marked here today.";put(uid("o"),{t:"out",cls:c.id,stu:f.stu,item:f.item.trim(),date:today(),at:Date.now()});toast(f.item.trim()+" is signed out to "+first(get(f.stu).name))}}},
  newones(){const c=cls().id,a=newOnes(c);return{title:plural(a.length,"new lesson"),wide:1,go:"Update my plan",body:`<p>The checked ones go into your plan, each in its own step. The main ones are checked already. You can add the rest later from the Year page.</p>${STEPS.map(s=>{const b=a.filter(l=>l.unit===s.name);return b.length?`<div><h3>${stepNo(s.name)}. ${esc(s.name)}</h3>${b.map(l=>`<label class="check"><input type="checkbox" name="n_${l.id}" id="f-n_${l.id}"${l.core?" checked":""}><span><b>${esc(l.title)}</b>${l.core?` <span class="tag">Main lesson</span>`:""}<br><span class="small soft">${esc(l.goal)}</span></span></label>`).join("")}</div>`:""}).join("")}`,
    save(f){const y=get("year_"+c)||{t:"year",cls:c},out=a.filter(l=>!f["n_"+l.id]).map(l=>l.id),n=a.length-out.length;put("year_"+c,{...yr(c),t:"year",cls:c,v:BATCH,skip:[...new Set([...yr(c).skip,...out])]});toast(n?plural(n,"lesson")+" added to your plan":"Your plan stays as it was",()=>put("year_"+c,y))}}},
  dates(){const c=cls(),y=yr(c.id);return{title:"Dates for "+c.name,go:"Save dates",body:`<div class="two">${inp("back","Next class",y.back||guessBack(),{type:"date"})}${inp("end","Last day of school",y.end,{type:"date"})}</div><div class="stack tight"><b>Days this class meets</b><div class="radio">${[1,2,3,4,5].map(i=>`<label><input type="checkbox" name="m${i}" id="f-m${i}"${y.meets.includes(i)?" checked":""}>${DOW[i]}</label>`).join("")}</div><label class="check"><input type="checkbox" name="alt" id="f-alt"${y.alt?" checked":""}><span>We alternate days (A/B), so I see this class every other school day.</span></label></div>`,
    save(f){const m=[1,2,3,4,5].filter(i=>f["m"+i]);if(!m.length)return"Pick at least one day the class meets.";if(!f.end)return"Add the last day of school. A close guess is fine.";if(f.end<(f.back||today()))return"The last day has to come after the next class.";
      if(f.end>ago(-450))return"That last day is more than a year away. Check the year.";setYr(c.id,{back:f.back,end:f.end,meets:m,alt:f.alt});replan(c.id,today(),today());toast("Dates saved")}}},
  addoff(){const c=cls();return{title:"Add days off",go:"Add",body:inp("name","What is it?","",{ph:"Spring break, state testing, teacher workday"})+`<div class="two">${inp("from","First day off","",{type:"date"})}${inp("to","Last day off","",{type:"date",hint:"Leave blank for one day."})}</div>`,
    save(f){if(!f.from)return"Pick the first day off.";const to=f.to||f.from;if(to<f.from)return"The last day off has to come after the first.";setYr(c.id,{off:[...yr(c.id).off,{name:f.name.trim()||"Day off",from:f.from,to}].sort((a,b)=>a.from.localeCompare(b.from))});replan(c.id,f.from,to);toast("Added. The plan moved around it.")}}},
  addpast(){const c=cls();return{title:"Something else you taught",go:"Add",body:inp("title","What was it?","",{ph:"Reading a tape measure, blueprint basics, soldering"})+`<div class="radio" role="radiogroup" aria-label="How did it go?">${[["done","Taught"],["shaky","Needs review"]].map(([v,t],i)=>`<label><input type="radio" name="s" id="f-s-${v}" value="${v}"${i?"":" checked"}>${t}</label>`).join("")}</div>`,
    save(f){if(!f.title.trim())return"Say what you taught.";const y=yr(c.id),id=uid("x");setYr(c.id,{extra:[...y.extra,{id,title:f.title.trim(),past:true}],st:{...y.st,[id]:{s:f.s||"done",at:Date.now()}}});toast("Added")}}},
  item(a){const c=cls(),it=planItems(c.id),i=it.findIndex(x=>x.id===a.id),x=it[i];return{title:x.title,go:"Save",body:inp("n",x.going?"Days left to finish it":"Days to spend on it",x.n,{type:"number"})+posSel(it.filter(z=>z.id!==x.id),i)+(x.lesson?`<div><button type="button" class="btn bare" style="padding-left:0" data-a="openles" data-id="${esc(ver(x.id).id)}">Open the lesson</button></div>`:""),
    extra:`<button type="button" class="btn" data-a="finish" data-id="${esc(x.id)}">Mark as taught</button><button type="button" class="btn bare" data-a="skip" data-id="${esc(x.id)}">Leave it out</button>`,
    save(f){const n=Math.round(+f.n);if(!(n>=1&&n<=60))return"Days has to be between 1 and 60.";const y=yr(c.id),p=+f.pos,h=hist(c.id),o={};
      if(n!==x.n)o.days={...y.days,[x.id]:n+(x.going?h[h.length-1].n:0)};if(p!==i){const ids=it.map(z=>z.id).filter(z=>z!==x.id);ids.splice(p,0,x.id);o.order=ids}
      if(Object.keys(o).length)setYr(c.id,o);toast("Plan updated")}}},
  additem(){const c=cls(),y=yr(c.id),it=planItems(c.id),has=new Set(it.map(x=>x.id)),a=lessons().filter(l=>!has.has(l.id)&&l.id!=="l-sub"&&!(l.mine&&baseId(l.id)!==l.id)),back=y.extra.filter(e=>!has.has(e.id)&&y.skip.includes(e.id)),lv=lvl(c),opt=l=>`<option value="${esc(l.id)}">${esc(l.title)}${state(c.id,l.id)==="done"?" (taught, do it again)":""}</option>`,far=l=>yrOf(l.unit)&&yrOf(l.unit)!==lv;
    return{title:"Add to the plan",go:"Add",body:`<label class="field"><span>What do you want to add?</span><select name="what" id="f-what" style="width:100%"><option value="x">Something else</option>${[...a.filter(l=>!far(l)),...back].map(opt).join("")}${YEARS.filter(y=>y!==lv).map(y=>`<optgroup label="From Year ${y}">${a.filter(l=>yrOf(l.unit)===y).map(opt).join("")}</optgroup>`).join("")}</select></label>`+`<div class="ifx">${inp("title","What is it?","",{ph:"SkillsUSA prep, field trip, guest speaker"})}</div>`+inp("n","Days",1,{type:"number",hint:"For a lesson, 1 lets the app work it out."})+posSel(it,it.length),
    save(f){const n=Math.round(+f.n);if(!(n>=1&&n<=60))return"Days has to be between 1 and 60.";let id=f.what;const o={};
      if(id==="x"){if(!f.title.trim())return"Give it a name, or pick a lesson from the list.";id=uid("x");o.extra=[...y.extra,{id,title:f.title.trim()}];o.days={...y.days,[id]:n}}
      else{o.skip=y.skip.filter(z=>z!==id);if(n>1)o.days={...y.days,[id]:n};if(state(c.id,id)==="done")o.st={...y.st,[id]:{s:"shaky",at:Date.now()}}}
      const ids=it.map(z=>z.id);ids.splice(+f.pos,0,id);o.order=ids;setYr(c.id,o);toast("Added to the plan")}}},
  catchup(a){const c=cls(),safe=k=>SAFETY.includes(k),sk=a.sk?ALLSK.filter(k=>k.id===a.sk):[...SAFETY,...skOf(c).filter(k=>SEQ.some(l=>l.skill===k.id&&state(c.id,l.id)!=="no"))],A1=sk.filter(safe),A2=sk.filter(k=>!safe(k));
    const row=k=>`<label class="setrow"><span>${esc(k.name)}</span><select name="k_${k.id}" id="f-k_${k.id}"><option value="0">Leave as is</option>${safe(k)?"":`<option value="1">Everyone practicing</option>`}<option value="2">${safe(k)?"Done for everyone":"Everyone signed off"}</option></select></label>`;
    return{title:"Set everyone",go:"Apply to everyone",body:`<p>This only moves students up, never back. You can change any one student afterward.</p>${A1.length?`<div><h3>Safety</h3><p class="small soft">Only mark what you have on file or watched them do.</p>${A1.map(row).join("")}</div>`:""}${A2.length?`<div><h3>Shop skills</h3>${A2.map(row).join("")}</div>`:a.sk?"":`<p class="small soft">Mark lessons as taught on the Year page and their skills show up here.</p>`}`,
    save(f){let moved=0,lock=0;const picks=sk.map(k=>[k,+f["k_"+k.id]]).filter(x=>x[1]),before=[];if(!picks.length)return"Pick something to change, or cancel.";
      studs(c.id).forEach(s=>{const o={...s.skills},shop=picks.filter(x=>!safe(x[0]));let ch=false;const up=(k,v)=>{if(((o[k.id]||{}).s||0)<v){o[k.id]={s:v,d:""};ch=true}};
        picks.filter(x=>safe(x[0])).forEach(x=>up(x[0],x[1]));if(shop.length){if(missing({skills:o}).length)lock++;else shop.filter(x=>(x[0].yr||1)<=slv(s)).forEach(x=>up(x[0],x[1]))}
        if(ch){before.push(s);put(s.id,{...s,skills:o});moved++}});
      toast(plural(moved,"student")+" updated."+(lock?" "+plural(lock,"student")+" still locked out, so their shop skills didn't change.":""),moved?()=>before.forEach(s=>put(s.id,s)):undefined)}}},
  newyear(){const cs=classes();let sure="";return{title:"Start a new school year",go:"Start the new year",body:`<p>Lessons you built and your “How did it go?” notes stay either way.</p>${cs.map(c=>`<label class="field"><span>${esc(c.name)}</span><select name="c_${esc(c.id)}" id="f-c_${esc(c.id)}" style="width:100%">${YEARS.includes(lvl(c)+1)?`<option value="up">Same students, move up to Year ${lvl(c)+1}</option>`:""}<option value="same">Same students, carry on where they stopped</option><option value="new"${YEARS.includes(lvl(c)+1)?"":" selected"}>New students, start Year ${lvl(c)} from lesson one</option><option value="no">Not teaching it again</option></select></label>`).join("")}<p class="small soft">${cs.some(c=>YEARS.includes(lvl(c)+1))?"Students who move up keep their skills and notes. ":""}The three safety items start over, so everyone does the safety test again.</p>
    <div class="stack tight"><b>Students who are leaving</b><div class="radio one" role="radiogroup" aria-label="Students who are leaving"><label><input type="radio" name="old" id="f-old-keep" value="keep" checked>Keep their records</label><label><input type="radio" name="old" id="f-old-del" value="del">Delete their records</label></div><small class="soft">Keep them if some students might come back. Setup can bring a class back later.</small></div>`,
    save(f){const how=c=>f["c_"+c.id]||"new",go=cs.filter(c=>how(c)!=="no"),out=cs.filter(c=>!["same","up"].includes(how(c))),n=out.reduce((a,c)=>a+studs(c.id).length,0);if(!go.length)return"Keep at least one class. You can rename it and add more in Setup.";
      const which=out.map(c=>c.id).join()+n;if(f.old==="del"&&n&&sure!==which){sure=which;return`This deletes ${plural(n,"student")} with all their notes and sign-offs, and it can't be undone. Press the button again to go ahead.`}
      const at=Date.now();let firstId="";
      const again=(c,o)=>studs(c.id).forEach(s=>{const sk={...s.skills},was={};SAFETY.forEach(k=>{if(sk[k.id]){was[k.id]=sk[k.id];delete sk[k.id]}});put(s.id,{...s,...o(s),skills:sk,before:[...(s.before||[]),{level:slv(s),safety:was}]},true)});
      go.forEach(c=>{if(how(c)==="up"){firstId=firstId||c.id;const y=yr(c.id),n=lvl(c)+1,st={...y.st};seqOf(c).forEach(l=>{const x=state(c.id,l.id);if(x!=="no")st[l.id]={s:x==="shaky"?"shaky":"done",at}});
          put(c.id,{...c,level:n,from:today()},true);put("year_"+c.id,{t:"year",cls:c.id,v:BATCH,mid:false,st,extra:y.extra.filter(e=>e.past),meets:y.meets,alt:y.alt},true);
          again(c,s=>s.level?{level:YEARS.includes(s.level+1)?s.level+1:s.level}:{});return}
        if(how(c)==="same"){firstId=firstId||c.id;put(c.id,{...c,from:today()},true);const y=yr(c.id);put("year_"+c.id,{t:"year",cls:c.id,mid:true,st:{...y.st,"l-back":{s:"no",at},"l-check":{s:"no",at}},extra:y.extra.filter(e=>e.past||state(c.id,e.id)==="no"),meets:y.meets,alt:y.alt,pace:y.pace,...(y.v?{v:y.v}:{})},true);again(c,()=>({}));return}
        const id=uid("c");firstId=firstId||id;put(id,{t:"class",name:c.name,start:c.start,end:c.end,level:lvl(c)},true);put("year_"+id,{t:"year",cls:id,mid:false,v:BATCH},true)});
      out.forEach(c=>{if(f.old==="del")wipe(c.id);else put(c.id,{...c,archived:true,year:schoolYear(lastDay(c.id))},true)});
      const same=how(go[0])!=="new";R=null;saveRun();V.yr=0;V.cls=firstId;V.stu="";V.tab=same?"year":"students";saveView();hash();top0();toast(same?"New year started. Set your new dates.":"New year started. Add your new students.")}}}
};
const posSel=(it,i)=>`<label class="field"><span>Where it goes</span><select name="pos" id="f-pos" style="width:100%"><option value="0"${i===0?" selected":""}>First</option>${it.map((z,j)=>`<option value="${j+1}"${j+1===i?" selected":""}>After ${esc(z.title)}</option>`).join("")}</select></label>`;
const lastDay=c=>all("day").filter(d=>d.cls===c&&d.lesson).map(d=>d.date).sort().pop()||yr(c).end;
const schoolYear=s=>{const d=s?pd(s):new Date(),y=d.getMonth()>6?d.getFullYear():d.getFullYear()-1;return y+"–"+p2((y+1)%100)};
let BK=null; // the backup file that was just picked
function restore(swapAll){
  const was=new Map(S.docs),drop=k=>{S.docs.delete(k);persist(k,null)},n=BK.a.filter(([,d])=>d.t==="stu").length,ids=new Set(BK.a.map(x=>x[0]));
  if(swapAll)[...was.keys()].filter(k=>!ids.has(k)).forEach(drop);BK.a.forEach(([k,d])=>put(k,d,true));settle();BK=null;HC={};R=null;saveRun();
  toast(`Backup restored, with ${plural(n,"student")}`,was.size?()=>{[...S.docs.keys()].filter(k=>!was.has(k)).forEach(drop);was.forEach((d,k)=>put(k,d,true))}:undefined,1)}
const real=t=>[...S.docs].filter(([,d])=>d.t===t).map(([id,d])=>({id,...d}));
function wipe(c){ // removes a class and its students, but keeps the teacher's notes on lessons
  const ids=new Set(real("stu").filter(s=>s.cls===c).map(s=>s.id));
  real("note").filter(n=>ids.has(n.stu)).forEach(n=>del(n.id));real("out").filter(o=>o.cls===c).forEach(o=>del(o.id));real("mark").filter(o=>o.cls===c).forEach(o=>del(o.id));ids.forEach(i=>del(i));
  real("day").filter(d=>d.cls===c).forEach(d=>d.good||d.change?put(d.id,{t:"day",cls:c,date:d.date,lesson:d.lesson,done:true,more:!!d.more,good:d.good||"",change:d.change||"",absent:[]},true):del(d.id));
  del("year_"+c);del(c)}
function openDlg(kind,args={},vals){
  const x=DLG[kind](args);D={kind,args,save:x.save};
  toastHome(document.body);dlg.className=x.wide?"wide":"";
  dlg.innerHTML=`<form novalidate><h2>${esc(x.title)}</h2>${x.body}<p class="lk" id="dlg-err" role="alert" hidden style="font-size:16px"></p><div class="dlg-foot">${x.extra||""}<span style="flex:1"></span><button type="button" class="btn" data-a="close">Cancel</button><button class="btn go">${esc(x.go)}</button></div></form>`;
  if(vals)for(const e of dlg.querySelector("form").elements)if(e.name&&e.name in vals){if(e.type==="checkbox")e.checked=!!vals[e.name];else if(e.type==="radio")e.checked=e.value===vals[e.name];else e.value=vals[e.name]}
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
function formVals(){const o={},f=dlg.querySelector("form");if(!f)return o;for(const e of f.elements)if(e.name){if(e.type==="checkbox")o[e.name]=e.checked;else if(e.type==="radio"){if(e.checked)o[e.name]=e.value}else o[e.name]=e.value}return o}
dlg.addEventListener("submit",async e=>{e.preventDefault();if(!D)return;const r=await D.save(formVals());if(r){const p=$("#dlg-err");p.textContent=r;p.hidden=false;p.scrollIntoView({block:"nearest"});return}dlg.close();render()});
const toastHome=el=>{const t=$("#toast");if(t.parentNode!==el)el.append(t)};
dlg.addEventListener("close",()=>{if(dlg.open)return;toastHome(document.body);D=null;dlg.innerHTML="";if(stale)render()});

let tt;function toast(msg,undo,slow){const t=$("#toast");toastHome(dlg.open?dlg:document.body);t.textContent=msg;if(undo){const b=document.createElement("button");b.textContent="Undo";b.onclick=()=>{undo();t.hidden=true;render()};t.append(b)}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,slow?12000:undo?5000:3000)}
async function copy(s){try{await navigator.clipboard.writeText(s);return true}catch{try{const a=document.createElement("textarea");a.value=s;(dlg.open?dlg:document.body).append(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch{return false}}}
function twice(el,label){if(el.dataset.sure)return true;el.dataset.sure="1";el.textContent=label;return false}
/* Moving between pages goes through here, so the browser's Back button works */
const spot=()=>({tab:V.tab,les:V.les,stu:V.stu,paper:V.paper});
const hash=()=>{try{history.replaceState(spot(),"","#"+V.tab)}catch{}};
function go(o){try{history.replaceState({...spot(),y:scrollY},"","#"+V.tab)}catch{}Object.assign(V,o);try{history.pushState(spot(),"","#"+V.tab)}catch{}}
const top0=()=>scrollTo(0,0);
function setLesson(c,id,fix){ // says whether it's for the next class. fix: today is finished, and this is what the class really did
  const d=day(c),at2=Date.now();if(d.done&&!fix){setDay(c,{then:id,at2});return true}
  const used=d.done||d.lesson&&!d.plan&&!d.only||d.absent.length||(d.late||[]).length,p={lesson:id,plan:!meetsOn(c,today()),only:true};
  setDay(c,{lesson:id,plan:false,only:false,...(used?{}:p),at2,...(d.was?{was:p}:{}),...(d.lesson===id?{}:{got:[]})});if(R&&R.cls===c){R=null;saveRun()}
  return!used&&p.plan}
const setFor=(next,t)=>toast(next?"Set for your next class":t);
function lessonText(l){const b=(t,x)=>x&&x.length?`${t}\n${Array.isArray(x)?x.map((y,i)=>(t==="DEMO"?(i+1)+". ":"- ")+y).join("\n"):x}\n\n`:"";
  return`${l.title.toUpperCase()}\n${l.goal}\n\n`+b("HAVE READY",l.bring)+b("BELL WORK",`${l.bell.q}\nAnswer: ${l.bell.a}`)+b("STORY",l.story)+b("SAFETY TALK",l.safety)+b("DEMO",l.demo)+b("STUDENT JOB",l.task)+b("WATCH FOR",l.watch)+b("SIGN OFF WHEN",l.done)+b("EXIT QUESTION",`${l.exit.q}\nAnswer: ${l.exit.a}`)+b("WORDS TO KNOW",(l.words||[]).map(x=>x.w+": "+x.d))+b("FOR THEIR NOTEBOOKS",l.know)+b("IF SOMEONE'S STUCK",l.help)+b("DONE EARLY",l.early)+b("FOR OLDER OR RETURNING STUDENTS",l.up)+b("CODE",l.code)}
const stuLink=id=>new URL("student.html"+(id?"#"+id:""),location.href).href;
function studentText(l){const b=(t,x)=>x&&x.length?`${t}\n${Array.isArray(x)?x.map(y=>"- "+y).join("\n"):x}\n\n`:"";
  return(`${l.title.toUpperCase()}\nBy the end you can: ${l.goal.charAt(0).toLowerCase()+l.goal.slice(1)}\n\n`+(online()&&SEQ.some(x=>x.id===baseId(l.id))?`${vidOf(l)?"WATCH FIRST, THEN PRACTICE":"PRACTICE QUESTIONS"}\n${stuLink(baseId(l.id))}\n\n`:"")+b("KEY POINTS",l.know)+b("WORDS TO KNOW",(l.words||[]).map(x=>x.w+(x.d?": "+x.d:"")))+b("YOUR JOB",l.task)+b("WHAT I'LL CHECK",l.done)).trim()}
const makeupText=(s,a)=>`Make-up work for ${first(s.name)}\n\n`+a.map((x,i)=>{const l=x.l;return`${i+1}. ${l.title.toUpperCase()}\nBy the end you can: ${low(l.goal)}\n`+(online()&&SEQ.some(y=>y.id===x.id)?`${vidOf(l)?"Watch and practice":"Practice"}: ${stuLink(x.id)}\n`:"")+((l.know||[]).length?`Copy these into your notebook:\n${l.know.map(k=>"- "+k).join("\n")}\n`:"")+(l.exit.q?`Answer this in writing: ${l.exit.q}\n`:"")+"See me to do the hands-on part."}).join("\n\n");
function pickName(){
  const c=cls(),d=day(c.id),here=studs(c.id).filter(s=>!d.absent.includes(s.id));if(!here.length){V.pick="Nobody's here";return}
  let done=d.picked||[],pool=here.filter(s=>!done.includes(s.id));if(!pool.length){done=[];pool=here}
  const s=pool[Math.floor(Math.random()*pool.length)];V.pick=s.name;setDay(c.id,{picked:[...done,s.id]})}

async function draft(){
  const v=formVals(),m=$("#draft-msg");if(!v.job||v.job.trim().length<15){m.textContent="Write a sentence or two about the job first.";return}
  m.textContent="Writing it. This takes a little while.";
  const c=S.ready?cls():null;
  const p=`Help a high school electrical teacher, who worked as an electrician for years, turn a real job into one lesson for beginners aged 14 to 18.

The job, in the teacher's words:
<job>${v.job.trim()}</job>

The class is ${c?mins(c):90} minutes long. Rules for the lesson:
- Students only work on de-energized circuits or mock-ups. Only the teacher energizes anything, after checking the work.
- If the real job is not safe for students, make a safe mock-up or a paper version that teaches the same thinking.
- Plain words, short sentences. Write the task directly to the students.
- Get the electrical facts right. Do not cite code section numbers.

Reply with only a JSON object with these keys: title, goal (completes "By the end, students can..."), bring (array), bellq, bella, story (one or two sentences reminding the teacher which part of the job to tell), safety (what to say), demo (array of 4 to 6 steps), task, watch (array of 3 common mistakes), done (array of 3 things to see before signing off), exitq, exita, quiz (array of 3 strings, each "question | right answer | wrong answer | wrong answer"), words (array of 3 strings, each "term: plain meaning"), know (array of 4 short facts for students to copy into a notebook), help (one way to help a student who is stuck), early (a job for whoever finishes first), up (a harder version for juniors, seniors or returning students), need (number: minutes of hands-on time for the student job).`;
  try{
    const r=await S.sample.json(p);if(!D||D.kind!=="lesson")return;
    for(const k of["title","goal","bring","bellq","bella","story","safety","demo","task","watch","done","exitq","exita","words","know","help","early","up","need","quiz"]){const e=$("#f-"+k);if(e&&r&&r[k]!=null)e.value=Array.isArray(r[k])?r[k].join("\n"):String(r[k])}
    const w=$("#f-more");if(w)w.open=true;m.textContent="Done. Read every line before you teach it, especially the electrical facts.";
  }catch(e){const n=$("#draft-msg");if(n)n.textContent=e&&e.code==="rate_limited"?"Claude is busy or you've hit your limit. Try again in a few minutes.":"Couldn't write it this time. You can fill in the boxes yourself, or try again."}
}

/* ================= ACTIONS ================= */
const A={
  cls(d){V.cls=d.id;V.stu="";V.yr=0;V.pick="";saveView()},
  settings(){openDlg("settings");return 0},checkout(){openDlg("checkout");return 0},newones(){openDlg("newones");return 0},
  playshow(){dlg.close();Show.open({sub:TAG});return 0},look(){go({tab:"today",les:"",stu:"",paper:null});top0()},
  yr(d){V.yr=+d.v},level(d){const c=cls(),was=[c,get("year_"+c.id)];setLevel(c.id,+d.v);toast(c.name+" is in Year "+d.v,()=>{put(c.id,was[0]);if(was[1])put("year_"+c.id,was[1])})},
  step(d){const u=STEPS[+d.id].name;V.open["u"+u]=true;render();const e=document.getElementById("step-"+stepNo(u));if(e)e.scrollIntoView({behavior:Show.still()?"auto":"smooth",block:"start"});return 0},
  words(){go({les:"words"});top0()},cards(){go({les:"cards"});top0()},calc(d){if(d.id)KIT.setCalc(d.id);go({tab:"lessons",les:"calc",stu:"",paper:null});top0()},bench(d){if(d.id)BENCH.pick(d.id);go({tab:"lessons",les:"bench",stu:"",paper:null});top0()},
  toolback(d){const o=get(d.id);del(d.id);toast(o.item+" is back",()=>put(o.id,o))},
  class(d){if(!d.id&&S.ready&&isEx()){if(dlg.open)dlg.close();openWiz();return 0}openDlg("class",{id:d.id||""});return 0},addstu(){openDlg("addstu");return 0},editstu(d){openDlg("editstu",{id:d.id});return 0},
  note(d){openDlg("note",{id:d.id});return 0},reflect(d){openDlg("reflect",{id:d.id});return 0},home(d){openDlg("home",{id:d.id});return 0},safety(d){openDlg("safety",{id:d.id});return 0},
  choose(){openDlg("choose");return 0},newles(){openDlg("lesson");return 0},editles(d){openDlg("lesson",{id:d.id});return 0},close(){dlg.close();return 0},draft(){draft();return 0},
  absent(d){const c=cls(),x=day(c.id),t=turnAt(x,d.id),none=!t.absent.length&&!t.late.length; // a stray tap that's been undone leaves the day as it was
    setDay(c.id,none&&x.was?{...t,...x.was,was:null}:{...t,lesson:x.lesson||todayInfo(c.id).l.id,plan:false,only:false,...(!x.was&&(x.only||!x.lesson)?{was:{lesson:x.lesson,plan:!!x.plan,only:!!x.only}}:{})})},
  pick(){pickName()},pickboard(){pickName();$("#bp").textContent=V.pick;return 0},
  size(d){V.crewSize=+d.n;saveView();if(day(cls().id).crews)A.crews()},
  crews(){const c=cls(),x=day(c.id),a=studs(c.id).filter(s=>!x.absent.includes(s.id)).map(s=>s.id);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    const g=[];while(a.length)g.push(a.splice(0,V.crewSize));if(g.length>1&&g[g.length-1].length===1)g[g.length-2].push(...g.pop());setDay(c.id,{crews:g})},
  quiz(d){unlock();quizStart(mix(askAll(lesson(d.id))));return 0},review(){unlock();const go=()=>quizStart(reviewList(5),{again:go});go();return 0},game(d){openDlg("game",{id:d.id||""});return 0},
  qnext(){quizNext();return 0},qstop(){quizStop();return 0},qagain(){const f=G&&G.again;if(f){const o=G.over;f();G.over=o}return 0},point(d){if(G){G.score[+d.i]=Math.max(0,G.score[+d.i]+ +d.n);drawBoard()}return 0},
  paper(d){const from=V.paper,y=scrollY;if(dlg.open)dlg.close();go({paper:{k:d.p,id:d.id||"",from,back:y}});top0()},
  unpaper(){const p=V.paper;go({paper:p&&p.from||null});render();scrollTo(0,p&&p.back||0);return 0},
  pset(d){V.paper={...V.paper,[d.n]:d.n==="what"?d.v:+d.v};hash()},pkey(){V.paper={...V.paper,key:!V.paper.key};hash()},print(){window.print();return 0},async saveprint(){await savePrint();return 0},
  async pcopy(){toast(await copyPaper()?"Copied. Paste it into a document.":"Couldn't copy it");return 0},
  signoff(d){V.skill=d.id;V.grid=false;go({tab:"sign-offs",les:"",stu:"",paper:null});top0()},
  caught(d){const s=get(d.id);put(s.id,{...s,made:{...s.made,[d.l]:today()}});toast("Marked as caught up",()=>put(s.id,s))},
  async makeup(d){const s=get(d.id);toast(await copy(makeupText(s,owing(s.cls).get(s.id)||[]))?"Copied. Send it the way your school allows.":"Couldn't copy it");return 0},
  qr(d){openDlg("qr",{id:d.id||""});return 0},
  start(d){unlock();const c=cls(),now=Date.now(),w=new Date(),m=w.getHours()*60+w.getMinutes(),t=mins(c),T=todayInfo(c.id),n=T.l.id===d.id?T.n:1;
    let endAt=now+t*6e4;if(m>=hm(c.start)-10&&m<=hm(c.end)-15){const e=new Date();e.setHours(Math.floor(hm(c.end)/60),hm(c.end)%60,0,0);endAt=+e}
    R={cls:c.id,date:today(),lesson:d.id,ph:plan(t,n),n,of:T.of,i:0,endAt};R.phFrom=now;R.phEnd=phaseEnd(R,0,now);saveRun();setDay(c.id,{lesson:d.id,plan:false,only:false,was:null})},
  next(){unlock();if(!R||Math.abs(Date.now()-R.phFrom)<600)return;boardVid=false; // a double tap moves on once
    if(R.i>=R.ph.length-1){const c=R.cls,l=R.lesson;R=null;saveRun();setDay(c,{done:true,at:Date.now()});closeBoard();render();if(cls().id===c)openDlg("reflect",{id:l});return 0}R.i++;R.phFrom=Date.now();R.phEnd=phaseEnd(R,R.i,Date.now());saveRun();titleCard()},
  more(){if(R){R.phEnd=Math.max(R.phEnd,Date.now())+12e4;saveRun()}},
  stop(){const o=R;R=null;saveRun();toast("Timer stopped",()=>{R=o;saveRun()})},
  board(){boardOn=true;goFull();titleCard()},closeboard(){closeBoard();return 0},
  openles(d){if(dlg.open)dlg.close();go({tab:"lessons",les:d.id,paper:null});const l=lesson(d.id);if(l){V.open["u"+shelf(l.unit)]=true;if(yrOf(l.unit))V.yr=yrOf(l.unit)}top0()},
  back(){const k=V.les;go({les:"",stu:""});render();const e=k&&document.querySelector(`[data-k="l${CSS.escape(k)}"]`);if(e&&e.offsetParent){e.scrollIntoView({block:"center"});e.focus({preventScroll:true})}else top0();return 0},
  fold(d,el){V.open[d.id]=!el.parentNode.open;return 0},videos(){go({les:"videos"});top0()},boardvid(){boardVid=!boardVid;drawBoard();const p=boardVid&&document.querySelector("#board .player");if(p)KIT.play(p);return 0},
  async copystu(d){toast(await copy(studentText(lesson(d.id)))?"Copied. Paste it wherever your class gets assignments.":"Couldn't copy it");return 0},
  teach(d){if(!S.ready)return 0;const n=setLesson(cls().id,d.id);go({tab:"today",les:""});top0();setFor(n,"Set for "+cls().name)},
  async copyles(d){toast(await copy(lessonText(lesson(d.id)))?"Lesson copied":"Couldn't copy it");return 0},
  grid(d){V.grid=!!d.v;saveView()},openstu(d){go({tab:"students",stu:d.id,les:""});top0()},
  cycle(d){const s=get(d.id),v=stateOf(s,d.sk);snap=d.id+d.sk;setTimeout(()=>{snap=""},50);if(v==="x"){openDlg("safety",{id:d.id});return 0}
    const safe=SAFETY.some(k=>k.id===d.sk),n=safe?(v==="2"?0:2):(+v+1)%3,sk={...s.skills};if(n)sk[d.sk]={s:n,d:today()};else delete sk[d.sk];
    put(s.id,{...s,skills:sk});toast(first(s.name)+": "+["not yet","practicing","signed off"][n],()=>put(s.id,s))},
  delnote(d){const n=get(d.id);del(d.id);toast("Note deleted",()=>put(n.id,n))},
  delstu(d,el){const s=get(d.id);if(!twice(el,"Tap again to remove "+first(s.name)+" and all notes"))return 0;all("note").filter(n=>n.stu===s.id).forEach(n=>del(n.id));all("out").filter(o=>o.stu===s.id).forEach(o=>del(o.id));del(s.id);V.stu="";dlg.close();toast("Student removed")},
  delcls(d,el){const n=real("stu").filter(s=>s.cls===d.id).length;if(!twice(el,`Tap again to delete the class and ${plural(n,"student")}`))return 0;
    wipe(d.id);V.cls="";V.stu="";R=null;saveRun();dlg.close();toast("Class deleted")},
  unarchive(d){const c=real("class").find(x=>x.id===d.id);put(c.id,{t:"class",name:c.name+(c.year?" ("+c.year+")":""),start:c.start,end:c.end,...(c.level?{level:c.level}:{}),...(c.from?{from:c.from}:{})},true);V.cls=c.id;V.stu="";V.yr=0;saveView();dlg.close();toast("Class is back")},
  goyear(){go({tab:"year"});top0()},
  mid(d){setYr(cls().id,{mid:!!d.v})},pace(d){setYr(cls().id,{pace:+d.v})},
  dates(){openDlg("dates");return 0},addoff(){openDlg("addoff");return 0},addpast(){openDlg("addpast");return 0},additem(){openDlg("additem");return 0},item(d){openDlg("item",{id:d.id});return 0},
  newyear(){if(isEx()){toast("Set up your own class first");return 0}openDlg("newyear");return 0},catchup(d){openDlg("catchup",{sk:d.sk||""});return 0},
  deloff(d){const c=cls().id,y=yr(c),o=y.off[+d.i];setYr(c,{off:y.off.filter((_,i)=>i!==+d.i)});if(o)replan(c,o.from,o.to);toast("Removed",()=>{setYr(c,{off:y.off});if(o)replan(c,o.from,o.to)})},
  mark(d){const c=cls().id,y=yr(c),n={no:"done",done:"shaky",shaky:"no"}[state(c,d.id)];setYr(c,{st:{...y.st,[d.id]:{s:n,at:Date.now()}}})},
  finish(d){const c=cls().id,y=yr(c),was=lampsOf(cls());setYr(c,{st:{...y.st,[d.id]:{s:"done",at:Date.now()}}});if(dlg.open)dlg.close();lightUp(cls(),was);toast("Marked as taught",()=>setYr(c,{st:y.st}))},
  skip(d){const c=cls().id,y=yr(c),p=chosen(c),w=p&&p.id===d.id?p.d:null;setYr(c,{skip:[...new Set([...y.skip,d.id])]});if(w)put(w.id,w.then?{...w,then:""}:{...w,lesson:""});dlg.close();toast("Left out of the plan",()=>{setYr(c,{skip:y.skip});if(w)put(w.id,w)})},
  fit(){const c=cls().id,y=yr(c),t=trim(c),n=t.gone.length,p=t.pace<y.pace;setYr(c,{skip:[...y.skip,...t.gone],pace:t.pace});toast([n&&"Left out "+plural(n,"extra"),p&&"Picked up the pace"].filter(Boolean).join(". ")+(t.over?". It still runs "+plural(t.over,"day")+" over.":"."),()=>setYr(c,{skip:y.skip,pace:y.pace}))},
  spread(){const c=cls().id,y=yr(c),ids=planItems(c).map(x=>x.id),rd=READY(c),fin=endOf(c).filter(l=>l.project).map(l=>l.id),r=ids.filter(i=>rd.includes(i)),last=ids.filter(i=>fin.includes(i)),o=[];
    ids.filter(i=>!r.includes(i)&&!last.includes(i)).forEach((id,i)=>{o.push(id);if(i>2&&i%2&&r.length)o.push(r.shift())});setYr(c,{order:[...o,...r,...last]});toast("Spread through the plan",()=>setYr(c,{order:y.order}))},
  resetplan(){const c=cls().id,y=yr(c);setYr(c,{order:null,skip:[],days:{}});toast("Plan is back to the app's order",()=>setYr(c,{order:y.order,skip:y.skip,days:y.days}))},
  delles(d,el){if(!twice(el,"Tap again to delete"))return 0;const b=baseId(d.id);if(b!==d.id)all("day").filter(x=>x.lesson===d.id||x.then===d.id).forEach(x=>put(x.id,{...x,lesson:x.lesson===d.id?b:x.lesson,...(x.then===d.id?{then:b}:{})}));del(d.id);V.les="";dlg.close();toast("Lesson deleted")},
  async backup(){
    const o={app:"rough-in",v:1,saved:new Date().toISOString(),docs:Object.fromEntries(S.docs)},t=JSON.stringify(o,null,1),name="rough-in-backup-"+today()+".json";
    if(!S.docs.size){toast("Nothing to back up yet");return 0}
    const ok=()=>{lsSet("roughin.backup",today());render()};
    if(S.downloads){try{await S.downloads.save({filename:name,data:t});ok();toast("Backup saved")}catch(e){toast(e&&e.code==="declined"?"Backup canceled":"Couldn't save the file")}return 0}
    if(standalone()){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);ok();toast("Backup saved to your downloads");return 0}
    toast(await copy(t)?"Backup copied. Paste it into a file or note.":"Couldn't make a backup here");return 0}
};
Object.assign(DLG,RECDLG,COURSEDLG,SHOPDLG,STDLG);Object.assign(A,RECA,COURSEA,SHOPA,STA,SETA); // the parts in records.js, course.js, shop.js, stations.js and setup.js
stLoad();
document.addEventListener("click",async e=>{const el=e.target.closest("[data-a]");if(!el)return;const f=A[el.dataset.a];if(!f)return;const r=f(el.dataset,el);if(r instanceof Promise)await r;else if(r!==0)render()});
document.addEventListener("change",async e=>{const el=e.target,c=el.dataset?el.dataset.c:"";
  if(c==="skill"){V.skill=el.value;render()}
  if(c==="got"){const k=cls().id,g=day(k).got||[],x=el.dataset.v;setDay(k,{got:el.checked?[...g,x]:g.filter(y=>y!==x)});const id=el.id;render();const e=document.getElementById(id);if(e)e.focus({preventScroll:true})}
  if(c==="upto"){const k=cls().id,y=yr(k),q=seqOf(k),i=q.findIndex(l=>l.id===el.value),st={...y.st},at=Date.now();q.forEach((l,j)=>{const x=state(k,l.id);if(j<i&&x==="no"&&!isNew(k,l))st[l.id]={s:"done",at};if(j>=i&&x==="done")st[l.id]={s:"no",at}});setYr(k,{st});toast(i?plural(q.slice(0,i).filter(l=>!isNew(k,l)).length,"lesson")+" marked as taught":"Starting from the first lesson",()=>setYr(k,{st:y.st}));render()}
  if(c==="what"){V.paper={...V.paper,what:el.value};hash();render();return}
  if(c==="restore"&&el.files[0]){try{const o=JSON.parse(await el.files[0].text());if(o.app!=="rough-in"||!o.docs)throw 0;const a=Object.entries(o.docs).filter(([k,d])=>/^[\w-]+$/.test(k)&&d&&typeof d.t==="string");if(!a.length)throw 0;BK={a,saved:o.saved};if(real("class").length||real("stu").length)openDlg("restore");else{restore(false);dlg.close();render()}}catch{const p=$("#dlg-err");p.textContent="That isn't a Rough-In backup file.";p.hidden=false}}});
document.addEventListener("input",e=>{if(e.target.id==="wfind"){V.wfind=e.target.value;$("#gloss").innerHTML=KIT.glossary(V.wfind,wordLink)}});
document.addEventListener("keydown",e=>{if(!boardOn||dlg.open)return;if(e.key==="Escape"){G?quizStop():stOn?stClose():closeBoard()}
  else if(boardVid&&["ArrowRight","PageDown","ArrowLeft","PageUp"].includes(e.key)){const p=document.querySelector("#board .player");if(p){e.preventDefault();KIT.hop(p,["ArrowRight","PageDown"].includes(e.key)?1:-1)}}
  else if(G&&["ArrowRight","PageDown"].includes(e.key)){e.preventDefault();quizNext()}else if(G&&["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();quizBack()}}); // the keys a slide clicker sends
function route(){const t=location.hash.slice(1);if(TABS.includes(t)&&t!==V.tab){V.tab=t;V.les="";V.stu="";V.paper=null}render()}
addEventListener("popstate",e=>{const s=e.state;if(!s||!s.tab)return;if(dlg.open)dlg.close();if(boardOn)closeBoard();Object.assign(V,{tab:s.tab,les:s.les||"",stu:s.stu||"",paper:s.paper||null});render();scrollTo(0,s.y||0)});
document.querySelector("header.top").addEventListener("click",e=>{const a=e.target.closest("nav.tabs a,a.brand");if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();V.yr=0;go({tab:a.getAttribute("href").slice(1),les:"",stu:"",paper:null});render();top0()});
addEventListener("hashchange",route);

/* ================= SCENES ================= */
const TAG="Electrical lessons, from zero to a first job";
const DONE={1:"They came in knowing nothing. Now they're ready for a first job.",2:"They can build a small commercial job as a crew.",3:"Three years ago they knew nothing. Now they're ready for the trade."};
function lightUp(c,was){ // the last first-job lesson in a step just got taught, so its lamp comes on
  HC={};const y=lvl(c),now=lampsOf(c),i=now.findIndex((v,j)=>v===2&&was[j]!==2);if(i<0||scenesOff())return;
  const all=now.every(v=>v===2);setTimeout(()=>Show.step({i,lit:was.map(v=>v===2),title:all?(YEARS.length>1?"Year "+y+" done":"All ten steps done"):"Step "+(i+1)+" done",text:all?DONE[y]:"They can now "+low(stepsIn(y)[i].can)}),350)}

/* ================= START ================= */
// Claude always shows the app inside a frame. Opened directly, there is no Claude to wait for.
const iOS=/iPhone|iPad/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function standalone(){return !window.claude&&window.self===window.top}
function start(d){
  if(d&&d.v)Object.assign(V,d.v);else if(R&&R.date===today())V.tab="today";
  route();
  if(d&&d.dlg)try{openDlg(d.dlg.kind,d.dlg.args,d.dlg.vals)}catch{}
  if(window.claude&&typeof window.claude.use==="function"){bootCloud();return}
  if(standalone()){bootLocal();return}
  let n=0;const w=setInterval(()=>{if(window.claude&&typeof window.claude.use==="function"){clearInterval(w);bootCloud()}else if(++n>30){clearInterval(w);bootLocal()}},100);
}
document.querySelectorAll("[data-ic]").forEach(e=>{e.outerHTML=ic(e.dataset.ic)});document.querySelectorAll("[data-mark]").forEach(e=>{e.outerHTML=KIT.mark});
if(standalone()&&location.protocol==="https:"&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{}); // so it opens without internet
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({v:{tab:V.tab,cls:V.cls,stu:V.stu,les:V.les,skill:V.skill,grid:V.grid,paper:V.paper},dlg:D?{kind:D.kind,args:D.args,vals:formVals()}:null}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data||{});
