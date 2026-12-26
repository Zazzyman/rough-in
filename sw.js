/* Lets Rough-In open without internet.
   Each version is kept as one complete set, so old and new files never mix. V has to match the ?v= number in index.html and student.html.
   With a connection, the newest page is used. Without one, or on a very slow one, the kept page opens. Either way, code of this version comes from the kept set,
   because the site only has the newest code, whatever number is asked for.
   Videos are too big to keep, so they always need internet. */
const V=18,BOX="rough-in-v"+V,MORE="rough-in-more",WAIT=4000;
const PAGES=["index.html","student.html"],CODE=["look.css","show.js","lessons.js","captions.js","checks.js","year2.js","year3.js","sheets.js","sheets2.js","sheets3.js","kit.js","calcs.js","bench.js","bench2.js","paper.js","quiz.js","app.js","records.js","course.js","shop.js","stations.js","setup.js","student.js"],OTHER=["app.webmanifest","student.webmanifest","icons/icon-192.png","icons/touch-180.png"];
const FILES=[...PAGES,...CODE.map(f=>f+"?v="+V),...OTHER];
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// a page is kept under its plain address. Code keeps its ?v= number, so one version is never handed out as another
const key=u=>{u=new URL(u);u.hash="";const v=/^\?v=\d+$/.test(u.search);if(!v)u.search="";if(u.pathname.endsWith("/"))u.pathname+="index.html";return u.href};
const known=new Set(FILES.map(f=>key(new URL(f,self.registration?self.registration.scope:location.href))));
async function fill(){
  const got=await Promise.all(FILES.map(async f=>{const r=await fetch(f,{cache:"no-cache"});if(!r.ok)throw Error(f);
    if(PAGES.includes(f)&&!(await r.clone().text()).includes("?v="+V))throw Error(f+" isn't version "+V+" yet"); // the site is still updating, so try again on the next visit
    return[key(r.url),r]}));
  const b=await caches.open(BOX);await Promise.all(got.map(([k,r])=>b.put(k,r)))}
// other apps at the same web address share this storage, and one of them could empty it. If files are missing, get them again
const heal=()=>caches.open(BOX).then(b=>b.keys()).then(a=>a.length<FILES.length?fill():0).catch(()=>{});
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(fill())});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith("rough-in-")&&k!==BOX&&k!==MORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;
  if(FONTS.test(q.url)){e.respondWith(caches.open(MORE).then(b=>b.match(q.url).then(had=>{const net=fetch(q).then(r=>{if(r.ok||r.type==="opaque")b.put(q.url,r.clone());return r});if(had){net.catch(()=>{});return had}return net})));return}
  if(u.origin!==location.origin||/\.mp4$/.test(u.pathname)||q.headers.has("range"))return;
  if(q.mode==="navigate")e.waitUntil(heal());
  const k=key(q.url),mine=known.has(k),kept=()=>caches.open(mine?BOX:MORE).then(b=>b.match(k));
  if(mine&&/[?]v=\d+$/.test(k)){e.respondWith(kept().catch(()=>{}).then(r=>r||fetch(q)));return}
  e.respondWith(new Promise((ok,no)=>{
    const t=setTimeout(()=>kept().then(r=>r&&ok(r)),WAIT),net=fetch(q);
    net.then(r=>{clearTimeout(t);
      if(r.status===200&&!mine&&/\.(jpg|png|svg)$/.test(u.pathname)){const c=r.clone();caches.open(MORE).then(b=>b.put(k,c)).catch(()=>{})}
      r.status>=500?kept().then(x=>ok(x||r),()=>ok(r)):ok(r)},x=>{clearTimeout(t);kept().then(r=>r?ok(r):no(x),()=>no(x))})}))});
