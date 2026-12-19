const cache='imjin-defense-v7.3.0'
const files=['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./cover690.jpg','./privacy.html']
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('imjin-defense-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.url.includes('intro730.mp4')||e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{let c=await caches.open(cache)
 try{let r=await fetch(e.request);if(r.ok&&e.request.mode==='navigate')await c.put('./',r.clone());return r}
 catch{return (await c.match(e.request,{ignoreSearch:true}))||(await c.match('./'))}})())})
