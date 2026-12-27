/* Não guarda cópia da tela: o link abre sempre a versão publicada. Também apaga cópias antigas. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async k=>{
 const velhas=k.filter(n=>n.startsWith('barr-tela'));
 await Promise.all(velhas.map(n=>caches.delete(n)));
 await self.clients.claim();
 /* quem estava com a cópia antiga aberta recarrega sozinho, já na versão nova */
 if(velhas.length)(await self.clients.matchAll({type:'window'})).forEach(j=>{if(new URL(j.url).pathname.startsWith(new URL('./',self.location).pathname))j.navigate(j.url).catch(()=>{})});
})));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),raiz=new URL('./',self.location).pathname;
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(raiz))return;
 if(!['','index.html','app.html'].includes(u.pathname.slice(raiz.length)))return;
 e.respondWith(fetch(r.url.split('#')[0],{cache:'no-cache'}));
});
