/* The wiring bench: students wire a job on the screen, turn on the breaker and see what happens.
   The planner and the student page both use it. Nothing here compares against a picture of the answer. It follows every wire
   from the panel, so a wrong connection does what it would really do: nothing works, the breaker trips, or it works and isn't safe. */
const BENCH=(()=>{
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),ic=KIT.ic,cap=s=>s[0].toUpperCase()+s.slice(1);
const NAME={b:"black",w:"white",r:"red",g:"bare ground",u:"blue",n:"green",o:"orange",v:"violet",m:"motor"},L=[-1,0],R=[1,0],U=[0,-1];
/* ---- the jobs ----
   cables: x and y where each one enters a box (m), and where it comes out in a second box (to).
   w = wires: [id, color, what it's joined to at its far end, x and y of the loose end, which cable end it comes out of]. "p" is a pigtail that starts at a screw.
   p = places a wire can go: [id, x, y, which way the wire comes in, look, name, how many wires fit].
   Year 2 and 3 jobs are in bench2.js. They bring their own drawing (art), buttons (btns, act), readings (meters) and checks (chk). */
const JOBS=[
{id:"recep",t:"Wire a receptacle",lesson:"l-recep",amp:20,vb:[600,590],goal:"Land one cable on a receptacle.",
  boxes:[[50,72,500,506]],cables:[{j:"y",n:"from the panel",m:[300,92]}],
  w:[["fb","b","H",190,196,0],["fw","w","N",300,206,0],["fg","g","G",410,196,0]],
  p:[["b1",372,372,R,"brass","top brass screw"],["b2",372,462,R,"brass","bottom brass screw"],["s1",228,372,L,"silver","top silver screw"],["s2",228,462,L,"silver","bottom silver screw"],["gr",228,522,L,"green","green screw"]],
  dev:[["recep",300,417]],link:[["b1","b2"],["s1","s2"]],loads:[{id:"r",h:"b1",n:"s1",g:"gr",t:"Receptacle"}],
  ans:{fb:"b1",fw:"s1",fg:"gr"},how:["Bare wire to the green screw.","White wire to a silver screw.","Black wire to a brass screw."],
  bugs:[{say:"A lamp works here, but a plug-in tester says something's wrong.",set:{fb:"s1",fw:"b1"}},{say:"Everything works, but a tester shows no ground.",set:{fg:null}},{say:"The breaker trips the second you turn it on.",set:{fg:"b2"}}]},
{id:"feed",t:"Pigtails",lesson:"l-makeup",amp:20,vb:[640,640],goal:"Feed this receptacle and the next one with wire nuts and pigtails.",
  boxes:[[30,72,580,556]],cables:[{j:"y",n:"from the panel",m:[150,92]},{j:"y",n:"to the next receptacle",m:[400,92]}],
  w:[["fb","b","H",92,190,0],["fw","w","N",150,204,0],["fg","g","G",208,190,0],["ob","b","Ob",342,190,1],["ow","w","Ow",400,204,1],["og","g","Og",458,190,1],
     ["pb","b","b1",506,400,"p"],["pw","w","s1",134,400,"p"],["pg","g","gr",134,556,"p"]],
  p:[["n1",190,304,U,"nut","left wire nut",4],["n2",320,304,U,"nut","middle wire nut",4],["n3",450,304,U,"nut","right wire nut",4]],
  fixed:[["b1",392,436,R,"brass"],["b2",392,526,R,"brass"],["s1",248,436,L,"silver"],["s2",248,526,L,"silver"],["gr",248,586,L,"green"]],
  dev:[["recep",320,481]],link:[["b1","b2"],["s1","s2"]],loads:[{id:"r",h:"b1",n:"s1",g:"gr",t:"This receptacle"},{id:"o",h:"Ob",n:"Ow",g:"Og",t:"The next one"}],
  ans:{fb:"n3",ob:"n3",pb:"n3",fw:"n1",ow:"n1",pw:"n1",fg:"n2",og:"n2",pg:"n2"},
  how:["Three bare wires under one nut: in, out, and the pigtail to the green screw.","Three whites under another.","Three blacks under the last one.","Now the next receptacle doesn't depend on this one's screws."],
  bugs:[{say:"This receptacle works. The next one is dead.",set:{ow:null}},{say:"The next receptacle works. This one is dead.",set:{pb:null}},{say:"The breaker trips the second you turn it on.",set:{fg:"n3"}},{say:"Both work, but a tester shows no ground at the next one.",set:{og:null}}]},
{id:"switch",t:"Switch a light",lesson:"l-switch",amp:15,vb:[660,620],goal:"Bring power to the switch, then on to the light.",
  boxes:[[8,96,372,510],[404,96,248,510]],cables:[{j:"w",n:"from the panel",m:[98,116]},{j:"w",n:"to the light",n2:"in the light's box",m:[284,116],to:[528,116]}],
  w:[["fb","b","H",44,214,0],["fw","w","N",98,226,0],["fg","g","G",152,214,0],["ob","b","Lb",230,214,1],["ow","w","Lw",284,226,1],["og","g","Lg",338,214,1],["pg","g","sg",56,440,"p"],
     ["lb","b","Lb",468,214,2],["lw","w","Lw",528,226,2],["lg","g","Lg",588,214,2]],
  p:[["n1",126,322,U,"nut","left wire nut",4],["n2",256,322,U,"nut","right wire nut",4],["a",250,424,R,"brass","top brass screw on the switch"],["c",250,504,R,"brass","bottom brass screw on the switch"],
     ["lh",598,372,R,"brass","brass screw on the light"],["ls",458,372,L,"silver","silver screw on the light"],["lgr",458,428,L,"green","green screw on the light"]],
  fixed:[["sg",130,530,L,"green"]],dev:[["switch",190,464,"s1",1],["light",528,392]],sw:[{id:"s1",t:"Switch",on:[["a","c"]],off:[]}],loads:[{id:"l",h:"lh",n:"ls",g:"lgr",t:"Light",lamp:1}],
  ans:{fg:"n1",og:"n1",pg:"n1",fw:"n2",ow:"n2",fb:"a",ob:"c",lb:"lh",lw:"ls",lg:"lgr"},
  how:["Join the bares, with the pigtail from the switch's green screw.","Join the two whites. They skip the switch.","Black from the panel goes on one brass screw. Black to the light goes on the other.","At the light: black to brass, white to silver, bare to green."],
  bugs:[{say:"The switch works, but the socket still has power with the switch off.",set:{fb:"n2",ob:"n2",fw:"a",ow:"c"}},{say:"The light comes on, but somebody got a shock from the metal shell around the bulb.",set:{lb:"ls",lw:"lh"}},{say:"Nothing works, and there's power at the switch.",set:{ow:null}},{say:"The breaker trips when you turn the switch on.",set:{fw:"c",ob:"n2"}},{say:"It works, but the metal on the switch isn't grounded.",set:{pg:null}}]},
{id:"three",t:"Three-way switches",lesson:"l-threeway",amp:15,vb:[680,680],goal:"Control one light from two places. The grounds are already made up.",
  boxes:[[8,150,324,518],[348,150,324,518]],cables:[{j:"w",n:"from the panel",m:[80,170]},{j:"w",n:"to the second switch",n2:"from the first switch",lab:"14-3 between the switches",m:[232,170],to:[448,170]},{j:"w",n:"to the light",m:[602,170],lamp:[602,58]}],
  w:[["fb","b","H",50,266,0],["fw","w","N",104,276,0],["ab","b","T1",176,266,1],["ar","r","T2",230,276,1],["aw","w","Tw",284,266,1],
     ["bb","b","T1",394,266,2],["br","r","T2",448,276,2],["bw","w","Tw",502,266,2],["lb","b","Lb",574,276,3],["lw","w","Lw",628,266,3]],
  p:[["n1",170,380,U,"nut","wire nut in the first box",4],["c1",230,570,R,"dark","dark common screw on the first switch"],["a1",110,484,L,"brass","left brass screw on the first switch"],["a2",230,484,R,"brass","right brass screw on the first switch"],
     ["n2",510,380,U,"nut","wire nut in the second box",4],["c2",450,570,L,"dark","dark common screw on the second switch"],["d1",450,484,L,"brass","left brass screw on the second switch"],["d2",570,484,R,"brass","right brass screw on the second switch"]],
  dev:[["switch",170,527,"s1",0],["switch",510,527,"s2",0]],made:[[50,344],[622,344]],
  sw:[{id:"s1",t:"First switch",on:[["c1","a1"]],off:[["c1","a2"]]},{id:"s2",t:"Second switch",on:[["c2","d1"]],off:[["c2","d2"]]}],loads:[{id:"l",h:"Lb",n:"Lw",t:"Light",lamp:1}],
  ans:{fw:"n1",aw:"n1",bw:"n2",lw:"n2",fb:"c1",ab:"a1",ar:"a2",bb:"d1",br:"d2",lb:"c2"},
  how:["Whites go together in each box.","Black from the panel goes on the dark common screw of the first switch.","The black and red between the switches are the travelers. They go on the brass screws at both ends.","Black to the light goes on the dark common screw of the second switch."],
  bugs:[{say:"The light only works when the first switch is one way.",set:{fb:"a1",ab:"c1"}},{say:"The light only works when the second switch is one way.",set:{lb:"d2",br:"c2"}},{say:"Nothing works from either switch, and the hots check out.",set:{bw:null}},{say:"The light only comes on when both switches are one certain way.",set:{ar:null}}]},
{id:"gfci",t:"GFCI, line and load",lesson:"l-gfci",amp:20,vb:[640,640],goal:"Wire a GFCI so it protects the next receptacle too. The grounds are already made up.",
  boxes:[[30,72,580,556]],cables:[{j:"y",n:"from the panel",m:[150,92]},{j:"y",n:"to the next receptacle",m:[400,92]}],
  w:[["fb","b","H",112,204,0],["fw","w","N",188,204,0],["ob","b","Ob",438,204,1],["ow","w","Ow",362,204,1]],
  p:[["ib",410,376,R,"brass","LINE brass screw",2],["iw",230,376,L,"silver","LINE silver screw",2],["ub",410,522,R,"brass","LOAD brass screw",2],["uw",230,522,L,"silver","LOAD silver screw",2]],
  dev:[["gfci",320,446]],made:[[540,236]],gf:{line:["ib","iw"],load:["ub","uw"]},loads:[{id:"r",h:"ib",n:"iw",t:"GFCI",face:1},{id:"o",h:"Ob",n:"Ow",t:"The next one"}],
  ans:{fb:"ib",fw:"iw",ob:"ub",ow:"uw"},how:["The cable from the panel goes on LINE: black to brass, white to silver.","The cable to the next receptacle goes on LOAD, the same way.","Turn it on, then press TEST. Both should go dead."],
  bugs:[{say:"Brand new GFCI. It's dead, and it won't reset.",set:{fb:"ub",fw:"uw",ob:"ib",ow:"iw"}},{say:"Both work. Press TEST, and the next receptacle stays on.",set:{ob:"ib",ow:"iw"}},{say:"It trips as soon as you plug anything into the next receptacle.",set:{ow:"iw"}},{say:"Both work, but a tester shows something wrong at the next one.",set:{ob:"uw",ow:"ub"}}]},
{id:"dryer",t:"A 240-volt dryer",lesson:"n-240",amp:30,pole:"two-pole",vb:[600,600],goal:"Land a four-wire cable on a dryer receptacle.",
  boxes:[[50,72,500,516]],cables:[{j:"o",n:"from the panel",m:[300,92]}],
  w:[["fb","b","H",150,200,0],["fr","r","H2",250,212,0],["fw","w","N",350,212,0],["fg","g","G",450,200,0]],
  p:[["x",172,400,L,"brass","brass screw marked X"],["y",428,400,R,"brass","brass screw marked Y"],["n",428,500,R,"silver","silver screw marked W"],["gr",172,500,L,"green","green screw marked G"]],
  dev:[["dryer",300,440]],loads:[{id:"d",t:"Dryer",v240:1}],
  ans:{fb:"x",fr:"y",fw:"n",fg:"gr"},how:["Bare wire to the green screw.","White to the silver screw marked W.","Black and red to X and Y. Either way round is fine."],
  bugs:[{say:"The drum light burned out the second it came on.",set:{fb:"n",fw:"x"}},{say:"The drum turns, but there's no heat.",set:{fr:null}},{say:"It runs, but current is coming back on the bare wire.",set:{fw:"gr",fg:"n"}}]}
];
const job=id=>JOBS.find(j=>j.id===id),mouths=j=>j.cables.flatMap(c=>c.to?[{at:c.m,n:c.n,j:c.j},{at:c.to,n:c.n2,j:c.j}]:[{at:c.m,n:c.n,j:c.j}]),post=(j,id)=>j.p.find(p=>p[0]===id);
const boxOf=(j,x)=>j.boxes.findIndex(b=>x>=b[0]&&x<=b[0]+b[2]),fits=(j,w,p)=>boxOf(j,w[3])===boxOf(j,p[1]); // a wire only reaches places in its own box
const wname=(j,w)=>w[6]||`${NAME[w[1]]} ${w[5]==="p"?"pigtail":"wire "+mouths(j)[w[5]].n}`;

/* ---- following the wires ----
   Everything joined with no load in between is one piece of metal. Find those pieces, then see which ones touch the panel. */
function trace(j,at,sw,set,more){ // more: anything else that's joined. at: where each wire is connected. sw: which switches are on. set: the GFCI is reset
  const up={},f=x=>{while(up[x]!==undefined)x=up[x];return x},join=(a,b)=>{const p=f(a),q=f(b);if(p!==q)up[p]=q};
  j.w.forEach(w=>{if(at[w[0]])join(w[2],at[w[0]])});(j.link||[]).forEach(([a,b])=>join(a,b));
  (j.sw||[]).forEach(s=>(sw[s.id]?s.on:s.off).forEach(([a,b])=>join(a,b)));if(j.gf&&set)j.gf.line.forEach((a,i)=>join(a,j.gf.load[i]));(more||[]).forEach(([a,b])=>join(a,b));
  const has={};["H","H2","N","G"].forEach(s=>{const k=f(s);(has[k]=has[k]||[]).push(s)});
  const src=x=>has[f(x)]||[],hot=x=>src(x).some(s=>s[0]==="H"),bad=Object.values(has).find(a=>a.length>1&&a.some(s=>s[0]==="H"));
  return{src,hot,neu:x=>src(x).includes("N"),gnd:x=>src(x).includes("G"),same:(a,b)=>f(a)===f(b),short:bad?bad.find(s=>s[0]!=="H")||"H":"",mixed:src("N").includes("G")}}
// what one load does: ok, rev (works, but backwards), gnd (current comes back on the ground), or dead
const look=(t,l)=>t.hot(l.h)&&t.neu(l.n)?"ok":t.neu(l.h)&&t.hot(l.n)?"rev":(t.hot(l.h)&&t.gnd(l.n))||(t.hot(l.n)&&t.gnd(l.h))?"gnd":"dead";
const combos=j=>(j.sw||[]).reduce((a,s)=>a.flatMap(c=>[{...c,[s.id]:false},{...c,[s.id]:true}]),[{}]);
// a newer GFCI only resets with the feed on LINE. It trips by itself if current goes out through it and comes back around it, or the other way round
function gfSet(j,at){if(!j.gf)return true;const t=trace(j,at,{},false),[a,b]=j.gf.line;return(t.hot(a)&&t.neu(b))||(t.neu(a)&&t.hot(b))}
function gfTrips(j,at){if(!j.gf||!gfSet(j,at))return false;const t=trace(j,at,{},false),o=j.loads[1];return look(trace(j,at,{},true),o)!=="dead"&&(t.src(o.h).length>0)!==(t.src(o.n).length>0)}

/* ---- what the teacher checks. Each one is "" when it's right, or says what's wrong ---- */
function loose(j,at){
  const w=j.w.find(x=>!at[x[0]]&&x[1]!=="g");if(w)return`The ${wname(j,w)} isn't connected yet.`;
  if(j.p.some(p=>p[4]==="nut"&&Object.values(at).filter(x=>x===p[0]).length===1))return"One of the wire nuts has only one wire in it, so it isn't joining anything.";
  return"Power isn't getting through. Start at the panel and follow the hot, one connection at a time."}
const metal=(t,g,what)=>t.hot(g)?`The ${what} is live. That can kill the next person who touches it.`:t.neu(g)&&!t.gnd(g)?`The neutral is on the ${what}. That metal should only ever connect to ground.`:!t.gnd(g)?`The ${what} isn't grounded. If a hot wire comes loose and touches it, the breaker may not trip.`:"";
const APART="The neutral and the ground touch here, so everyday current runs on the bare wires. They should only join at the service.",REV="Hot and neutral are swapped. It runs, but parts that should be safe to touch are live. Black goes to brass, white to silver.",ONG="Current is coming back on the bare wire instead of the white one. Every grounded metal part could give a shock.",FIRST="Get power to it first.";
function checks(j,at,st){
  if(j.chk)return j.chk(at,st||(B&&B.id===j.id?B.st:j.st?{...j.st}:{})).map(([n,why])=>({n,why:why||""}));
  const set=gfSet(j,at),all=combos(j).map(s=>({s,t:trace(j,at,s,set)})),t=all[0].t,o=[],add=(n,why)=>o.push({n,why:why||""});
  const pol=l=>{const a=all.map(x=>look(x.t,l));return a.includes("gnd")?ONG:a.includes("rev")?REV:a.every(x=>x==="dead")?FIRST:""};
  if(!j.sw&&!j.gf&&j.id!=="dryer"){j.loads.forEach(l=>add(l.t+(j.loads.length>1?(l.id==="r"?" works":" works too"):" has power"),look(t,l)==="dead"?loose(j,at):""));add("Hot on brass, neutral on silver",j.loads.map(pol).find(Boolean));
    add("The ground is connected",j.loads.map(l=>metal(t,l.g,l.id==="r"?"metal frame of the receptacle":"metal frame of the next receptacle")).find(Boolean));add("Neutral and ground stay apart",t.mixed||j.loads.some(l=>t.same(l.n,l.g)&&t.src(l.n).length)?APART:"")}
  if(j.sw){const l=j.loads[0],on=all.map(x=>look(x.t,l)!=="dead"),n=on.filter(Boolean).length,three=j.sw.length>1,flips=j.sw.every(s=>all.every((x,i)=>on[all.findIndex(y=>j.sw.every(z=>(y.s[z.id]!==x.s[z.id])===(z===s)))]!==on[i])),open=j.w.some(x=>!at[x[0]]&&x[1]!=="g");
    add(three?"Works from both switches, every time":"The switch turns it on and off",flips?"":!n||open?loose(j,at):n===all.length?"The light is on whatever the switch does. The switch has to break the hot on its way to the light.":"It only works in some positions. A traveler and a common are swapped on one of the switches. The common is the dark screw.");
    add("Off means dead at the light",!n?"Get the light working first.":all.some((x,i)=>!on[i]&&(x.t.hot(l.h)||x.t.hot(l.n)))?"With the switch off, the light still has a hot wire on it. The switch is breaking the white. Switch the black and join the whites.":"");
    add(three?"The black to the light is the hot one":"At the light, hot on brass",three&&pol(l)===REV?"The white wire to the light is the hot one, and the black is the neutral. Keep whites with whites.":pol(l)&&!n?"Get the light working first.":pol(l));
    const odd=j.w.find(w=>all.some(x=>w[1]==="g"?x.t.hot(w[2])||(x.t.neu(w[2])&&!x.t.gnd(w[2])):w[1]==="w"?x.t.hot(w[2]):x.t.neu(w[2])||x.t.gnd(w[2])));
    add("Every color does its own job",!odd?"":odd[1]==="g"?"A bare wire is carrying current. Bare is only ever for ground.":odd[1]==="w"?"A white wire is hot. Keep white for the neutral, so the next person can trust it.":`A ${NAME[odd[1]]} wire is being used as the neutral or the ground. Keep black and red for the hots.`);
    if(!three){add("Every ground is connected",metal(t,"lgr","metal on the light")||metal(t,"sg","metal on the switch"));add("Neutral and ground stay apart",all.some(x=>x.t.mixed||(x.t.same("ls","lgr")&&x.t.src("ls").length))?APART:"")}}
  if(j.gf){const[g,d]=j.loads,open=trace(j,at,{},false),trip=gfTrips(j,at),GF="Get the GFCI to reset first.";
    add("The GFCI resets and has power",set?"":open.hot("ub")||open.hot("uw")?"The feed is on LOAD. A newer GFCI won't reset that way. The cable from the panel goes on LINE.":loose(j,at));
    add("The next receptacle has power",trip?"It trips as soon as you plug something in. One wire to the next receptacle is on LINE and the other is on LOAD, so the GFCI sees current go out and not come back.":look(t,d)!=="dead"?"":!set&&at.ob&&at.ow?GF:loose(j,at));
    add("TEST turns off both",!set?GF:trip?"Put both wires to the next receptacle on LOAD.":look(t,d)==="dead"?"Get power to the next receptacle first.":open.hot(d.h)||open.hot(d.n)?"Press TEST and the next receptacle stays on. It's on LINE, so nothing protects it. Move it to LOAD.":"");
    add("Hot on brass, neutral on silver",look(t,g)==="rev"||look(t,d)==="rev"?REV:!set?FIRST:"")}
  if(j.id==="dryer"){const h=["x","y"].filter(t.hot);
    add("240 volts for the heat",h.length===2?"":t.hot("n")||t.hot("gr")?"One of the hots is in the wrong place. The hots go on X and Y.":h.length?"Only one hot is on X and Y, so there are 120 volts where the heater needs 240.":loose(j,at));
    add("120 volts for the light and the motor",t.hot("n")?"A hot is on W, the neutral. Parts made for 120 volts would get 240 and burn out.":t.neu("n")?"":t.gnd("n")?ONG:"The white isn't on W, so the 120-volt parts have no way back.");
    add("The ground is connected",metal(t,"gr","metal case of the dryer"));add("Neutral and ground stay apart",t.gnd("n")||t.neu("gr")?APART:"")}
  return o}
const shorts=(j,at)=>!j.chk&&combos(j).some(s=>trace(j,at,s,gfSet(j,at)).short),right=(j,at,st)=>!shorts(j,at)&&checks(j,at,st).every(c=>!c.why);

/* ---- what's on the bench now ---- */
const KEY="roughin.bench",TAP="Tap a wire to pick it up.";let done={};try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const pw=j=>j.pw||"breaker"; // what turns this job on
let B=null,drag=null;
function load(id,bug){const j=job(id)||JOBS[0],at={};if(bug!==undefined)Object.assign(at,j.ans,j.bugs[bug].set);
  B={id:j.id,at,sel:"",on:false,sw:Object.fromEntries((j.sw||[]).map(s=>[s.id,false])),set:true,st:{...j.st,...(bug!==undefined&&j.bugs[bug].st)},bug,trip:"",shown:false,warn:false,tips:false,msg:bug===undefined?TAP:`Turn on the ${pw(j)} and see what it does.`}}
const J=()=>job(B.id),now=()=>{const j=J();return j.now?j.now(B.at,B.st):trace(j,B.at,B.sw,B.set)};
function save(){const k=B.bug===undefined?B.id:B.id+"-fix";if(!done[k]){done[k]=1;try{localStorage.setItem(KEY,JSON.stringify(done))}catch{}}}
function power(){
  const j=J();if(B.sel)B.sel="";B.on=!B.on;B.trip="";if(!B.on){if(j.off)j.off(B.st);B.msg=`The ${pw(j)} is off. Tap a wire to move it.`;return}
  B.set=gfSet(j,B.at)&&!gfTrips(j,B.at);if(j.go)j.go(B.at,B.st);const s=now().short;if(s)return pop(s);
  if(right(j,B.at)){B.msg=(B.shown?"This is how it goes together.":B.bug===undefined?"That's right. Everything checks out.":"You found it. Everything checks out.")+(j.sw?" Try the switch.":j.gf?" Now press TEST.":j.tip?" "+j.tip:"");if(!B.shown)save()}
  else B.msg=`Something isn't right yet. Turn the ${pw(j)} off before you move a wire.`}
function pop(s){B.on=false;B.trip={N:"the neutral",G:"ground",H:"the other hot"}[s]||s;if(J().off)J().off(B.st);B.msg="The breaker tripped."}
function flip(id){B.sw[id]=!B.sw[id];if(B.on){const s=now().short;if(s)pop(s)}else B.msg="Switch flipped. The breaker is off, so nothing happens yet."}
function test(on){const j=J();if(!B.on){B.msg="Turn on the breaker first. These buttons need power.";return}if(!on){B.set=false;B.msg="TEST pressed. See what still has power, then press RESET.";return}
  B.set=gfSet(j,B.at)&&!gfTrips(j,B.at);B.msg=B.set?"Reset. The power is back.":"It won't reset."}
const count=id=>Object.values(B.at).filter(x=>x===id).length,full=p=>count(p[0])>=(p[6]||1);
function pickup(id){if(B.on){B.msg=`Stop. The ${pw(J())} is on. Turn it off before you touch a wire.`;B.warn=true;return}
  B.trip="";if(B.sel===id&&!B.at[id]){B.sel="";B.msg=TAP;return}B.sel=id;B.at[id]=null;B.msg=cap(wname(J(),J().w.find(w=>w[0]===id)))+". Tap where it goes."}
function land(id){const p=post(J(),id);if(!B.sel||!p||!fits(J(),J().w.find(w=>w[0]===B.sel),p))return;if(full(p)){B.msg=p[4]==="nut"?"That nut is full. Use another one.":p[6]?"There are already two wires there.":"Only one wire goes under a screw. Pick another place.";return}
  B.at[B.sel]=id;B.sel="";const n=J().w.filter(x=>!B.at[x[0]]).length;B.msg="It's on the "+p[5]+". "+(n?n+(n===1?" wire":" wires")+" to go.":`Every wire is connected. Turn on the ${pw(J())}.`)}

/* ---- drawing it ---- */
const INK={b:["#15191b","#5a656a"],w:["#f1f1ea","#ffffff"],r:["#c5281e","#f18378"],g:["#bb713a","#f2b984"],u:["#1f5fc4","#86b4ff"],n:["#1f8a4c","#83dfa8"],o:["#e0761f","#ffc08a"],v:["#7a45c2","#c4a0f5"],m:["#4b5960","#a3b1b7"]},JK={y:["#e9b31d","#ffe08a","#9c7006"],w:["#e6e4db","#ffffff","#9f9c90"],o:["#e0761f","#ffbb80","#94460a"],k:["#2b3336","#6d7a80","#0b0f11"],r:["#c5281e","#f18378","#7c120b"],s:["#9fabb0","#eef3f4","#616d72"],g:["#bb713a","#f2b984","#5e3416"]};
const grad=(id,a,x=0,y=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${y}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const DEFS=`<defs>${grad("bBox",[[0,"#2b659a"],[1,"#1a466f"]])}${grad("bLip",[[0,"#7fb9e8"],[1,"#29639a"]],1)}${grad("bIvory",[[0,"#ffffff"],[1,"#d6dad6"]],1)}${grad("bSteel",[[0,"#8d989d"],[.4,"#e8edef"],[1,"#7d888d"]],1,0)}${grad("bNut",[[0,"#a51d14"],[.35,"#ff8172"],[1,"#8c140d"]],1,0)}${grad("bGnut",[[0,"#1d7a42"],[.35,"#7fe0a5"],[1,"#125a2e"]],1,0)}${grad("bThread",[[0,"#94681a"],[.35,"#ffe39b"],[1,"#7d5608"]],1,0)}
${[["brass","#fff0b8","#d3a02c","#7d5608"],["silver","#ffffff","#bcc5c9","#6d777c"],["green","#b4f5cb","#2e9a59","#0f5229"],["dark","#8f806e","#3d3329","#120d08"]].map(([n,a,b,c])=>`<radialGradient id="b-${n}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join("")}
<radialGradient id="bGlow"><stop offset="0" stop-color="#ffeeb8" stop-opacity=".95"/><stop offset=".3" stop-color="#ffcf5a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb21f" stop-opacity="0"/></radialGradient>
<filter id="bSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#020a12" flood-opacity=".5"/></filter></defs>`;
const rr=(x,y,w,h,r,f,m="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${m}/>`,txt=(x,y,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${c}">${s}</text>`,line=(d,c,w,m="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
const box=([x,y,w,h])=>`<g filter="url(#bSh)">${rr(x,y,w,h,26,"url(#bLip)")}</g>${rr(x+9,y+9,w-18,h-18,18,"url(#bBox)",'stroke="#0a2742" stroke-width="3" stroke-opacity=".6"')}`;
const sheath=(d,j)=>line(d,JK[j][2],34)+line(d,JK[j][0],29)+line(d,JK[j][1],6,'stroke-opacity=".7" transform="translate(-7 -3)"');
const slots=(x,y,f)=>`${rr(x-22,y-17,7,25,2,f)}${rr(x+16,y-14,6,20,2,f)}<path d="M${x-7} ${y+25}v-7a7 7 0 0 1 14 0v7z" fill="${f}"/>`;
const bulb=(x,y,on)=>`${rr(x-17,y-8,34,30,5,"url(#bThread)")}${[0,8,16].map(d=>line(`M${x-17} ${y+d}h34`,"#5e4108",2,'stroke-opacity=".55"')).join("")}<path d="M${x-17} ${y+22}c0 15-24 22-24 48a41 41 0 0 0 82 0c0-26-24-33-24-48z" fill="${on?"#fff4cb":"#dfeaf0"}" fill-opacity="${on?1:.28}" stroke="${on?"#ffdc7a":"#e2ecf0"}" stroke-width="2.500"/>${line(`M${x-9} ${y+24}l-5 42 7-9 7 9 7-9 7 9-5-42`,on?"#ff9d1c":"#8b979c",2.5)}`;
const DEV={
  recep:(x,y)=>`<g filter="url(#bSh)">${rr(x-17,y-144,34,288,9,"url(#bSteel)")}${rr(x-54,y-114,108,228,17,"url(#bIvory)")}</g>${[-51,51].map(d=>`${rr(x-38,y+d-39,76,78,30,"#fcfcf9",'stroke="#b5bbb7" stroke-width="2"')}${slots(x,y+d,"#23292c")}`).join("")}`,
  switch(x,y,id,single){const on=B.sw[id];return`<g filter="url(#bSh)">${rr(x-16,y-108,32,216,8,"url(#bSteel)")}${rr(x-44,y-84,88,168,14,"url(#bIvory)")}</g>${rr(x-16,y-33,32,66,7,"#c3c9c6",'stroke="#8f9794" stroke-width="2"')}${rr(x-11,on?y-41:y-2,22,43,7,"#ffffff",'stroke="#7e8784" stroke-width="2"')}${single?txt(x,y-54,"ON","dv")+txt(x,y+66,"OFF","dv"):""}`},
  light(x,y){const on=lampOn();return`${on?`<circle class="glow" cx="${x}" cy="${y+80}" r="170" fill="url(#bGlow)"/>`:""}<g filter="url(#bSh)"><circle cx="${x}" cy="${y}" r="54" fill="url(#bIvory)"/></g><circle cx="${x}" cy="${y}" r="33" fill="#cbd1ce"/>${bulb(x,y+16,on)}`},
  gfci:(x,y)=>`<g filter="url(#bSh)">${rr(x-17,y-154,34,308,9,"url(#bSteel)")}${rr(x-70,y-124,140,248,14,"url(#bIvory)")}</g>${rr(x-49,y-109,98,218,12,"#fcfcf9",'stroke="#b5bbb7" stroke-width="2"')}${slots(x,y-68,"#23292c")}${slots(x,y+66,"#23292c")}${rr(x-41,y-18,39,30,5,"#20272a")}${rr(x+2,y-18,39,30,5,"#b8322a")}${txt(x-21.5,y+1.5,"TEST","dt")}${txt(x+21.5,y+1.5,"RESET","dt")}<circle cx="${x+36}" cy="${y-94}" r="5.500" fill="${B.on&&B.set?"#2fd07b":"#a5adaa"}"/>
    ${[-1,1].map(s=>rr(x+s*103-30,y-46,60,24,6,"#0c2942")+txt(x+s*103,y-28,"LINE","ln")+rr(x+s*103-30,y+100,60,24,6,"#ffc21f")+txt(x+s*103,y+118,"LOAD","ln k")).join("")}`,
  dryer:(x,y)=>`<g filter="url(#bSh)">${rr(x-108,y-112,216,224,30,"#262e31")}</g><circle cx="${x}" cy="${y}" r="88" fill="#394347" stroke="#0c1012" stroke-width="3"/>${rr(x-53,y-32,11,46,3,"#05080a")}${rr(x+42,y-32,11,46,3,"#05080a")}<path d="M${x-15} ${y+30}h31v12h-19v18h-12z" fill="#05080a"/><circle cx="${x}" cy="${y-50}" r="12" fill="#05080a"/>${txt(x-72,y-1,"X","dx")}${txt(x+72,y-1,"Y","dx")}${txt(x+36,y+58,"W","dx")}${txt(x-28,y-46,"G","dx")}`
};
const lampOn=()=>B.on&&look(now(),J().loads[0])!=="dead";
const METAL={brass:"#c9982d",silver:"#aab4b8",green:"#2a8b51",dark:"#4a4035"};
const tab=(p,k)=>rr(p[3][0]>0?p[1]-30:p[1],p[2]-12,30,24,3,METAL[k],'stroke="#0a1116" stroke-opacity=".35" stroke-width="1.500"');
const screw=(p,k)=>`<circle cx="${p[1]}" cy="${p[2]}" r="15.500" fill="url(#b-${k})" stroke="#0a1116" stroke-opacity=".6" stroke-width="2"/>${line(`M${p[1]-8} ${p[2]-4}l16 8`,"#0a1116",3.5,'stroke-opacity=".6"')}`;
const bar=p=>`<g filter="url(#bSh)">${rr(p[1]-76,p[2]-19,152,38,7,"url(#bSteel)",'stroke="#4d585d" stroke-width="1.500"')}</g>${BAR.map(d=>`<circle cx="${p[1]+d}" cy="${p[2]}" r="12" fill="url(#b-${p[7]||"silver"})" stroke="#0a1116" stroke-opacity=".6" stroke-width="2"/>${line(`M${p[1]+d-6} ${p[2]-3}l12 6`,"#0a1116",3,'stroke-opacity=".6"')}`).join("")}`;
const nut=(x,y,f="url(#bNut)",e="#5d0d08",s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-25 -20h50l-10 52q-15 9-30 0z" fill="${f}" stroke="${e}" stroke-width="2"/>${[-13,-4.5,4.5,13].map(d=>line(`M${d} -12L${d*.66} 28`,e,2.5,'stroke-opacity=".5"')).join("")}<ellipse cy="-20" rx="25" ry="6.500" fill="${e}"/></g>`;
const BAR=[-51,-17,17,51]; // where the screws are on a bar
const from=(j,w)=>{if(w[5]==="p"){const f=j.fixed.find(p=>p[0]===w[2]);return[f[1],f[2],f[3]]}const a=mouths(j)[w[5]].at;return[a[0]+({b:-8,w:0,g:8,r:4}[w[1]]||0),a[1]+8,null]};
function ends(j){ // where the end of every wire is now, and which way it points
  const n={};return Object.fromEntries(j.w.map(w=>{const id=w[0],p=B.at[id]&&post(j,B.at[id]);if(!p)return[id,{x:w[3],y:w[4],d:U}];const k=n[p[0]]=(n[p[0]]||0)+1;
    return[id,p[4]==="nut"?{x:p[1]+[-14,0,14,7][k-1],y:p[2]-18,d:U,p}:p[4]==="bar"?{x:p[1]+BAR[k-1],y:p[2]-3,d:p[3],p}:{x:p[1]+p[3][0]*2,y:p[2]+(k>1?12:-3),d:p[3],p}]}))}
function route(j,w,e){const[a,b,d]=from(j,w),k=Math.max(30,Math.min(96,Math.hypot(e.x-a,e.y-b)*.45));return`M${a} ${b}C${d?a+d[0]*k:a} ${d?b:b+k} ${e.x+e.d[0]*k} ${e.y+e.d[1]*k} ${e.x} ${e.y}`}
function draw(){
  const z=innerWidth<560?1.36:1,j=J(),E=ends(j),t=now(),nuts=j.p.filter(p=>p[4]==="nut"),screws=[...j.p.filter(p=>p[4]!=="nut"&&p[4]!=="bar"),...(j.fixed||[]).filter(p=>p[4]!=="end")],bars=j.p.filter(p=>p[4]==="bar"),all=Object.fromEntries(screws.map(p=>[p[0],p]));
  const ww=w=>{const e=drag&&drag.id===w[0]&&drag.moved?{x:drag.x,y:drag.y,d:U}:E[w[0]],d=route(j,w,e),c=INK[w[1]],g=w[1]==="g",s=B.sel===w[0];
    return`<g class="wr${s?" sel":""}${B.on&&t.hot&&t.hot(w[2])?" live":""}"><path class="hv" d="${d}"/>${line(d,"#04101a",g?10:14,'stroke-opacity=".6"')}${line(d,c[0],g?6.5:10)}${line(d,c[1],2,'stroke-opacity=".8" transform="translate(-2 -1)"')}${e.p?"":`<g class="tip"><circle cx="${e.x}" cy="${e.y}" r="13" fill="${c[0]}" stroke="#04101a" stroke-opacity=".6" stroke-width="2"/><circle cx="${e.x}" cy="${e.y}" r="6.500" fill="#eba566" stroke="#8a4a18" stroke-width="1.500"/></g>`}${w[7]&&!e.p?`<g>${rr(e.x-13*z,e.y+17,26*z,22*z,5,"#fdf6d8",'stroke="#0a1116" stroke-opacity=".5"')}${txt(e.x,e.y+17+16.500*z,w[7],"tg")}</g>`:""}</g>`};
  const hook=p=>`<circle cx="${p[1]}" cy="${p[2]}" r="19" fill="none" stroke="#d98c4d" stroke-width="5" stroke-dasharray="92 28" transform="rotate(${p[3][0]>0?-35:145} ${p[1]} ${p[2]})"/>`;
  const label=(x,y,s,mid)=>`<g>${rr(mid?x-(s.length*3.750+10)*z:x,y-18*z,(s.length*7.500+20)*z,27*z,8,"rgba(5,9,11,.78)")}<text x="${mid?x:x+10*z}" y="${y+1}" class="cl"${mid?' text-anchor="middle"':""}>${s}</text></g>`;
  const cable=c=>c.bare?line(`M${c.m[0]} ${c.m[1]}V${c.top}`,INK.g[0],9)+line(`M${c.m[0]} ${c.m[1]}V${c.top}`,INK.g[1],2.5,'stroke-opacity=".8" transform="translate(-2 0)"')+label(c.m[0]+(c.side||24),c.ly||32,c.n):c.to?sheath(`M${c.m[0]} ${c.m[1]}V${c.m[1]-36}q0 -32 32 -32H${c.to[0]-32}q32 0 32 32V${c.to[1]}`,c.j)+label((c.m[0]+c.to[0])/2,c.m[1]-90,c.lab||c.n,1):c.lamp?sheath(`M${c.m[0]} ${c.m[1]}V${c.lamp[1]+34}`,c.j):sheath(`M${c.m[0]} ${c.m[1]}V-70`,c.j)+label(c.m[0]+(c.side||24),c.ly||32,c.n);
  const top=j.cables.filter(c=>c.lamp).map(c=>{const on=lampOn(),[x,y]=c.lamp;return`${on?`<circle class="glow" cx="${x}" cy="${y-12}" r="112" fill="url(#bGlow)"/>`:""}<g transform="translate(${x} ${y+24}) scale(.62 -.62)">${bulb(0,0,on)}</g>`}).join("");
  const clamp=m=>`<path d="M${m.at[0]-16.5} ${m.at[1]-22}h33v14q0 9-9 9h-15q-9 0-9-9z" fill="${JK[m.j][0]}" stroke="${JK[m.j][2]}" stroke-width="2.500"/>`+rr(m.at[0]-26,m.at[1]-24,52,12,5,"#0f3a60");
  const held=w=>B.at[w[0]]&&w[0]!==B.sel,hit=(k,id,x,y,r,l,m)=>`<g class="hit ${m}" data-b="${k}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(l)}"><circle cx="${x}" cy="${y}" r="${r}"/></g>`;
  const hits=(B.sel?j.p.filter(p=>fits(j,j.w.find(w=>w[0]===B.sel),p)).map(p=>hit("post",p[0],p[1],p[2]+(p[4]==="nut"?4:0),p[4]==="nut"?37:p[4]==="bar"?46:27,"Put it on the "+p[5],"post"+(full(p)?" no":""))).join(""):"")
    +j.w.map(w=>{const e=E[w[0]];return hit("wire",w[0],e.x,e.p&&e.p[4]==="nut"?e.y-14:e.y,21,cap(wname(j,w))+(e.p?", on the "+e.p[5]:", loose"),"wire"+(B.sel&&B.sel!==w[0]&&e.p?" off":""))}).join("")
    +j.dev.map(d=>d[0]==="switch"?hit("sw",d[3],d[1],d[2],38,"Flip the "+j.sw.find(s=>s.id===d[3]).t.toLowerCase(),"dev"):d[0]==="gfci"?hit("test","",d[1]-21.5,d[2]-3,20,"TEST button","dev")+hit("reset","",d[1]+21.5,d[2]-3,20,"RESET button","dev"):"").join("")+(j.hits?j.hits(B.st).map(h=>hit("do",h[0],h[1],h[2],h[3],h[4],"dev")).join(""):"");
  return`<svg viewBox="0 0 ${j.vb[0]} ${j.vb[1]}" role="group" aria-label="${esc(j.t)}: the box, the wires and the screws">${DEFS}${j.cables.map(cable).join("")}${top}${j.boxes.map(box).join("")}${mouths(j).map(clamp).join("")}
  ${(j.made||[]).map(([x,y])=>`${[-9,0,9].map(d=>line(`M${x+d*1.3} ${y-44}Q${x+d*1.2} ${y-24} ${x+d*.5} ${y-12}`,INK.g[0],5)).join("")}${nut(x,y,"url(#bGnut)","#0c4423",.74)}`).join("")}
  ${(j.link||[]).map(([a,b])=>{const p=all[a],q=all[b];return rr(p[1]+(p[3][0]>0?-24:12),p[2]-12,12,q[2]-p[2]+24,3,METAL[p[4]])}).join("")}${screws.map(p=>tab(p,p[4])).join("")}${j.art?j.art(B.st,B.on,B.at):""}${j.dev.map(d=>DEV[d[0]](...d.slice(1))).join("")}${bars.map(p=>bar(p)).join("")}${screws.map(p=>screw(p,p[4])).join("")}
  ${j.w.filter(held).map(ww).join("")}${j.p.filter(p=>p[4]!=="nut"&&p[4]!=="bar"&&count(p[0])).map(hook).join("")}${bars.map(p=>BAR.slice(0,count(p[0])).map(d=>`<circle cx="${p[1]+d}" cy="${p[2]}" r="14" fill="none" stroke="#d98c4d" stroke-width="5"/>`).join("")).join("")}${(j.fixed||[]).filter(p=>p[4]!=="end"&&j.w.some(w=>w[5]==="p"&&w[2]===p[0])).map(hook).join("")}${nuts.map(p=>nut(p[1],p[2])).join("")}${j.top?j.top(B.st,B.on,B.at):""}${j.w.filter(w=>!held(w)).map(ww).join("")}${hits}</svg>`}
const btn=(k,t,c="btn",x="")=>`<button type="button" class="${c}" data-b="${k}" ${x}>${t}</button>`;
function meter(l){const j=J(),t=now();if(!B.on)return["Off",""];
  if(l.v240){const h=["x","y"].filter(t.hot).length;return t.hot("n")?["240 volts on 120-volt parts","bad"]:h===2?t.neu("n")?["240 and 120 volts","good"]:["240 volts, bad neutral","bad"]:h?["Only 120 volts","bad"]:["No power",""]}
  if(l.face&&!B.set)return["No power",""];const k=look(t,l);if(l.lamp)return k==="dead"?["Off",""]:k==="ok"?["On","good"]:["On, but wired wrong","bad"];if(k==="dead"&&j.gf&&gfTrips(j,B.at))return["Trips the GFCI","bad"];
  return{ok:["Has power","good"],rev:["Hot and neutral swapped","bad"],gnd:["Coming back on the ground","bad"],dead:["No power",""]}[k]}
function ctl(){const j=J();return`<p class="bsay${B.trip||B.warn?" bad":""}" role="status">${esc(B.msg)}</p><div class="brow"><button type="button" class="bbrk${B.on?" on":""}${B.trip?" trip":""}" data-b="power" aria-pressed="${B.on}"><span class="bk"><i></i></span><span><b>${B.trip?"Tripped":cap(pw(j))+(B.on?" on":" off")}</b>${j.amp?j.amp+" amps":j.volt||""}${j.pole?", "+j.pole:""}</span></button>
  ${(j.sw||[]).map(s=>btn("sw",j.sw.length>1?s.t:"Flip the switch","btn",`data-id="${s.id}" aria-label="Flip the ${s.t.toLowerCase()}"`)).join("")}${j.gf?btn("test","TEST")+btn("reset","RESET"):""}${j.btns?j.btns(B.st).map(([id,t])=>btn("do",esc(t),"btn",`data-id="${id}"`)).join(""):""}</div><div class="bmt">${j.meters?j.meters(B.at,B.st,B.on).map(([t,v,c])=>`<span class="${c||""}"><i></i>${esc(t)}<b>${esc(v)}</b></span>`).join(""):j.loads.map(l=>{const s=meter(l);return`<span class="${s[1]}"><i></i>${esc(l.t)}<b>${s[0]}</b></span>`}).join("")}</div>`}
function side(){
  const j=J(),ck=B.on?checks(j,B.at):[],ok=ck.length>0&&ck.every(c=>!c.why),yr=j.yr||1,mine=JOBS.filter(x=>(x.yr||1)===yr),years=[...new Set(JOBS.map(x=>x.yr||1))],nx=JOBS[(JOBS.indexOf(j)+1)%JOBS.length],fix=B.bug!==undefined,won=ok&&!B.shown;
  return`${years.length>1?`<div class="seg yrs" role="group" aria-label="Year of the course">${years.map(y=>`<button type="button" data-b="year" data-id="${y}" aria-pressed="${y===yr}">Year ${y}</button>`).join("")}</div>`:""}<nav class="bjobs" aria-label="Jobs">${mine.map((x,i)=>`<button type="button" data-b="job" data-id="${x.id}"${x===j?' aria-current="true"':""}><i>${done[x.id]?ic("check"):i+1}</i>${esc(x.t)}</button>`).join("")}</nav>
  <section class="card stack">${fix?`<div class="stack tight"><p class="kind concern">Find the fault</p><h2>${esc(j.bugs[B.bug].say)}</h2></div><p class="soft">Somebody wired this wrong. Turn it on, see what it does, then fix it.</p>`:`<div class="stack tight"><h2>${esc(j.t)}</h2><p>${esc(j.goal)}</p></div>`}
  ${B.trip?`<div class="say trip"><b>The breaker tripped.</b> ${j.trip||"A hot wire is touching"} ${B.trip}. Find where they meet before you turn it back on.</div>`:""}
  ${ck.length?`<ul class="bck">${ck.map(c=>`<li class="${c.why?"no":"yes"}">${ic(c.why?"x":"check")}<span><b>${esc(c.n)}</b>${c.why?`<span>${esc(c.why)}</span>`:""}</span></li>`).join("")}</ul>`:""}
  ${won?`<div class="row">${btn("fault",fix?"Find another fault":"Now find a fault","btn go")}${btn("job","Next: "+esc(nx.t),"btn",`data-id="${nx.id}"`)}</div>`:""}
  ${fix?"":`<details class="mini"${B.tips?" open":""}><summary data-b="tips"><span class="t">How it goes together</span><span>${ic("chev","chev")}</span></summary><ol>${j.how.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></details>`}
  <div class="row">${btn("again","Start over")}${won?"":btn("fault",fix?"A different fault":"Find a fault")}${fix?"":btn("show","Show me","btn bare")}</div></section>
  <p class="small soft">In the shop, test it dead first, and have your teacher check it before anybody turns it on.</p>`}
const first=y=>{const a=JOBS.filter(j=>(j.yr||1)===y);return(a.find(j=>!done[j.id])||a[0]||JOBS[0]).id};
let byr=0,held=false; // byr = the year the page asked for last.  held = a lesson just picked the job
const html=y=>{if(!B||(!held&&y!==byr))load(first(y||1));held=false;byr=y;requestAnimationFrame(()=>KIT.inView(".bjobs"));return`<div class="bench"><section class="stage bstage"><div class="bsvg">${draw()}</div><div class="bctl">${ctl()}</div></section><div class="bside">${side()}</div></div>`};
function paint(){const r=document.querySelector(".bench");if(!r)return;const f=document.activeElement,k=f&&r.contains(f)&&f.dataset.b?[f.dataset.b,f.dataset.id||""]:null;
  r.querySelector(".bsvg").innerHTML=draw();r.querySelector(".bctl").innerHTML=ctl();r.querySelector(".bside").innerHTML=side();B.warn=false;
  if(k){const q=s=>r.querySelector(s),e=k[0]==="wire"&&B.sel?q('[data-b="post"]:not(.no)'):[...r.querySelectorAll(`[data-b="${k[0]}"]`)].find(x=>(x.dataset.id||"")===k[1])||q('[data-b="wire"]:not(.off)');if(e)e.focus({preventScroll:true})}}
const ACT={wire:pickup,post:land,power,sw:flip,test:()=>test(false),reset:()=>test(true),job:id=>load(id),year:y=>load(first(+y)),do:id=>J().act(id,B),again:()=>load(B.id,B.bug),tips(){B.tips=!B.tips},
  fault(){const n=J().bugs.length;load(B.id,B.bug===undefined?Math.floor(Math.random()*n):(B.bug+1)%n)},show(){const st=B.bug===undefined?B.st:null;load(B.id);const j=J();if(st&&j.keep)j.keep.forEach(k=>{B.st[k]=st[k]});B.at={...(j.ansOf?j.ansOf(B.st):j.ans)};B.shown=true;B.msg=`This is one right way to do it. Turn on the ${pw(j)}.`}};
const run=(k,id)=>{if(!B||!Object.hasOwn(ACT,k))return;ACT[k](id);paint();KIT.inView(".bjobs");if(k==="job"||k==="fault"||k==="year"){const s=document.querySelector(".bstage");if(s&&s.getBoundingClientRect().top<0)s.scrollIntoView({block:"start"})}};
const canvas=()=>document.querySelector(".bsvg svg"),pt=e=>{const m=canvas().getScreenCTM().inverse();return{x:e.clientX*m.a+m.e,y:e.clientY*m.d+m.f}};
function near(p,kinds,max){let b=null,d=max;document.querySelectorAll(".bsvg .hit").forEach(h=>{if(!kinds.includes(h.dataset.b)||h.classList.contains("off"))return;const c=h.firstElementChild,q=Math.hypot(p.x-c.cx.baseVal.value,p.y-c.cy.baseVal.value);if(q<d){d=q;b=h}});return b}
document.addEventListener("click",e=>{const b=e.target.closest(".bench [data-b]");if(!b||(b.closest("svg")&&e.detail))return;if(b.tagName==="SUMMARY")e.preventDefault();run(b.dataset.b,b.dataset.id)});
document.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest(".bsvg .hit");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();run(b.dataset.b,b.dataset.id)}if(e.key==="Escape"&&B&&B.sel&&canvas()){B.sel="";B.msg=TAP;paint()}});
/* tap a wire and then a screw, or drag the wire there. Whatever is closest to the finger wins, so nobody has to be exact */
document.addEventListener("pointerdown",e=>{if(!e.target.closest||!e.target.closest(".bsvg svg")||e.button)return;const p=pt(e),h=near(p,["wire","sw","do","test","reset",...(B.sel?["post"]:[])],46);
  drag={x0:p.x,y0:p.y,x:p.x,y:p.y,sx:e.clientX,sy:e.clientY,h:h?[h.dataset.b,h.dataset.id]:null,id:h&&h.dataset.b==="wire"&&!B.on?h.dataset.id:"",moved:false}});
document.addEventListener("pointermove",e=>{if(!drag||!drag.id||!canvas())return;const p=pt(e);drag.x=p.x;drag.y=p.y;if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>9){drag.moved=true;if(B.sel!==drag.id||B.at[drag.id]){B.sel="";pickup(drag.id)}}
  if(drag.moved)document.querySelector(".bsvg").innerHTML=draw()});
document.addEventListener("pointerup",e=>{const d=drag;drag=null;if(!d||!canvas())return;if(d.moved){const h=near(pt(e),["post"],56);if(h)land(h.dataset.id);else{B.sel="";B.msg=TAP}paint()}else if(d.h&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<14)run(...d.h)});
document.addEventListener("pointercancel",()=>{const d=drag;drag=null;if(d&&d.moved&&canvas()){B.sel="";paint()}});
return{add:f=>JOBS.push(...f({trace,loose,look,metal,R,L,U,rr,txt,line,grad,nut,paint,pop,REV,cur:()=>B})),html,pick:(id,b)=>{load(id,b);held=true},of:l=>(JOBS.find(j=>j.lesson===l)||{}).id||"",jobs:JOBS,done:()=>JOBS.filter(j=>done[j.id]).length,checks,right,shorts,fits}})();
