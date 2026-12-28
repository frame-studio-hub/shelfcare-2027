/* Shelfcare — offline public book files. Never intercept account, admin or personal data. */
;(() => {
  const base = new URL('./', location.href)
  const source = 'https://frame-studio-hub.github.io/shelfcare-2027/'
  const native = base.protocol === 'http:' && base.hostname === '127.0.0.1' && base.port === '42813' &&
    !!window.webkit?.messageHandlers?.club
  const textCache = 'shelfcare-offline-books-v1'
  const publicCache = 'shelfcare-offline-public-v1'
  const original = window.fetch.bind(window)
  const pending = new Map()
  const fileRE = /^(?:[0-9]|1[0-9]|2[0-3])(?:-(?:ru|en))?\.json$/
  const pathRE = /^(?:assets|covers|guest-covers|archive|authors|life|portraits|writers|creators|album)\/[\w./ -]+\.(?:json|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf)$/i
  const bookPath = url => {
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname) || url.search || url.hash) return null
    let path
    try { path = decodeURIComponent(url.pathname.slice(base.pathname.length)) } catch { return null }
    if (!path.startsWith('texts/')) return null
    const file = path.slice(6)
    return fileRE.test(file) ? file : null
  }
  const key = file => new URL('texts/' + file, base).href
  const bookId = file => Number(file.split(/[.-]/)[0])
  let generation = 0, dbPromise, catalogPromise
  const notify = detail => window.dispatchEvent(new CustomEvent('shelfcare:offline-cache-changed', {detail}))
  const bookChanged = detail => {
    window.dispatchEvent(new CustomEvent('shelfcare:book-cache-cleared', {detail}))
    notify(detail)
  }
  const validResponse = r => r.ok && !r.redirected && r.type !== 'opaque' &&
    !/(?:^|,)\s*(?:private|no-store)\b/i.test(r.headers.get('cache-control') || '') &&
    !r.headers.has('set-cookie')
  function db() {
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open('shelfcare-offline-book-storage',1)
      req.onupgradeneeded = () => req.result.createObjectStore('books', {keyPath:'url'})
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
      req.onblocked = () => reject(new Error('Локальная память заблокирована'))
    }).catch(e => { dbPromise = null; throw e })
    return dbPromise
  }
  async function transaction(mode, action) {
    const database = await db()
    return new Promise((resolve,reject) => {
      const tx = database.transaction('books',mode), req = action(tx.objectStore('books'))
      tx.oncomplete = () => resolve(req.result)
      tx.onabort = tx.onerror = () => reject(tx.error || req.error || new Error('Ошибка локальной памяти'))
    })
  }
  const idbGet = url => transaction('readonly', s=>s.get(url))
  const idbPut = record => transaction('readwrite', s=>s.put(record))
  const idbAll = () => transaction('readonly',s=>s.getAll())
  const idbDelete = url => transaction('readwrite',s=>s.delete(url))
  const catalog = () => catalogPromise || (catalogPromise = original(new URL('texts/index.json',base).href)
    .then(r=>{if(!r.ok)throw new Error('Каталог недоступен'); return r.json()})
    .catch(e=>{catalogPromise=null;throw e}))
  const dataResponse = buffer => new Response(buffer,{status:200,headers:{'content-type':'application/json; charset=utf-8'}})
  async function cached(file) {
    const url = key(file)
    // WebKit Cache Storage is not reliable across process restarts when SW support differs.
    // Native uses IndexedDB first; a default WKWebsiteDataStore persists its database.
    if(native)try { const entry=await idbGet(url); if(entry?.buffer)return dataResponse(entry.buffer); if(entry?.blob)return dataResponse(await entry.blob.arrayBuffer()) } catch {}
    // Import an edition opened before the cache update; shell cache will migrate these on activation.
    try {
      const storage = globalThis.caches
      if (storage) {
        const stable = await (await storage.open(textCache)).match(url)
        if (stable) return stable
        for (const name of (await storage.keys()).filter(n=>n.startsWith('shelfcare-mobile-'))) {
          const entry = await (await storage.open(name)).match(url)
          if (entry) return entry
        }
      }
    } catch {}
    try { const entry=await idbGet(url); if(entry?.buffer) return dataResponse(entry.buffer); if(entry?.blob) return dataResponse(await entry.blob.arrayBuffer()) } catch {}
    return null
  }
  async function store(file, buffer, epoch) {
    if (epoch!==generation) return false
    const url=key(file)
    if(native)try {
      if(epoch!==generation)return false
      await idbPut({url,buffer,bytes:buffer.byteLength})
      if(epoch!==generation){await idbDelete(url);return false}
      notify({id:bookId(file)})
      return true
    } catch {}
    try {
      const storage=globalThis.caches
      if(!storage) throw new Error('Cache Storage unavailable')
      const cache=await storage.open(textCache)
      if(epoch!==generation)return false
      await cache.put(url,dataResponse(buffer))
      if(epoch!==generation){await cache.delete(url); return false}
      notify({id:bookId(file)})
      return true
    } catch {
      try {
        if(epoch!==generation)return false
        await idbPut({url,buffer,bytes:buffer.byteLength})
        if(epoch!==generation){await idbDelete(url);return false}
        notify({id:bookId(file)})
        return true
      } catch { return false }
    }
  }
  async function validate(file, buffer) {
    const item=JSON.parse(new TextDecoder().decode(buffer))
    if(!item || typeof item.content!=='string' || !item.content.trim() ||
      item.content.length!==item.characters || !/^[\w-]+$/.test(item.id || '') ||
      !Array.isArray(item.chapters) || !item.chapters.length) throw new Error('Книга загрузилась не полностью')
    // Preserve the same edition integrity checks as the original reader.
    const editions=(await catalog()).books?.[bookId(file)]?.editions || {}
    const expected=Object.values(editions).find(x=>x.file===file)
    if(expected && (expected.id!==item.id || expected.characters!==item.characters ||
      expected.sha256!==item.source?.sha256 || expected.title!==item.title || expected.author!==item.author))
      throw new Error('Издание книги не совпадает с каталогом')
    const digest=expected?.contentSha256 || item.contentSha256
    if(digest && globalThis.crypto?.subtle) {
      const encoded=new TextEncoder().encode(item.content)
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encoded)),x=>x.toString(16).padStart(2,'0')).join('')
      if(hash!==digest)throw new Error('Книга загрузилась с ошибкой')
    }
    return buffer
  }
  async function get(file, {requireStored=false}={}) {
    const epoch=generation
    const hit=await cached(file)
    if(hit) {
      try {
        const buffer=await validate(file,await hit.arrayBuffer())
        if(requireStored && !(await store(file,buffer,epoch)))throw new Error('Не удалось сохранить книгу: проверьте свободное место')
        return buffer
      } catch(e) {
        // Storage-full errors should not trigger an unnecessary re-download.
        if(requireStored && String(e.message).includes('свободное место'))throw e
      }
    }
    if(!pending.has(file)) {
      const response=(async()=>{
        const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),35000)
        try {
          const url=native?new URL('texts/'+file,source).href:key(file)
          const r=await original(url,{method:'GET',credentials:native?'omit':'same-origin',cache:'no-store',signal:controller.signal})
          if(!validResponse(r))throw new Error('Текст недоступен')
          const buffer=await validate(file,await r.arrayBuffer())
          const stored=await store(file,buffer,epoch)
          return {buffer,stored}
        } catch(e) {
          throw new Error('Книга ещё не сохранена на устройстве. Подключитесь к интернету и попробуйте снова.',{cause:e})
        } finally { clearTimeout(timer) }
      })()
      pending.set(file,response)
      response.finally(()=>{if(pending.get(file)===response)pending.delete(file)}).catch(()=>{})
    }
    const {buffer,stored}=await pending.get(file)
    if(requireStored && !stored)throw new Error('Не удалось сохранить книгу: проверьте свободное место')
    return buffer
  }
  window.fetch = async function(input,init) {
    let url, req
    try {
      req=input instanceof Request?input:null
      url=new URL(req?req.url:input,location.href)
    } catch { return original(input,init) }
    const file=bookPath(url)
    const method=(init?.method||req?.method||'GET').toUpperCase()
    const headers=new Headers(init?.headers||req?.headers||{})
    if(!file || method!=='GET' || headers.has('authorization') || headers.has('range'))return original(input,init)
    const signal=init?.signal||req?.signal
    if(signal?.aborted)throw signal.reason
    const buffer=await get(file)
    if(signal?.aborted)throw signal.reason
    return dataResponse(buffer)
  }
  async function list() {
    const records = new Map()
    try {
      for(const name of (await caches.keys()).filter(n=>n===textCache||n.startsWith('shelfcare-mobile-'))) {
        const cache=await caches.open(name)
        for(const req of await cache.keys()) {
          const file=bookPath(new URL(req.url))
          if(file && !records.has(file)) {
            const r=await cache.match(req)
            if(r)records.set(file,{file,id:bookId(file),bytes:(await r.arrayBuffer()).byteLength})
          }
        }
      }
    }catch{}
    try {
      for(const row of await idbAll()) {
        const file=bookPath(new URL(row.url))
        if(file&&!records.has(file))records.set(file,{file,id:bookId(file),bytes:row.bytes})
      }
    }catch{}
    return [...records.values()].sort((a,b)=>a.id-b.id||a.file.localeCompare(b.file))
  }
  async function workerClear(id) {
    const worker=navigator.serviceWorker?.controller
    if(!worker)return
    await new Promise(resolve=>{
      const channel=new MessageChannel()
      const timer=setTimeout(resolve,1500)
      channel.port1.onmessage=()=>{clearTimeout(timer);resolve()}
      worker.postMessage({type:'shelfcare:clear-cache',id},[channel.port2])
    })
  }
  async function clear(id=null) {
    generation++
    for(const file of pending.keys())if(id===null||bookId(file)===id)pending.delete(file)
    const matches=file=>id===null||bookId(file)===id
    const assetMatches = url=>{
      let path
      try{path=decodeURIComponent(url.pathname.slice(base.pathname.length))}catch{return false}
      return url.origin===base.origin && url.pathname.startsWith(base.pathname) && !url.search &&
        pathRE.test(path) && (id===null || new RegExp('^(?:covers|portraits)/'+id+'\\.').test(path))
    }
    await workerClear(id)
    try {
      for(const name of (await caches.keys()).filter(n=>n===textCache||n===publicCache||n.startsWith('shelfcare-mobile-'))) {
        const cache=await caches.open(name)
        for(const request of await cache.keys()) {
          const url=new URL(request.url), file=bookPath(url)
          if((file&&matches(file)) || (name===publicCache&&assetMatches(url)))await cache.delete(request)
        }
      }
    }catch{}
    try {
      for(const row of await idbAll()) {
        const file=bookPath(new URL(row.url))
        if(file&&matches(file))await idbDelete(row.url)
      }
    }catch{}
    const remaining=(await list()).filter(row=>matches(row.file))
    bookChanged({id})
    if(remaining.length)throw new Error('Не всё удалось удалить из кэша')
  }
  async function download(id, language='ru') {
    const editions=(await catalog()).books?.[id]?.editions
    const edition=editions?.[language]||editions?.ru
    if(!edition||!fileRE.test(edition.file))throw new Error('У книги нет доступного текста')
    // A book is a full text file, never a page-by-page network dependency.
    await get(edition.file,{requireStored:true})
    return edition.file
  }
  function captureLoaded() {
    if(native || !navigator.serviceWorker?.controller || navigator.onLine===false)return
    const paths=[]
    for(const entry of performance.getEntriesByType('resource')) {
      try {
        const url=new URL(entry.name), path=decodeURIComponent(url.pathname.slice(base.pathname.length))
        if(url.origin===base.origin&&url.pathname.startsWith(base.pathname)&&!url.search&&pathRE.test(path))paths.push(path)
      }catch{}
    }
    if(paths.length)navigator.serviceWorker.controller.postMessage({type:'shelfcare:cache-loaded',paths:[...new Set(paths)].slice(0,300)})
  }
  if(navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener('controllerchange',captureLoaded)
    navigator.serviceWorker.ready.then(()=>captureLoaded()).catch(()=>{})
    window.addEventListener('load',captureLoaded,{once:true})
  }
  window.ShelfOffline={catalog,list,download,clear}
})()
