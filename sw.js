const C='code-v3';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./sloth.webp','./hedgehog.webp','./style.css','./app.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^code-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).catch(async()=>{
  const cache=await caches.open(C);
  return await cache.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await cache.match('./index.html'):undefined)||Response.error();
 }));
});
