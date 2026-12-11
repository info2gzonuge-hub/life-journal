const TRANSITION_CACHE='life-journal-transition-v532';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();await caches.delete('life-journal-v532');})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;event.respondWith(fetch(event.request).catch(async()=>{const hit=await caches.match(event.request);if(hit)return hit;return new Response('Network unavailable. Open the journal when online to finish the one-time update.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}))});
