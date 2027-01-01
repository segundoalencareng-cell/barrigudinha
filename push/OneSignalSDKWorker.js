/* toque nos avisos de teste: abre a tela do assunto */
self.addEventListener('notificationclick',e=>{const t=e.notification.data&&e.notification.data.barr;if(!t)return;e.stopImmediatePropagation();e.notification.close();
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>new URL(x.url).pathname.startsWith('/barrigudinha/')&&!x.url.includes('/alencar'));if(c){c.postMessage({barr:t});return c.focus()}return self.clients.openWindow('/barrigudinha/?tela='+t)}))});
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
