const CACHE='bloxgame-v2';
const ASSETS=['./','./index.html','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(cached=>{const net=fetch(e.request).then(res=>{if(res&&res.status===200){const clone=res.clone();caches.open(CACHE).then(c=>c.put(e.request,clone));}return res;}).catch(()=>cached);return cached||net;}));});
self.addEventListener('push',e=>{const data=e.data?e.data.json():{title:'BloxGame',body:'Nuovi codici disponibili!'};e.waitUntil(self.registration.showNotification(data.title||'BloxGame',{body:data.body||'Controlla i nuovi codici Roblox!',icon:'./icon-192.png',badge:'./icon-192.png',tag:'bloxgame',renotify:true,data:{url:data.url||'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.url||'./'));});
