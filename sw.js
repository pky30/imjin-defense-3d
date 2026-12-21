const cache='imjin-defense-v8.1.1'
const scope=self.registration.scope
const shell=new URL('./index.html',scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 let r=await fetch('./index.html',{cache:'force-cache'})
 if(!r.ok||!(await r.clone().text()).includes('name="version" content="8.1.1"'))r=await fetch('./index.html',{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes('name="version" content="8.1.1"'))throw Error('HTML version mismatch')
 await c.put(shell,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('imjin-defense-')&&k!==cache).map(k=>caches.delete(k)))
 await self.clients.claim()
 // Warm only assets that the core game needs, without downloading the full gallery.
 const c=await caches.open(cache)
 for(let name of ['manifest.webmanifest','icon192.png','icon512.png','cover690.jpg','privacy.html','assets800/face810.webp','assets800/uniform.webp','assets800/battle750.mp3','assets800/jeonggak770.mp3','assets800/gyeokjeon770.mp3',...Array.from({length:5},(_,i)=>'assets800/portrait0'+i+'.webp')]){
 try{if(!await c.match('./'+name)){let r=await fetch('./'+name,{cache:'force-cache'});if(r.ok)await c.put('./'+name,r)}}catch{}
 }
})()))
self.addEventListener('fetch',e=>{
 let req=e.request,u=req.url.split('?')[0]
 if(req.method!=='GET'||!u.startsWith(scope)||u.endsWith('.mp4')||req.headers.has('range'))return
 e.respondWith((async()=>{
 let c=await caches.open(cache),home=u===scope||u===shell,stored=await c.match(home?shell:req,{ignoreSearch:true})
 if(!home&&stored)return stored
 try{
 let r=await fetch(req)
 if(r.ok&&!home&&u.startsWith(scope+'assets800/'))await c.put(req,r.clone()).catch(()=>{})
 return r
 }catch{return stored||Response.error()}
 })())
})

