/* Newest version when online, saved copy when offline or slow. Raise the number after renaming files. */
const NAME='gre-map-2';
const FILES=['./','style.css','app.js','archivo.woff2','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','data/helpers.js','data/verbal.js','data/quant1.js','data/quant2.js','data/writing.js','data/info.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gre-map-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(NAME);await c.put(e.request,r.clone())}return r});
  const saved=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,2500,null))]).then(async r=>r||await saved()||net));
  e.waitUntil(net.catch(()=>{}));
});
