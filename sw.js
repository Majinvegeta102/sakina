// Garde la page disponible sans réseau
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('page').then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  // photos des récitateurs : gardées sur l’appareil, rafraîchies quand le réseau est là
  if(new URL(e.request.url).pathname.includes('/recitateurs/')){
    e.respondWith(caches.open('photos').then(async c=>{
      const hit=await c.match(e.request);
      const net=fetch(e.request).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
      if(hit){e.waitUntil(net.catch(()=>{}));return hit}
      return net;
    }));
    return;
  }
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('page').then(c=>c.put('./',copy));return r}).catch(()=>caches.match('./')));
});
