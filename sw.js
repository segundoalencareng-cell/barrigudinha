/* guarda a tela no aparelho: abre na hora e busca a versão nova por trás (vale na próxima abertura) */
const C='barr-tela-2',ARQ=['./','app.html','marca.png','nome.png','icone-192.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ.map(a=>new Request(a,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),raiz=new URL('./',self.location).pathname;
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(raiz))return;
 const nome=u.pathname.slice(raiz.length)||'./';
 if(nome!=='index.html'&&!ARQ.includes(nome))return;
 const chave=nome==='index.html'?'./':nome;
 e.respondWith(caches.open(C).then(c=>c.match(chave).then(g=>{
  const rede=fetch(r.url.split('#')[0],{cache:'no-cache'}).then(x=>{if(x.ok)c.put(chave,x.clone());return x});
  if(g){e.waitUntil(rede.catch(()=>{}));return g}
  return rede;
 })));
});
