const C='mahdaly-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','logo.png','logo-white.png','manifest.json'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('gstatic.com')))caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
