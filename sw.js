// Offline shell repair: required boot graph and best-effort secondary assets.
const name = 'shelfcare-mobile-v3.5.52-94-catalog4124'
const hasApp = true
const bookCache = 'shelfcare-offline-books-v1'
const publicCache = 'shelfcare-offline-public-v1'
let runtimeGeneration = 0
const remembered = new Set()
const required = [
  "./aroma.js?v=release-94",
  "./aroma.css?v=release-94",
  "./aroma-data.json?v=release-94",
  "./aroma-placeholder.svg",
  "./aroma-images/001.webp",
  "./aroma-images/002.webp",
  "./aroma-images/003.webp",
  "./aroma-images/004.webp",
  "./aroma-images/005.webp",
  "./aroma-images/006.webp",
  "./aroma-images/007.webp",
  "./aroma-images/008.webp",
  "./aroma-images/009.webp",
  "./aroma-images/010.webp",
  "./aroma-images/011.webp",
  "./aroma-images/012.webp",
  "./aroma-images/013.webp",
  "./aroma-images/014.webp",
  "./aroma-images/015.webp",
  "./aroma-images/016.webp",
  "./aroma-images/017.webp",
  "./aroma-images/018.webp",
  "./aroma-images/019.webp",
  "./aroma-images/020.webp",
  "./aroma-images/021.webp",
  "./aroma-images/022.webp",
  "./aroma-images/023.webp",
  "./aroma-images/024.webp",
  "./catalog-shelf.js?v=release-94",
  "./catalog-shelf.css?v=release-94",
  "./member-shelves.js?v=release-94",
  "./member-shelves.css?v=release-94",
  "./audio/reading-playlists.json",
  "./audio/approved-recordings.json",
  "./reading-audio.js",
  "./reading-audio-store.js",
  "./reading-audio.css",
  "./offline-cache.js",
  "./offline-cache-ui.js",
  "./offline-cache.css",
  "./curator.js?v=curator-v1",
  "./curator.css?v=curator-v1",
  "./book-match.js?v=match-v1",
  "./book-match.css?v=match-v1",
  "./app.html",
  "./app.js?v=release-94",
  "./assets/AlegreyaSans-Italic.ttf",
  "./assets/bad-script-cyrillic-400-normal-BYMMm_td.woff",
  "./assets/bad-script-cyrillic-400-normal-DiCCMyg0.woff2",
  "./assets/bad-script-cyrillic-ext-400-normal-CI2DVmab.woff2",
  "./assets/bad-script-cyrillic-ext-400-normal-CY8L6unV.woff",
  "./assets/bad-script-latin-400-normal-BmdsbNWy.woff2",
  "./assets/bad-script-latin-400-normal-srC_ABzt.woff",
  "./assets/bad-script-latin-ext-400-normal-CHDdfVpG.woff",
  "./assets/bad-script-latin-ext-400-normal-DjyfEC8y.woff2",
  "./assets/bad-script-vietnamese-400-normal-C5jSRoDx.woff",
  "./assets/bad-script-vietnamese-400-normal-MuYgymKV.woff2",
  "./assets/club-phone.js?v=release-94",
  "./assets/cormorant-garamond-cyrillic-600-italic-Bp4BYShX.woff2",
  "./assets/cormorant-garamond-cyrillic-600-italic-DP5iIMI9.woff",
  "./assets/cormorant-garamond-cyrillic-600-normal-C2atO-64.woff2",
  "./assets/cormorant-garamond-cyrillic-600-normal-FNmA3REe.woff",
  "./assets/cormorant-garamond-cyrillic-ext-600-italic-Vv_u9p1E.woff",
  "./assets/cormorant-garamond-cyrillic-ext-600-italic-o1-A_FsB.woff2",
  "./assets/cormorant-garamond-cyrillic-ext-600-normal-BMhMHfrj.woff2",
  "./assets/cormorant-garamond-cyrillic-ext-600-normal-CsIYWmWK.woff",
  "./assets/cormorant-garamond-latin-600-italic-BcJbkSJ4.woff",
  "./assets/cormorant-garamond-latin-600-italic-DCuhXWyK.woff2",
  "./assets/cormorant-garamond-latin-600-normal-2CBVLo0M.woff",
  "./assets/cormorant-garamond-latin-600-normal-Co1r35X9.woff2",
  "./assets/cormorant-garamond-latin-ext-600-italic-CcucBqPp.woff",
  "./assets/cormorant-garamond-latin-ext-600-italic-DYtrqAWE.woff2",
  "./assets/cormorant-garamond-latin-ext-600-normal-DaBc-lu7.woff2",
  "./assets/cormorant-garamond-latin-ext-600-normal-Dk3-quAP.woff",
  "./assets/cormorant-garamond-vietnamese-600-italic-Bdap-eNg.woff",
  "./assets/cormorant-garamond-vietnamese-600-italic-C3DTNE_9.woff2",
  "./assets/cormorant-garamond-vietnamese-600-normal-BoXdMtcr.woff2",
  "./assets/cormorant-garamond-vietnamese-600-normal-C4HEjEaf.woff",
  "./assets/index-B8GcbIEf.js?v=release-94",
  "./assets/index-BnayrW0b.css?v=release-94",
  "./assets/logo-DxoMsz4v.svg",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/playfair-display-cyrillic-500-normal-DmDODJdV.woff",
  "./assets/playfair-display-cyrillic-500-normal-GO7-LTbC.woff2",
  "./assets/playfair-display-latin-500-normal-BScSeVwi.woff",
  "./assets/playfair-display-latin-500-normal-DIxvyhka.woff2",
  "./assets/playfair-display-latin-ext-500-normal-CFxFMdkY.woff",
  "./assets/playfair-display-latin-ext-500-normal-DE-Iylxw.woff2",
  "./assets/playfair-display-vietnamese-500-normal-Jyt54flB.woff2",
  "./assets/playfair-display-vietnamese-500-normal-_Z41d-72.woff",
  "./assets/shelfcare-intro-pair.webp",
  "./atelier.css?v=34",
  "./audio.js?v=release-39",
  "./authors.js",
  "./bookcase.js",
  "./brand-mark-books.webp",
  "./chat.css",
  "./chat.js?v=release-33",
  "./club-actions.css",
  "./club-logo.jpg",
  "./covers/0.webp",
  "./covers/2.webp",
  "./covers/3.webp",
  "./dates.js?v=release-33",
  "./film-guide.css",
  "./film-guide.js?v=reader-trailer-2",
  "./glyphs.js",
  "./index.html",
  "./leaf.js",
  "./manifest.webmanifest",
  "./mark.svg",
  "./media.js",
  "./meet-location-cleanup.js?v=city-only-1",
  "./meet-location.css",
  "./meetings.css?v=release-33",
  "./meetings.js?v=release-33",
  "./mobile-app-audio.js?v=app-quality-1",
  "./mobile-app-polish.css?v=app-quality-1",
  "./mobile-app.css?v=app-full-mobile-4",
  "./mobile-app.js?v=release-94",
  "./moments.js",
  "./native.js",
  "./paper.svg",
  "./phone-intro.css?v=intro-restored-35",
  "./phone.css?v=club-story-4",
  "./pwa-icon-192.png",
  "./pwa-icon-512.png",
  "./reader.css",
  "./reader.js",
  "./shell.css?v=avatar91",
  "./mobile-communication.css?v=release-33",
  "./mobile-ux.css?v=release-33",
  "./assets/logo-champagne.svg",
  "./mobile-dark-theme.css?v=release-33",
  "./mobile-theme.js?v=release-39-theme",
  "./site-intro.css?v=intro-restored-35",
  "./texts/index.json",
  "./theme-upgrades.css?v=nav-fix-26",
  "./ui.js",
  "./quiz.js?v=release-37",
  "./quiz.css?v=release-37",
  "./watch-links.css",
  "./watch-links.js",
  "./writers-table.css?v=writer-desk-header-v2",
  "./writers-table.js?v=writer-desk-v1"
]
const optional = [
  "./guest-covers/26.webp",
  "./guest-covers/28.webp",
  "./guest-covers/29.webp",
  "./guest-covers/31.webp",
  "./guest-covers/32.webp",
  "./guest-covers/37.webp",
  "./guest-covers/52.webp",
  "./guest-covers/54.webp",
  "./guest-covers/57.webp",
  "./guest-covers/58.webp",
  "./guest-covers/60.webp",
  "./guest-covers/61.webp",
  "./guest-covers/62.webp",
  "./guest-covers/63.webp",
  "./guest-covers/66.webp",
  "./guest-covers/70.webp",
  "./guest-covers/73.webp",
  "./guest-covers/74.webp",
  "./guest-covers/75.webp",
  "./archive/0.webp",
  "./archive/1.webp",
  "./archive/10.webp",
  "./archive/11.webp",
  "./archive/12.webp",
  "./archive/13.webp",
  "./archive/14.webp",
  "./archive/15.webp",
  "./archive/16.webp",
  "./archive/17.webp",
  "./archive/18.webp",
  "./archive/19.webp",
  "./archive/2.webp",
  "./archive/20.webp",
  "./archive/21.webp",
  "./archive/3.webp",
  "./archive/4.webp",
  "./archive/5.webp",
  "./archive/6.webp",
  "./archive/7.webp",
  "./archive/8.webp",
  "./archive/9.webp",
  "./assets/IMG_9246-DpPyCjzX.webp",
  "./assets/film-guide-cinema.webp",
  "./assets/film-guide-marquee.webp",
  "./assets/filmstrip-IrZpjYx5.webp",
  "./assets/limoni-TthcZF81.webp",
  "./assets/map-BkBledVJ.svg",
  "./assets/merch/shelfcare-datesby-01.webp",
  "./assets/merch/shelfcare-datesby-02.webp",
  "./assets/parasol-BoKKOKnv.webp",
  "./assets/rainbow-picnic-1-Cw6DTaVp.webp",
  "./assets/stock-CoV81boZ.webp",
  "./authors/0.webp",
  "./authors/1.webp",
  "./authors/10.webp",
  "./authors/11.webp",
  "./authors/12.webp",
  "./authors/13.webp",
  "./authors/14.jpg",
  "./authors/15.webp",
  "./authors/16.webp",
  "./authors/17.webp",
  "./authors/18.webp",
  "./authors/19.webp",
  "./authors/2.webp",
  "./authors/20.jpg",
  "./authors/21.webp",
  "./authors/22.webp",
  "./authors/23.webp",
  "./authors/3.jpg",
  "./authors/4.webp",
  "./authors/5.webp",
  "./authors/6.webp",
  "./authors/7.webp",
  "./authors/8.webp",
  "./authors/9.webp",
  "./covers/1.webp",
  "./covers/10.webp",
  "./covers/11.webp",
  "./covers/12.webp",
  "./covers/13.webp",
  "./covers/14.webp",
  "./covers/15.webp",
  "./covers/16.webp",
  "./covers/17.webp",
  "./covers/18.webp",
  "./covers/19.webp",
  "./covers/20.webp",
  "./covers/21.webp",
  "./covers/22.webp",
  "./covers/23.webp",
  "./covers/4.webp",
  "./covers/5.webp",
  "./covers/6.webp",
  "./covers/7.webp",
  "./covers/8.webp",
  "./covers/9.webp",
  "./life/0-0.webp",
  "./life/0-1.webp",
  "./life/1-0.webp",
  "./life/1-1.webp",
  "./life/10-0.webp",
  "./life/10-1.webp",
  "./life/11-0.webp",
  "./life/11-1.webp",
  "./life/12-0.webp",
  "./life/12-1.webp",
  "./life/13-0.webp",
  "./life/13-1.webp",
  "./life/14-0.webp",
  "./life/14-1.webp",
  "./life/15-0.webp",
  "./life/15-1.webp",
  "./life/16-0.webp",
  "./life/16-1.webp",
  "./life/17-0.webp",
  "./life/17-1.webp",
  "./life/18-0.webp",
  "./life/18-1.webp",
  "./life/19-0.webp",
  "./life/19-1.webp",
  "./life/2-0.webp",
  "./life/2-1.webp",
  "./life/20-0.webp",
  "./life/20-1.webp",
  "./life/21-0.webp",
  "./life/21-1.webp",
  "./life/22-0.webp",
  "./life/22-1.webp",
  "./life/23-0.webp",
  "./life/23-1.webp",
  "./life/3-0.webp",
  "./life/3-1.webp",
  "./life/4-0.webp",
  "./life/4-1.webp",
  "./life/5-0.webp",
  "./life/5-1.webp",
  "./life/6-0.webp",
  "./life/6-1.webp",
  "./life/7-0.webp",
  "./life/7-1.webp",
  "./life/8-0.webp",
  "./life/8-1.webp",
  "./life/9-0.webp",
  "./life/9-1.webp",
  "./portraits/0.json",
  "./portraits/1.json",
  "./portraits/10.json",
  "./portraits/11.json",
  "./portraits/12.json",
  "./portraits/13.json",
  "./portraits/14.json",
  "./portraits/15.json",
  "./portraits/16.json",
  "./portraits/17.json",
  "./portraits/18.json",
  "./portraits/19.json",
  "./portraits/2.json",
  "./portraits/20.json",
  "./portraits/21.json",
  "./portraits/22.json",
  "./portraits/23.json",
  "./portraits/3.json",
  "./portraits/4.json",
  "./portraits/5.json",
  "./portraits/6.json",
  "./portraits/7.json",
  "./portraits/8.json",
  "./portraits/9.json",
  "./writers/author.webp",
  "./writers/coffee-notes.webp",
  "./writers/gift-book.webp",
  "./writers/gift-candle.webp",
  "./writers/gift-wrapped-book.webp",
  "./writers/just-write.webp",
  "./writers/table.webp"
]

const scope = new URL(self.registration.scope)
const address = rel => new URL(rel, scope).href
const requiredURLs = new Set(required.map(address))
const known = new Set([...required, ...optional].map(address))
const isBook = url => {
  try { return !url.search && /^(?:texts\/(?:[0-9]|1[0-9]|2[0-3])(?:-(?:ru|en))?\.json)$/i.test(relativePath(url)) }
  catch { return false }
}
const isPublicAsset = url => {
  try { return !url.search && /^(?:assets|covers|guest-covers|archive|authors|life|portraits|writers|creators|album)\/[\w./ -]+\.(?:json|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf)$/i.test(relativePath(url)) }
  catch { return false }
}
const safeStatic = /\.(?:html|js|mjs|css|json|webmanifest|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf)$/i
let cachedShellUntil = 0
const relativePath = url => decodeURIComponent(url.pathname.slice(scope.pathname.length))
const allowedStatic = url => {
  if (known.has(url.href)) return true
  if (url.search || !safeStatic.test(url.pathname)) return false
  // Books are cached only after being opened. Other network/account endpoints are never stored.
  try { return /^(?:texts\/\d+(?:-(?:ru|en))?\.json|(?:assets|covers|guest-covers|archive|authors|life|portraits|writers|creators|album)\/[\w./ -]+\.(?:json|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf))$/i.test(relativePath(url)) }
  catch { return false }
}
const canStore = response => response.ok && !response.redirected &&
  !/(?:^|,)\s*(?:private|no-store)\b/i.test(response.headers.get('cache-control') || '') &&
  !response.headers.has('set-cookie') && response.type !== 'opaque'
async function fetchWithin(request, ms, finishBody = false) {
  const controller = new AbortController()
  let timer
  const deadline = new Promise((_, reject)=>{timer=setTimeout(()=>{controller.abort();reject(new Error('Shelfcare network timeout'))},ms)})
  const operation = (async()=>{
    const response = await fetch(request, { signal: controller.signal })
    // A TCP peer can send 200 headers and then stall. Validate the entire HTML
    // (or cached text/module) while the timeout is still active.
    if (finishBody && response.ok) await response.clone().arrayBuffer()
    return response
  })()
  try { return await Promise.race([operation,deadline]) }
  finally { clearTimeout(timer) }
}
async function storeAsset(cache, rel, ms) {
  const request = new Request(address(rel), { credentials:'same-origin', cache:'reload' })
  const controller = new AbortController()
  let timer
  const deadline = new Promise((_, reject)=>{timer=setTimeout(()=>{controller.abort();reject(new Error('Shelfcare cache timeout'))},ms)})
  const operation = (async()=>{
    const response = await fetch(request, { signal:controller.signal, cache:'reload' })
    if (!canStore(response)) throw new Error('Unable to cache '+rel+' ('+response.status+')')
    // Keep the timer running until the response stream is fully cached.
    await cache.put(request, response)
  })()
  try { await Promise.race([operation,deadline]) }
  finally { clearTimeout(timer) }
}
async function installShell() {
  const cache = await caches.open(name)
  try {
    // Fail atomically for missing modules/HTML/CSS, but never for a secondary picture.
    for (let i=0;i<required.length;i+=10) {
      const results = await Promise.allSettled(required.slice(i,i+10).map(rel=>storeAsset(cache,rel,12000)))
      const failure = results.find(result=>result.status==='rejected')
      if (failure) throw failure.reason
    }
  } catch (error) {
    await caches.delete(name)
    throw error
  }
  // Only the boot graph is preloaded. Everything else is cached on actual use.
  await self.skipWaiting()
}
self.addEventListener('install', event=>event.waitUntil(installShell()))
self.addEventListener('activate', event=>event.waitUntil((async()=>{
  const keys=await caches.keys()
  // Preserve books previously read (old builds kept them in the versioned shell).
  // Migrate only public, same-origin content. Never migrate an account/admin request.
  const books=await caches.open(bookCache), content=await caches.open(publicCache)
  for(const old of keys.filter(k=>k.startsWith('shelfcare-mobile-')&&k!==name)){
    const cache=await caches.open(old)
    for(const request of await cache.keys()){
      const url=new URL(request.url)
      if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||
         request.headers.has('authorization')||request.headers.has('range'))continue
      const target=isBook(url)?books:!requiredURLs.has(url.href)&&isPublicAsset(url)?content:null
      if(target&&!await target.match(request)){
        const response=await cache.match(request)
        if(response&&canStore(response))await target.put(request,response)
      }
    }
    await caches.delete(old)
  }
  await self.clients.claim()
})()))
self.addEventListener('message',event=>{
  const payload=event.data||{}
  // The page may report resources that loaded before the first SW took control.
  if(payload.type==='shelfcare:cache-loaded'&&Array.isArray(payload.paths)){
    const epoch=runtimeGeneration
    event.waitUntil((async()=>{
      const cache=await caches.open(publicCache)
      const items=payload.paths.slice(0,300).filter(p=>typeof p==='string'&&p.length<200)
        .map(p=>{try{return new URL(p,scope)}catch{return null}})
        .filter(u=>u&&u.origin===scope.origin&&u.pathname.startsWith(scope.pathname)&&
          !u.search&&!u.hash&&isPublicAsset(u)&&!requiredURLs.has(u.href)&&!remembered.has(u.href))
      for(let i=0;i<items.length;i+=8){
        await Promise.allSettled(items.slice(i,i+8).map(async url=>{
          if(epoch!==runtimeGeneration||await cache.match(url.href))return
          remembered.add(url.href)
          try {
            if(epoch!==runtimeGeneration)return
            const response=await fetchWithin(new Request(url.href,{credentials:'same-origin',cache:'no-store'}),6000,true)
            if(epoch===runtimeGeneration&&canStore(response))await cache.put(url.href,response)
            if(epoch!==runtimeGeneration)await cache.delete(url.href)
          }catch{remembered.delete(url.href)}
        }))
      }
    })())
  }
  if(payload.type==='shelfcare:clear-cache'&&(payload.id===null||Number.isInteger(payload.id)&&payload.id>=0&&payload.id<=23)){
    runtimeGeneration++
    remembered.clear()
    event.waitUntil((async()=>{
      const cache=await caches.open(publicCache)
      for(const request of await cache.keys()){
        const path=relativePath(new URL(request.url))
        if(payload.id===null||new RegExp('^(?:covers|portraits)/'+payload.id+'\\.').test(path))await cache.delete(request)
      }
    })().finally(()=>event.ports[0]?.postMessage({ok:true})))
  }
})
self.addEventListener('fetch', event=>{
  const request=event.request, url=new URL(request.url)
  if (request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||
      request.headers.has('range')||request.headers.has('authorization')||request.cache==='no-store') return
  const path=url.pathname.slice(scope.pathname.length)
  const entry=request.mode==='navigate' && (path===''||path==='index.html'||(hasApp&&path==='app.html'))
  // Book requests are owned by the page-level persistent text cache; skip double storage.
  if(isBook(url))return
  if (!entry && (request.mode==='navigate'||!allowedStatic(url))) return
  const key=entry ? address(path==='app.html'?'./app.html':'./index.html') : request
  const runtime = !entry && !requiredURLs.has(url.href) && isPublicAsset(url)
  const epoch=runtimeGeneration
  event.respondWith((async()=>{
    const cache=await caches.open(runtime?publicCache:name)
    const cached=await cache.match(key)
    // Public already-viewed assets return immediately, even in airplane mode.
    if(runtime&&cached)return cached
    const immutable=!entry&&(url.searchParams.has('v')||/[-_][\w-]{7,}\.(?:woff2?|webp|svg|png|jpg|css|js)$/i.test(url.pathname))
    if (cached&&!entry&&(immutable||Date.now()<cachedShellUntil)) return cached
    try {
      const textual=/\.(?:html|js|mjs|css|json|webmanifest)$/i.test(url.pathname)
      const response=await fetchWithin(request,entry?3500:5000,entry||!!cached&&textual)
      if (!response.ok) {
        if (entry&&cached) cachedShellUntil=Date.now()+15000
        return cached||response
      }
      if (canStore(response) && (!entry||/text\/html/i.test(response.headers.get('content-type')||''))) {
        const clone=response.clone()
        event.waitUntil((async()=>{
          if(runtime&&epoch!==runtimeGeneration)return
          await cache.put(key,clone)
          if(runtime&&epoch!==runtimeGeneration)await cache.delete(key)
        })().catch(()=>{}))
      }
      return response
    } catch {
      if (entry&&cached) cachedShellUntil=Date.now()+15000
      return cached||Response.error()
    }
  })())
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
