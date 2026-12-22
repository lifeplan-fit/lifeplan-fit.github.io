const nameCache='kontur-1797950997883'
const root=new URL('./',self.location).href
const urls=['','index.html','outfit.woff2','boot.js','pack.dat','manifest.webmanifest','icon180.png','icon192.png','icon512.png'].map(p=>root+p)
self.addEventListener('install',e=>e.waitUntil(caches.open(nameCache).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(urls.includes(e.request.url))e.respondWith(caches.open(nameCache).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))})
