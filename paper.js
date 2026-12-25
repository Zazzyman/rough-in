/* Everything that prints: worksheets, quick checks, step tests, the safety agreement, plans for a sub,
   check-off sheets, skills lists and plans. Uses the helpers in index.html. The student page doesn't load this file. */

const PAPERCSS=`
.paper{background:#fff;color:#111;color-scheme:light;width:100%;max-width:8.5in;margin:0 auto;padding:.5in;font:400 12pt/1.42 "Atkinson Hyperlegible","Segoe UI",Arial,sans-serif;border-radius:4px}
.paper h1,.paper h2,.paper h3{font-family:"Mona Sans","Segoe UI",Arial,sans-serif;font-stretch:108%;letter-spacing:-.02em;line-height:1.16;margin:0;color:#111;break-after:avoid}
.paper h1{font-size:19pt;font-weight:760}.paper h2{font-size:13pt;font-weight:720;margin:16pt 0 6pt}.paper h3{font-size:11.5pt;font-weight:700;margin:12pt 0 4pt}
.paper p{margin:0 0 7pt;max-width:none}.paper ul,.paper ol{margin:0 0 9pt;padding-left:18pt}.paper ol{padding-left:25pt}.paper li{margin:0 0 4pt}.paper li::marker{color:#111}.paper li+li{margin-top:0}
.paper .hd{display:flex;justify-content:space-between;align-items:baseline;gap:16pt;border-bottom:2.5pt solid #111;padding-bottom:7pt;margin-bottom:11pt}
.paper .hd span{font-size:10pt;text-align:right}
.paper .f{display:flex;flex-wrap:wrap;gap:9pt 16pt;margin:0 0 12pt}.paper .f span{flex:1 1 150pt;display:flex;gap:6pt;align-items:flex-end;min-height:20pt}.paper .f span::after{content:"";flex:1;border-bottom:1pt solid #111}
.paper .ln{border-bottom:1pt solid #888;height:22pt}.paper .lns{margin:0 0 11pt}
.paper ol.q>li{margin-bottom:11pt;break-inside:avoid;padding-left:3pt}.paper ol.q>li>p{margin-bottom:3pt}.paper ol.mc{font-size:11.4pt}.paper ol.mc>li{margin-bottom:8.5pt}
.paper ol.mc{columns:2;column-gap:28pt}
.paper .draw{border:1pt solid #888;border-radius:3pt;margin:3pt 0 7pt}
.paper .tw{overflow-x:auto;margin:0 0 12pt}
.paper table{border-collapse:collapse;width:100%;font-size:11pt}.paper th,.paper td{border:1pt solid #555;padding:4.5pt 6pt;text-align:left;vertical-align:top}.paper th{background:#e9ecec;font-weight:700}.paper td{height:23pt}.paper tr{break-inside:avoid}
.paper .a{font-weight:700;color:#0b4f8a}
.paper .cards{display:grid;grid-template-columns:1fr 1fr;border:1pt dashed #555;margin:0 0 12pt}.paper .cards>div{border:.5pt dashed #555;padding:11pt;min-height:94pt;break-inside:avoid}.paper .cards b{display:block;font-size:13pt;margin-bottom:4pt}
.paper .box{list-style:none;padding:0}.paper .box>li{display:grid;grid-template-columns:13pt 1fr;gap:8pt;align-items:start;break-inside:avoid}.paper .box>li::before{content:"";width:11pt;height:11pt;border:1.3pt solid #111;border-radius:2pt;margin-top:2.5pt}
.paper .o{display:grid;gap:2pt;margin:0 0 2pt}.paper .o span.a::after{content:"  ✓"}
.paper .match{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:4pt 20pt;margin:0 0 12pt}
.paper .cols{display:grid;grid-template-columns:1fr 1fr;gap:4pt 24pt}.paper .cols h2{margin-top:3pt}.paper .keep{break-inside:avoid}
.paper .sm{font-size:10pt}.paper svg{display:block;margin:0 0 10pt;max-width:100%}
.paper .pb{break-before:page;border-top:1pt dashed #aaa;margin:20pt 0 16pt}
.paper .nr td:first-child,.paper .nr th:first-child{white-space:nowrap}
@page{margin:.5in}
@media (max-width:560px){.paper{padding:20px 16px}.paper .tw table:has(th:nth-child(4)){min-width:600px}.paper .cards,.paper .cols,.paper .match{grid-template-columns:1fr}.paper ol.mc{columns:1}}
@media print{.paper{padding:0;max-width:none;border-radius:0}.paper .pb{border:0;margin:0;height:0}.paper .tw{overflow:visible}.paper ol.mc{columns:2}.paper .cards{grid-template-columns:1fr 1fr}.paper .cols{grid-template-columns:1fr 1fr}.paper .match{grid-template-columns:minmax(0,1fr) minmax(0,1.7fr)}.noprint{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:PAPERCSS}));

/* ---- the same shuffle every time, so a sheet always matches its key ---- */
function seeded(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mix(a,rnd=Math.random){const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}

/* ---- parts of a sheet ---- */
const br=s=>esc(s).replace(/\n/g,"<br>"),rule=n=>`<div class="lns">${'<div class="ln"></div>'.repeat(n)}</div>`,fill=(a,half)=>`<div class="f">${a.map(x=>`<span${half?' style="flex-basis:45%"':""}>${esc(x)}</span>`).join("")}</div>`;
const table=(h,r,c="")=>`<div class="tw"><table class="${c}"><thead><tr>${h.map(x=>`<th>${br(x)}</th>`).join("")}</tr></thead><tbody>${r.map(x=>`<tr>${x.join("")}</tr>`).join("")}</tbody></table></div>`;
// on a student's copy, columns are as wide as what goes in them, so there's room to write
const td=(x,key,h="")=>{const a=!!x&&x[0]==="=",t=a?x.slice(1):x||"",n=a||!t?Math.min(30,Math.max(9,t?t.length*1.2:12,h.length*.6)):Math.min(34,t.length);
  return a&&key?`<td><span class="a">${br(t)}</span></td>`:`<td${key?"":` style="width:${Math.round(n)}ch"`}>${a?"":br(t)}</td>`};
const boxes=a=>`<ul class="box">${a.map(x=>`<li><span>${br(x)}</span></li>`).join("")}</ul>`;
function part(x,key){
  if(typeof x==="string")return`<p>${br(x)}</p>`;
  if(x.br)return`<div class="pb"></div>`;
  if(x.h)return`<h2>${esc(x.h)}</h2>`;
  if(x.key)return key?`<p class="a">${br(x.key)}</p>`:"";
  if(x.q)return`<ol class="q">${x.q.map(([q,a])=>`<li><p>${br(q)}</p>${key?(a?`<p class="a">${br(a)}</p>`:""):(x.box?`<div class="draw" style="height:1.15in"></div>`+rule(1):x.n===0?"":rule(x.n||1))}</li>`).join("")}</ol>`;
  if(x.t)return table(x.t,x.r.map(r=>x.t.map((h,i)=>td(r[i],key,h))));
  if(x.cards)return`<div class="cards">${x.cards.map(([t,b,a])=>`<div><b>${esc(t)}</b>${br(b)}${key&&a?`<p class="a" style="margin-top:6pt">${br(a)}</p>`:""}</div>`).join("")}</div>`;
  if(x.c)return boxes(x.c);
  if(x.l)return`<div class="keep">${x.s?`<p style="margin:9pt 0 0"><b>${esc(x.s)}</b></p>`:""}${rule(x.l)}</div>`;
  if(x.f)return fill(x.f);
  if(x.svg)return x.svg(key);
  if(x.box)return`<div class="draw" style="height:${x.box}px"></div>`;
  if(x.n)return`<ol>${x.n.map(y=>`<li>${br(y)}</li>`).join("")}</ol>`;
  if(x.b)return`<ul>${x.b.map(y=>`<li>${br(y)}</li>`).join("")}</ul>`;
  return""}
const parts=(a,key)=>a.map(x=>part(x,key)).join("");
const answers=a=>a.some(x=>typeof x==="object"&&(x.key||(x.q&&x.q.some(q=>q[1]))||(x.r&&x.r.some(r=>r.some(c=>c&&c[0]==="=")))||(x.cards&&x.cards.some(c=>c[2]))||(x.svg&&x.svg(false)!==x.svg(true))));

const baseId=id=>{const l=lesson(id);return l&&l.mine&&l.base&&LESSONS.some(x=>x.id===l.base)?l.base:id}; // which built-in lesson your own version came from
const sheetOf=l=>l&&SHEETS[l.mine?l.base:l.id]||null;
const quizOf=l=>!l?[]:l.quiz&&l.quiz.length?l.quiz.map(q=>[q.q,q.r,...q.w]):(CHECKS[l.mine?l.base:l.id]||[]).map(q=>q.slice(0,4));
const whyOf=(l,i)=>l.quiz&&l.quiz.length?"":((CHECKS[l.mine?l.base:l.id]||[])[i]||[])[4]||"";
const askAll=l=>quizOf(l).map(([q,r,...w],i)=>({l,q,r,w,why:whyOf(l,i)}));

const mc=(list,seed,key)=>`<ol class="q mc">${list.map(x=>{const o=mix([x.r,...x.w],seeded(seed+x.q));return`<li><p>${esc(x.q)}</p><div class="o">${o.map((c,i)=>`<span${key&&c===x.r?' class="a"':""}>${"ABCD"[i]}. ${esc(c)}</span>`).join("")}</div>${key&&x.why?`<p class="sm">${esc(x.why)}</p>`:""}</li>`}).join("")}</ol>`;

const head=(t,side="")=>`<div class="hd"><h1>${esc(t)}</h1><span>${side}</span></div>`;
const VER=["A","B","C"];
const low=s=>/^[A-Z][A-Z0-9]/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1),dot=s=>/[.!?]$/.test(s)?s:s+".",quo=s=>`“${dot(s)}”`;

/* ---- what can print. Each returns {t: title, use: a note for the teacher, key: true if there's an answer key, h: the page} ---- */
const PAPER={
  sheet(p,key){const l=lesson(p.id),s=sheetOf(l),own=/^One for each (student|pair|crew|group)/.exec(s.use),named=s.p.slice(0,3).some(x=>x.f);
    return{t:s.t,use:s.use+"."+(s.desk?" It needs no tools, so it works for a sub or for a student who isn't cleared for the shop.":"")+(s.mix?" "+s.mix:""),key:answers(s.p),
      h:head(s.t,(key?"<b>Answer key</b><br>":"")+esc(l.title))+(own&&!named&&!key?fill([own[1]==="student"?"Name":"Names","Date"]):"")+parts(s.p,key)}},
  check(p,key){const l=lesson(p.id),v=VER[p.ver||0];return{t:"Quick check: "+l.title,use:"One for each student. They can practice the same questions on the student page.",key:true,ver:true,
    h:head(l.title,(key?"<b>Answer key</b><br>":"")+"Quick check, version "+v)+(key?"":fill(["Name","Date"]))+mc(mix(askAll(l),seeded("order"+v+l.id)),v,key)}},
  test(p,key){const g=+p.id,st=STEPS[g],i=stepNo(st.name)-1,yy=YEARS.length>1?"Year "+st.yr+", ":"",v=VER[p.ver||0],all=SEQ.filter(l=>l.unit===st.name),c=S.ready&&!isEx()?cls():null,had=c?all.filter(l=>state(c.id,l.id)!=="no"):[],some=had.length>1&&had.length<all.length,ls=some&&!p.whole?had:all,rnd=seeded("test"+g+v);
    const per=i?Math.max(2,Math.min(4,Math.floor(18/ls.length))):4,qs=mix(ls.flatMap(l=>mix(askAll(l),rnd).slice(0,per)),rnd);
    const words=i?mix(ls.flatMap(l=>(l.words||[]).filter(w=>w.d)).filter((w,j,a)=>a.findIndex(z=>z.w.toLowerCase()===w.w.toLowerCase())===j),rnd).slice(0,8):[],defs=mix(words,rnd);
    const sh=i?mix(ls.filter(l=>l.core&&!l.project&&l.exit.q),rnd).slice(0,3):[],pts=qs.length+words.length+sh.length*2;
    return{t:i?yy+(yy?"step ":"Step ")+(i+1)+" test: "+st.name:st.yr>1?yy+"safety test":"Safety test",key:true,ver:true,part:some,
      use:i?`${some&&!p.whole?"Only covers lessons this class has had. ":""}One for each student.`:"Every student needs to pass this before working in the shop. Go over each miss with them, then let them take another version. Your school or district may have its own test, so ask.",
      h:head(i?st.name+" test":"Safety test",(key?"<b>Answer key</b><br>":"")+yy+"version "+v)+(key?"":fill(["Name","Date","Score, out of "+pts]))+(words.length?`<h2>Circle the best answer</h2>`:`<p>Circle the best answer.</p>`)+mc(qs,v,key)
        +(words.length?`<h2>Match each word to its meaning</h2><div class="match"><div>${words.map((w,j)=>`<p>${key?`<span class="a">${"ABCDEFGH"[defs.indexOf(w)]}</span>`:"____"} ${j+1}. ${esc(w.w)}</p>`).join("")}</div><div>${defs.map((w,j)=>`<p>${"ABCDEFGH"[j]}. ${esc(w.d)}</p>`).join("")}</div></div>`:"")
        +(sh.length?`<h2>Answer in your own words. 2 points each</h2>`+part({q:sh.map(l=>[l.exit.q,l.exit.a]),n:3},key):"")}},
  agree(){return{t:"Safety agreement",use:"One for each student, to sign and take home. Change it to match your school's rules, and ask your school whether it already has its own form.",h:head("Shop safety agreement")+parts(AGREE)}},
  sub(p,key){const l=lesson(p.id),c=S.ready?cls():null,m=mins(c),s=sheetOf(l),desk=s&&s.desk,qs=askAll(l),five=x=>Math.max(5,Math.round(x/5)*5),t=[five(m*.11),five(m*.24),0,five(m*.17),five(m*.08)];t[2]=m-t[0]-t[1]-t[3]-t[4];
    const ex=/^(p-|l-check|l-final|n-mock)/.test(baseId(l.id))?{q:"What's one thing from today you could explain to a new student?",a:"Any honest answer is fine."}:l.exit; // some exit questions are about work a sub can't run
    const safeTask=l.id==="l-sub"?l.task:desk?`Give out the worksheet ${quo(s.t)} Pairs are fine. The key is with this plan.`:qs.length?`Give out the quick check on ${quo(l.title)} When they're done, each student writes a half page: how would you explain today's topic to someone who's never held a tool?`:"Each student writes one page: how would you explain today's topic to someone who's never held a tool? Add a labeled drawing.";
    return{t:"Plan for a sub: "+l.title,use:"Fill in the blanks, then print it. "+(desk?"Print the worksheet and its key too.":qs.length?"Print the quick check and its key too.":""),
      also:desk?["sheet","Open the worksheet"]:qs.length?["check","Open the quick check"]:null,
      h:head("Plan for the substitute",c&&!isEx()?esc(c.name)+(timed(c)?"<br>"+clock(+pd(today())+hm(c.start)*6e4)+" to "+clock(+pd(today())+hm(c.end)*6e4):""):"")
        +`<p>Thank you for covering. Today's topic: <b>${esc(l.title)}</b>.</p><h2>The shop is closed today</h2><p>Nobody uses tools, opens a panel or works on anything electrical, even if they say they're allowed to. Everything below is desk work.</p>`
        +fill(["If you need help, call","Roster and seating chart","Students who can help","Where the worksheets are"],true)
        +`<h2>The plan, ${m} minutes</h2>`+table(["Minutes","What to do"],[[t[0],`Take attendance. Students answer this on paper: “${l.bell.q}”\nAnswer: ${l.bell.a}`],[t[1],`Students copy the key points and words below into their notebooks.${vidOf(l)&&online()?" There's a short video to go with it: "+stuLink(l.id):""}`],[t[2],safeTask],[t[3],"Go over the answers together. Have students explain each one."],[t[4],`Collect the papers. Ask this on the way out: “${ex.q}”\nAnswer: ${ex.a}`]].map(r=>r.map(x=>`<td>${br(x)}</td>`)),"nr")
        +`<div class="cols">`+(l.know&&l.know.length?`<div><h2>Key points</h2><ul>${l.know.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:"")+((l.words||[]).some(w=>w.d)?`<div><h2>Words</h2><ul>${l.words.filter(w=>w.d).map(w=>`<li><b>${esc(w.w)}:</b> ${esc(w.d)}</li>`).join("")}</ul></div>`:"")+`</div>`
        +`<div class="keep"><p style="margin-top:9pt"><b>How did it go? Who was a big help, and who needs a follow-up?</b></p>${rule(2)}</div>`}},
  tick(p){const l=lesson(p.id),c=cls(),ss=isEx()?[]:studs(c.id),rows=ss.length?ss.map(s=>`<td>${esc(s.name)}${missing(s).length?` <span class="sm">(not cleared for the shop)</span>`:""}</td>`):Array.from({length:18},()=>"<td></td>"),n=l.done.length,sk=ALLSK.find(k=>k.id===l.skill);
    return{t:"Check-off sheet: "+l.title,use:"For your clipboard. Mark each part as you see it, then sign them off in the app.",h:head(l.title,"Check-off sheet"+(isEx()?"":"<br>"+esc(c.name)))+(sk?`<p><b>Skill:</b> ${esc(sk.name)}</p>`:"")+`<ol>${l.done.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`
      +table(["Student",...l.done.map((_,i)=>String(i+1)),"Signed off","Notes"],rows.map(r=>[r,...Array(n+2).fill("<td></td>")]))}},
  record(p){const s=get(p.id);return{t:"Skills list for "+s.name,use:"For a résumé, an interview or a job application. Only signed-off skills are on it. Sign it and add the date.",h:skillsPage(s)}},
  records(){const c=cls(),ss=studs(c.id);return{t:"Skills lists for "+c.name,use:"One page for each student.",h:ss.map(skillsPage).join('<div class="pb"></div>')||"<p>No students in this class yet.</p>"}},
  need(){const c=cls(),T=todayInfo(c.id),lim=dstr(new Date(Date.now()+15*864e5)),rows=planRows(c.id,classDays(c.id)).filter(x=>x.lesson).map(x=>({l:ver(x.id),a:x.a,b:x.b})),l0=T.l,rest=rows.filter(x=>x.l.id!==l0.id&&baseId(x.l.id)!==baseId(l0.id)),soon=rest.filter((x,i)=>i<2||(x.a&&x.a<=lim)).slice(0,7),cur=rows.find(x=>baseId(x.l.id)===baseId(l0.id));
    return{t:"What to have ready",use:"The next lessons in your plan, about two weeks' worth. Shop for it or pull it from the storeroom ahead of time.",h:head("What to have ready",isEx()?"":esc(c.name))+[{l:l0,a:cur&&cur.a,b:cur&&cur.b},...soon].map(x=>{const s=sheetOf(x.l);
      return`<h2>${esc(x.l.title)}${x.a?`<span class="sm" style="font-weight:400">, ${span(x.a,x.b)}</span>`:""}</h2>${boxes([...x.l.bring,...(s?[`Print: ${quo(s.t)} ${s.use}.`]:[])])}`}).join("")}},
  les(p){const l=lesson(p.id),c=S.ready?cls():null,m=mins(c),n=c?planned(c.id,baseId(l.id),false):1,a=plan(m,1),sk=ALLSK.find(k=>k.id===l.skill),sec=(t,b)=>b?`<h2>${t}</h2>${b}`:"",list=x=>x&&x.length?`<ul>${x.map(y=>`<li>${esc(y)}</li>`).join("")}</ul>`:"",
      what={bell:l.bell.q+"\nAnswer: "+l.bell.a,safety:l.safety,demo:l.demo.map((x,i)=>i+1+". "+x).join("\n"),shop:l.task,clean:"Crews put tools away, sweep and check the area.",exit:l.exit.q+"\nAnswer: "+l.exit.a};
    return{t:"Lesson plan: "+l.title,use:"For your clipboard, or to turn in if your school asks for lesson plans.",h:head(l.title,"Lesson plan"+(prefs().teacher?"<br>"+esc(prefs().teacher):""))+(c&&!isEx()?`<p>${esc(c.name)}, ${m} minutes${n>1?", about "+n+" classes":""}</p>`:"")
      +`<h2>By the end, students can</h2><p>${esc(dot(l.goal))}${sk?" Counts toward: "+esc(low(sk.name))+".":""}</p>`+sec("Have ready",list(l.bring))+`<h2>The class${n>1?", day 1":""}</h2>`+table(["Minutes","Part","What happens"],a.map(([k,t,x])=>[`<td>${x}</td>`,`<td>${t}</td>`,`<td>${br(what[k])}</td>`]),"nr")
      +sec("Sign off when",list(l.done))+sec("Words to know",(l.words||[]).length?`<ul>${l.words.map(w=>`<li><b>${esc(w.w)}</b>${w.d?": "+esc(w.d):""}</li>`).join("")}</ul>`:"")+sec("Watch for",list(l.watch))+sec("If someone's stuck",l.help?`<p>${esc(l.help)}</p>`:"")+sec("Done early",l.early?`<p>${esc(l.early)}</p>`:"")+sec("For older or returning students",l.up?`<p>${esc(l.up)}</p>`:"")+sec("Code",l.code?`<p>${esc(l.code)}</p>`:"")}},
  plan(){const c=cls(),y=yr(c.id),left=classDays(c.id),rows=planRows(c.id,left);return{t:"Plan for the rest of the year",use:"This is the plan as it stands today. It changes as you teach.",h:head("Plan for the rest of the year",isEx()?"":esc(c.name))+(y.end?`<p>${plural(left.length,"class day")} left. The last day is ${fmt(y.end)}.</p>`:"")
    +table(["When","Lesson","Days"],rows.map(x=>[`<td>${x.a?span(x.a,x.b):"No room"}</td>`,`<td>${esc(x.title)}${x.review?" (review)":""}</td>`,`<td>${x.n}</td>`]),"nr")}},
  guide(p){const cur=p.what||String(seen(S.ready&&!isEx()?cls():null)),ys=cur==="all"?YEARS:[+cur];return{t:"The lesson list",use:"For your binder, your principal or an advisory board.",pick:YEARS.length>1?[...YEARS.map(y=>[String(y),"Year "+y]),["all","All of it"]]:null,cur,h:ys.map(y=>head("Year "+y+": "+COURSE[y].t,"Electrical shop")+`<p>${esc(COURSE[y].d)}</p>`+stepsIn(y).map((s,i)=>`<h2>${i+1}. ${esc(s.name)}</h2><p>After this they can: ${esc(low(s.can))}</p><ul>${SEQ.filter(l=>l.unit===s.name).map(l=>`<li><b>${esc(l.title)}</b>${extra(l)?" (extra)":""}. ${esc(dot(l.goal))}</li>`).join("")}</ul>`).join("")).join("")}}
};
function skillsPage(s){
  const on=k=>s.skills&&s.skills[k.id]&&s.skills[k.id].s===2,when=k=>s.skills[k.id].d?`, ${pd(s.skills[k.id].d).toLocaleDateString("en-US",{month:"short",year:"numeric"})}`:"",wip=SKILLS.filter(k=>s.skills&&s.skills[k.id]&&s.skills[k.id].s===1);
  const groups=[["Safety",SAFETY],...STEPS.map(u=>[YEARS.length>1?"Year "+u.yr+": "+u.name:u.name,SKILLS.filter(k=>stepOf(k)===u.name)])].map(([n,a])=>[n,a.filter(on)]).filter(g=>g[1].length);
  return head(s.name,"Shop skills list")+`<p>These are electrical skills this student has shown in the shop, checked by the teacher.</p>`+(groups.length?`<div class="cols">${groups.map(([n,a])=>`<div style="break-inside:avoid"><h3>${esc(n)}</h3><ul>${a.map(k=>`<li>${esc(k.name)}${when(k)}</li>`).join("")}</ul></div>`).join("")}</div>`:`<p>Nothing signed off yet.</p>`)
    +(wip.length?`<h3>Still practicing</h3><p>${esc(wip.map(k=>k.name).join(", "))}</p>`:"")+`<div style="margin-top:22pt">${fill(["Teacher","Date"])}</div>`}
const stepOf=k=>(LESSONS.find(l=>l.skill===k.id)||{}).unit;

/* ---- the page on screen ---- */
function vPaper(){
  const p=V.paper,x=PAPER[p.k](p,!!p.key),pr=standalone(),sv=!pr&&S.downloads,seg=(k,a,cur)=>`<div class="seg" role="group" aria-label="${k==="ver"?"Version":"Which lessons"}">${a.map(([v,t])=>`<button data-a="pset" data-n="${k}" data-v="${v}" data-k="ps${k}${v}" aria-pressed="${v===cur}">${t}</button>`).join("")}</div>`;
  return`<div class="stack noprint" style="margin-bottom:24px"><div><button class="btn bare back" data-a="unpaper" data-k="unpaper">${ic("back")}Back</button></div><h1>${esc(x.t)}</h1><p>${esc(x.use||"")}</p>
  <div class="row">${pr?`<button class="btn go" data-a="print" data-k="print">Print</button>`:sv?`<button class="btn go" data-a="saveprint" data-k="print">Save to print</button>`:""}${x.key?`<button class="btn" data-a="pkey" data-k="pkey" aria-pressed="${!!p.key}">${p.key?"Hide the answers":"Show the answers"}</button>`:""}<button class="btn" data-a="pcopy" data-k="pcopy">Copy</button>${x.also?`<button class="btn" data-a="paper" data-p="${x.also[0]}" data-id="${esc(p.id)}">${x.also[1]}</button>`:""}
    ${x.ver?seg("ver",VER.map((v,i)=>[i,"Version "+v]),p.ver||0):""}${x.part?seg("whole",(x.part===true?["Taught so far",p.k==="exam"?"Everything":"Whole step"]:x.part).map((t,i)=>[i,t]),p.whole||0):""}${x.edit?`<button class="btn" data-a="${x.edit}" data-k="pedit">${x.editt||"Change the words"}</button>`:""}${x.week?`<button class="btn" data-a="pset" data-n="wk" data-v="${x.week[0]-1}" data-k="wk0">${ic("back")}Week before</button><button class="btn" data-a="pset" data-n="wk" data-v="${x.week[0]+1}" data-k="wk1">Week after${ic("right")}</button>`:""}</div>
  ${x.pick&&x.pick.length>6?`<label class="field" style="max-width:420px"><span>Which one</span><select data-c="what" data-k="pwhat" style="width:100%">${[...new Set(x.pick.map(z=>z[2]||""))].map(g=>`<optgroup label="${esc(g)}">${x.pick.filter(z=>(z[2]||"")===g).map(([v,t])=>`<option value="${v}"${v===x.cur?" selected":""}>${esc(t)}</option>`).join("")}</optgroup>`).join("")}</select></label>`:x.pick&&x.pick.length>1?`<div class="chips" role="group" aria-label="Which one">${x.pick.map(([v,t])=>`<button class="chip cls" data-a="pset" data-n="what" data-v="${v}" data-k="pw${v}" aria-pressed="${v===x.cur}">${esc(t)}</button>`).join("")}</div>`:""}
  ${sv?`<p class="small soft">Saves a page you can open in any browser and print.</p>`:""}</div>
  <article class="paper" id="paper" aria-label="${esc(x.t)}">${x.h}</article>`}
async function savePrint(){
  const p=V.paper,x=PAPER[p.k](p,!!p.key),name="rough-in-"+x.t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)+(p.key&&x.key?"-key":"")+".html";
  const doc=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(x.t)}</title><style>*{box-sizing:border-box}body{margin:0;background:#dfe3e4;padding:16px}@media print{body{background:#fff;padding:0}}.go{font:700 16px Arial,sans-serif;background:#f4c20d;color:#14191b;border:0;border-radius:5px;padding:12px 22px;display:block;margin:0 auto 16px;cursor:pointer}${PAPERCSS}</style></head><body><button class="go noprint" onclick="print()">Print this page</button><article class="paper">${x.h}</article></body></html>`;
  try{await S.downloads.save({filename:name,data:doc});toast("Saved. Open it and press print.")}
  catch(e){toast(e&&e.code==="declined"?"Canceled":"Couldn't save the file. Try Copy, then paste it into a document.")}}
async function copyPaper(){ // keeps the tables when it's pasted into a document
  const el=$("#paper");
  try{await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([el.innerHTML],{type:"text/html"}),"text/plain":new Blob([el.innerText],{type:"text/plain"})})]);return true}catch{}
  try{const r=document.createRange(),s=getSelection();r.selectNodeContents(el);s.removeAllRanges();s.addRange(r);const ok=document.execCommand("copy");s.removeAllRanges();if(ok)return true}catch{}
  return copy(el.innerText)}
