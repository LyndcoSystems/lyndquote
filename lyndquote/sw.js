// Retire the offline site cache without changing saved quotes in localStorage.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith("lyndco-lyndquote-shell-")).map(key => caches.delete(key)));
  await self.clients.claim();
  await self.registration.unregister();
})()));
// No fetch handler: requests use the network and receive the site 404.
