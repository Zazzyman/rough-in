/* Lets Rough-In open without internet.
   With a connection, the newest files are used and a copy is kept. Without one, or on a very slow one, the kept copy opens.
   Videos are too big to keep, so they always need internet. */
const BOX="rough-in-1",WAIT=4000;
const FILES=["index.html","student.html","look.css","show.js","lessons.js","captions.js","checks.js","year2.js","year3.js","sheets.js","sheets2.js","sheets3.js","kit.js","calcs.js","bench.js","bench2.js","paper.js","quiz.js","app.js","records.js","course.js","shop.js","setup.js","student.js","app.webmanifest","student.webmanifest","icons/icon-192.png","icons/touch-180.png"];
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// one copy per file, whatever comes after the ? in its address
const key=u=>{u=new URL(u);u.search=u.hash="";if(u.pathname.endsWith("/"))u.pathname+="index.html";return u.href};
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(b=>Promise.all(FILES.map(f=>fetch(f,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(f);return b.put(key(r.url),r)})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith("rough-in-")&&k!==BOX).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;
  if(FONTS.test(q.url)){e.respondWith(caches.open(BOX).then(b=>b.match(q.url).then(had=>{const net=fetch(q).then(r=>{if(r.ok||r.type==="opaque")b.put(q.url,r.clone());return r});if(had){net.catch(()=>{});return had}return net})));return}
  if(u.origin!==location.origin||/\.mp4$/.test(u.pathname)||q.headers.has("range"))return;
  e.respondWith(caches.open(BOX).then(b=>{const k=key(q.url),net=fetch(q).then(r=>{if(r.ok&&r.status===200)b.put(k,r.clone());return r});
    return new Promise((ok,no)=>{const kept=()=>b.match(k),t=setTimeout(()=>kept().then(r=>r&&ok(r)),WAIT);
      net.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);kept().then(r=>r?ok(r):no(x))})})}))});
