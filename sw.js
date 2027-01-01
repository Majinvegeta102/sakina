// Garde la page disponible sans réseau
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('page').then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('page').then(c=>c.put('./',copy));return r}).catch(()=>caches.match('./')));
});
