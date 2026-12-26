const V='lema-2026-12-26-1798286165106';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('google.com')||u.hostname.endsWith('googleusercontent.com'))return;
 if(u.origin===location.origin){const nav=e.request.mode==='navigate',key=nav?'index.html':e.request;const rede=fetch(nav?u.href:e.request,nav?{cache:'no-cache',credentials:'same-origin'}:{cache:'no-cache'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(key,c))}return r});e.respondWith(caches.match(key,{ignoreSearch:true}).then(cc=>{if(!cc)return rede.catch(()=>caches.match('index.html'));const lim=new Promise(ok=>setTimeout(()=>ok(cc),3000));return Promise.race([rede.then(r=>r&&r.ok?r:cc).catch(()=>cc),lim])}));return}
 if(/cdnjs|jsdelivr|fonts\.(googleapis|gstatic)/.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>new Response('',{status:504}))));
});
