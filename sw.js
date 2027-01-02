/* Mountain King - installability only. No caching, no offline copy:
   every request goes to the network exactly as it would without this worker. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* network only, by design */ });
