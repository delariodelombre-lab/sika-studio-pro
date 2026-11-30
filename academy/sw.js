const CACHE="sika-academie-v2";
const ASSETS=["./", "./index.html", "./manifest.json", "./icons/academie-192.png", "./icons/academie-512.png", "./ressources/guide-demarrage-chatgpt-gratuit.pdf", "./ressources/fiche-5-idees-publications.pdf"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{const copie=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copie));return res}).catch(()=>caches.match("./index.html"))));
});
