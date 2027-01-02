import { session } from './ui.js'

const STORE = 'shelfcare.catalog.shelf.v1'
const SERVICE = 'https://shelfcare-catalog.slatinakim9.workers.dev'
const SIZE = 24
const MAX_SAVED = 250
const MAX_REPLY = 131072
const VALID_ID = /^[A-Za-z0-9][A-Za-z0-9_:.-]{1,63}$/
const MAX_TOTAL = 100000
const ISBN = /^(?:\d{9}[\dX]|\d{13})$/
let current = null, identityKnown = false, verifiedId = null, locked = false

function owner() {
  const auth = session()
  if (identityKnown && locked) return null
  if (identityKnown && verifiedId === null) return 'guest'
  if (!auth) return identityKnown && verifiedId ? null : 'guest'
  const id = auth.user?.id, savedOwner = localStorage.getItem('shelfcare.account.owner.v1')
  if (typeof id !== 'string' || !id || id.length > 100 || typeof auth.token !== 'string' ||
      auth.token.length < 32 || !Number.isFinite(auth.expiresAt) || auth.expiresAt <= Date.now() ||
      (identityKnown && id !== verifiedId) || (savedOwner !== id && savedOwner !== JSON.stringify(id)) ||
      (typeof window.shelfcareAllowsPrivateView === 'function' && !window.shelfcareAllowsPrivateView(id))) return null
  return 'account.' + encodeURIComponent(id)
}
function safeOwner() { try { return owner() } catch { return null } }
const keyFor = o => STORE + '.' + o
const str = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max && !/[\u0000-\u001f\u007f]/u.test(v) ? v.trim() : null
const text = (tag, cls, content) => { const el=document.createElement(tag); if (cls) el.className=cls; if (content!=null) el.textContent=content; return el }
function button(label, fn, cls) { const el=text('button',cls,label); el.type='button'; if(fn) el.addEventListener('click',fn); return el }
function validCover(value,id,coverId) {
  if(typeof value !== 'string' || value.length > 300 || !Number.isSafeInteger(coverId) || coverId<1) return null
  try {
    const u=new URL(value)
    if(u.protocol!=='https:' || u.username || u.password || u.port || u.hash) return null
    if(u.origin==='https://covers.openlibrary.org' && new RegExp('^/b/id/'+coverId+'-[SML]\\.jpg$').test(u.pathname) && (!u.search || u.search === '?default=false')) return u.href
  } catch {}
  return null
}
export function validCatalogBook(raw) {
 if(!raw || typeof raw!=='object' || Array.isArray(raw) || !VALID_ID.test(raw.id ?? ''))return null
 const title=str(raw.title,180), author=str(raw.author,160), isbn=raw.isbn??null
 if(!title||!author||(isbn!==null&&(typeof isbn!=='string'||!ISBN.test(isbn))))return null
 if(/^manual:[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(raw.id)) {
  if(raw.source!=='manual'||[raw.workId,raw.editionId,raw.publisher,raw.year,raw.coverId,raw.coverUrl,raw.sourceUrl].some(x=>x!=null)||raw.language!=='unknown'||raw.originalLanguage!=='unknown'||raw.popularityScore!==0)return null
  return {id:raw.id,source:'manual',workId:null,editionId:null,title,author,publisher:null,year:null,isbn,language:'unknown',originalLanguage:'unknown',coverId:null,coverUrl:null,sourceUrl:null,popularityScore:0}
 }
 if((raw.source!=null&&!['openlibrary','openlibrary-online'].includes(raw.source))||!['ru','en','unknown','other'].includes(raw.language)||!['ru','en','unknown','other'].includes(raw.originalLanguage)||
  !/^OL[1-9]\d{0,14}W$/.test(raw.workId??'')||raw.id!=='ol:'+raw.workId||
  (raw.editionId!=null&&!/^OL[1-9]\d{0,14}M$/.test(raw.editionId))||(raw.source==='openlibrary-online'&&(!raw.editionId||raw.originalLanguage!=='unknown')))return null
 const publisher=raw.publisher==null?null:str(raw.publisher,120),year=raw.year??null,editionId=raw.editionId??null
 const coverId=raw.coverId??null,coverUrl=raw.coverUrl==null?null:validCover(raw.coverUrl,raw.id,coverId)
 const sourceUrl=editionId?'https://openlibrary.org/books/'+editionId:'https://openlibrary.org/works/'+raw.workId
 if((raw.publisher!=null&&!publisher)||((coverId===null)!==(coverUrl===null))||(raw.coverUrl!=null&&!coverUrl)||raw.sourceUrl!==sourceUrl||
 (year!==null&&(!Number.isInteger(year)||year<1000||year>new Date().getFullYear()+1))||!Number.isFinite(raw.popularityScore)||raw.popularityScore<0)return null
 return {id:raw.id,source:raw.source==='openlibrary-online'?'openlibrary-online':'openlibrary',workId:raw.workId,editionId,title,author,publisher,year,isbn,language:raw.language,originalLanguage:raw.originalLanguage,coverId,coverUrl,sourceUrl,popularityScore:raw.popularityScore}
}
function localShelf(o=safeOwner()) {
 if(!o) return []
 try {
  const raw=JSON.parse(localStorage.getItem(keyFor(o)) || '[]')
  if(!Array.isArray(raw)) return []
  const result=[], seen=new Set()
  for(const entry of raw.slice(0,MAX_SAVED)) {
    const book=validCatalogBook(entry)
    if(book && [1,2,3].includes(entry.status) && !seen.has(book.id)) {
     seen.add(book.id);result.push({...book,status:entry.status})
    }
  }
  return result
 } catch { return [] }
}
const ACCOUNT_CATALOG = 'https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/catalog-shelf?format=2'
let remote = null
function resetRemote(){remote?.controller?.abort();remote=null}
function remoteFor(o){
 if(!o || o==='guest' || safeOwner()!==o)return null
 const token=session()?.token
 if(!token)return null
 if(!remote || remote.o!==o || remote.token!==token){resetRemote();remote={o,token,revision:null,items:[],last:0,error:'',busy:false,pending:null,controller:null}}
 return remote
}
function remoteActive(r){return remote===r && safeOwner()===r.o && session()?.token===r.token}
function shelf(o=safeOwner()){return o==='guest'?localShelf(o):remoteFor(o)?.items??[]}
function snapshot(data){
 if(!data || !Number.isSafeInteger(data.revision)||data.revision<0||data.limit!==MAX_SAVED||!Array.isArray(data.items)||data.items.length>MAX_SAVED)throw Error('schema')
 const seen=new Set(),items=[]
 for(const raw of data.items){const b=validCatalogBook(raw);if(!b||seen.has(b.id)||![1,2,3].includes(raw.status))throw Error('schema');seen.add(b.id);items.push({...b,status:raw.status})}
 return {revision:data.revision,items}
}
async function accountRequest(r,method,payload){
 const controller=new AbortController();r.controller=controller
 const timer=setTimeout(()=>controller.abort(),9000)
 try{
  const hdr={Accept:'application/json',Authorization:'Bearer '+r.token}
  if(payload)hdr['Content-Type']='application/json'
  const response=await fetch(ACCOUNT_CATALOG,{method,headers:hdr,body:payload?JSON.stringify(payload):undefined,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal})
  if(![200,409].includes(response.status))throw Error('http '+response.status)
  const data=snapshot(await boundedJSON(response,1100000,true))
  if(!remoteActive(r)||controller.signal.aborted)throw Error('session')
  r.revision=data.revision;r.items=data.items;r.last=Date.now();r.error=''
  window.dispatchEvent(new CustomEvent('shelfcare:catalog-shelf'))
  return response.status
 }finally{clearTimeout(timer);if(r.controller===controller)r.controller=null}
}
function ensureRemote(o,force=false){
 const r=remoteFor(o)
 if(!r)return Promise.resolve(false)
 if(r.pending)return r.pending
 if(r.busy)return Promise.resolve(false)
 if(!force && r.revision!==null && Date.now()-r.last<30000)return Promise.resolve(true)
 if(!force && r.error && Date.now()-r.last<5000)return Promise.resolve(false)
 r.pending=accountRequest(r,'GET').then(()=>true).catch(()=>{r.error='Не удалось синхронизировать полку. Повторите позже.';r.last=Date.now();return false}).finally(()=>{r.pending=null})
 return r.pending
}
async function saveBook(book,status,expected){
 if(expected==='guest')return saveLocalBook(book,status,expected)
 if(!expected||safeOwner()!==expected)return 'Сеанс изменился. Откройте полку заново.'
 const r=remoteFor(expected)
 if(!r || r.busy)return 'Дождитесь сохранения предыдущего изменения.'
 if(!await ensureRemote(expected)||!remoteActive(r))return 'Не удалось синхронизировать полку. Повторите позже.'
 if(r.busy)return 'Дождитесь сохранения предыдущего изменения.'
 r.busy=true
 try{
  const payload={id:book.id,status,baseRevision:r.revision}
  if(status&&book.source==='manual'&&!r.items.some(x=>x.id===book.id))Object.assign(payload,{op:'addManual',title:book.title,author:book.author,isbn:book.isbn})
  if(status&&book.source==='openlibrary-online'&&!r.items.some(x=>x.id===book.id))payload.editionId=book.editionId
  const code=await accountRequest(r,'PATCH',payload)
  return code===409?'Полка изменилась на другом устройстве. Проверьте обновлённый список и повторите действие.':''
 }catch(e){r.last=0;return e.message==='http 413'?'На полке можно хранить до '+MAX_SAVED+' книг каталога.':'Изменение не подтверждено сервером. Откройте полку заново.'}
 finally{r.busy=false}
}
function syncOnRender(ctx,rerender,note){
 if(!ctx.o||ctx.o==='guest')return
 const r=remoteFor(ctx.o)
 if(!r)return
 if(r.revision!==null && Date.now()-r.last<30000&&!r.error){note.textContent='Полка синхронизирована с аккаунтом.';return}
 note.textContent=r.error||'Синхронизация полки…'
 const fresh=r.revision===null||Date.now()-r.last>=30000
 if(!fresh)return
 void ensureRemote(ctx.o).then(ok=>{if(!ctx.active())return;if(ok)rerender();else note.textContent=r.error})
}

export function catalogStatuses() { return shelf().map(x=>x.status) }
function saveLocalBook(book,status,expected) {
 const o=safeOwner()
 if(!o || o!==expected) return 'Сеанс изменился. Откройте полку заново.'
 const list=localShelf(o),index=list.findIndex(x=>x.id===book.id)
 if(status===0) { if(index>=0)list.splice(index,1) }
 else if(![1,2,3].includes(status))return 'Недоступный раздел'
 else {
  if(index<0 && list.length>=MAX_SAVED)return 'На этом устройстве можно хранить до '+MAX_SAVED+' книг каталога.'
  const clean=validCatalogBook(book)
  if(!clean)return 'Данные издания некорректны.'
  if(index<0)list.push({...clean,status});else list[index]={...clean,status}
 }
 try { localStorage.setItem(keyFor(o),JSON.stringify(list)) } catch { return 'Не удалось сохранить. Освободите место в памяти браузера.' }
 window.dispatchEvent(new CustomEvent('shelfcare:catalog-shelf'))
 return ''
}
function cover(book,verifiedImage=null) {
 const holder=text('div','catalog-cover')
 if(!book.coverUrl){holder.append(text('span','catalog-cover-unavailable','Нет обложки'));return holder}
 if(verifiedImage){holder.append(verifiedImage);return holder}
 const img=text('img');img.alt='Обложка «'+book.title+'»';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer'
 const fallback=text('span','catalog-cover-unavailable','Обложка временно недоступна');fallback.hidden=true
 // Retry a single different resolution of the same verified edition cover.
 // No unrelated ISBN/edition substitutes, untrusted host, or proxy.
 let triedSmall=false,retryTimer=null
 const small='https://covers.openlibrary.org/b/id/'+book.coverId+'-S.jpg?default=false'
 const unavailable=()=>{
  if(!holder.isConnected)return
  if(!triedSmall && img.src!==small){
   triedSmall=true;retryTimer=setTimeout(()=>{if(holder.isConnected)img.src=small},400);return
  }
  img.hidden=true;fallback.hidden=false
 }
 img.addEventListener('error',unavailable)
 img.addEventListener('load',()=>{if(img.naturalWidth<=2||img.naturalHeight<=2)unavailable();else{clearTimeout(retryTimer);img.hidden=false;fallback.hidden=true}})
 holder.append(img,fallback);img.src=book.coverUrl;return holder
}
function notice(container,message) {let el=container.querySelector('[data-catalog-note]');if(!el){el=text('p','catalog-note');el.dataset.catalogNote='';el.setAttribute('role','status');container.append(el)}el.textContent=message}
function dispose() {
 if(!current)return
 clearTimeout(current.timer);current.controller?.abort();current.onlineController?.abort();current.observer?.disconnect()
 if(current.dialog?.isConnected)current.dialog.querySelectorAll('[data-catalog-owned]').forEach(x=>x.remove())
 current=null
}
function track(dialog, o) {
 dispose()
 const ctx={dialog,o,controller:null,onlineController:null,timer:null,observer:null,active:()=>current===ctx && dialog.isConnected && dialog.open && safeOwner()===o}
 current=ctx
 // Core reuses the same dialog: close or replacement invalidates pending requests.
 ctx.observer=new MutationObserver(()=>{if(!dialog.open || !dialog.classList.contains(ctx.mode))dispose()})
 ctx.observer.observe(dialog,{attributes:true,attributeFilter:['class','open']})
 return ctx
}
function onIdentity(e) {
 const d=e.detail
 if(d && (Object.hasOwn(d,'user') || d.needsReauth===true)){
  identityKnown=true
  if(Object.hasOwn(d,'user'))verifiedId=typeof d.user?.id==='string' && d.user.id ? d.user.id : null
  locked=d.needsReauth===true
 }else if(!session()){
  // Some legacy UI refresh events have no details. Treat them as guest only
  // on actual logout, not when a verified account is still present.
  identityKnown=true;verifiedId=null;locked=false
 }
 if(remote && !remoteActive(remote))resetRemote()
 if(safeOwner() && safeOwner()!=='guest')void ensureRemote(safeOwner())
 if(current && !current.active()){
  const dialog=current.dialog;dispose()
  if(dialog.open && ['library','lookup'].some(x=>dialog.classList.contains(x)))dialog.close()
 }
}
window.addEventListener('shelfcare:account',onIdentity)
window.addEventListener('shelfcare:reauth-required',()=>{locked=true;resetRemote();if(current){const d=current.dialog;dispose();if(d.open)d.close()}})
window.addEventListener('storage',e=>{if(current&&(!current.active() || e.key===keyFor(current.o))){const d=current.dialog;dispose();if(d.open)d.close()}})
window.addEventListener('pagehide',()=>{resetRemote();dispose()})
window.addEventListener('focus',()=>{if(safeOwner() && safeOwner()!=='guest')void ensureRemote(safeOwner())})

export function renderCatalogShelf(dialog,labels,rerender) {
 const o=safeOwner()
 if(!dialog || !o) return
 const ctx=track(dialog,o);ctx.mode='library'
 const books=shelf(o), sections=dialog.querySelectorAll('.my-row')
 for(const [idx,section] of Array.from(sections).entries()) {
  const mine=section.querySelector('.mine'), count=section.querySelector('h3 small'), add=mine?.querySelector('[data-add]')
  if(!mine || !add)continue
  const selected=books.filter(x=>x.status===idx+1)
  if(count){count.dataset.catalogOriginalCount=count.textContent;count.textContent=String((Number(count.textContent)||0)+selected.length)}
  for(const b of selected) {
   const card=text('div','catalog-shelf-card');card.dataset.catalogOwned=''
   card.append(cover(b),text('strong','catalog-title',b.title),text('span','catalog-author',b.author));if(b.source==='manual')card.append(text('small','catalog-author','Добавлено вручную'))
   const select=text('select','catalog-select');select.setAttribute('aria-label','Статус книги «'+b.title+'»')
   labels.forEach((s,i)=>{const option=text('option','',s);option.value=String(i+1);select.append(option)})
   select.value=String(b.status)
   select.addEventListener('change',async()=>{if(!ctx.active())return;select.disabled=true;const msg=await saveBook(b,Number(select.value),o);if(!ctx.active())return;select.disabled=false;if(msg){notice(card,msg);select.value=String(b.status)}else rerender()})
   const remove=button('Убрать',async()=>{if(!ctx.active())return;remove.disabled=true;const msg=await saveBook(b,0,o);if(!ctx.active())return;remove.disabled=false;if(msg)notice(card,msg);else rerender()},'catalog-remove')
   remove.setAttribute('aria-label','Убрать «'+b.title+'» с моей полки')
   card.append(select,remove);mine.insertBefore(card,add)
  }
  if(selected.length && add.querySelector('span'))add.querySelector('span').textContent='Добавить'
 }
 if(books.length||o!=='guest'){
  const n=text('p','catalog-shelf-footnote','Расширенный каталог сохраняется на этом устройстве.');n.dataset.catalogOwned='';dialog.querySelector('.library-body')?.append(n);syncOnRender(ctx,rerender,n)
 }
}
async function boundedJSON(response,max=MAX_REPLY,allowConflict=false) {
 if(!response.ok&&!(allowConflict&&response.status===409))throw Error('http')
 const len=Number(response.headers.get('content-length'));if(Number.isFinite(len)&&len>max)throw Error('oversize')
 if(!response.body){const s=await response.text();if(new TextEncoder().encode(s).length>max)throw Error('oversize');return JSON.parse(s)}
 const reader=response.body.getReader(),decoder=new TextDecoder(),chunks=[];let total=0
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();throw Error('oversize')}chunks.push(decoder.decode(value,{stream:true}))}chunks.push(decoder.decode())}finally{reader.releaseLock()}
 return JSON.parse(chunks.join(''))
}
export function attachCatalogLookup(dialog, status, labels, rerender) {
 if(!dialog)return
 const o=safeOwner();const ctx=track(dialog,o);ctx.mode='lookup'
 const input=dialog.querySelector('.query input'), old=dialog.querySelector('.results')
 if(!input||!old)return
 const section=text('section','catalog-search');section.dataset.catalogOwned=''
 section.append(text('h3','catalog-heading','Расширенный каталог'))
 section.append(text('p','catalog-description','Русские издания · поиск по названию или автору. Нет нужной книги? Найдите её в интернете или добавьте вручную.'))
 const filters=text('div','catalog-filters'), filter=text('select','catalog-filter')
 filter.setAttribute('aria-label','Язык оригинала')
 for(const [value,label] of [['all','Все авторы'],['ru','Русскоязычные'],['en','Переводы с английского'],['other','Другие языки оригинала'],['unknown','Язык оригинала не указан']]) {const opt=text('option','',label);opt.value=value;filter.append(opt)}
 const genre=text('select','catalog-filter')
 genre.setAttribute('aria-label','Жанр по данным каталога')
 for(const [value,label] of [['all','Все жанры'],['classics','Классика'],['fiction','Художественная литература'],['nonfiction','Нон-фикшн'],['biography','Биографии'],['history','История'],['detective','Детективы'],['fantasy','Фэнтези'],['scifi','Научная фантастика'],['romance','Романтическая проза'],['poetry','Поэзия']]){const opt=text('option','',label);opt.value=value;genre.append(opt)}
 filters.append(filter,genre)
 section.append(text('p','catalog-description','Жанры указаны по меткам источника; у части книг жанр не определён.'))
 const statusLine=text('p','catalog-status','Загрузка каталога…');statusLine.setAttribute('role','status');statusLine.setAttribute('aria-live','polite')
 const rows=text('div','catalog-results'), pagination=text('div','catalog-pagination')
 const more=button('Следующая страница',()=>void load(false),'catalog-more');more.hidden=true
 const retry=button('Повторить запрос',()=>void load(true),'catalog-retry');retry.hidden=true
 pagination.append(more,retry);section.append(filters,statusLine,rows,pagination)
 const other=text('div','catalog-discovery-tools'),onlineBtn=button('Искать в интернете',()=>void onlineSearch(),'catalog-extra-btn'),manualBtn=button('Добавить вручную',()=>{manualPanel.hidden=!manualPanel.hidden;manualBtn.setAttribute('aria-expanded',String(!manualPanel.hidden));if(!manualPanel.hidden)titleField.focus()},'catalog-extra-btn')
 manualBtn.setAttribute('aria-expanded','false');const onlineLanguage=text('select','catalog-filter');onlineLanguage.setAttribute('aria-label','Язык поиска в интернете');for(const [v,l] of [['all','Все языки'],['ru','Только русские издания']]){const opt=text('option','',l);opt.value=v;onlineLanguage.append(opt)}other.append(onlineLanguage,onlineBtn,manualBtn)
 const onlineStatus=text('p','catalog-status');onlineStatus.setAttribute('role','status');onlineStatus.setAttribute('aria-live','polite');onlineStatus.hidden=true
 const onlineRows=text('div','catalog-results'),onlineHeading=text('h3','catalog-heading','Результаты из интернета');onlineHeading.hidden=true
 const manualPanel=text('div','catalog-manual');manualPanel.hidden=true
 manualPanel.append(text('h3','catalog-heading','Добавить свою книгу'),text('p','catalog-description','Введите название и автора. Поиск и обложка не обязательны. Для сохранения в аккаунте нужно соединение с сервером.'))
 const titleField=text('input'),authorField=text('input'),isbnField=text('input');titleField.maxLength=180;authorField.maxLength=160;isbnField.maxLength=13;isbnField.inputMode='text';isbnField.autocomplete='off'
 for(const [label,field] of [['Название книги',titleField],['Автор',authorField],['ISBN (необязательно)',isbnField]]){const el=text('label','catalog-manual-field',label);field.setAttribute('aria-label',label);el.append(field);manualPanel.append(el)}
 const manualStatus=text('p','catalog-status');manualStatus.setAttribute('role','status');manualStatus.setAttribute('aria-live','polite')
 const manualSave=button('Добавить на полку',()=>void addManual(),'catalog-extra-btn');manualPanel.append(manualSave,manualStatus)
 section.append(other,onlineHeading,onlineStatus,onlineRows,manualPanel);old.before(section)
 const clubHeading=text('h3','catalog-heading','24 книги клуба');clubHeading.dataset.catalogOwned='';old.before(clubHeading)
 input.maxLength=100
 let page=0,generation=0,loading=false,total=null,seenIds=new Set(),shown=0,invalid=0,manualDraft=null,onlineEpoch=0
 function renderRow(book,statusTarget=statusLine) {
  const existing=shelf(o).find(x=>x.id===book.id)
  const label=existing?.status===status?'Уже на полке':existing?'Перенести из «'+labels[existing.status-1]+'»':'Добавить'
  const row=button('',null,'catalog-result');row.disabled=existing?.status===status || !o
  row.setAttribute('aria-label',label+': '+book.title+', '+book.author)
  const info=text('span','catalog-info');info.append(text('strong','catalog-title',book.title),text('span','catalog-author',book.author),text('small','catalog-edition',[book.publisher,book.year,book.source==='manual'?'Добавлено вручную':book.language==='ru'?'Русское издание':book.language==='en'?'Издание на английском':book.language==='other'?'Издание на другом языке':'Язык издания не указан'].filter(Boolean).join(' · ')),text('small','catalog-action',label))
  row.append(cover(book),info,text('span','catalog-add-mark',existing?.status===status?'✓':'+'))
  row.addEventListener('click',async()=>{if(!ctx.active())return;row.disabled=true;const msg=await saveBook(book,status,o);if(!ctx.active())return;row.disabled=false;if(msg)statusTarget.textContent=msg;else rerender()})
  return row
 }
 async function load(reset) {
  if(!ctx.active())return
  if(!o){statusLine.textContent='Войдите заново, чтобы безопасно добавлять книги.';return}
  if(!reset&&loading)return
  if(reset){generation++;page=0;total=null;seenIds=new Set();shown=0;invalid=0;rows.replaceChildren();ctx.controller?.abort()}
  const now=generation, controller=new AbortController();ctx.controller=controller;loading=true
  more.hidden=true;retry.hidden=true;statusLine.textContent=page?'Загружаем следующую страницу…':'Загрузка каталога…'
  const timeout=setTimeout(()=>controller.abort(),9000)
  try {
    const url=new URL('/v1/catalog',SERVICE)
    url.searchParams.set('q',input.value.trim());url.searchParams.set('originalLanguage',filter.value);url.searchParams.set('genre',genre.value);url.searchParams.set('limit',String(SIZE));url.searchParams.set('page',String(page))
    const data=await boundedJSON(await fetch(url,{headers:{Accept:'application/json'},credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal}))
    if(!ctx.active()||now!==generation||controller.signal.aborted)return
    if(!data || !Array.isArray(data.items)|| data.items.length>SIZE || data.page!==page || typeof data.hasMore!=='boolean'|| !Number.isInteger(data.total) || data.total<0||data.total>MAX_TOTAL)throw Error('schema')
    total=data.total
    for(const raw of data.items){const book=validCatalogBook(raw);if(!book){invalid++;continue}if(!seenIds.has(book.id)){seenIds.add(book.id);rows.append(renderRow(book));shown++}}
    statusLine.textContent=total===0?'В каталоге совпадений нет. Можно поискать в интернете или добавить вручную.':('В каталоге совпадений: '+total+' · Показано: '+shown+(invalid?' · Некорректных записей: '+invalid:''))
    more.hidden=!data.hasMore || page>=Math.ceil(MAX_TOTAL/SIZE)-1;page++
  }catch(e){if(!ctx.active()||now!==generation)return;statusLine.textContent='Каталог сейчас недоступен. Книги клуба ниже доступны без него.'; retry.hidden=false;more.hidden=true}
  finally{clearTimeout(timeout);if(ctx.active()&&now===generation)loading=false}
 }
 function clearOnline(){onlineEpoch++;ctx.onlineController?.abort();onlineRows.replaceChildren();onlineStatus.textContent='';onlineStatus.hidden=true;onlineHeading.hidden=true;onlineBtn.disabled=false}
 async function onlineSearch(){
  if(!ctx.active()||!o)return
  const q=input.value.trim();if(q.length<2){onlineStatus.hidden=false;onlineStatus.textContent='Введите название книги или автора (не менее двух символов).';input.focus();return}
  clearOnline();const epoch=onlineEpoch,controller=new AbortController();ctx.onlineController=controller
  onlineBtn.disabled=true;onlineHeading.hidden=false;onlineStatus.hidden=false;onlineStatus.textContent='Ищем в интернете…'
  const timeout=setTimeout(()=>controller.abort(),12000),active=()=>ctx.active()&&epoch===onlineEpoch
  try{
   const url=new URL('/v1/catalog-online',SERVICE);url.searchParams.set('q',q);url.searchParams.set('language',onlineLanguage.value)
   const data=await boundedJSON(await fetch(url,{headers:{Accept:'application/json'},credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal}))
   if(!active()||controller.signal.aborted)return
   if(!data||!Array.isArray(data.items)||data.items.length>12)throw Error('schema')
   const ids=new Set(seenIds);let shownOnline=0,duplicates=0,invalidOnline=0
   for(const raw of data.items){const book=validCatalogBook(raw);if(!book||book.source!=='openlibrary-online'){invalidOnline++;continue}if(ids.has(book.id)){duplicates++;continue}ids.add(book.id);onlineRows.append(renderRow(book,onlineStatus));shownOnline++}
   onlineStatus.textContent=shownOnline?('Показано из интернета: '+shownOnline+(duplicates?' · Уже в результатах: '+duplicates:'')+(invalidOnline?' · Некорректных: '+invalidOnline:'')):(duplicates?'Эти книги уже есть в результатах каталога.':'Ничего не нашли. Можно добавить книгу вручную.')
  }catch{if(active())onlineStatus.textContent='Поиск в интернете временно недоступен. Повторите или добавьте книгу вручную.'}
  finally{clearTimeout(timeout);if(active())onlineBtn.disabled=false}
 }
 async function addManual(){
  if(!ctx.active()||!o)return
  const title=str(titleField.value,180),author=str(authorField.value,160),isbn=isbnField.value.trim().toUpperCase()||null
  if(!title||!author||(isbn!==null&&!ISBN.test(isbn))){manualStatus.textContent='Введите название и автора; ISBN — 10 или 13 символов без пробелов.';return}
  const values=JSON.stringify([title,author,isbn]);if(!manualDraft||manualDraft.values!==values)manualDraft={values,id:'manual:'+crypto.randomUUID()}
  const book=validCatalogBook({id:manualDraft.id,source:'manual',title,author,isbn,language:'unknown',originalLanguage:'unknown',popularityScore:0})
  if(!book){manualStatus.textContent='Не удалось создать запись.';return}
  manualSave.disabled=true;const msg=await saveBook(book,status,o);if(!ctx.active())return;manualSave.disabled=false
  if(msg)manualStatus.textContent=msg;else rerender()
 }
 function schedule(){clearOnline();clearTimeout(ctx.timer);generation++;ctx.controller?.abort();rows.replaceChildren();seenIds=new Set();more.hidden=true;retry.hidden=true;statusLine.textContent='Поиск…';ctx.timer=setTimeout(()=>void load(true),350)}
 onlineLanguage.addEventListener('change',clearOnline);input.addEventListener('input',schedule);filter.addEventListener('change',schedule);genre.addEventListener('change',schedule)
 void load(true)
}
