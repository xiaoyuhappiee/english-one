const version='english-one-5590dee268';
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 const res=await fetch('./index.html',{cache:'reload'});
 if(!res.ok)throw Error('Unable to save the guide');
 await cache.put('./index.html',res);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('english-one-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!new URL(e.request.url).href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(version).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));
});