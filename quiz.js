/* The quick check and review game on the projector, and the code students scan. Uses the helpers in index.html. */
let G=null; // the questions on the projector right now
const asked=new Set(); // so the same question doesn't come back the same day
function quizStart(list,o={}){
  if(!list.length){toast("No questions for this lesson yet");return}
  list.forEach(x=>asked.add(x.q));
  G={list:list.map(x=>({...x,o:mix([x.r,...x.w])})),i:0,show:false,score:Array(o.teams||0).fill(0),again:o.again||null,over:boardOn};
  boardOn=true;boardVid=false;goFull();drawBoard()}
function quizStop(){const keep=G&&G.over&&R;G=null;if(keep)drawBoard();else closeBoard()}
function quizNext(){if(!G||G.i>=G.list.length)return;if(!G.show)G.show=true;else{G.i++;G.show=false}drawBoard()}
function quizBack(){if(!G)return;if(G.show&&G.i<G.list.length)G.show=false;else if(G.i){G.i--;G.show=true}drawBoard()}
function drawQuiz(b){
  const g=G,x=g.list[g.i],n=g.score.length,top=Math.max(...g.score),win=g.score.map((s,i)=>s===top?i+1:0).filter(Boolean);
  const teams=n?`<div class="teams">${g.score.map((s,i)=>`<div class="${x&&g.i%n===i?"turn":""}"><button class="btn less" data-a="point" data-i="${i}" data-n="-1" aria-label="Take a point from team ${i+1}">−</button><span>Team ${i+1}<b>${s}</b></span><button class="btn" data-a="point" data-i="${i}" data-n="1" aria-label="Give team ${i+1} a point">+</button></div>`).join("")}</div>`:"";
  const body=x?`<p class="qq">${esc(x.q)}</p><ol class="ch">${x.o.map((c,i)=>`<li class="${g.show?(c===x.r?"right":"off"):""}"><i>${i+1}</i><span>${esc(c)}${g.show&&c===x.r?" ✓":""}</span></li>`).join("")}</ol><p class="why" role="status">${g.show?esc(x.why||""):n?`Team ${g.i%n+1}, you're up.`:"Hold up one, two or three fingers."}</p>`
    :`<p class="qq">${n?(win.length>1?"It's a tie between teams "+win.join(" and ")+".":`Team ${win[0]} wins.`):"That's all of them."}</p><p class="why">Which one fooled the most people? Go over it once more.</p>`;
  b.hidden=false;
  b.innerHTML=`<div class="bh"><h2 style="font-size:clamp(26px,3.4vw,50px)">${x?`Question ${g.i+1} of ${g.list.length}`:"Finished"}</h2>${R?`<div class="bt" style="font-size:clamp(34px,5vw,76px)" data-clock></div>`:""}</div><div class="bb quiz">${body}</div><div class="stack">${teams}<div class="row">${x?`<button class="btn go" data-a="qnext" data-k="qnext">${g.show?(g.i<g.list.length-1?"Next question":"Finish"):"Show the answer"}</button>`:g.again?`<button class="btn go" data-a="qagain" data-k="qnext">Play again</button>`:""}<button class="btn" data-a="pickboard">Pick a name</button><b id="bp" style="font-size:26px">${esc(V.pick)}</b><span style="flex:1"></span><button class="btn" data-a="qstop">Close</button></div></div>`;
  const f=b.querySelector('[data-k="qnext"]');if(f&&!dlg.open)f.focus({preventScroll:true});tick()}
function reviewList(n,scope){ // questions from lessons this class has had. Ones marked for review come up more
  const c=S.ready?cls():null,shaky=l=>c&&state(c.id,baseId(l.id))==="shaky";
  let ls=scope&&scope!=="taught"?SEQ.filter(l=>l.unit===scope):c?SEQ.filter(l=>state(c.id,l.id)!=="no"):[];
  if(!ls.length)ls=SEQ.filter(l=>l.unit===STEPS[0].name);
  const per={},all=ls.map(l=>ver(l.id)).flatMap(l=>askAll(l).map(q=>({...q,k:Math.pow(Math.random(),1/(shaky(l)?3:1))*(asked.has(q.q)?.01:1)}))).sort((a,b)=>b.k-a.k),cap=Math.max(1,Math.ceil(n/ls.length));
  const first=all.filter(q=>(per[q.l.id]=(per[q.l.id]||0)+1)<=cap);
  return mix([...first,...all.filter(q=>!first.includes(q))].slice(0,n))}

/* ---- QR code: byte mode, lowest error correction, versions 1 to 5 (up to 106 characters) ---- */
function qrCode(text){
  const B=[...new TextEncoder().encode(text)],T=[[19,7],[34,10],[55,15],[80,20],[108,26]],v=T.findIndex(([d])=>B.length+2<=d);if(v<0)return null;
  const[nd,ne]=T[v],N=21+4*v,bits=[];const add=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>i&1)};
  add(4,4);add(B.length,8);B.forEach(b=>add(b,8));add(0,Math.min(4,nd*8-bits.length));while(bits.length%8)bits.push(0);
  const D=[];for(let i=0;i<bits.length;i+=8)D.push(parseInt(bits.slice(i,i+8).join(""),2));for(let i=0;D.length<nd;i++)D.push(i%2?17:236);
  // error correction bytes
  const E=[],L=[];for(let i=0,x=1;i<255;i++){E[i]=x;L[x]=i;x<<=1;if(x>255)x^=285}
  const mul=(a,b)=>a&&b?E[(L[a]+L[b])%255]:0;let g=[1];for(let i=0;i<ne;i++){const o=Array(g.length+1).fill(0);g.forEach((c,j)=>{o[j]^=c;o[j+1]^=mul(c,E[i])});g=o}
  const r=[...D,...Array(ne).fill(0)];for(let i=0;i<nd;i++){const c=r[i];if(c)g.forEach((x,j)=>r[i+j]^=mul(x,c))}
  const all=[...D,...r.slice(nd)].flatMap(b=>[7,6,5,4,3,2,1,0].map(i=>b>>i&1));
  // the fixed parts
  const M=Array.from({length:N},()=>Array(N).fill(0)),F=Array.from({length:N},()=>Array(N).fill(false)),set=(x,y,d)=>{if(x>=0&&y>=0&&x<N&&y<N){M[y][x]=d?1:0;F[y][x]=true}};
  for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  for(const[cx,cy]of[[3,3],[N-4,3],[3,N-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
  if(v)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(N-7+x,N-7+y,Math.max(Math.abs(x),Math.abs(y))!==1);
  const format=(m,k)=>{let d=1<<3|k,e=d;for(let i=0;i<10;i++)e=e<<1^(e>>9)*1335;const b=(d<<10|e)^21522,f=i=>b>>i&1,s=(x,y,i)=>{m[y][x]=f(i);F[y][x]=true};
    for(let i=0;i<6;i++)s(8,i,i);s(8,7,6);s(8,8,7);s(7,8,8);for(let i=9;i<15;i++)s(14-i,8,i);for(let i=0;i<8;i++)s(N-1-i,8,i);for(let i=8;i<15;i++)s(8,N-15+i,i);m[N-8][8]=1;F[N-8][8]=true};
  format(M,0);
  let k=0;for(let c=N-1;c>0;c-=2){if(c===6)c=5;for(let j=0;j<N;j++)for(const x of[c,c-1]){const y=(c+1&2)===0?N-1-j:j;if(!F[y][x])M[y][x]=all[k++]||0}}
  // try all eight masks and keep the one that's easiest to scan
  const K=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
  const cost=m=>{let p=0,dark=0;const run=a=>{let c=1;for(let i=1;i<=N;i++){if(i<N&&a[i]===a[i-1])c++;else{if(c>=5)p+=c-2;c=1}}const s=a.join("");for(const z of["10111010000","00001011101"])for(let i=s.indexOf(z);i>=0;i=s.indexOf(z,i+1))p+=40};
    m.forEach((a,y)=>{run(a);run(m.map(q=>q[y]));a.forEach((d,x)=>{dark+=d;if(x&&y&&d===a[x-1]&&d===m[y-1][x]&&d===m[y-1][x-1])p+=3})});return p+Math.floor(Math.abs(dark*20/(N*N)-10))*10};
  let best=null;K.forEach((f,i)=>{const m=M.map((a,y)=>a.map((d,x)=>F[y][x]?d:d^(f(x,y)===0?1:0)));format(m,i);const c=cost(m);if(!best||c<best.c)best={c,m}});
  return best.m}
function qrSvg(text){const m=qrCode(text);if(!m)return"";const n=m.length+8;
  return`<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="Code to scan with a phone camera" shape-rendering="crispEdges" style="width:min(100%,420px);height:auto;display:block;margin:0 auto;border-radius:6px"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path d="${m.map((a,y)=>a.map((d,x)=>d?`M${x+4} ${y+4}h1v1h-1z`:"").join("")).join("")}"/></svg>`}
