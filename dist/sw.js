const CACHE_NAME = 'ai-engineer-roadmap-v11';
const APP_SHELL = [
  './',
  './index.html',
  './topic.html',
  './styles.css',
  './app.js',
  './content.md',
  './projects/resume-matcher.md',
  './projects/hybrid-rag.md',
  './projects/autonomous-pipeline.md',
  './projects/pr-security-auditor.md',
  './projects/log-to-patch.md',
  './topics/python-syntax.md',
  './topics/python-collections.md',
  './topics/python-functions.md',
  './topics/python-oop.md',
  './topics/python-exceptions.md',
  './topics/python-modules-packages.md',
  './topics/python-files-json.md',
  './topics/python-type-hints.md',
  './topics/python-iterators-generators.md',
  './topics/python-decorators.md',
  './topics/python-context-managers.md',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      });
      return cached || network;
    })
  );
});
