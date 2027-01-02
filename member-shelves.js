import {icon} from './ui.js'
import {validCatalogBook} from './catalog-shelf.js?v=release-94'
// Profile bookshelves: private by default, explicit curated snapshot only.
const base=document.querySelector('meta[name=meetings-api]')?.content||'https://shelfcare-meetings.slatinakim9.workers.dev'
const endpoint=path=>new URL('/v1/'+path,base).href
const sessionKey='shelfcare.account.session.v1',ownerKey='shelfcare.account.owner.v1'
const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const btn=(label,fn,cls='')=>{const b=node('button',cls,label);b.type='button';b.addEventListener('click',fn);return b}
function session(){
 for(const store of [localStorage,sessionStorage])try{
  const raw=store.getItem(sessionKey);if(!raw)continue
  const x=JSON.parse(raw);if(!x)continue
  const owner=localStorage.getItem(ownerKey)
  if(typeof x.token!=='string'||x.token.length<32||typeof x.user?.id!=='string'||!x.user.id||x.user.id.length>256||!Number.isFinite(x.expiresAt)||x.expiresAt<=Date.now()||owner!==x.user.id&&owner!==JSON.stringify(x.user.id))return null
  if(typeof window.shelfcareAllowsPrivateView==='function'&&window.shelfcareAllowsPrivateView(x.user.id)!==true)return null
  return {id:x.user.id,token:x.token}
 }catch{return null}
 return null
}
const same=(a,b)=>a&&b&&a.id===b.id&&a.token===b.token
const validCode=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x)
const validIds=x=>Array.isArray(x)&&x.length<=24&&new Set(x).size===x.length&&x.every(i=>Number.isInteger(i)&&i>=0&&i<24)
const validShelf=x=>x===null||x&&validCode(x.code)&&typeof x.alias==='string'&&x.alias.length<=32&&validIds(x.reading)&&validIds(x.finished)&&!x.reading.some(i=>x.finished.includes(i))&&validShared(x.external)
let active=null,shadow=null,observer=null,queued=false,bookPromise=null
const MAX_SHARED=100
const validShared=x=>Array.isArray(x)&&x.length<=MAX_SHARED&&new Set(x.map(b=>b?.id)).size===x.length&&x.every(b=>validCatalogBook(b)&&[1,2,3].includes(b.status))
function externalCover(b,decorative=false){
 const holder=node('div','ms-external-cover'),fallback=node('span','ms-cover-placeholder','Нет обложки')
 if(!b.coverUrl){holder.append(fallback);return holder}
 const img=node('img');img.alt=decorative?'':'Обложка: '+b.title;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';fallback.hidden=true
 let smallTried=false;const small='https://covers.openlibrary.org/b/id/'+b.coverId+'-S.jpg?default=false'
 const failed=()=>{if(!holder.isConnected)return;if(!smallTried&&img.src!==small){smallTried=true;img.src=small;return}img.hidden=true;fallback.textContent='Обложка недоступна';fallback.hidden=false}
 img.addEventListener('error',failed);img.addEventListener('load',()=>{if(img.naturalWidth<=2||img.naturalHeight<=2)failed()})
 holder.append(img,fallback);img.src=b.coverUrl;return holder
}
function sourceLabel(b){return b.source==='manual'?'Добавлено вручную':b.source==='openlibrary-online'?'Из интернет-каталога':''}
function renderExternal(a,external){
 if(!external.length)return
 for(const [status,label] of [[1,'Планирую'],[2,'Читаю · из каталога'],[3,'Прочитано · из каталога']]){
  const list=external.filter(b=>b.status===status);if(!list.length)continue
  const section=node('section','ms-book-section'),grid=node('div','ms-books');section.append(node('h3','',label),grid)
  for(const raw of list){const b=validCatalogBook(raw);if(!b)continue;const card=node('figure','ms-book'),fig=node('figcaption','',b.title);fig.append(node('small','',b.author));if(sourceLabel(b))fig.append(node('small','',sourceLabel(b)));card.append(externalCover(b),fig);grid.append(card)}
  a.content.append(section)
 }
}
async function ownExternal(a,v){
 const controller=new AbortController(),abort=()=>controller.abort(),timer=setTimeout(abort,9000)
 a.controller.signal.addEventListener('abort',abort,{once:true})
 try{
  const response=await fetch('https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/catalog-shelf?format=2',{headers:{Accept:'application/json',Authorization:'Bearer '+a.auth.token},cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal})
  if(!response.ok||!response.body)throw Error('catalog')
  const reader=response.body.getReader(),decoder=new TextDecoder(),chunks=[];let total=0
  try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>1100000){await reader.cancel();throw Error('size')}chunks.push(decoder.decode(value,{stream:true}))}chunks.push(decoder.decode())}finally{reader.releaseLock()}
  const data=JSON.parse(chunks.join(''))
  if(!alive(a,v)||!Number.isSafeInteger(data.revision)||data.limit!==250||!Array.isArray(data.items)||data.items.length>250||new Set(data.items.map(b=>b?.id)).size!==data.items.length||!data.items.every(b=>validCatalogBook(b)&&[1,2,3].includes(b.status)))throw Error('catalog')
  return data.items
 }finally{clearTimeout(timer);a.controller.signal.removeEventListener('abort',abort)}
}

function catalog(){
 if(!bookPromise)bookPromise=fetch('./texts/index.json').then(r=>{if(!r.ok)throw Error('Нет каталога');return r.json()}).then(data=>{
  const books=new Map()
  for(let id=0;id<24;id++){const x=data.books?.[id]?.editions?.ru;if(typeof x?.title!=='string'||typeof x.author!=='string')throw Error('Нет каталога');books.set(id,{title:x.title,author:x.author})}
  return books
 }).catch(e=>{bookPromise=null;throw e})
 return bookPromise
}
function localStatuses(auth){
 // Core sync mirrors only the current account into the historical key. An
 // owner mismatch must never prefill one member's books into another member's form.
 try{
  const owner=localStorage.getItem(ownerKey)
  if(!same(auth,session())||owner!==auth.id&&owner!==JSON.stringify(auth.id))return {}
  const x=JSON.parse(localStorage.getItem('shelfcare.reader.2027')||'{}')?.status
  return Object.fromEntries(Object.entries(x||{}).filter(([id,s])=>/^(?:[0-9]|1[0-9]|2[0-3])$/.test(id)&&[2,3].includes(s)))
 }catch{return {}}
}
function alive(a,v=a.view){return active===a&&a.d.open&&a.view===v&&same(a.auth,session())}
function close(){
 const a=active;if(!a)return
 active=null;clearInterval(a.timer);a.controller.abort();a.d.close();a.d.replaceChildren();a.d.remove()
 if(a.origin?.isConnected)try{a.origin.focus({preventScroll:true})}catch{}
}
for(const ev of ['shelfcare:account','storage','focus'])window.addEventListener(ev,e=>{
 if(!active)return
 const d=e.detail,changed=!same(active.auth,session())||ev==='shelfcare:account'&&(d?.needsReauth===true||(d&&Object.hasOwn(d,'user')&&d.user?.id!==active.auth?.id))
 if(changed)close();else if(ev==='focus')void checkAccess(active)
})
// Hide private directory/shelf DOM as soon as the user leaves this page.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)close()})
async function request(a,path,payload){
 if(!alive(a))throw Error('Сеанс изменился.')
 const controller=new AbortController(),abort=()=>controller.abort(),timer=setTimeout(abort,10000)
 a.controller.signal.addEventListener('abort',abort,{once:true})
 try{
  const r=await fetch(endpoint(path),{method:'POST',headers:{Authorization:'Bearer '+a.auth.token,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal,cache:'no-store',credentials:'omit'})
  const result=await r.json().catch(()=>null)
  if(!alive(a))throw Error('Сеанс изменился.')
  if(!r.ok)throw Object.assign(Error(typeof result?.error==='string'&&result.error.length<180?result.error:'Сервис временно недоступен.'),{status:r.status})
  return result
 }finally{clearTimeout(timer);a.controller.signal.removeEventListener('abort',abort)}
}
function main(a,title,subtitle=''){
 a.view++;a.detail=null;a.directory=null;a.content.replaceChildren()
 a.h.textContent=title
 if(subtitle)a.content.append(node('p','ms-lead',subtitle))
 a.d.scrollTop=0;return a.view
}
function message(a,msg,retry){
 main(a,'Полки участников')
 a.content.append(node('p','ms-message',msg))
 if(retry)a.content.append(btn('Повторить',retry,'ms-primary'))
 a.content.append(btn('Участие в клубе',()=>access(a),'ms-secondary'))
}
function authError(a,error,retry,v){if(alive(a,v))message(a,error.status===401?'Сессия истекла. Войдите в клуб снова.':error.message||'Не удалось загрузить.',retry)}
function guest(a){
 main(a,'Полки участников','Личные и открытые книжные полки доступны после входа и подтверждения участия в клубе.')
 a.content.append(btn('Войти',()=>{close();const n=document.createElement('button');n.hidden=true;n.dataset.popup='account';document.body.append(n);n.click();n.remove()},'ms-primary'))
}
function heading(a,caption){const h=node('h3','ms-section-title',caption);a.content.append(h);return h}
function renderBookRow(parent,ids,books,label){
 const section=node('section','ms-book-section'),h=node('h3','',label),grid=node('div','ms-books')
 section.append(h,grid)
 if(!ids.length)grid.append(node('p','ms-empty','Пока нет книг'))
 for(const id of ids){const b=books.get(id),card=node('figure','ms-book'),img=node('img'),fig=node('figcaption','',b.title);img.src='covers/'+id+'.webp';img.alt='Обложка: '+b.title;img.loading='lazy';fig.append(node('small','',b.author));card.append(img,fig);grid.append(card)}
 parent.append(section)
}
function renderShelf(a,shelf,books){renderBookRow(a.content,shelf.reading,books,'Читаю');renderBookRow(a.content,shelf.finished,books,'Прочитано');renderExternal(a,shelf.external)}
function buttonRow(a,...buttons){const row=node('div','ms-actions');row.append(...buttons);a.content.append(row);return row}
async function home(a){
 if(!a.auth){guest(a);return}
 const v=main(a,'Полки участников','Делимся любимыми историями — только по собственному желанию.');a.content.append(node('p','ms-message','Проверяем участие в клубе…'))
 try{
  const state=await request(a,'club-access',{op:'status'})
  if(!alive(a,v))return
  if(!state?.member){renderAccess(a,state);return}
  const [mine,books]=await Promise.all([request(a,'member-shelves',{op:'my3'}),catalog()])
  if(!alive(a,v))return
  if(!validShelf(mine?.shelf))throw Error('Не удалось проверить полку.')
  a.status=state
  main(a,'Полки участников','Книги, которые читают наши участники. Ваши заметки, оценки и прогресс всегда остаются личными.')
  const privateBox=node('section','ms-private')
  privateBox.append(node('span','ms-overline','МОЯ ПОЛКА'),node('h3','',mine.shelf?'Видна участникам клуба':'Только для меня'))
  privateBox.append(node('p','',mine.shelf?'Открытые книги можно изменить или скрыть в любой момент.':'Пока никто не видит, что вы читаете. Можно выбрать отдельные книги для показа.'))
  a.content.append(privateBox)
  const privateRead=localStatuses(a.auth)
  if(mine.shelf)renderShelf(a,mine.shelf,books)
  else{
   renderBookRow(a.content,Object.keys(privateRead).filter(k=>privateRead[k]===2).map(Number),books,'Мои книги · читаю')
   renderBookRow(a.content,Object.keys(privateRead).filter(k=>privateRead[k]===3).map(Number),books,'Мои книги · прочитано')
  }
  buttonRow(a,btn(mine.shelf?'Изменить открытую полку':'Поделиться выбранными книгами',()=>edit(a,mine.shelf,books,state),'ms-primary'),...(mine.shelf?[btn('Скрыть полку',()=>withdraw(a),'ms-secondary')]:[]))
  buttonRow(a,btn('Посмотреть полки участников',()=>directory(a),'ms-primary'),btn(state.admin&&Number.isSafeInteger(state.pendingCount)&&state.pendingCount>0?`Подтверждение участия · ${state.pendingCount}`:'Подтверждение участия',()=>access(a),'ms-secondary'))
 }catch(e){authError(a,e,()=>home(a),v)}
}
async function access(a){
 if(!a.auth){guest(a);return}
 const v=main(a,'Участие в клубе');a.content.append(node('p','ms-message','Проверяем доступ…'))
 try{const state=await request(a,'club-access',{op:'status'});if(alive(a,v))renderAccess(a,state)}
 catch(e){authError(a,e,()=>access(a),v)}
}
function renderAccess(a,state){
 if(!state||typeof state.member!=='boolean'||typeof state.admin!=='boolean'||typeof state.approved!=='boolean'||state.code!==null&&!validCode(state.code)){message(a,'Не удалось подтвердить участие.',()=>access(a));return}
 a.status=state
 a.accessView=main(a,'Участие в клубе','Общие полки и новый альбом доступны только участникам, которых подтвердил организатор.')
 if(a.accessNotice){const result=node('p','ms-status',a.accessNotice);result.setAttribute('role','status');a.content.append(result);a.accessNotice=null}
 const status=node('div','ms-private');status.append(node('span','ms-overline','СТАТУС'),node('h3','',state.approved?'Участие подтверждено':state.admin?'Доступ организатора':state.pending?'Заявка на рассмотрении':state.code?'Код получен':'Участие не подтверждено'));a.content.append(status)
 if(state.code){
  const code=node('code','ms-code',state.code);status.append(code)
  status.append(node('p','','Передайте свой код организатору лично. Не передавайте пароль или данные для входа.'))
  status.append(btn('Копировать код',async()=>{try{await navigator.clipboard.writeText(state.code);note.textContent='Код скопирован'}catch{note.textContent='Выделите и скопируйте код вручную.'}},'ms-secondary'))
  const note=node('p','ms-status');note.setAttribute('role','status');status.append(note)
  if(!state.approved&&!state.admin&&!state.pending)status.append(btn('Отправить заявку организатору',()=>accessMutation(a,{op:'request'}),'ms-primary'))
 }else if(!state.admin)status.append(btn('Получить код и отправить заявку',()=>accessMutation(a,{op:'request'}),'ms-primary'))
 if(state.admin){
  const pending=node('section','ms-private');pending.setAttribute('aria-live','polite');pending.append(node('h3','','Заявки на вступление'),node('p','','Проверяем новые заявки…'));a.content.append(pending);a.pendingBox=pending;void refreshPending(a,a.accessView)
  heading(a,'Управление доступом')
  a.content.append(node('p','ms-lead','Введите код только того человека, чьё участие вы проверили лично. Отзыв закроет доступ и удалит его открытую полку.'))
  const label=node('label','ms-field','Код участника'),input=node('input');input.type='text';input.autocomplete='off';input.spellcheck=false;input.maxLength=32;label.append(input);a.content.append(label)
  const feedback=node('p','ms-status');feedback.setAttribute('role','status')
  buttonRow(a,btn('Подтвердить участника',()=>{const code=input.value.trim().toLowerCase();if(!validCode(code)){feedback.textContent='Введите полный код';return}if(confirm('Подтвердить членство участника с этим кодом?'))accessMutation(a,{op:'approve',code})},'ms-primary'),
   btn('Отозвать доступ',()=>{const code=input.value.trim().toLowerCase();if(!validCode(code)){feedback.textContent='Введите полный код';return}if(confirm('Отозвать доступ участника и удалить его открытую полку?'))accessMutation(a,{op:'revoke',code})},'ms-secondary'))
  a.content.append(feedback)
 }
 buttonRow(a,btn('Обновить статус',()=>access(a),'ms-secondary'),...(state.member?[btn('К полкам участников',()=>home(a),'ms-primary')]:[]))
}
async function refreshPending(a,v){
 const box=a.pendingBox
 if(!box?.isConnected||!alive(a,v))return
 try{
  const data=await request(a,'club-access',{op:'pending-list'})
  if(!alive(a,v)||box!==a.pendingBox)return
  if(!Array.isArray(data?.requests)||data.requests.length>100||!Number.isSafeInteger(data.count)||data.count<data.requests.length||data.requests.some(r=>!validCode(r.code)||typeof r.name!=='string'||r.name.length>100||!Number.isSafeInteger(r.requestedAt)))throw Error('Не удалось проверить заявки.')
  const signature=JSON.stringify(data);if(box.dataset.snapshot===signature)return;box.dataset.snapshot=signature
  box.replaceChildren(node('h3','',`Заявки на вступление · ${data.count}`))
  if(!data.requests.length)box.append(node('p','ms-message','Новых заявок пока нет.'))
  for(const p of data.requests){
   const row=node('section','ms-status');row.append(node('strong','',p.name),node('p','',new Date(p.requestedAt).toLocaleString('ru-RU')),node('code','ms-code',p.code))
   row.append(btn('Подтвердить',()=>{if(confirm(`Вы лично проверили участие ${p.name} в клубе? Подтвердить заявку?`))accessMutation(a,{op:'approve',code:p.code})},'ms-primary'));box.append(row)
  }
  if(data.count>data.requests.length)box.append(node('p','ms-hint','Показаны первые 100 заявок. Остальные появятся после рассмотрения.'))
 }catch(e){if(alive(a,v)&&box===a.pendingBox){delete box.dataset.snapshot;box.replaceChildren(node('h3','','Заявки на вступление'),node('p','ms-message','Список заявок сейчас недоступен. Подтверждение по коду доступно ниже.'),btn('Обновить заявки',()=>refreshPending(a,v),'ms-secondary'))}}
}
async function accessMutation(a,payload){
 const v=main(a,'Участие в клубе');a.content.append(node('p','ms-message','Сохраняем…'))
 try{const state=await request(a,'club-access',payload);if(alive(a,v)){a.accessNotice=payload.op==='approve'?'Участие подтверждено.':payload.op==='revoke'?'Доступ отозван, открытая полка удалена.':state?.pending?'Заявка отправлена организатору.':'Ваш код готов.';await access(a)}}
 catch(e){authError(a,e,()=>access(a),v)}
}
async function edit(a,mine,books,state){
 if(!state.approved){renderAccess(a,state);return}
 const v0=main(a,mine?'Изменить открытую полку':'Поделиться полкой','Выберите, какие книги и статусы увидят другие. Это снимок вашей полки; обновите его, когда захотите.')
 const name=node('label','ms-field','Имя или псевдоним'),input=node('input');input.type='text';input.autocomplete='off';input.maxLength=32;input.value=mine?.alias||'';input.placeholder='Например, Анна';name.append(input);a.content.append(name)
 a.content.append(node('p','ms-hint','Только буквы, пробел и дефис; без телефона, адреса или ссылок.'))
 const selected=new Map()
 if(mine){mine.reading.forEach(id=>selected.set(id,2));mine.finished.forEach(id=>selected.set(id,3))}
 const rows=node('div','ms-select-books')
 for(const [id,b] of books){const label=node('label','ms-select-book'),img=node('img'),info=node('span','',b.title),select=node('select');img.src='covers/'+id+'.webp';img.alt='';info.append(node('small','',b.author));label.append(img,info,select)
  for(const [value,title] of [['0','Не показывать'],['2','Читаю'],['3','Прочитано']]){const opt=node('option','',title);opt.value=value;select.append(opt)}
  select.value=String(selected.get(id)||0);select.setAttribute('aria-label',b.title);select.addEventListener('change',()=>{if(Number(select.value))selected.set(id,Number(select.value));else selected.delete(id)});rows.append(label)
 }
 a.content.append(rows)
 const external=new Map((mine?.external||[]).map(b=>[b.id,b.status]))
 const extraRows=node('div','ms-select-books'),extraNote=node('p','ms-hint','Загружаем ваш расширенный каталог…');a.content.append(extraNote,extraRows)
 let catalogLoaded=false
 const merged=new Map()
 const refreshExternal=async()=>{
  try{
   const own=await ownExternal(a,v0)
   if(!alive(a,v0))return
   merged.clear();for(const b of own)merged.set(b.id,b)
   let removed=0;for(const id of external.keys())if(!merged.has(id)){external.delete(id);removed++}
   catalogLoaded=true;extraNote.textContent='Выберите книги из своей полки · до '+MAX_SHARED+' выбранных'+(removed?' · '+removed+' ранее открытых книг больше нет на вашей полке; при сохранении они будут скрыты.':'')
   extraRows.replaceChildren()
   for(const raw of merged.values()){const b=validCatalogBook(raw);if(!b)continue;const label=node('label','ms-select-book'),info=node('span','',b.title),select=node('select');info.append(node('small','',b.author));if(sourceLabel(b))info.append(node('small','',sourceLabel(b)));label.append(externalCover(b,true),info,select)
    for(const [value,title] of [['0','Не показывать'],['1','Планирую'],['2','Читаю'],['3','Прочитано']]){const opt=node('option','',title);opt.value=value;select.append(opt)}
    select.value=String(external.get(b.id)||0);select.setAttribute('aria-label',b.title);select.addEventListener('change',()=>{if(Number(select.value))external.set(b.id,Number(select.value));else external.delete(b.id)});extraRows.append(label)
   }
  }catch{if(alive(a,v0)){catalogLoaded=false;extraNote.textContent='Расширенный каталог не загрузился.';extraRows.replaceChildren();extraRows.append(btn('Повторить',refreshExternal,'ms-secondary'))}}
 }
 void refreshExternal()
 const consent=node('label','ms-consent'),check=node('input');check.type='checkbox';consent.append(check,node('span','','Разрешаю подтверждённым участникам клуба видеть выбранные книги и указанный статус. Оценки, заметки и контакты не передаются.'));a.content.append(consent)
 const err=node('p','ms-status');err.setAttribute('role','status');a.content.append(err)
 buttonRow(a,btn('Опубликовать выбранное',async()=>{
  if(!catalogLoaded){err.textContent='Дождитесь загрузки каталога или повторите запрос.';return}
  if(external.size>MAX_SHARED){err.textContent='Можно выбрать до '+MAX_SHARED+' книг расширенного каталога.';return}
  if(!check.checked||!input.value.trim()||(!selected.size&&!external.size)){err.textContent='Укажите имя, выберите хотя бы одну книгу и подтвердите показ.';return}
  // Explicit per-operation consent; no automatic uploads on reading status changes.
  const reading=[...selected].filter(x=>x[1]===2).map(x=>x[0]),finished=[...selected].filter(x=>x[1]===3).map(x=>x[0])
  const v=main(a,'Открытая полка');a.content.append(node('p','ms-message','Сохраняем…'))
  try{await request(a,'member-shelves',{op:'save3',alias:input.value,reading,finished,external:[...external].map(([id,status])=>({id,status})),consent:true});if(alive(a,v))await home(a)}
  catch(e){authError(a,e,()=>edit(a,mine,books,state),v)}
 },'ms-primary'),btn('Отмена',()=>home(a),'ms-secondary'))
}
async function withdraw(a){
 if(!confirm('Скрыть вашу открытую полку от всех участников?'))return
 const v=main(a,'Моя полка');a.content.append(node('p','ms-message','Скрываем…'))
 try{await request(a,'member-shelves',{op:'withdraw'});if(alive(a,v))await home(a)}
 catch(e){authError(a,e,()=>home(a),v)}
}
async function directory(a,after=''){
 const v=main(a,'Полки клуба','В списке только те, кто сам разрешил показывать свои книги.')
 a.content.append(node('p','ms-message','Загружаем…'))
 try{
  const data=await request(a,'member-shelves',after?{op:'list3',after}:{op:'list3'})
  if(!alive(a,v))return
  if(!Array.isArray(data?.members)||data.members.length>48||data.next!==null&&!validCode(data.next))throw Error('Не удалось проверить список.')
  main(a,'Полки клуба','Откройте полку участника, чтобы посмотреть, что он читает.')
  a.directory=after;a.directorySnapshot=JSON.stringify(data)
  const list=node('div','ms-members')
  for(const member of data.members){
   if(!validCode(member.code)||typeof member.alias!=='string'||member.alias.length>32||!Number.isInteger(member.readingCount)||!Number.isInteger(member.finishedCount)||member.readingCount<0||member.finishedCount<0||!Number.isInteger(member.plannedCount)||member.plannedCount<0||member.readingCount+member.finishedCount+member.plannedCount>24+MAX_SHARED)continue
   const c=btn('',()=>detail(a,member.code),'ms-member');const av=node('span','ms-avatar',member.alias.slice(0,1).toUpperCase()),body=node('span','ms-member-copy',member.alias);body.append(node('small','',member.plannedCount+' планирую · '+member.readingCount+' читаю · '+member.finishedCount+' прочитано'));c.append(av,body,node('span','ms-arrow','›'));list.append(c)
  }
  if(!list.childElementCount)list.append(node('p','ms-empty','Пока никто не поделился полкой.'))
  a.content.append(list)
  buttonRow(a,...(data.next?[btn('Ещё участники',()=>directory(a,data.next),'ms-primary')]:[]),btn('Моя полка',()=>home(a),'ms-secondary'))
 }catch(e){authError(a,e,()=>directory(a,after),v)}
}
async function detail(a,code){
 const v=main(a,'Полка участника');a.content.append(node('p','ms-message','Загружаем…'))
 try{
  const [data,books]=await Promise.all([request(a,'member-shelves',{op:'get3',code}),catalog()])
  if(!alive(a,v))return
  if(!validShelf(data?.shelf)||!data.shelf)throw Error('Полка недоступна')
  main(a,data.shelf.alias+' · Полка','Открытая книжная полка участника клуба.')
  a.detail=code;a.detailSnapshot=JSON.stringify(data.shelf);renderShelf(a,data.shelf,books)
  buttonRow(a,btn('Все полки',()=>directory(a),'ms-secondary'))
 }catch(e){authError(a,e,()=>directory(a),v)}
}
async function checkAccess(a){
 if(!a?.auth||!alive(a)||a.checking)return
 a.checking=true;const v=a.view
 try{
  const state=await request(a,'club-access',{op:'status'})
  if(!alive(a,v))return
  if(a.status?.member&&!state?.member||a.status?.admin&&!state?.admin){renderAccess(a,state);return}
  if(a.accessView===v){
   if(a.status?.approved!==state?.approved||a.status?.pending!==state?.pending||a.status?.code!==state?.code||a.status?.admin!==state?.admin){renderAccess(a,state);return}
   if(state?.admin)await refreshPending(a,v)
  }
  if(a.directory!==null){
   const data=await request(a,'member-shelves',a.directory?{op:'list3',after:a.directory}:{op:'list3'})
   if(alive(a,v)&&JSON.stringify(data)!==a.directorySnapshot)await directory(a,a.directory)
  }else if(a.detail){
   const data=await request(a,'member-shelves',{op:'get3',code:a.detail})
   if(alive(a,v)&&(!validShelf(data?.shelf)||JSON.stringify(data.shelf)!==a.detailSnapshot))await detail(a,a.detail)
  }
 }catch(e){if(alive(a,v))message(a,'Доступ к полкам не удалось подтвердить.',()=>home(a))}
 finally{a.checking=false}
}
function open(origin,accessOnly=false){
 if(active)return
 const d=node('dialog','ms-dialog'),head=node('header','ms-head'),h=node('h2','');h.id='ms-title';head.append(h,btn('Закрыть',close,'ms-close'))
 const content=node('div','ms-content');d.append(head,content);d.setAttribute('aria-labelledby',h.id)
 // Close the parent account/menu dialog to avoid stacking modal contexts.
 const parent=origin?.closest('dialog');if(parent?.open)parent.close()
 const auth=session(),a={d,h,content,origin,auth,controller:new AbortController(),view:0,detail:null,directory:null};active=a
 d.addEventListener('cancel',e=>{e.preventDefault();close()});d.addEventListener('close',()=>{if(active===a)close()});d.addEventListener('click',e=>{if(e.target===d)close()})
 document.body.append(d);d.showModal();if(auth)a.timer=setInterval(()=>checkAccess(a),15000)
 if(!auth)guest(a);else if(accessOnly)void access(a);else void home(a)
}
export function openClubAccess(origin){open(origin,true)}
window.addEventListener('shelfcare:club-access',()=>openClubAccess())
function entry(where){
 const e=btn('',()=>open(e),where==='shadow'?'row':'ms-entry');e.dataset.scMemberShelves=''
 if(where==='shadow'){
  const copy=node('span','ms-profile-copy','Полки участников');copy.append(node('small','','Что читаем в клубе'))
  e.insertAdjacentHTML('beforeend',icon('library-big',22));e.append(copy)
  e.insertAdjacentHTML('beforeend',icon('chevron-right',17))
 }else e.textContent='Полки участников'
 return e
}
function scan(){
 queued=false
 const root=document.querySelector('#mobile')?.shadowRoot
 if(root&&shadow!==root){observer?.disconnect();shadow=root;observer=new MutationObserver(scheduleScan);observer.observe(root,{childList:true,subtree:true})}
 const mobile=root?.querySelector('#me .profile-reading')
 if(mobile&&!mobile.querySelector('[data-sc-member-shelves]'))mobile.append(entry('shadow'))
 const account=document.querySelector('dialog.account .account-features')
 if(account&&!account.querySelector('[data-sc-member-shelves]'))account.append(entry('desktop'))
 const menu=document.querySelector('dialog.menu')
 if(menu&&!menu.querySelector('[data-sc-member-shelves]'))menu.append(entry('desktop'))
}
function scheduleScan(){if(!queued){queued=true;queueMicrotask(scan)}}
function init(){new MutationObserver(scheduleScan).observe(document.body,{subtree:true,childList:true});scheduleScan();setTimeout(scheduleScan,500);setTimeout(scheduleScan,2500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()
