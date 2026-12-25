/* The student page: lessons, videos, key points, practice questions, words, flashcards and calculators.
   What a student has practiced stays on their own device and has no name in it. */
"use strict";
const $=document.getElementById("app"),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),ic=KIT.ic,mmss=KIT.mmss,low=KIT.low;
const LIST=STEPS.flatMap(s=>LESSONS.filter(l=>l.unit===s.name)),byId=id=>LIST.find(l=>l.id===id);
const mix=a=>{const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
let P={seen:[],best:{},last:"",yr:0,exam:{},miss:[]};
const read=()=>{try{Object.assign(P,JSON.parse(localStorage.getItem("roughin.student")))}catch{}if(!Array.isArray(P.miss))P.miss=[]};read();
// read again right before a change, so two lessons open in two tabs don't undo each other
const save=f=>{read();f();try{localStorage.setItem("roughin.student",JSON.stringify(P))}catch{}};
const year=()=>YEARS.includes(P.yr)?P.yr:yrOf((byId(P.last)||LIST[0]).unit); // the year of the course on screen
const yearSeg=()=>YEARS.length<2?"":`<div class="seg yrs" role="group" aria-label="Year of the course">${YEARS.map(n=>`<button type="button" data-year="${n}" aria-pressed="${n===year()}">Year ${n}</button>`).join("")}</div>`;
const inStep=i=>LIST.filter(l=>l.unit===STEPS[i].name),qn=l=>(CHECKS[l.id]||[]).length;
// a lamp comes on when every lesson in the step that a first job expects has been practiced
const lit=i=>{const a=inStep(i);return a.some(l=>P.best[l.id])?a.every(l=>!l.core||!qn(l)||P.best[l.id])?2:1:0};
const qs=l=>(CHECKS[l.id]||[]).map(([q,r,a,b,why])=>({q,r,o:mix([r,a,b]),why,l}));
// questions they got wrong wait in P.miss until they get them right. A question that has since been reworded drops out
const qkey=x=>x.l.id+"|"+x.q,missed=()=>P.miss.map(k=>{const i=k.indexOf("|"),l=byId(k.slice(0,i));return l&&qs(l).find(x=>x.q===k.slice(i+1))}).filter(Boolean);
const missBox=()=>{const n=missed().length;return n?`<section class="card row between" style="margin-block:22px;gap:18px"><div style="flex:1 1 260px"><h2>${n} ${n===1?"question":"questions"} to go over</h2><p class="soft">The ones you got wrong. Get one right and it leaves this list.</p></div><a class="btn go" href="#missed">Go over ${n===1?"it":"them"}</a></section>`:""};
let Q=null; // the questions on the page now
const quiz=(a,again)=>{Q={a,left:a.length,right:0,again,missed:new Set()};return a.map((x,i)=>`<fieldset class="q" data-i="${i}"><legend>${i+1}. ${esc(x.q)}</legend>${x.o.map((c,j)=>`<button class="opt" data-o="${j}"><span>${esc(c)}</span><i></i></button>`).join("")}<p class="soft" role="status"></p></fieldset>`).join("")+`<div id="score" role="status"></div>`};
const back=(t="All lessons")=>`<div><a class="btn bare back" href="#">${ic("back")}${t}</a></div>`;
const wordLink=x=>`<a href="#${x.id}" title="Lesson: ${esc(byId(x.id).title)}">${esc(x.w)}</a>`;
const vid=l=>l.vid&&VIDEOS[l.vid]?l.vid:"";
function home(){
  document.title="Rough-In for students";
  const y=year(),L=LIST.filter(l=>yrOf(l.unit)===y),n=L.filter(l=>P.best[l.id]).length,lt=L.find(l=>l.id===P.last),open=(lt||L[0]).unit,any=LIST.filter(l=>P.best[l.id]).length,tile=(h,i,t)=>`<a class="tile" href="#${h}">${ic(i)}<b>${t}</b></a>`;
  const card=l=>{const v=vid(l),b=P.best[l.id];return`<li><a class="les" href="#${l.id}"><span class="pic">${v?`<img src="videos/${v}.jpg" alt="" loading="lazy"><i>${mmss(VIDEOS[v])}</i>`:ic(KIT.STEPIC[stepAt(l.unit)])}${b?ic("check","tick"):""}</span><span><b>${esc(l.title)}</b>${b?`<span class="g done">Best: ${b} of ${qn(l)}</span>`:""}</span></a></li>`};
  $.innerHTML=`<section class="stage warm"><div class="hero">${lt?`<p class="soft">Pick up where you left off</p><h1>${esc(lt.title)}</h1><p class="lead">${esc(lt.goal)}</p><div class="row"><a class="btn go big" href="#${lt.id}">Keep going</a>${any>1?`<a class="btn big" href="#mix">Practice what you've done</a>`:""}</div>`
    :`<h1>${esc(COURSE[y].t)}</h1><p class="lead">Watch a short video, learn the words, then check yourself.</p><div class="row"><a class="btn go big" href="#${L[0].id}">Start with lesson one</a></div>`}
    <p class="small soft">${n?`${n} of ${L.length} lessons practiced. `:""}Finish a step and its lamp comes on.</p></div>
    <div class="yearhead">${yearSeg()}<p><b>${esc(COURSE[y].t)}</b> <span>${esc(COURSE[y].d)}</span></p></div>
    ${KIT.lamps(stepsIn(y).map(s=>{const i=stepAt(s.name);return{n:s.name,lit:lit(i),now:s.name===open,at:`href="#step-${i+1}"`,tip:["Not started.","Partway through.","Done."][lit(i)]}}),"a")}</section>
  <div class="tiles">${tile("videos","film","Videos")}${tile("bench","bolt","Wiring bench")}${tile("words","words","Word list")}${tile("cards","cards","Flashcards")}${tile("calc","calc","Calculators")}</div>
  ${missBox()}
  ${stepsIn(y).map((s,k)=>{const i=stepAt(s.name),a=inStep(i),d=a.filter(l=>P.best[l.id]).length;
    return`<details class="step" id="step-${i+1}"${s.name===open?" open":""}><summary><span class="stepno${d===a.length?" full":""}" style="--p:${Math.round(d/a.length*100)}">${k+1}</span><span><h2>${esc(s.name)}</h2><span class="small soft can">${esc(s.can)}</span></span><span class="count"><span class="c">${d?d+" of "+a.length:a.length+" lessons"}</span>${ic("chev","chev")}</span></summary><ul class="lessons">${a.map(card).join("")}</ul><div class="row stepmore"><a class="btn" href="#mix-${i+1}">Practice this whole step</a></div></details>`}).join("")}
  <section class="card row between" style="margin-top:22px;gap:18px"><div style="flex:1 1 260px"><h2>Year ${y} practice test</h2><p class="soft">${P.exam[y]?`Best so far: ${P.exam[y]} of 25. `:"25 questions from all ten steps. "}It shows what to go back over.</p></div><a class="btn" href="#exam-${y}">Take the test</a></section>`}
function one(l){
  const i=LIST.indexOf(l),b=LIST[i-1],n=LIST[i+1],v=vid(l),no=stepNo(l.unit),ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;document.title=l.title+" | Rough-In";save(()=>{P.last=l.id;P.yr=yrOf(l.unit)});
  const practice=(CHECKS[l.id]||[]).length?`<section class="stack" id="practice"><h2>Check yourself</h2>${quiz(qs(l),()=>{one(l);document.getElementById("practice").scrollIntoView()})}</section>`:"";
  $.innerHTML=`<div class="stack" style="margin-bottom:24px">${back()}<h1>${esc(l.title)}</h1><p class="lead">By the end you can: ${esc(low(l.goal))}</p><p class="soft">${YEARS.length>1?"Year "+yrOf(l.unit)+", step":"Step"} ${no}, ${esc(l.unit)}${P.best[l.id]?`. <b class="ok">Best: ${P.best[l.id]} of ${qn(l)}</b>`:""}</p></div>
  ${v?`<div style="margin-bottom:26px">${KIT.theater(v,l.title)}</div>`:""}
  <div class="detail first"><div class="stack" style="gap:22px">${BENCH.of(l.id)||KIT.calcOf(l.id)?`<div class="row">${BENCH.of(l.id)?`<a class="btn" href="#bench-${BENCH.of(l.id)}">${ic("bolt")}Wire it on screen</a>`:""}${KIT.calcOf(l.id)?`<a class="btn" href="#calc-${KIT.calcOf(l.id)}">${ic("calc")}Check your math</a>`:""}</div>`:""}${practice}
    <section class="card stack tight"><h2>In the shop</h2><p>${esc(l.task)}</p>${l.done&&l.done.length?`<p style="margin-top:6px"><b>What your teacher checks</b></p>${ul(l.done)}`:""}<p class="small soft" style="margin-top:8px">Only do electrical work with your teacher there. Never open anything at home.</p></section></div>
  <div class="side">${(l.know||[]).length?`<section class="card know"><h3>Key points</h3>${ul(l.know)}</section>`:""}${(l.words||[]).length?`<section class="card"><h3>Words to know</h3><dl class="words">${l.words.map(x=>`<div><dt>${esc(x.w)}</dt><dd>${esc(x.d||"")}</dd></div>`).join("")}</dl></section>`:""}</div></div>
  <nav class="pager" aria-label="Lessons">${b?`<a class="btn" href="#${b.id}">${ic("back")}${esc(b.title)}</a>`:"<span></span>"}${n?`<a class="btn" href="#${n.id}">${esc(n.title)}${ic("right")}</a>`:""}</nav>`;
  if(Q)Q.id=l.id;const e=$.querySelector("video");if(e)e.addEventListener("ended",()=>{save(()=>{if(!P.seen.includes(l.id))P.seen.push(l.id)})})}
function mixed(i){ // ten questions from one step, or from everything they've practiced
  const s=STEPS[i-1],a=LIST.filter(l=>s?l.unit===s.name:P.best[l.id]),t=s?"Step "+stepNo(s.name)+": "+s.name:"Everything you've done",pick=mix((a.length?a:LIST.slice(0,5)).flatMap(qs)).slice(0,10);document.title=t+" | Rough-In";
  $.innerHTML=`<div class="narrow"><div class="stack" style="margin-bottom:22px">${back()}<h1>${esc(t)}</h1><p>${pick.length} questions, different every time.</p></div><section class="stack">${quiz(pick,()=>mixed(i))}</section></div>`}
function goOver(){ // up to ten of the questions they got wrong, oldest first
  const pick=missed().slice(0,10);document.title="Go over what you missed | Rough-In";
  $.innerHTML=`<div class="narrow"><div class="stack" style="margin-bottom:22px">${back()}<h1>Go over what you missed</h1><p>${pick.length?"Get one right and it leaves the list.":"Nothing here right now. When you get a question wrong, it waits here for another try."}</p></div>${pick.length?`<section class="stack">${quiz(mix(pick),goOver)}</section>`:""}</div>`;if(pick.length)Q.over=true}
function exam(y){ // 25 questions shared out over all ten steps, main lessons first
  const by=stepsIn(y).map(s=>{const a=LIST.filter(l=>l.unit===s.name&&qn(l));return[...mix(a.filter(l=>l.core)),...mix(a.filter(l=>!l.core))].map(l=>mix(qs(l))[0])}),pick=[],t="Year "+y+" practice test";document.title=t+" | Rough-In";save(()=>{P.yr=y});
  for(let i=0;pick.length<25&&by.some(a=>a[i]);i++)by.forEach(a=>{if(a[i]&&pick.length<25)pick.push(a[i])});
  $.innerHTML=`<div class="narrow"><div class="stack" style="margin-bottom:22px">${back()}<h1>${t}</h1><p>${pick.length} questions from all ten steps, different every time. At the end it shows what to go back over.</p>${P.exam[y]?`<p class="ok"><b>Best: ${P.exam[y]} of ${pick.length}</b></p>`:""}</div><section class="stack">${quiz(pick,()=>exam(y))}</section></div>`;Q.exam=y}
// the step the word list and flashcards open on: the last lesson's, or the first step of the year on screen
const nowStep=()=>{const l=byId(P.last),y=year();return stepAt(l&&yrOf(l.unit)===y?l.unit:stepsIn(y)[0].name)};
const PAGES={
  words(){document.title="Word list | Rough-In";$.innerHTML=`<div class="stack" style="margin-bottom:22px">${back()}<h1>Word list</h1><p class="lead">Tap a word to open its lesson.</p><div><a class="btn go" href="#cards">${ic("cards")}Flashcards</a></div></div>${KIT.wordlist("",wordLink,nowStep())}`},
  cards(){document.title="Flashcards | Rough-In";$.innerHTML=`<div class="stack" style="margin-bottom:22px">${back()}<h1>Flashcards</h1><p>Say the meaning out loud, then turn the card over.</p></div>${KIT.cards(nowStep())}`},
  bench(){document.title="Wiring bench | Rough-In";$.innerHTML=`<div class="benchtop">${back()}<h1>Wiring bench</h1><p>Tap a wire, then tap where it goes. Then turn on the power. You can't break anything here.</p></div>${BENCH.html(year())}`},
  calc(){document.title="Calculators | Rough-In";$.innerHTML=`<div class="stack" style="margin-bottom:24px">${back()}<h1>Calculators</h1><p>Do the math yourself first. Then check your steps against these.</p></div>${KIT.calc(year())}`},
  videos(){document.title="Videos | Rough-In";$.innerHTML=`<div class="stack" style="margin-bottom:22px">${back()}<h1>Videos</h1><p class="lead">Under a minute each, with no sound.</p>${yearSeg()}</div>${stepsIn(year()).map((s,k)=>{const a=inStep(stepAt(s.name)).filter(vid),lt=byId(P.last);return a.length?`<details class="step"${lt&&yrOf(lt.unit)===year()?s.name===lt.unit?" open":"":k?"":" open"}><summary><span class="stepno">${k+1}</span><h2>${esc(s.name)}</h2><span class="count"><span class="c">${a.length} videos</span>${ic("chev","chev")}</span></summary><div class="vids">${a.map(l=>`<figure class="vid">${KIT.player(l.vid,l.title)}<figcaption><a href="#${l.id}" aria-label="Open the lesson: ${esc(l.title)}">${esc(l.title)}</a><span>${mmss(VIDEOS[l.vid])}</span></figcaption></figure>`).join("")}</div></details>`:""}).join("")}`}};
$.addEventListener("click",e=>{
  const y=e.target.closest("[data-year]");if(y){save(()=>{P.yr=+y.dataset.year});const w=location.hash==="#videos";w?PAGES.videos():home();Show.walls();const b=$.querySelector(`[data-year="${P.yr}"]`);if(b)b.focus({preventScroll:true});return}
  const b=e.target.closest(".opt"),again=e.target.closest("[data-again]");if(again){const g=Q.again;scrollTo(0,0);g();$.focus({preventScroll:true});return}
  if(!b||b.disabled)return;const f=b.closest(".q"),x=Q.a[+f.dataset.i],ok=x.o[+b.dataset.o]===x.r;
  f.querySelectorAll(".opt").forEach((o,j)=>{o.disabled=true;if(x.o[j]===x.r){o.classList.add("right");o.lastChild.textContent="Right"}});if(!ok){b.classList.add("wrong");b.lastChild.textContent="Not this one"}
  f.querySelector("p").textContent=x.why;Q.left--;if(ok)Q.right++;else if(x.l)Q.missed.add(x.l);
  if(x.l)save(()=>{const k=qkey(x),a=P.miss.filter(y=>y!==k);P.miss=ok?a:[...a,k].slice(-60)});
  if(!Q.left){const n=Q.a.length,all=Q.right===n,l=Q.id&&byId(Q.id),ys=l?stepsIn(yrOf(l.unit)).map(s=>stepAt(s.name)):[],i=l?stepNo(l.unit)-1:-1,was=ys.map(j=>lit(j)===2);
    if(l)save(()=>{P.best[l.id]=Math.max(1,Q.right,P.best[l.id]||0)});
    if(Q.exam)save(()=>{P.exam[Q.exam]=Math.max(P.exam[Q.exam]||0,Q.right)});
    const redo=l?[]:[...Q.missed].slice(0,8),more=Q.over?missed().length:0;
    document.getElementById("score").innerHTML=`<div class="stage warm" style="margin:0"><div class="stack"><p class="dsp" style="font-size:44px;font-weight:720;line-height:1">${Q.right} of ${n}</p><p>${Q.over?more?"The ones you got right are off the list. The rest are still waiting.":"That's all of them. Nothing left to go over.":all?"All right on the first try. If your teacher asked for this, show them this screen.":Q.right>=n*.7?"Close. Read the ones you missed, then try again.":"Go back over the key points, then try again."}</p>${redo.length?`<div><p style="margin-bottom:8px"><b>Go back over</b></p><div class="chips">${redo.map(x=>`<a class="chip" href="#${x.id}">${esc(x.title)}</a>`).join("")}</div></div>`:""}<div class="row">${Q.over?more?`<button class="btn go" data-again>Go over ${more===1?"the last one":more+" more"}</button>`:`<a class="btn go" href="#">All lessons</a>`:`<button class="btn go" data-again>Try again</button>`}</div></div></div>`;Show.walls();
    if(i>=0&&!was[i]&&lit(ys[i])===2){const every=ys.every(j=>lit(j)===2);setTimeout(()=>Show.step({i,lit:was,title:every?"All ten lamps on":"Step "+(i+1)+" practiced",text:every?"You've practiced every step in Year "+yrOf(l.unit)+". Now go show your teacher.":"Next, show your teacher you can "+low(STEPS[ys[i]].can)}),900)}}});
document.addEventListener("input",e=>{if(e.target.id==="wfind")document.getElementById("gloss").innerHTML=KIT.glossary(e.target.value,wordLink)});
function go(first){
  const h=decodeURIComponent(location.hash.slice(1)),m=/^mix(?:-(\d+))?$/.exec(h),s=/^step-(\d+)$/.exec(h),yq=/^year-(\d)$/.exec(h),ex=/^exam-(\d)$/.exec(h),w=/^bench-(\w+)$/.exec(h),cq=/^calc-(\w+)$/.exec(h),l=LIST.find(x=>x.id===h||(h&&x.vid===h));Q=null;
  $.classList.remove("enter");void $.offsetWidth;$.classList.add("enter");
  if(w)BENCH.pick(w[1]);if(cq)KIT.setCalc(cq[1]);if(s&&STEPS[s[1]-1])save(()=>{P.yr=STEPS[s[1]-1].yr});if(yq&&YEARS.includes(+yq[1]))save(()=>{P.yr=+yq[1]});
  m?mixed(+m[1]||0):h==="missed"?goOver():ex&&YEARS.includes(+ex[1])?exam(+ex[1]):w?PAGES.bench():cq?PAGES.calc():l?one(l):Object.hasOwn(PAGES,h)?PAGES[h]():home();Show.walls();
  if(s){const e=document.getElementById(h);if(e){e.open=true;e.scrollIntoView()}}else if(first!==true){scrollTo(0,0);$.focus({preventScroll:true})}}
document.querySelectorAll("[data-mark]").forEach(e=>{e.outerHTML=KIT.mark});
if(location.protocol==="https:"&&window.self===window.top&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
addEventListener("hashchange",()=>go());go(true);
