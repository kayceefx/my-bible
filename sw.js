// Always asks the site for the newest page instead of trusting the phone's 10-minute copy. The saved copy is used only when offline.
const CACHE = 'mb-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, {cache: 'no-cache'})
    .then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); } return r; })
    .catch(() => caches.open(CACHE).then(c => c.match('./')).then(r => r || Response.error())));
});
