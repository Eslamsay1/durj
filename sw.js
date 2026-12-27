const C='durj-2',F=['./','index.html','manifest.json','i192.png','i512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('d1').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==self.location.origin)return;
e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,copy)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
