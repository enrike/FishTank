// FishTank offline shell. Relative URLs keep GitHub Pages and custom hosting compatible.
const CACHE='fishtank-shell-v1';
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
const FILES=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('fishtank-shell-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req,{cache:'no-store'});if(response.ok){await cache.put(INDEX,response.clone());return response;}const saved=await cache.match(INDEX);return saved||response;}catch(err){const saved=await cache.match(INDEX);if(saved)return saved;throw err;}})());return;
 }
 if(FILES.includes(u.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){await cache.put(req,response.clone());return response;}return await cache.match(req)||response;}catch(err){const saved=await cache.match(req);if(saved)return saved;throw err;}})());
});
