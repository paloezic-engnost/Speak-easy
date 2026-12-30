const C="speak-easy-4",A="speak-easy-voix-1",F=["./","index.html","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("speak-easy")&&x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin)return;
 // Voix : copie gardée sur l'appareil. Reste : réseau d'abord, pour recevoir les mises à jour
 if(u.pathname.includes("/audio/"))return e.respondWith(caches.open(A).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.status===200)c.put(e.request,r.clone());return r}))));
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
