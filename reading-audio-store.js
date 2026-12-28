/* Explicitly selected, device-local audio only: no remote download or automatic prefetch. */
const DB='shelfcare-reading-audio-v1'
let connection
function db() {
  if(!connection)connection=new Promise((resolve,reject)=>{
    const r=indexedDB.open(DB,1)
    r.onupgradeneeded=()=>{
      r.result.createObjectStore('tracks',{keyPath:'id'})
      r.result.createObjectStore('meta',{keyPath:'id'})
    }
    r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();connection=null};resolve(r.result)}
    r.onerror=()=>reject(r.error)
    r.onblocked=()=>reject(Error('Локальная аудиотека заблокирована'))
  }).catch(e=>{connection=null;throw e})
  return connection
}
async function tx(stores,mode,fn) {
  const d=await db()
  return new Promise((resolve,reject)=>{
    const t=d.transaction(stores,mode)
    const request=fn(t)
    t.oncomplete=()=>resolve(request?.result)
    t.onabort=t.onerror=()=>reject(t.error || request?.error || Error('Ошибка локальной аудиотеки'))
  })
}
async function legacy(action) {
  // The pre-existing audio panel stored user files in this v1 DB. Never discard them on upgrade.
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open('shelfcare-audio',1)
    r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('tracks'))r.result.createObjectStore('tracks')}
    r.onerror=()=>reject(r.error)
    r.onsuccess=()=>{
      const d=r.result
      if(!d.objectStoreNames.contains('tracks')){d.close();resolve(undefined);return}
      let t,req
      try { t=d.transaction('tracks',action.mode);req=action.run(t.objectStore('tracks')) }
      catch(e){d.close();reject(e);return}
      t.oncomplete=()=>{d.close();resolve(req?.result)}
      t.onerror=t.onabort=()=>{d.close();reject(t.error||req?.error)}
    }
  })
}
const changed=()=>window.dispatchEvent(new Event('shelfcare:audio-storage-changed'))
const mimeFor=name=>{
  const ext=String(name).split('.').pop().toLowerCase()
  return ({mp3:'audio/mpeg',m4a:'audio/mp4',mp4:'audio/mp4',aac:'audio/aac',wav:'audio/wav',ogg:'audio/ogg',oga:'audio/ogg',flac:'audio/flac',opus:'audio/ogg',aiff:'audio/aiff',aif:'audio/aiff'})[ext]||''
}
export function readingTrackKey(book,track){return 'reading:'+String(book.id)+':'+String(track.id)}
export async function storeAudio(id,file) {
  if(!file || !((file.type||'').startsWith('audio/')||mimeFor(file.name)))throw Error('Выберите аудиофайл')
  if(file.size<1||file.size>250*1024*1024)throw Error('Аудиофайл должен быть до 250 МБ')
  const buffer=await file.arrayBuffer()
  const info={id:String(id),name:String(file.name||'Аудиофайл'),type:(file.type||'').startsWith('audio/')?file.type:mimeFor(file.name),bytes:buffer.byteLength}
  await tx(['tracks','meta'],'readwrite',t=>{
    t.objectStore('tracks').put({...info,buffer})
    return t.objectStore('meta').put(info)
  })
  changed()
  return info
}
export async function audioFile(id) {
  try {
    const record=await tx(['tracks'],'readonly',t=>t.objectStore('tracks').get(String(id)))
    if(record?.buffer)return {name:record.name,blob:new Blob([record.buffer],{type:record.type}),bytes:record.bytes}
  }catch{}
  if(!String(id).startsWith('reading:')){
    const old=await legacy({mode:'readonly',run:store=>store.get(String(id))}).catch(()=>null)
    if(old instanceof Blob)return {name:old.name||'Аудиофайл',blob:old,bytes:old.size}
  }
  return null
}
export async function audioRecords() {
  const records=new Map()
  for(const x of await tx(['meta'],'readonly',t=>t.objectStore('meta').getAll()).catch(()=>[]))records.set(String(x.id),x)
  const oldKeys=await legacy({mode:'readonly',run:store=>store.getAllKeys()}).catch(()=>[])
  for(const id of oldKeys||[])if(!records.has(String(id)))records.set(String(id),{id:String(id),name:'Ранее сохранённый аудиофайл',bytes:null,legacy:true})
  return records
}
export async function removeAudio(id) {
  const key=String(id)
  await tx(['tracks','meta'],'readwrite',t=>{t.objectStore('tracks').delete(key);return t.objectStore('meta').delete(key)})
  if(!key.startsWith('reading:'))await legacy({mode:'readwrite',run:s=>s.delete(key)}).catch(()=>{})
  changed()
}
export async function clearAudio() {
  await tx(['tracks','meta'],'readwrite',t=>{t.objectStore('tracks').clear();return t.objectStore('meta').clear()})
  await legacy({mode:'readwrite',run:s=>s.clear()}).catch(()=>{})
  changed()
}
