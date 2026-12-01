// Rien en cache : RéZo doit toujours montrer les vraies données. Ce fichier sert seulement à rendre l'appli installable.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
