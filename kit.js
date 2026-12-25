/* Parts the planner and the student page share: icons, the ten lamps, the video player,
   the word list, flashcards and calculators. Everything hangs off KIT.
   Buttons inside these parts carry data-p (player) or data-f (cards and calculators). */
/* ---- the three years: which steps are in each, and a step's number within its own year ---- */
const YEARS=[1,2,3].filter(y=>STEPS.some(s=>s.yr===y)),stepsIn=y=>STEPS.filter(s=>s.yr===y);
const stepAt=u=>STEPS.findIndex(s=>s.name===u),yrOf=u=>(STEPS[stepAt(u)]||{}).yr||0,stepNo=u=>stepsIn(yrOf(u)).findIndex(s=>s.name===u)+1;
const KIT=(()=>{
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mmss=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),low=s=>/^[A-Z][A-Z0-9]/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1);
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

/* ---------------- icons ---------------- */
const I={
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  panel:'<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M12 6v12M7.8 7.5h1.6M7.8 12h1.6M7.8 16.5h1.6M14.6 7.5h1.6M14.6 12h1.6M14.6 16.5h1.6"/>',
  people:'<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c.4-4 3-6 6.500-6s6.100 2 6.500 6M16 4.800a3.600 3.600 0 0 1 0 6.600M17.600 14.300c2.300.700 3.700 2.600 3.900 5.700"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M5.500 18.500l1.700-1.700M16.800 7.200l1.700-1.700"/>',
  search:'<circle cx="11" cy="11" r="6.800"/><path d="M16 16l4.500 4.500"/>',play:'<path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800a.8.8 0 0 0-1.200.7z"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3.200"/>',prev:'<path d="M18 6l-7 6 7 6zM6.500 6v12"/>',next:'<path d="M6 6l7 6-7 6zM17.500 6v12"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  step:'<path d="M4 6h11M4 12h7M4 18h9M17 11v8M21 11v8"/>',print:'<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500V10a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.500a1.500 1.500 0 0 1-1.500 1.500H17"/><path d="M7 14h10v7H7z"/>',
  check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',chev:'<path d="M6 9.500l6 6 6-6"/>',right:'<path d="M9.500 6l6 6-6 6"/>',back:'<path d="M14.500 6l-6 6 6 6"/>',film:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.200 9.200v5.600l4.600-2.800z"/>',
  words:'<path d="M3 18L8 6l5 12M4.800 14h6.400"/><circle cx="17.200" cy="14.800" r="3.200"/><path d="M20.400 11.600V18"/>',calc:'<rect x="4.500" y="2.500" width="15" height="19" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16.500h.01M12 16.500h.01M16 16.500h.01" stroke-width="2.200"/>',
  phone:'<rect x="6.500" y="2.500" width="11" height="19" rx="3"/><path d="M11 18.500h2"/>',tool:'<path d="M14.500 6.500a4.500 4.500 0 0 1 5.700-1l-2.900 2.900 1.300 1.300 2.900-2.900a4.500 4.500 0 0 1-6 5.700L7.700 20.300a2 2 0 0 1-2.900-2.900l7.800-7.700a4.500 4.500 0 0 1 1.900-3.200z"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>',shield:'<path d="M12 2.800l7.500 2.700v6c0 4.800-3.200 8.200-7.500 9.700-4.300-1.500-7.500-4.900-7.500-9.700v-6z"/><path d="M8.800 12l2.200 2.200 4.200-4.400"/>',
  eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',hammer:'<path d="M13 8l-9 9a1.900 1.900 0 0 0 2.700 2.700l9-9M10.500 5.500L14 2.500l7 6.500-2.500 2.500-2-1.300-2.600 2.600-4-4z"/>',
  broom:'<path d="M20 3l-8.500 8.500M9 10l5 5-3.500 6.500L2.500 14z"/><path d="M6.500 15.500l2 2"/>',door:'<path d="M14 3.500H6.500A1.500 1.500 0 0 0 5 5v14a1.500 1.500 0 0 0 1.500 1.500H14M10.500 12H21M17.500 8.500L21 12l-3.500 3.500"/>',
  talk:'<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3h11A2.500 2.500 0 0 1 20 5.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-5 5v-5a2 2 0 0 1-2-2z"/>',plus:'<path d="M12 5v14M5 12h14"/>',bulb:'<path d="M9 17.500c0-2.500-3-4-3-7.700a6 6 0 0 1 12 0c0 3.700-3 5.200-3 7.700zM9.500 21h5"/>',
  bolt:'<path d="M13 2.500L4.500 13.500H11l-1 8 8.500-11H12z"/>',pipe:'<path d="M3 19h6a4 4 0 0 0 4-4V9a4 4 0 0 1 4-4h4M3 15h5a1 1 0 0 0 1-1V8a7 7 0 0 1 7-7h5"/>',plan:'<path d="M3.500 4h17v16h-17zM3.500 11h7M10.500 4v3.500M10.500 11v4M10.500 18.500V20M14.500 14h6"/>',
  probe:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500l5 5M11.300 6.800L8.500 11h4l-2.800 4"/>',badge:'<rect x="4" y="6" width="16" height="15" rx="3"/><path d="M9.500 6V2.800h5V6M8 17.500c.4-2 1.900-3 4-3s3.600 1 4 3"/><circle cx="12" cy="11.500" r="1.900"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" stroke-width="2.200"/>',flag:'<path d="M5 21V4M5 4.500c5-2.500 8 2.500 14 0v9c-6 2.500-9-2.500-14 0"/>',lock:'<rect x="4.500" y="10.500" width="15" height="10.500" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',home:'<path d="M3.500 11L12 3.500l8.500 7.500M6 9v11.500h12V9M10 20.500V14.500h4v6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',cards:'<rect x="3" y="7" width="13" height="14" rx="2.500"/><path d="M8 3.500h10.500A2.500 2.500 0 0 1 21 6v11"/>'};
const ic=(n,c="")=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||""}</svg>`;
I.wave='<circle cx="12" cy="12" r="9.200"/><path d="M6.500 12c1.800-5 3.700-5 5.500 0s3.700 5 5.500 0"/>';
I.spool='<ellipse cx="12" cy="5.500" rx="8" ry="2.700"/><ellipse cx="12" cy="18.500" rx="8" ry="2.700"/><path d="M7 8v8M17 8v8M7 11c3 1.400 7 1.400 10 0M7 14.500c3 1.400 7 1.400 10 0"/>';
I.sun='<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.700M12 18.800v2.700M2.500 12h2.700M18.800 12h2.700M5.300 5.300l1.900 1.900M16.800 16.800l1.900 1.900M18.700 5.300l-1.900 1.900M7.200 16.800l-1.900 1.900"/>';
const STEPIC=["shield","tool","bolt","hammer","bulb","panel","pipe","plan","probe","badge", // Year 1
  "shield","wave","panel","pipe","spool","bulb","plan","gear","probe","hammer", // Year 2
  "shield","bolt","gear","bell","sun","flag","book","probe","cal","badge"]; // Year 3
const mark=`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a353a"/><stop offset="1" stop-color="#0b1012"/></linearGradient><radialGradient id="mg"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="15" fill="url(#mk)"/><circle cx="35" cy="38" r="25" fill="url(#mg)"/><path d="M0 15h29a6 6 0 0 1 6 6v3" fill="none" stroke="#ffc21f" stroke-width="5"/><g class="bulb"><path d="M29.500 23.500h11v5h-11z" fill="#d9a94f"/><path d="M30.500 28.500c0 3-6.500 5-6.500 12a11 11 0 0 0 22 0c0-7-6.500-9-6.500-12z" fill="#ffe59c"/><path d="M31.500 41l2-4 2.500 4 2.500-4" fill="none" stroke="#b86b00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;

/* ---------------- ten lamps ---------------- */
// The wood, the cable and the lamps themselves are drawn behind this by Show.wall. These are the buttons over them.
// a: [{n:name, lit:0 off / 1 part way / 2 on, now, at:attributes, tip}]
const lamps=(a,el="button")=>`<ol class="lamps">${a.map((x,i)=>`<li class="${x.lit===2?"fed":""}"><${el} ${x.at} class="${["","half","lit"][x.lit]}${x.now?" now":""}" aria-label="Step ${i+1}, ${esc(x.n)}. ${esc(x.tip||"")}"><i class="spot"></i><span>${esc(x.n)}</span><b>${i+1}</b></${el}></li>`).join("")}</ol>`;

/* ---------------- video player ---------------- */
// One line of words at a time: skip back and forward by line, or stop after each one to talk about it.
const L=()=>typeof LINES==="undefined"?{}:LINES; // {video:[[starts at, "words"], ...]} from captions.js
const len=v=>(typeof VIDEOS==="undefined"?{}:VIDEOS)[v]||0;
let stepOn=get("roughin.step",false),loop=0;
const segHtml=v=>{const a=L()[v]||[[0,""]];return a.map((x,i)=>`<i style="--w:${Math.max(.4,(i<a.length-1?a[i+1][0]:len(v))-x[0]).toFixed(2)}"></i>`).join("")};
const player=(v,title,o={})=>`<div class="player" data-vid="${v}"><video playsinline muted preload="${o.pre||"none"}" poster="videos/${v}.jpg" src="videos/${v}.mp4" aria-label="Video: ${esc(title)}. It has no sound. The words are on the screen."></video><button class="hit" data-p="play" aria-label="Play the video: ${esc(title)}"><span>${ic("play")}</span></button><div class="ctl"><div class="segs" data-p="seek" aria-hidden="true">${segHtml(v)}</div><div class="r"><button data-p="prev" aria-label="Back one line">${ic("prev")}</button><button data-p="play" aria-label="Play or pause">${ic("play","pp")}</button><button data-p="next" aria-label="Forward one line">${ic("next")}</button><span class="tm">0:00 / ${mmss(len(v))}</span><span class="sp"></span><button data-p="step" aria-pressed="${stepOn}" aria-label="Stop after each line">${ic("step")}<span class="lbl">Stop after each line</span></button><button data-p="full" aria-label="Full screen">${ic("full")}</button></div></div></div>`;
const lines=v=>{const a=L()[v];return a?`<ol>${a.map((x,i)=>`<li style="margin:0"><button class="line" data-p="line" data-i="${i}"><span class="n">${i+1}</span><span>${esc(x[1])}</span></button></li>`).join("")}</ol>`:""};
const theater=(v,title)=>`<div class="theater">${player(v,title,{pre:"metadata"})}<button class="readb" data-p="words" aria-expanded="false">${ic("list")}Read the words</button><div class="lines" role="group" aria-label="The words in this video">${lines(v)}</div></div>`;
const at=(v,t)=>{const a=L()[v]||[[0]];let i=a.length-1;while(i>0&&a[i][0]>t+.02)i--;return i};
const vOf=p=>p.querySelector("video");
function paint(p){
  const v=vOf(p),id=p.dataset.vid,a=L()[id]||[[0]],t=v.currentTime,d=len(id)||v.duration||1,i=at(id,t),on=!v.paused&&!v.ended;
  p.classList.toggle("on",on);p.classList.toggle("done",v.ended);if(t>0||on)p.classList.add("used");
  p.querySelectorAll(".segs i").forEach((e,j)=>{const s=a[j][0],n=j<a.length-1?a[j+1][0]:d;e.style.setProperty("--f",Math.max(0,Math.min(1,(t-s)/(n-s))).toFixed(3))});
  p.querySelector(".tm").textContent=mmss(t)+" / "+mmss(d);p.querySelector(".pp").innerHTML=I[on?"pause":"play"];
  const box=p.closest(".theater");if(box)box.querySelectorAll(".line").forEach((e,j)=>{const now=j===i&&(t>0||on);if(now!==e.classList.contains("now")){e.classList.toggle("now",now);if(now){const o=e.closest("ol");if(o.scrollHeight>o.clientHeight+4)o.scrollTo({top:e.offsetTop-o.clientHeight/2+e.offsetHeight/2,behavior:"smooth"})}}});
  // stop at the end of the line
  if(on&&stepOn&&p._stop!==undefined&&t>=p._stop){v.pause();v.currentTime=Math.max(0,p._stop-.02);p._ended=true;paint(p)}
  return on}
function run(){cancelAnimationFrame(loop);const f=()=>{let any=false;document.querySelectorAll(".player.used").forEach(p=>{if(paint(p))any=true});if(any)loop=requestAnimationFrame(f)};loop=requestAnimationFrame(f)}
const arm=(p,i)=>{const a=L()[p.dataset.vid]||[];p._stop=i<a.length-1?a[i+1][0]-.33:undefined;p._ended=false};
function play(p){const v=vOf(p),id=p.dataset.vid;p.classList.add("used");v.muted=true;
  if(v.ended||v.currentTime>=(len(id)||1e9)-.1)v.currentTime=0;let i=at(id,v.currentTime);if(p._ended){i=Math.min(i+1,(L()[id]||[]).length-1);v.currentTime=(L()[id]||[[0]])[i][0]}
  arm(p,i);if(v.error)v.load();const q=v.play();if(q&&q.catch)q.catch(()=>{});run()}
function toLine(p,i){const v=vOf(p),a=L()[p.dataset.vid]||[[0]];i=Math.max(0,Math.min(a.length-1,i));p.classList.add("used");p._ended=false;const go=()=>{v.currentTime=a[i][0]+.01;arm(p,i);const q=v.play();if(q&&q.catch)q.catch(()=>{});run()};if(v.readyState)go();else{v.addEventListener("loadedmetadata",go,{once:true});v.preload="auto";v.load()}}
function hop(p,d){const v=vOf(p),id=p.dataset.vid,i=at(id,v.currentTime);toLine(p,d>0?i+1:v.currentTime-(L()[id]||[[0]])[i][0]>1.4&&!p._ended?i:i-1)}
function full(p){const v=vOf(p),on=document.fullscreenElement===p;try{if(on)document.exitFullscreen();else if(p.requestFullscreen)p.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()}catch{}}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-p]");if(!b||(b.dataset.p!=="line"&&b.dataset.p!=="words"&&!b.closest(".player")))return; // the app uses data-p on its own buttons too
  const box=b.closest(".theater"),p=b.closest(".player")||(box&&box.querySelector(".player"));if(!p)return;const v=vOf(p),k=b.dataset.p;
  if(k==="play")v.paused||v.ended?play(p):v.pause();
  if(k==="prev")hop(p,-1);if(k==="next")hop(p,1);
  if(k==="line"){toLine(p,+b.dataset.i);const r=p.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)p.scrollIntoView({block:"nearest",behavior:"smooth"})}
  if(k==="step"){stepOn=!stepOn;set("roughin.step",stepOn);document.querySelectorAll('.player [data-p="step"]').forEach(x=>x.setAttribute("aria-pressed",stepOn));arm(p,at(p.dataset.vid,v.currentTime))}
  if(k==="full")full(p);if(k==="words"&&box)b.setAttribute("aria-expanded",box.classList.toggle("words"));
  if(k==="seek"){const s=[...p.querySelectorAll(".segs i")];const i=s.findIndex(x=>e.clientX<=x.getBoundingClientRect().right+2);toLine(p,i<0?s.length-1:i)}});
for(const n of["play","pause","ended","seeked"])document.addEventListener(n,e=>{const p=e.target.closest&&e.target.closest(".player");if(p){paint(p);if(n==="play"){document.querySelectorAll(".player video").forEach(v=>{if(v!==e.target&&!v.paused)v.pause()});run()}}},true);
// a video that can't load says so
const noVid=(e,on)=>{const p=e.target.closest&&e.target.closest(".player");if(!p)return;let n=p.querySelector(".nov");if(on&&!n){n=document.createElement("p");n.className="nov";n.setAttribute("role","status");n.textContent=navigator.onLine===false?"Videos need internet. The words are still here.":"This video didn't load. Check the internet, then press play again.";p.append(n)}if(on)p.classList.remove("used");if(!on&&n)n.remove()};
document.addEventListener("error",e=>noVid(e,true),true);document.addEventListener("loadedmetadata",e=>noVid(e,false),true);

/* ---------------- words ---------------- */
let WL=null;
function words(){if(WL)return WL;const m=new Map();
  LESSONS.forEach(l=>(l.words||[]).forEach(x=>{const k=x.w.toLowerCase().replace(/s$/,"");if(x.d&&!m.has(k)&&STEPS.some(s=>s.name===l.unit))m.set(k,{w:x.w,d:x.d,id:l.id,unit:l.unit})}));
  return WL=[...m.values()].sort((a,b)=>a.w.localeCompare(b.w,"en",{sensitivity:"base"}))}
let deck=null,ddef=null; // deck = the step number, "y2" for a whole year, or "" for every word.  ddef = the step the page asked for last
const inDeck=x=>deck===""||(/^y/.test(deck)?yrOf(x.unit)===+deck[1]:x.unit===STEPS[deck].name),aim=d=>{if(d!==undefined&&d!==ddef){ddef=deck=d;F=null}else if(deck===null)deck=""};
const deckSel=()=>`<label class="row deckpick"><span>Words from</span><select data-f="deck" id="deck">${YEARS.map(y=>`<optgroup label="Year ${y}">${stepsIn(y).map((s,i)=>`<option value="${stepAt(s.name)}"${String(deck)===String(stepAt(s.name))?" selected":""}>Step ${i+1}: ${esc(s.name)}</option>`).join("")}<option value="y${y}"${deck==="y"+y?" selected":""}>All of Year ${y}</option></optgroup>`).join("")}<option value=""${deck===""?" selected":""}>Every word</option></select></label>`;
const letter=w=>/^[a-z]/i.test(w)?w[0].toUpperCase():"#";
function glossary(find,link){
  const q=String(find||"").trim().toLowerCase(),a=words().filter(x=>q?x.w.toLowerCase().includes(q)||x.d.toLowerCase().includes(q):inDeck(x));let last="";
  return a.length?`${q?`<p class="soft" role="status">${a.length} of ${words().length} words</p>`:a.length>60?letters(a):""}<div class="card"><dl class="gloss">${a.map(x=>{const c=letter(x.w),id=c!==last?` id="w-${c==="#"?"num":c}"`:"";last=c;return`<div${id}><dt>${link(x)}</dt><dd>${esc(x.d.charAt(0).toUpperCase()+x.d.slice(1).replace(/([^.!?])$/,"$1."))}</dd></div>`}).join("")}</dl></div>`:`<div class="card"><p class="soft">No words match. Try a shorter one.</p></div>`}
const letters=a=>`<nav class="abc" aria-label="Jump to a letter">${[...new Set(a.map(x=>letter(x.w)))].map(c=>`<a href="#w-${c==="#"?"num":c}" data-f="jump" data-id="w-${c==="#"?"num":c}">${c}</a>`).join("")}</nav>`;
const wordlist=(find,link,d)=>{aim(d);return`<div class="wordbar"><label class="search">${ic("search")}<input type="search" id="wfind" value="${esc(find||"")}" placeholder="Find any word" aria-label="Find a word" autocomplete="off"></label>${deckSel()}</div><div class="stack" id="gloss">${glossary(find,link)}</div>`};

/* ---------------- flashcards ---------------- */
let F=null;
// every step as choices for a list, under its year. val gives a step's value
const stepOpts=(val,cur)=>YEARS.map(y=>`<optgroup label="Year ${y}">${stepsIn(y).map((s,i)=>{const v=val(s);return`<option value="${esc(v)}"${String(cur)===String(v)?" selected":""}>Step ${i+1}: ${esc(s.name)}</option>`}).join("")}</optgroup>`).join("");
const shuffle=a=>{const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
function deal(){const a=shuffle(words().filter(inDeck));F={q:a,n:a.length,over:false}}
function cardsIn(){
  if(!F)deal();const x=F.q[0],done=F.n-F.q.length;
  return`<div class="row between">${deckSel()}<span class="soft num" role="status">${x?`${F.q.length} left`:"Finished"}</span></div>
  <div class="bar" aria-hidden="true"><i style="width:${Math.round(done/F.n*100)}%"></i></div>
  ${x?`<button class="flip${F.over?" over":""}" data-f="flip" aria-label="${esc(F.over?x.d:x.w)}. Tap to turn it over."><span><span class="f1" aria-hidden="true"><b>${esc(x.w)}</b><span class="soft" style="color:#a9b6bb">What does it mean?</span></span><span class="f2" aria-hidden="true">${esc(x.d.charAt(0).toUpperCase()+x.d.slice(1).replace(/([^.!?])$/,"$1."))}</span></span></button>
  <div class="row" style="justify-content:center">${F.over?`<button class="btn big" data-f="again">Show it again later</button><button class="btn go big" data-f="know">Knew it</button>`:`<button class="btn go big" data-f="flip">Turn it over</button>`}</div>`
  :`<div class="stage warm" style="text-align:center;margin:0"><h2 style="font-size:32px">That's all ${F.n} words</h2><p class="soft" style="margin:8px auto 18px">Shuffle them and go again, or pick another step.</p><button class="btn go big" data-f="redeal">Shuffle and start over</button></div>`}`}
const cards=d=>{aim(d);return`<div class="stack" data-kit="cards" style="gap:22px">${cardsIn()}</div>`};
const recard=()=>document.querySelectorAll('[data-kit="cards"]').forEach(e=>{const k=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.f:"";e.innerHTML=cardsIn();if(k){const n=e.querySelector(k==="deck"?"#deck":".btn.go");if(n)n.focus({preventScroll:true})}});

/* ---------------- calculators ---------------- */
const n1=x=>!Number.isFinite(x)?"":x&&Math.abs(x)<.1?(+x.toPrecision(2)).toLocaleString("en-US",{maximumFractionDigits:9}):(+x.toFixed(Math.abs(x)<10?2:1)).toLocaleString("en-US"),N=x=>x===""||x===undefined||x===null?null:Number.isFinite(+x)&&+x>=0?+x:null;
function inch(x){const s=Math.round(x*16),w=Math.floor(s/16);let n=s%16,d=16;while(n&&n%2===0){n/=2;d/=2}return(n?(w?w+"-":"")+n+"/"+d:w)+" in."}
const GAUGE={14:2,12:2.25,10:2.5},STD=[15,20,25,30,35,40,45,50],WIRE=b=>b<=15?14:b<=20?12:b<=30?10:b<=40?8:6;
function pipePic(w,marks){ // a straight stick of pipe with the marks on it. marks: [position, label]
  const sm=innerWidth<560,VW=sm?370:620,X=p=>(sm?26:40)+p/w*(VW-(sm?56:80)),F=sm?[19,16]:[17,13];return`<svg viewBox="0 -4 ${VW} 128" role="img" aria-label="${esc(marks.map(m=>m[1]+" at "+inch(m[0])).join(", "))}" style="width:100%;height:auto;display:block"><defs><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f4"/><stop offset=".4" stop-color="#aab6bb"/><stop offset="1" stop-color="#5e6b71"/></linearGradient></defs><rect x="${X(0)}" y="50" width="${VW-14-X(0)}" height="20" fill="url(#pp)"/><ellipse cx="${X(0)}" cy="60" rx="4" ry="10" fill="#3b474c"/><text x="${X(0)}" y="92" fill="#a9b6bb" font-size="${F[1]+1}" text-anchor="middle">end</text>${marks.map(([p,l],i)=>`<path d="M${X(p)} 42v36" stroke="#ffc21f" stroke-width="4"/><text x="${X(p)}" y="${i%2?104:30}" fill="#fff" font-size="${F[0]}" font-weight="650" text-anchor="middle">${inch(p)}</text><text x="${X(p)}" y="${i%2?121:11}" fill="#a9b6bb" font-size="${F[1]}" text-anchor="middle">${esc(l)}</text>`).join("")}</svg>`}
const num=(k,l,v,o={})=>({k,l,v,...o}),sel=(k,l,v,o,x={})=>({k,l,v,o,...x});
const C={
  ohm:{t:"Volts, amps, ohms, watts",i:"bolt",d:"Fill in any two and leave the others blank.",ins:()=>[num("v","Volts",120),num("a","Amps",""),num("r","Ohms",""),num("w","Watts",1500)],
    les:["n-volts","n-power","l-ohm"],run(x){const v=N(x.v),a=N(x.a),r=N(x.r),w=N(x.w),c=[v,a,r,w].filter(z=>z!==null).length;if(c<2)return{v:"Fill in two",s:[]};if(c>2)return{v:"Clear one",bad:1,s:[],p:"Only two can be filled in. The other two are the answer."};if([v,a,r,w].includes(0))return{v:"Use a number above zero",bad:1,s:[]};
      let V=v,A=a,R=r,W=w,s;
      if(v&&a){R=v/a;W=v*a;s=[`${n1(v)} volts ÷ ${n1(a)} amps = ${n1(R)} ohms`,`${n1(v)} volts × ${n1(a)} amps = ${n1(W)} watts`]}else if(v&&r){A=v/r;W=v*A;s=[`${n1(v)} volts ÷ ${n1(r)} ohms = ${n1(A)} amps`,`${n1(v)} volts × ${n1(A)} amps = ${n1(W)} watts`]}
      else if(v&&w){A=w/v;R=v/A;s=[`${n1(w)} watts ÷ ${n1(v)} volts = ${n1(A)} amps`,`${n1(v)} volts ÷ ${n1(A)} amps = ${n1(R)} ohms`]}else if(a&&r){V=a*r;W=V*a;s=[`${n1(a)} amps × ${n1(r)} ohms = ${n1(V)} volts`,`${n1(V)} volts × ${n1(a)} amps = ${n1(W)} watts`]}
      else if(a&&w){V=w/a;R=V/a;s=[`${n1(w)} watts ÷ ${n1(a)} amps = ${n1(V)} volts`,`${n1(V)} volts ÷ ${n1(a)} amps = ${n1(R)} ohms`]}else{V=Math.sqrt(w*r);A=V/r;s=[`Square root of ${n1(w)} watts × ${n1(r)} ohms = ${n1(V)} volts`,`${n1(V)} volts ÷ ${n1(r)} ohms = ${n1(A)} amps`]}
      const o=[[v,V,"volts"],[a,A,"amps"],[r,R,"ohms"],[w,W,"watts"]].filter(z=>z[0]===null).map(z=>n1(z[1])+" "+z[2]);return{v:o.join(", "),s}}},
  breaker:{t:"Breaker and wire size",i:"panel",d:"For one load on its own circuit, with copper NM cable.",ins:()=>[num("w","Watts on the nameplate",4500),sel("v","Volts",240,[[120,"120"],[240,"240"]]),sel("c","Runs 3 hours or more at a time?","0",[["0","No"],["1","Yes"]])],
    les:["n-wire","n-240"],run(x){const w=N(x.w);if(!w)return{v:"Put in the watts",s:[]};const a=w/x.v,c=x.c==="1",need=c?a*1.25:a,b=STD.find(z=>z>=need-.001),s=[`${n1(w)} watts ÷ ${x.v} volts = ${n1(a)} amps`];if(c)s.push(`It runs 3 hours or more, so ${n1(a)} × 1.25 = ${n1(need)} amps`);
      if(!b)return{v:n1(need)+" amps",s,p:"That's past what this chart covers. Use the tables in the code book."};s.push(`The next breaker size up is ${b} amps`,`${WIRE(b)} gauge copper is the smallest NM cable for ${b} amps`);
      return{v:`${b} amp breaker, ${WIRE(b)} gauge`,s,p:"Motors, air conditioners, welders and electric heat have rules of their own. Follow the nameplate and the instructions."}}},
  fill:{t:"Box fill",i:"list",d:"Is the box big enough for what's in it?",ins:()=>[num("a14","14 gauge hots and neutrals",0),num("a12","12 gauge hots and neutrals",4),num("a10","10 gauge hots and neutrals",0),num("g","Ground wires",2),num("d","Switches and receptacles",1),sel("c","Clamps inside the box?","0",[["0","No"],["1","Yes"]]),num("b","Box size, cubic inches",18)],
    les:["l-fill"],run(x){const c={14:N(x.a14)||0,12:N(x.a12)||0,10:N(x.a10)||0},g=N(x.g)||0,d=N(x.d)||0,b=N(x.b),big=c[10]?10:c[12]?12:14,s=[];let t=0;if(!(c[14]+c[12]+c[10]))return{v:"Put in the wires",s:[]};
      for(const k of[14,12,10])if(c[k]){t+=c[k]*GAUGE[k];s.push(`${c[k]} of the ${k} gauge × ${GAUGE[k].toFixed(2)} = ${n1(c[k]*GAUGE[k])}`)}
      if(g){const q=g<=4?1:1+(g-4)/4;t+=q*GAUGE[big];s.push(g<=4?`Grounds count as one ${big} gauge wire: ${n1(GAUGE[big])}`:`The first four grounds count as one and each extra as a quarter: ${n1(q*GAUGE[big])}`)}
      if(d){t+=d*2*GAUGE[big];s.push(`${d} device${d===1?"":"s"} × 2 wires × ${GAUGE[big].toFixed(2)} = ${n1(d*2*GAUGE[big])}`)}if(x.c==="1"){t+=GAUGE[big];s.push(`Clamps count as one wire: ${n1(GAUGE[big])}`)}
      const T=+t.toFixed(2);s.push(`Total: ${T} cubic inches`);if(!b)return{v:T+" cubic inches",s};return b>=T?{v:`${T} of ${b}. It fits`,s,p:"Pigtails that stay in the box don't count."}:{v:`${T} in a ${b}. Too full`,bad:1,s,p:"Use a deeper box, a box with more gangs, or an extension ring."}}},
  bend:{t:"Pipe bends",i:"pipe",d:"Where the marks go on a stick of EMT.",ins:x=>[sel("k","Which bend","offset",[["stub","90° stub-up"],["offset","Offset"],["saddle","Three-point saddle"]]),
      ...(x.k==="stub"?[num("h","Height you want, inches",12),sel("z","Pipe size","5",[["5","1/2 inch, 5 inch take-up"],["6","3/4 inch, 6 inch take-up"],["8","1 inch, 8 inch take-up"]])]:x.k==="saddle"?[num("h","Height of the obstacle, inches",2),num("d","End of the pipe to its center, inches",24)]:[num("h","How far it jogs over, inches",4),sel("g","Angle","30",[["10","10°"],["22.5","22-1/2°"],["30","30°"],["45","45°"],["60","60°"]]),num("d","End of the pipe to the obstacle, inches",30)])],
    les:["l-stub","l-offset","n-saddle"],run(x){const h=N(x.h),d=N(x.d);if(!h)return{v:"Put in the size",s:[]};
      if(x.k==="stub"){const m=h-x.z;return m<=0?{v:"Too short to bend",bad:1,s:[`The bend uses up ${x.z} inches, more than the ${inch(h)} you want.`]}:{v:`Mark at ${inch(m)}`,pic:pipePic(Math.max(m*2.2,h),[[m,"arrow here"]]),s:[`${inch(h)} height − ${x.z} in. take-up = ${inch(m)}`,"Arrow on the mark, hook facing the end you measured from"],p:"Read the take-up off your own bender."}}
      if(!d)return{v:"Put in the distance",s:[]};
      if(x.k==="saddle"){const s=h*3/16,c=d+s,o=h*2.5;return c-o<=0?{v:"Not enough pipe before it",bad:1,s:[]}:{v:`Center mark at ${inch(c)}`,pic:pipePic(c+o*2,[[c-o,"22-1/2°"],[c,"45°, center"],[c+o,"22-1/2°"]]),s:[`Shrink: ${inch(h)} × 3/16 = ${inch(s)}`,`Center mark: ${inch(d)} + ${inch(s)} = ${inch(c)}`,`Outside marks: ${inch(h)} × 2-1/2 = ${inch(o)} each way`],p:"Bend the center first. Your bender's own chart comes before this one."}}
      const M={10:[6,1/16],22.5:[2.6,3/16],30:[2,1/4],45:[1.4,3/8],60:[1.2,1/2]}[x.g]||[2,1/4],sp=h*M[0],sh=h*M[1],a=d+sh,b=a-sp;return b<=0?{v:"Not enough pipe before it",bad:1,s:[`The marks are ${inch(sp)} apart, so the first bend would land off the end.`]}:{v:`Marks at ${inch(b)} and ${inch(a)}`,pic:pipePic(a+sp*.7,[[b,"second mark"],[a,"first mark"]]),s:[`Space between marks: ${inch(h)} × ${M[0]} = ${inch(sp)}`,`Shrink: ${inch(sh)}`,`First mark: ${inch(d)} + ${inch(sh)} = ${inch(a)}`,`Second mark, back toward the end: ${inch(a)} − ${inch(sp)} = ${inch(b)}`],p:"Use the same spot on the bender for both marks."}}},
  pfill:{t:"Pipe fill",i:"pipe",d:"How full is the EMT? For THHN wire. Count the ground.",ins:()=>[sel("z","EMT size","0.304",[["0.304","1/2 inch"],["0.533","3/4 inch"],["0.864","1 inch"],["1.496","1-1/4 inch"]]),num("a14","14 gauge wires",0),num("a12","12 gauge wires",9),num("a10","10 gauge wires",0),num("a8","8 gauge wires",0)],
    les:["n-cfill"],run(x){const Z={14:.0097,12:.0133,10:.0211,8:.0366},T=+x.z,c=Object.keys(Z).reverse().map(k=>[k,N(x["a"+k])||0]).filter(z=>z[1]),n=c.reduce((a,z)=>a+z[1],0);if(!n)return{v:"Put in the wires",s:[]};
      const lim=n===1?.53:n===2?.31:.4,used=c.reduce((a,[k,q])=>a+q*Z[k],0),pct=used/T,s=c.map(([k,q])=>`${q} of the ${k} gauge × ${Z[k]} = ${(q*Z[k]).toFixed(4)} square inches`);s.push(`${used.toFixed(4)} ÷ ${T} = ${(pct*100).toFixed(1)} percent full`,`${n===1?"One wire":n===2?"Two wires":"Three or more wires"} can fill ${Math.round(lim*100)} percent`);
      let ok=pct<=lim;if(c.length===1&&n>2){const max=Math.floor(T*lim/Z[c[0][0]]+.2);ok=n<=max;s.push(`All one size: this pipe holds ${max}`)}
      return{v:`${(pct*100).toFixed(0)} percent. ${ok?"It fits":"Too full"}`,bad:!ok,s,p:n>4?"More than three wires carrying current heat each other up, so each one can carry fewer amps.":""}}},
  drop:{t:"Voltage drop",i:"probe",d:"How much a long run loses, with stranded copper wire.",ins:()=>[num("l","Length one way, feet",100),num("a","Amps",12),sel("z","Wire size","12",[["14","14 gauge"],["12","12 gauge"],["10","10 gauge"],["8","8 gauge"],["6","6 gauge"],["4","4 gauge"],["2","2 gauge"],["1/0","1/0 gauge"],["2/0","2/0 gauge"],["3/0","3/0 gauge"],["4/0","4/0 gauge"]]),sel("v","Volts","120",[["120","120"],["240","240"],["208","208, two hots"],["277","277"],["208-3","208, three-phase"],["480-3","480, three-phase"]])],
    les:["n-drop"],run(x){const l=N(x.l),a=N(x.a),r={14:3.14,12:1.98,10:1.24,8:.778,6:.491,4:.308,2:.194,"1/0":.122,"2/0":.0967,"3/0":.0766,"4/0":.0608}[x.z],V=parseInt(x.v,10),m=/-3$/.test(x.v)?1.732:2;if(!l||!a)return{v:"Put in the length and amps",s:[]};const d=m*l*a*r/1000,p=d/V*100;
      return{v:`${n1(d)} volts, ${p.toFixed(1)} percent`,bad:p>3,s:[`${x.z} gauge has ${r} ohms in every 1,000 feet`,m===2?`There and back is 2 × ${n1(l)} = ${n1(2*l)} feet`:`Three-phase uses 1.732 instead of 2: 1.732 × ${n1(l)} = ${n1(m*l)} feet`,`${n1(m*l)} × ${n1(a)} amps × ${r} ÷ 1,000 = ${n1(d)} volts lost`,`${n1(d)} ÷ ${V} = ${p.toFixed(1)} percent`],p:p>3?"The code book suggests keeping a branch circuit to about 3 percent. Go up a wire size and try again.":"Under the 3 percent the code book suggests for a branch circuit."}}},
  cost:{t:"What it costs to run",i:"home",d:"Turn watts and hours into dollars.",ins:()=>[num("w","Watts",1500),num("h","Hours a day",4),num("r","Price of a kilowatt-hour, in dollars","0.20",{step:.01})],
    run(x){const w=N(x.w),h=N(x.h),r=N(x.r);if(!w||!h||!r)return{v:"Fill in all three",s:[]};const k=w*h/1000;return{v:`$${(k*r*30).toFixed(2)} a month`,s:[`${n1(w)} watts × ${n1(h)} hours ÷ 1,000 = ${n1(k)} kilowatt-hours a day`,`${n1(k)} × $${r.toFixed(2)} = $${(k*r).toFixed(2)} a day`,`30 days = $${(k*r*30).toFixed(2)}`],p:"The 20 cents is only a starting point. Use the price on a real bill."}}}};
// on a phone the choices are one row that slides. Bring the picked one into view
const inView=q=>{const p=document.querySelector(q),n=p&&p.querySelector("[aria-current]");if(n&&p.scrollWidth>p.clientWidth)p.scrollLeft=n.offsetLeft-p.offsetLeft-16};
const CV={};let cur="ohm",cyr=1,cdef=0,held=false; // cdef = the year the page asked for last.  held = a lesson just picked the calculator
const yrC=k=>C[k].yr||1,firstC=y=>Object.keys(C).find(k=>yrC(k)===y)||"ohm";
const vals=id=>{const v=CV[id]=CV[id]||{};C[id].ins(v).forEach(f=>{if(v[f.k]===undefined)v[f.k]=f.v});C[id].ins(v).forEach(f=>{if(v[f.k]===undefined)v[f.k]=f.v});return v};
const keep=t=>esc(t).replace(/(\d)-(?=\d)/g,"$1-\u2060").replace(/(\d) (?=(in\.|inch|inches|amps?|volts|gauge|kcmil|percent|ohms|feet|panels|kVA)(?![a-z]))/g,"$1\u00a0");
const outHtml=id=>{const r=C[id].run(vals(id));return`<div class="v${r.bad?" bad":""}">${keep(r.v)}</div>${r.pic||""}${r.s.length?`<ol>${r.s.map(z=>`<li>${keep(z)}</li>`).join("")}</ol>`:""}${r.p?`<p>${keep(r.p)}</p>`:""}`};
function calcIn(){const id=cur,c=C[id],v=vals(id);
  return`<div class="calcside">${YEARS.length>1?`<div class="seg yrs" role="group" aria-label="Year of the course">${YEARS.map(y=>`<button type="button" data-f="cyear" data-id="${y}" data-k="cy${y}" aria-pressed="${y===cyr}">Year ${y}</button>`).join("")}</div>`:""}<div class="calcnav" role="group" aria-label="Calculators">${Object.entries(C).filter(([k])=>yrC(k)===cyr).map(([k,x])=>`<button data-f="calc" data-id="${k}" data-k="cn${k}"${k===id?' aria-current="true"':""}>${ic(x.i)}${esc(x.t)}</button>`).join("")}</div></div>
  <div class="card calc"><div class="stack tight"><h2>${esc(c.t)}</h2><p class="soft">${esc(c.d)}</p></div><div class="ins">${c.ins(v).map(f=>`<label class="field"><span>${esc(f.l)}</span>${f.o?`<select data-f="in" data-id="${f.k}" data-k="cf${id}${f.k}">${f.o.map(([a,b])=>`<option value="${a}"${String(v[f.k])===String(a)?" selected":""}>${esc(b)}</option>`).join("")}</select>`:`<input type="number" inputmode="decimal" min="0" step="${f.step||"any"}" data-f="in" data-id="${f.k}" data-k="cf${id}${f.k}" value="${esc(v[f.k])}">`}</label>`).join("")}</div><div class="out" role="status">${outHtml(id)}</div></div>`}
const calc=y=>{if(!held&&y!==cdef){cyr=y;cur=firstC(y)}held=false;cdef=y;requestAnimationFrame(()=>inView(".calcnav"));return`<div class="calcs" data-kit="calc">${calcIn()}</div>`},recalc=()=>document.querySelectorAll('[data-kit="calc"]').forEach(e=>{e.innerHTML=calcIn()});

document.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;const k=b.dataset.f;
  if(k==="flip"&&F){F.over=!F.over;const f=document.querySelector(".flip");if(f)f.classList.toggle("over",F.over);setTimeout(recard,b.classList.contains("flip")?300:300)}
  if(k==="know"||k==="again"){const x=F.q.shift();if(k==="again")F.q.push(x);F.over=false;recard()}if(k==="redeal"){deal();recard()}
  if(k==="calc"){cur=b.dataset.id;recalc();const n=document.querySelector(`.calcnav [data-id="${cur}"]`);if(n){n.focus({preventScroll:true});n.scrollIntoView({block:"nearest",inline:"center"})}}
  if(k==="cyear"){cyr=+b.dataset.id;cur=firstC(cyr);recalc();const n=document.querySelector(`[data-kit="calc"] [data-f="cyear"][data-id="${cyr}"]`);if(n)n.focus({preventScroll:true})}
  if(k==="jump"){e.preventDefault();const t=document.getElementById(b.dataset.id);if(t)t.scrollIntoView({behavior:"smooth"})}});
document.addEventListener("input",e=>{const b=e.target;if(!b.dataset||b.dataset.f!=="in")return;vals(cur)[b.dataset.id]=b.value;
  if(b.dataset.id==="k"){CV[cur]={k:b.value};recalc();const n=document.querySelector('[data-f="in"][data-id="k"]');if(n)n.focus()}else document.querySelectorAll('[data-kit="calc"] .out').forEach(o=>{o.innerHTML=outHtml(cur)})});
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.f==="deck"){const v=e.target.value;deck=/^\d/.test(v)?+v:v;deal();recard();const w=document.getElementById("wfind");if(w){w.value="";w.dispatchEvent(new Event("input",{bubbles:true}))}}});

return{refresh:p=>{paint(p);run()},ic,mark,lamps,player,lines,theater,play,hop,STEPIC,stepOpts,inView,words,glossary,wordlist,cards,calc,setCalc:id=>{if(C[id]){cur=id;cyr=yrC(id);held=true}},calcOf:l=>Object.keys(C).find(k=>(C[k].les||[]).includes(l))||"",addCalcs:f=>Object.assign(C,f({num,sel,n1,N,inch,pipePic})),calcs:C,vals,mmss,low,get,set}})();
