/* aposentado: apaga cópias antigas e se desliga */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('barr-tela')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
