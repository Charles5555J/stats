const CACHE='stats-shell-v1.1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith('stats-shell-')||k.startsWith('cap40-shell-'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async response=>{if(response.ok){const c=await caches.open(CACHE);await c.put('./index.html',response.clone());}return response;}).catch(async()=>await caches.match('./index.html')||Response.error()));return;}
 const allowed=FILES.some(p=>new URL(p,self.registration.scope).href===e.request.url);
 if(allowed)e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});