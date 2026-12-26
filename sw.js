// Jubilee Valley offline cache. build.py fills in the page hash and the list
// of picture files (art/<key>.jpg).
const HASH='48688e23bf'
const CACHE='jubilee-valley-'+HASH
const ART_FILES=['art/fest-advent.jpg','art/fest-choir.jpg','art/fest-christmas.jpg','art/fest-easter.jpg','art/fest-harvest.jpg','art/scene-invitation.jpg','art/scene-letter.jpg','art/scene-loaf.jpg','art/scene-paid.jpg','art/scene-redline.jpg','art/scene-thanks.jpg','art/story-ark.jpg','art/story-builders.jpg','art/story-coin.jpg','art/story-commission.jpg','art/story-cross.jpg','art/story-elijah.jpg','art/story-fish.jpg','art/story-five.jpg','art/story-jericho.jpg','art/story-lamb.jpg','art/story-lion.jpg','art/story-mustard.jpg','art/story-new.jpg','art/story-peter.jpg','art/story-prodigal.jpg','art/story-samaritan.jpg','art/story-samuel.jpg','art/story-sea.jpg','art/story-servant.jpg','art/story-shipwreck.jpg','art/story-staff.jpg','art/story-stars.jpg','art/story-stone.jpg','art/story-storm.jpg','art/story-sun.jpg','art/story-supper.jpg','art/story-tomb.jpg','art/story-tree.jpg','art/story-vineyard.jpg','art/story-zacchaeus.jpg']
const FILES=['Jubilee-Valley.html','manifest.webmanifest','icon-192.png','icon-512.png',
 'music/title.mp3','music/porch.mp3','music/town.mp3','music/hall.mp3','music/night.mp3',
 'music/lake.mp3','music/coast.mp3','music/race.mp3','music/mine.mp3','music/stage.mp3',...ART_FILES]
// Music and pictures are large, so they come from the cache first and fetch a
// new copy only when missing. The page hash changes when the files change.
const MEDIA=new Set(FILES.filter(file=>/\.(mp3|ogg|m4a)$/.test(file)||file.startsWith('art/')))
const root=new URL(self.registration.scope)
const urlFor=file=>new URL(file,root).href
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  await Promise.all(FILES.map(async file=>{
   const res=await fetch(urlFor(file),{cache:'reload'})
   if(res.ok)await cache.put(urlFor(file),res)
  }))
  await self.skipWaiting()
 })().catch(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('jubilee-valley-')&&key!==CACHE)await caches.delete(key)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 if(url.origin!==root.origin)return
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const res=await fetch(req)
    if(res.ok){const cache=await caches.open(CACHE);cache.put(urlFor('Jubilee-Valley.html'),res.clone()).catch(()=>{})}
    return res
   }catch{
    const cache=await caches.open(CACHE)
    return (await cache.match(urlFor('Jubilee-Valley.html')))||Response.error()
   }
  })())
  return
 }
 const file=FILES.find(name=>url.href===urlFor(name))
 if(!file)return
 // Cache-first for music and pictures; fetch a new copy only when missing.
 if(MEDIA.has(file)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE)
   const hit=await cache.match(urlFor(file))
   if(hit)return hit
   try{
    const res=await fetch(urlFor(file))
    if(res.ok)cache.put(urlFor(file),res.clone()).catch(()=>{})
    return res
   }catch{
    return (await cache.match(urlFor(file)))||Response.error()
   }
  })())
  return
 }
 event.respondWith((async()=>{
  try{
   const res=await fetch(req,{cache:'no-cache'})
   if(res.ok){const cache=await caches.open(CACHE);cache.put(urlFor(file),res.clone()).catch(()=>{})}
   return res
  }catch{
   const cache=await caches.open(CACHE)
   return (await cache.match(urlFor(file),{ignoreSearch:true}))||Response.error()
  }
 })())
})
