/* Stations: crews move between a few jobs on a timer, for the days there's one panel and one bender to share.
   Uses the helpers in app.js. The student page doesn't load this file.
   The turn that's running is kept on this device in roughin.stations, so a reload doesn't lose it. The teacher's own lists are kept in prefs.stations, one for each year. */

document.head.append(Object.assign(document.createElement("style"),{textContent:`
#board .bb.stn{max-width:none;align-self:center;gap:.7em}
#board .stns{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:.6em;font-size:clamp(20px,2.5vw,46px)}
#board .stns.some{font-size:clamp(20px,2.2vw,42px)}#board .stns.many{font-size:clamp(19px,1.85vw,35px)}
@media (max-width:900px){#board .stns{--n:2!important}}@media (max-width:600px){#board .stns{--n:1!important}}
#board .stns li{display:grid;grid-template-columns:1.6em minmax(0,1fr);gap:.15em .6em;align-content:start;margin:0;padding:.6em .7em;border-radius:18px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 2px rgba(255,255,255,.13);color:#f3f6f6}
#board .stns li::before{content:none}
#board .stns i{grid-row:span 2;font:700 1em/1.6 var(--display);width:1.6em;height:1.6em;border-radius:10px;text-align:center;background:rgba(255,255,255,.12)}
#board .stns b{font-weight:680;line-height:1.2;padding-top:.18em;text-wrap:balance}
#board .stns span{color:var(--glow);line-height:1.3;overflow-wrap:anywhere}#board .stns span em{font-style:normal;color:#c9d3d6}
#board .stns li.free{opacity:.5}
`}));

let ST=null,stOn=false,stOver=false,stAt=0; // the turn that's running, whether it's on the projector, and whether class was up there before it, and when the last turn ended
const STN={1:["Bend a 90° stub-up","Make up a box","Land a circuit in the practice panel, power off","Read a floor plan and list the material"],
  2:["Bend a four-point saddle","Thread a piece of rigid pipe","Wire a motor starter, power off","Size a pull box on paper"],
  3:["Wire a fire alarm loop","Cable and test a data jack","Wire forward and reverse, power off","Price a small job on paper"]};
const stSave=()=>lsSet("roughin.stations",ST);
function stLoad(){const s=lsGet("roughin.stations");ST=s&&s.date===today()&&Array.isArray(s.list)&&Array.isArray(s.crews)?s:null}
const stHere=c=>ST&&ST.cls===c&&ST.date===today()&&!(S.ready&&!get(c))?ST:null;
// today's crews if there aren't too many. If not, the class split evenly, with nobody working alone
function stCrews(c,n){
  const d=day(c),here=studs(c).filter(s=>!d.absent.includes(s.id)).map(s=>s.id),old=(d.crews||[]).map(g=>g.filter(id=>here.includes(id))).filter(g=>g.length);
  if(old.length&&old.length<=n&&old.flat().length===here.length)return old;
  const a=mix(here),k=Math.min(n,Math.max(1,Math.floor(a.length/2)));return a.length?Array.from({length:k},(_,i)=>a.filter((_,j)=>j%k===i)):[]}
function stGo(){const now=Date.now();ST.wait=false;ST.end=now+ST.mins*6e4;stSave()}
function stSwitch(){ // the turn is over: on to the next one, or to cleanup after the last
  ST.turn++;ST.wait=true;ST.end=0;stAt=Date.now();stSave();
  if(boardOn&&stOn&&!scenesOff())Show.card(ST.turn<ST.list.length?{t:"Time to switch",s:`Turn ${ST.turn+1} of ${ST.list.length}`}:{t:"Clean up",s:"Put it all back"})}
function stClose(){const keep=stOver&&R;stOn=stOver=false;if(keep)drawBoard();else closeBoard()}
function drawStations(b){
  const s=ST,n=s.list.length,done=s.turn>=n,ss=studs(s.cls),gone=day(s.cls).absent,who=g=>g.filter(id=>!gone.includes(id)).map(id=>(ss.find(x=>x.id===id)||{}).name).filter(Boolean).join(", ");
  const cards=s.list.map((t,i)=>{const k=((i-s.turn)%n+n)%n,any=!s.crews.length,g=s.crews[k],w=g?who(g):"",free=!any&&!w;
    return`<li class="${free?"free":""}"><i>${i+1}</i><b>${esc(t)}</b><span>${free?"<em>Nobody this turn</em>":`Crew ${k+1}${w?`<br><em>${esc(w)}</em>`:""}`}</span></li>`}).join("");
  b.hidden=false;
  b.innerHTML=`<div class="bh ask"><h2>${done?"Clean up":s.wait?(s.turn?"Time to switch":"Find your station"):`Turn ${s.turn+1} of ${n}`}</h2>${s.wait?"":`<div class="bt" data-stclock></div>`}</div>
    <div class="bb stn">${done?`<p>Every crew has been to every station. Put it all back the way you found it.</p>`:`<ol class="stns${n>6?" many":n>4?" some":""}" style="--n:${n<4?n:n===4?2:n<7?3:4}">${cards}</ol>`}</div>
    <div class="row">${done?`<button class="btn go" data-a="stend" data-k="stgo">Finish</button>`:s.wait?`<button class="btn go" data-a="stgo" data-k="stgo">Start turn ${s.turn+1}</button>`:`<button class="btn go" data-a="stnext" data-k="stgo">${s.turn<n-1?"Switch now":"Last turn is done"}</button><button class="btn" data-a="stmore">+2 minutes</button>`}<span style="flex:1"></span>${done?"":`<button class="btn" data-a="stend">Stop stations</button>`}<button class="btn" data-a="stclose">Close</button></div>`;
  stTick()}
function stTick(){
  if(!ST||ST.wait)return;const left=Math.max(0,Math.ceil((ST.end-Date.now())/1000)),t=Math.floor(left/60)+":"+p2(left%60);
  if(!left){stSwitch();chime();render();return}
  document.querySelectorAll("[data-stclock]").forEach(e=>{if(e._t===t&&e.firstChild)return;e._t=t;e.innerHTML=[...t].map(c=>c===":"?c:`<i>${c}</i>`).join("");e.classList.toggle("over",left<=60)})}
setInterval(stTick,500);
const stRow=c=>{const s=stHere(c);return s?`<div class="toolrow"><b>Stations, ${s.turn<s.list.length?`turn ${s.turn+1} of ${s.list.length}`:"clean up"}</b><button class="btn go" data-a="stshow" data-k="stations">${s.wait?"Open":`Open <span class="num" data-stclock></span>`}</button></div>`
  :`<div class="toolrow"><b>Stations</b><button class="btn" data-a="stations" data-k="stations">Set up</button></div>`};

const STDLG={stations(){
  const c=cls(),y=lvl(c),own=(prefs().stations||{})[y],list=own?own.list:STN[y],T=todayInfo(c.id),shop=plan(mins(c),T.n).find(p=>p[0]==="shop")[2];
  return{title:"Stations",go:"Show the crews",body:`<p>For a day with one panel and one bender. Each crew works at one station, and the timer says when to switch.</p>`
    +inp("list","One station on each line",list.join("\n"),{area:1,rows:6,hint:"Put the one that needs your eyes where you'll be standing."})
    +inp("mins","Minutes at each station",own?own.mins:Math.max(5,Math.floor(shop/list.length)),{type:"number",hint:`Work time today is about ${plural(shop,"minute")}.`})
    +`<p class="small soft">Today's crews stay together if there's a station for each. If not, the class gets split evenly.</p>`,
    save(f){const a=lines(f.list),m=Math.round(+f.mins);if(a.length<2||a.length>8)return"Use 2 to 8 stations, one on each line.";if(!(m>=1&&m<=180))return"Type how many minutes each crew gets.";
      const crews=stCrews(c.id,a.length),P=prefs();put("prefs",{...P,stations:{...P.stations,[y]:{list:a,mins:m}}},true);if(crews.length)setDay(c.id,{crews});
      ST={cls:c.id,date:today(),list:a,mins:m,crews,turn:0,wait:true,end:0};stSave();A.stshow()}}}};
const STA={stations(){unlock();openDlg("stations");return 0},
  stshow(){unlock();if(!ST)return;stOver=boardOn;boardOn=stOn=true;boardVid=false;goFull()},
  stgo(){unlock();if(!ST||Math.abs(Date.now()-stAt)<600)return 0;stGo()},stnext(){if(ST)stSwitch()},stmore(){if(ST)ST.end=Math.max(ST.end,Date.now())+12e4;stSave()},
  stclose(){stClose();render();return 0},stend(){ST=null;stSave();stClose();render();toast("Stations are done");return 0}};
