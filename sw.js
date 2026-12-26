// Scope-specific static cache. No personal data is sent or cached from other sites.
const PREFIX='okarina-pages:'+self.registration.scope+':'
const CACHE=PREFIX+"6f2325955326"
const ASSETS=[
  "./DM-Sans-Lizenz.txt",
  "./DMSans_400Regular.woff",
  "./DMSans_700Bold.woff",
  "./Lora-Lizenz.txt",
  "./Lora_700Bold.woff",
  "./Noten-Lizenz.txt",
  "./app.js",
  "./course.js",
  "./drills.js",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./lesson0.webp",
  "./lesson1.webp",
  "./lesson2.webp",
  "./lesson3.webp",
  "./lesson4.webp",
  "./lesson5.webp",
  "./logo.svg",
  "./manifest.webmanifest",
  "./meadow.webp",
  "./notation.js",
  "./offline.js",
  "./portable.js",
  "./song0.webp",
  "./song1.webp",
  "./song2.webp",
  "./style.css",
  "./style.css?v=pages1",
  "./course.js?v=pages1",
  "./notation.js?v=pages1",
  "./drills.js?v=pages1",
  "./app.js?v=pages1",
  "./"
]
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)))
 // Wait for the old page to close before activating an updated bundle.
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||u.origin!==self.location.origin)return
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE)
  if(req.mode==='navigate'){
   // Serve the matching app shell, regardless of the hash route or query.
   return (await cache.match(new URL('index.html',self.registration.scope)))||fetch(req)
  }
  return (await cache.match(req))||fetch(req)
 })())
})
