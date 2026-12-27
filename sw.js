const CACHE_NAME = 'shelfcare-shell-v48'
const PRECACHE = [
  './mobile-app-audio.js?v=app-quality-1', './mobile-app-polish.css?v=app-quality-1', './audio/user-playlists.json',
  './mobile-app.js?v=app-full-mobile-4', './mobile-app.css?v=app-full-mobile-4',
  './', './index.html', './manifest.webmanifest', './mark.svg', './pwa-icon-192.png', './pwa-icon-512.png',
  './writers-table.js', './writers-table.css', './watch-links.js', './watch-links.css', './film-guide.js', './film-guide.css', './club-actions.css', './meet-location.css', './meet-location-cleanup.js?v=city-only-1', './mobile-app.js?v=app-preview-4', './mobile-app.css?v=club-story-4', './texts/index.json', './covers/2.webp', './covers/3.webp', './site-intro.css', './assets/AlegreyaSans-Italic.ttf', './theme-upgrades.css', './site-intro.css?v=club-story-8', './assets/shelfcare-intro-pair.webp', './assets/film-guide-marquee.webp', './assets/film-guide-cinema.webp', './assets/index-B8GcbIEf.js', './assets/index-B8GcbIEf.js?v=timur-slider-1', './assets/index-BnayrW0b.css', './assets/index-BnayrW0b.css?v=timur-slider-1', './theme-upgrades.css?v=intro-sequence-5', './writers/table.webp', './writers/author.webp',
  './writers/coffee-notes.webp', './writers/just-write.webp', './writers/gift-book.webp',
  './writers/gift-wrapped-book.webp', './writers/gift-candle.webp',
  './assets/merch/shelfcare-datesby-01.webp', './assets/merch/shelfcare-datesby-02.webp'
]

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone()
      caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy))
      return response
    }).catch(() => caches.match('./index.html')))
    return
  }

  event.respondWith(caches.match(request).then(cached => {
    if (cached) return cached
    return fetch(request).then(response => {
      if (response.ok && (url.pathname.includes('/assets/') || /\.(?:css|js|svg|png|webp|woff2?)$/i.test(url.pathname))) {
        const copy = response.clone()
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
      }
      return response
    })
  }))
})
