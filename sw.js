const C='insight-v13';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.js','logo.png','manifest.json','icon-192.png','icon-512.png'])));
self.onfetch=e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))};
