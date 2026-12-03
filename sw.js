/* Jacquard — service worker. Para publicar imagens novas com o mesmo nome, aumente V. */
const V='jq-v3';
const SHELL=['./','index.html','data.json','manifest.webmanifest','preview.jpg','icon-192.png','logo-j.png','favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const fresh=r.mode==='navigate'||/\/(data\.json|index\.html|manifest\.webmanifest)?$/.test(u.pathname)||u.pathname.endsWith('data.json');
  if(fresh){ // rede primeiro (traz atualizações), cache se estiver offline
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html')||caches.match('./'))));
  }else{ // cache primeiro (imagens, ícones)
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  }
});
