var C='dr-v3';
var A=['./','index.html','manifest.json','icons/icon-76.png','icons/icon-120.png','icons/icon-152.png','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(c){return c||fetch(e.request).then(function(r){if(r&&r.status===200){var cl=r.clone();caches.open(C).then(function(ca){ca.put(e.request,cl)})}return r}).catch(function(){return c})}))});
