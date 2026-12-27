/* A tela vem sempre da internet (versão nova na hora). A cópia do aparelho só entra se a internet
   não responder em 3,5 s. */
const C='barr-tela-3',ARQ=['./','app.html','marca.png','nome.png','icone-192.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ.map(a=>new Request(a,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async k=>{
 const velhas=k.filter(n=>n.startsWith('barr-tela')&&n!==C);
 await Promise.all(velhas.map(n=>caches.delete(n)));
 await self.clients.claim();
 /* quem estava com a cópia antiga aberta recarrega sozinho, já na versão nova */
 if(velhas.length)(await self.clients.matchAll({type:'window'})).forEach(j=>{if(new URL(j.url).pathname.startsWith(new URL('./',self.location).pathname))j.navigate(j.url).catch(()=>{})});
})));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),raiz=new URL('./',self.location).pathname;
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(raiz))return;
 const nome=u.pathname.slice(raiz.length)||'./';
 if(nome!=='index.html'&&!ARQ.includes(nome))return;
 const chave=nome==='index.html'?'./':nome,tela=chave==='./'||chave==='app.html';
 e.respondWith(caches.open(C).then(async c=>{
  const g=await c.match(chave);
  const rede=fetch(r.url.split('#')[0],{cache:'no-cache'}).then(x=>{if(x.ok)c.put(chave,x.clone());return x});
  e.waitUntil(rede.catch(()=>{}));
  if(!g)return rede;
  if(!tela)return g;
  return Promise.race([rede.then(x=>x.ok?x:g,()=>g),new Promise(s=>setTimeout(()=>s(g),3500))]);
 }));
});
