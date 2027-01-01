const CACHE="imkon-v11";
const LIBS=["https://www.gstatic.com/firebasejs/","https://cdn.jsdelivr.net/npm/@supabase/"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png"])));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* saqlangan nusxa darhol beriladi, yangisi orqada yuklab qo‘yiladi */
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url),lib=LIBS.some(p=>r.url.startsWith(p));
if(r.method!=="GET"||(!lib&&u.origin!==location.origin)||u.pathname.endsWith(".mp4"))return;
const save=res=>{if(res.ok||res.type==="opaque"){const c=res.clone();return caches.open(CACHE).then(x=>x.put(r,c)).then(()=>res)}return res};
const hit=caches.match(r,{ignoreSearch:!lib});
if(lib){e.respondWith(hit.then(h=>h||fetch(r).then(save)));return}
const net=fetch(r,{cache:"no-cache"}).then(save);e.waitUntil(net.catch(()=>{}));e.respondWith(hit.then(h=>h||net));});
