// Red primero y copia guardada si no hay conexión
const C='nazaret-5',F=['./','index.html','lecturas.json','novedades.json','manifest.webmanifest','icono-192.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('nazaret-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))))});
