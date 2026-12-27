const name = 'shelfcare-mobile-v3.4.1-26'
const files = [...[
  './mobile-app-audio.js?v=app-quality-1', './mobile-app-polish.css?v=app-quality-1', './audio/user-playlists.json',
  './mobile-app.js?v=app-full-mobile-4', './mobile-app.css?v=app-full-mobile-4',
  './', './index.html', './manifest.webmanifest', './mark.svg', './pwa-icon-192.png', './pwa-icon-512.png',
  './writers-table.js?v=nav-fix-26', './writers-table.css', './watch-links.js', './watch-links.css', './film-guide.js', './film-guide.css', './club-actions.css', './meet-location.css', './meet-location-cleanup.js?v=city-only-1', './mobile-app.js?v=app-preview-4', './mobile-app.css?v=club-story-4', './texts/index.json', './covers/2.webp', './covers/3.webp', './site-intro.css', './assets/AlegreyaSans-Italic.ttf', './theme-upgrades.css', './site-intro.css?v=intro-restored-35', './assets/shelfcare-intro-pair.webp', './assets/film-guide-marquee.webp', './assets/film-guide-cinema.webp', './assets/index-B8GcbIEf.js', './assets/index-B8GcbIEf.js?v=intro-restored-35', './assets/index-BnayrW0b.css', './assets/index-BnayrW0b.css?v=timur-slider-1', './theme-upgrades.css?v=nav-fix-26', './writers/table.webp', './writers/author.webp',
  './writers/coffee-notes.webp', './writers/just-write.webp', './writers/gift-book.webp',
  './writers/gift-wrapped-book.webp', './writers/gift-candle.webp',
  './assets/merch/shelfcare-datesby-01.webp', './assets/merch/shelfcare-datesby-02.webp'
],
 './app.html',
  './meetings.js', './meetings.css', './ui.js', './glyphs.js',
  './',
  './index.html',
  './manifest.webmanifest',
  './mark.svg',
  './club-logo.jpg',
  './assets/logo-DxoMsz4v.svg',
  './native.js',
  './app.js',
  './bookcase.js',
  './authors.js',
  './phone-intro.css?v=intro-restored-35',
  './phone.css?v=club-story-4',
  './assets/shelfcare-intro-pair.webp',
  ...Array.from({length:24}, (_, i) => './authors/' + i + ([3,14,20].includes(i)?'.jpg':'.webp')),
  './atelier.css?v=34','./dates.js','./leaf.js',
  './assets/club-phone.js?v=intro-restored-35','./assets/index-BnayrW0b.css?v=timur-slider-1',
  ...Array.from({length:22},(_,i)=>'./archive/'+i+'.webp'),
  ...Array.from({length:24},(_,i)=>'./portraits/'+i+'.json'),
  ...Array.from({length:48},(_,i)=>'./life/'+Math.floor(i/2)+'-'+(i%2)+'.webp'),
  './chat.js',
  './chat.css',
  './ui.js',
  './media.js',
  './reader.css',
  './reader.js',
  './shell.css',
  './audio.js',
  './moments.js',
  './glyphs.js',
  './paper.svg',
  './texts/index.json',
  './audio/user-playlists.json',
  ...Array.from({ length: 24 }, (_, i) => './covers/' + i + '.webp'),
]
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(name)
      .then((c) => c.addAll([...new Set(files)]))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('shelfcare-mobile-') && k !== name).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
)
self.addEventListener('fetch', (e) => {
  const r = e.request,
    url = new URL(r.url)
  if (
    r.method !== 'GET' ||
    url.origin !== location.origin ||
    r.headers.has('range') ||
    url.pathname.endsWith('.mp4')
  )
    return
  e.respondWith(
    (async () => {
      const cache = await caches.open(name),
        key = r.mode === 'navigate' ? (url.pathname.endsWith('/app.html') ? './app.html' : './index.html') : r
      try {
        const response = await fetch(r)
        if (response.ok) await cache.put(key, response.clone()).catch(() => {})
        return response
      } catch {
        return (await cache.match(key)) || Response.error()
      }
    })(),
  )
})

self.addEventListener('push', event => {
  const data = event.data?.json()
  if (!data?.body) return
  event.waitUntil(self.registration.showNotification('Shelf Care', {
    body:data.body, data:{mid:data.mid}, icon:'./pwa-icon-192.png', tag:data.mid
  }))
})
self.addEventListener('notificationclick', event => {
  event.notification.close()
  const mid=event.notification.data.mid
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true})
    const tab=tabs.find(client=>client.url.startsWith(self.registration.scope))
    if(tab){await tab.focus();tab.postMessage({mid})}
    else await self.clients.openWindow('./?meeting='+encodeURIComponent(mid))
  })())
})
