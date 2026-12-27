const C='engine-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(!/\/sf\.(js|wasm)$/.test(new URL(e.request.url).pathname))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);if(hit)return hit;
    const r=await fetch(e.request);
    if(r.ok)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));
    return r;
  }));
});
