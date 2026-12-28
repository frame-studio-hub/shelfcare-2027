// Shelf Care · administrator curator toolkit. No protected curator content is
// bundled or persisted. Only the server can authorize the curator content.
const accountApi='https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/auth/me'
const meetingOrigin='https://shelfcare-meetings.slatinakim9.workers.dev'
const curatorApi=meetingOrigin+'/v1/curator'
const sessionKey='shelfcare.account.session.v1'
const validId=x=>Number.isInteger(x)&&x>=0&&x<24
const bounded=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max
function session(){
 // Match core storage precedence: an existing local non-admin session must
 // never fall through to an obsolete admin session in sessionStorage.
 for(const kind of ['localStorage','sessionStorage'])try{
  const raw=window[kind].getItem(sessionKey)
  if(raw===null)continue
  const x=JSON.parse(raw)
  if(x===null)continue
  if(typeof x?.token==='string'&&x.token.length>=32&&bounded(x.user?.id,256)&&x.user?.isAdmin===true
   &&(!Number.isFinite(x.expiresAt)||x.expiresAt>Date.now())){
   const owner=localStorage.getItem('shelfcare.account.owner.v1')
   if(owner!==null&&owner!==x.user.id&&owner!==JSON.stringify(x.user.id))return null
   return {token:x.token,id:x.user.id}
  }
  return null
 }catch{return null}
 return null
}
let proof=null,verifyTask=null,generation=0,dialog=null,screen=null,request=null,returnFocus=null,
 rootObserver=null,shadowObserver=null,observedDialog=null,observedShadow=null,scanQueued=false,revalidationTimer=null
async function jsonFetch(url,init,ms,outer){
 const controller=new AbortController(),abort=()=>controller.abort()
 if(outer?.aborted)abort();else outer?.addEventListener('abort',abort,{once:true})
 const timer=setTimeout(abort,ms)
 try{const response=await fetch(url,{...init,signal:controller.signal});const data=await response.json().catch(()=>null);return {ok:response.ok,status:response.status,data}}
 finally{clearTimeout(timer);outer?.removeEventListener('abort',abort)}
}
const equal=(a,b)=>!!a&&!!b&&a.token===b.token&&a.id===b.id
const current=(a,g=generation)=>g===generation&&equal(a,session())&&equal(a,proof)
const node=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x}
const btn=(text,cls,action,flag)=>{const x=node('button',cls,text);x.type='button';if(flag)x.dataset[flag]='';x.addEventListener('click',action);return x}
function svg(name){
 const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg')
 for(const [a,v] of Object.entries({width:'22',height:'22',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))s.setAttribute(a,v)
 const paths={curator:['M3 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H3z','M21 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z','M6 8h3','M15 8h3'],arrow:['m9 18 6-6-6-6'],back:['m12 19-7-7 7-7','M5 12h14'],close:['M6 6 18 18','M18 6 6 18'],star:['m12 3 2.5 6.3 6.7.5-5.1 4.4 1.6 6.5L12 17l-5.7 3.7 1.6-6.5-5.1-4.4 6.7-.5L12 3Z'],check:['m5 12 4 4L19 6']}
 for(const d of paths[name]||paths.curator){const p=document.createElementNS(ns,'path');p.setAttribute('d',d);s.append(p)}
 return s
}
function stopRequest(){request?.abort();request=null}
function endDialog(restore=true){
 stopRequest();screen=null
 const d=dialog,focus=returnFocus;dialog=null;returnFocus=null
 if(d){if(d.open)d.close();d.replaceChildren();d.remove()}
 if(restore&&focus?.isConnected)try{focus.focus({preventScroll:true})}catch{}
}
function clearEntries(){
 document.querySelectorAll('[data-curator-catalog],[data-curator-entry]').forEach(x=>x.remove())
 document.querySelector('#mobile')?.shadowRoot?.querySelectorAll('[data-curator-entry]').forEach(x=>x.remove())
}
function revoke(){
 generation++;proof=null;verifyTask=null
 if(revalidationTimer!==null){clearInterval(revalidationTimer);revalidationTimer=null}
 rootObserver?.disconnect();shadowObserver?.disconnect();rootObserver=shadowObserver=null
 observedDialog=observedShadow=null
 endDialog(false);clearEntries()
}
function startRevalidation(){
 if(revalidationTimer!==null)return
 revalidationTimer=setInterval(()=>{if(proof&&!document.hidden)void verify(true)},60000)
}
async function verify(force=false){
 const a=session()
 if(!a){if(proof||dialog)revoke();return 'denied'}
 if(proof&&!equal(a,proof))revoke()
 if(!force&&equal(a,proof))return 'ok'
 if(verifyTask&&equal(verifyTask.auth,a))return verifyTask.task
 const g=generation,slot={auth:a,task:null}
 slot.task=(async()=>{
  try{
   const r=await jsonFetch(accountApi,{method:'GET',headers:{Authorization:'Bearer '+a.token},cache:'no-store',credentials:'omit'},8000)
   if(g!==generation||!equal(a,session()))return 'denied'
   if(r.status===401||r.status===403){revoke();return 'denied'}
   if(!r.ok){if(proof)revoke();return 'offline'}
   const data=r.data
   if(g!==generation||!equal(a,session()))return 'denied'
   if(data?.user?.id!==a.id||data.user.isAdmin!==true){revoke();return 'denied'}
   proof=a;startRevalidation();scheduleScan();return 'ok'
  }catch{if(g===generation&&equal(a,session())&&proof)revoke();return 'offline'}
  finally{if(verifyTask===slot)verifyTask=null}
 })()
 verifyTask=slot
 return slot.task
}
function scheduleScan(){if(!proof||scanQueued)return;scanQueued=true;queueMicrotask(()=>{scanQueued=false;scan()})}
function makeEntry(id,where){
 const el=btn('',where==='shadow'?'row':'curator-entry',()=>openBook(id,el),'curatorEntry')
 el.dataset.curatorBook=String(id);el.append(svg('curator'))
 const copy=node('span','curator-entry-copy','Материалы куратора');copy.append(node('small','', 'Контекст · персонажи · план'));el.append(copy,svg('arrow'))
 return el
}
function scan(){
 if(!proof)return
 if(!equal(session(),proof)){revoke();return}
 const shared=document.querySelector('body > dialog:not([id])')
 if(shared&&observedDialog!==shared){
  rootObserver?.disconnect();observedDialog=shared;rootObserver=new MutationObserver(scheduleScan)
  rootObserver.observe(shared,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','open','disabled','hidden','value']})
 }
 if(shared?.open){
  const adminNav=shared.classList.contains('admin')&&shared.querySelector('.admin-shell .admin-nav')
  if(adminNav&&!adminNav.querySelector('[data-curator-catalog]')){
   const catalog=btn('','curator-admin-tab',()=>openCatalog(catalog),'curatorCatalog')
   catalog.title=catalog.ariaLabel='Материалы куратора'
   catalog.append(svg('curator'),node('span','native-admin-tab-label','Куратор'));adminNav.append(catalog)
  }
  const context=shared.querySelector('.recto .book-context[data-book-context]')
  const detailId=Number(context?.dataset.bookContext)
  if(context&&validId(detailId)&&!context.querySelector('[data-curator-entry]'))context.insertBefore(makeEntry(detailId,'detail'),context.firstChild)
 }
 const shadow=document.querySelector('#mobile')?.shadowRoot
 if(shadow&&observedShadow!==shadow){
  observedShadow=shadow;shadowObserver?.disconnect();shadowObserver=new MutationObserver(scheduleScan)
  shadowObserver.observe(shadow,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']})
 }
 const jacket=shadow?.querySelector('#sheet[open] .jacket')
 const readAct=jacket?.querySelector('[data-act^="read:"]')?.dataset.act
 const id=Number(readAct?.split(':')[1])
 if(jacket&&validId(id)&&!jacket.querySelector('[data-curator-entry]')){
  const group=jacket.querySelector('.group')
  if(group)group.prepend(makeEntry(id,'shadow'))
  else jacket.append(makeEntry(id,'shadow'))
 }
}
function ensureDialog(origin){
 if(!dialog){
  dialog=node('dialog','sc-reading-curator')
  dialog.id='shelfcare-curator';dialog.setAttribute('aria-labelledby','sc-curator-title')
  const d=dialog
  d.addEventListener('cancel',e=>{e.preventDefault();endDialog()})
  d.addEventListener('close',()=>{if(dialog===d)endDialog()})
  d.addEventListener('click',e=>{if(e.target===d)endDialog()})
  document.body.append(d)
 }
 if(!dialog.open){
  returnFocus=origin||document.querySelector('#mobile')?.shadowRoot?.activeElement||document.activeElement
  dialog.showModal()
 }
 return dialog
}
function focus(x){try{x.tabIndex=-1;x.focus({preventScroll:true})}catch{}}
function frame(kicker,title,sub,options={}){
 const d=dialog;if(!d)return null
 const wrap=node('div','sc-curator-wrap'),head=node('header','sc-curator-head')
 const lead=node('div','sc-curator-headcopy')
 lead.append(node('small','sc-curator-kicker',kicker),node('h2','sc-curator-title',title))
 const heading=lead.lastChild;heading.id='sc-curator-title'
 const close=btn('','sc-curator-close',()=>endDialog(),'curatorClose');close.ariaLabel='Закрыть материалы';close.append(svg('close'))
 if(options.back){
  const back=btn('','sc-curator-back',options.back,'curatorBack');back.ariaLabel='К списку книг';back.append(svg('back'));head.append(back)
 }
 head.append(lead,close);wrap.append(head)
 const content=node('div','sc-curator-content');content.tabIndex=0;content.setAttribute('aria-label','Содержимое')
 if(sub)content.append(node('p','sc-curator-sub',sub))
 wrap.append(content);d.replaceChildren(wrap)
 return {content,heading}
}
function loading(title='Загружаем…'){
 const f=frame('SHELF CARE · КУРАТОР',title,'Проверяем доступ и открываем материал.')
 if(f){const x=node('div','sc-curator-loading');x.setAttribute('role','status');x.append(node('span','sc-curator-spinner'),node('span','','Один момент'));f.content.append(x);focus(f.heading)}
}
function failure(title,description,retry,back){
 const f=frame('SHELF CARE · КУРАТОР',title,description,{back})
 if(!f)return;const panel=node('div','sc-curator-empty');panel.append(svg('curator'),node('p','','Чтение и полка продолжают работать как обычно.'))
 if(retry)panel.append(btn('Повторить','sc-curator-primary',retry,'curatorRetry'))
 f.content.append(panel);focus(f.heading)
}
function beginOperation(origin,title){
 if(!proof||!equal(proof,session())){revoke();return null}
 ensureDialog(origin);stopRequest();screen=null;loading(title)
 const a=proof,g=generation,controller=new AbortController();request=controller
 return {a,g,controller}
}

function alive(op){return !!dialog&&dialog.open&&request===op.controller&&!op.controller.signal.aborted&&current(op.a,op.g)}
// Validate records before rendering; do not trust content strings as markup.
function normalizeBook(x,id){
 const str=(v,max=12000)=>{if(typeof v!=='string'||v.length>max)throw Error('Invalid string');return v}
 const arr=(v,max,fn)=>{if(!Array.isArray(v)||v.length>max)throw Error('Invalid array');return v.map(fn)}
 if(!x||x.id!==id||!x.history||!Number.isInteger(id))throw Error()
 const history={overview:str(x.history.overview),timeline:arr(x.history.timeline,40,t=>({year:str(t.year,100),event:str(t.event,3000)})),
 relevance:str(x.history.relevance),sources:arr(x.history.sources,30,s=>({title:str(s.title,400),url:str(s.url,2500)}))}
 const characters=arr(x.characters,50,c=>({name:str(c.name,300),role:str(c.role,500),description:str(c.description),spoiler:str(c.spoiler)}))
 const relationships=arr(x.relationships,100,c=>({from:str(c.from,300),to:str(c.to,300),description:str(c.description),spoiler:str(c.spoiler)}))
 const plan=arr(x.plan,40,b=>{if(!Number.isInteger(b.minutes)||b.minutes<1||b.minutes>180)throw Error();return {minutes:b.minutes,title:str(b.title,500),format:str(b.format,500),activities:arr(b.activities,30,a=>str(a))}})
 if(plan.reduce((a,b)=>a+b.minutes,0)!==180)throw Error('Invalid meeting duration')
 return {id,history,characters,relationships,plan}
}
function cover(id){const img=node('img','sc-curator-cover');img.alt='';img.src='./covers/'+id+'.webp';img.loading='lazy';img.decoding='async';return img}
async function getCatalog(signal){
 const r=await fetch('./texts/index.json',{signal})
 if(!r.ok)throw Error()
 const data=await r.json()
 return Object.entries(data.books||{}).map(([id,x])=>({id:Number(id),title:x.editions?.ru?.title,author:x.editions?.ru?.author})).filter(x=>validId(x.id)&&bounded(x.title,300)&&bounded(x.author,240)).sort((a,b)=>a.id-b.id)
}
async function openBook(id,origin,fromCatalog=false){
 if(!validId(id))return
 const op=beginOperation(origin,'Материалы куратора…');if(!op)return
 const retry=()=>openBook(id,origin,fromCatalog),back=fromCatalog?()=>openCatalog(origin):undefined
 try{
  if(await verify(true)!=='ok'){if(alive(op))failure('Нет доступа','Материалы доступны только после подтверждения доступа.',retry,back);return}
  if(!alive(op))return
  const [r,books]=await Promise.all([
   jsonFetch(curatorApi,{method:'POST',headers:{Authorization:'Bearer '+op.a.token,'Content-Type':'application/json'},body:JSON.stringify({id}),cache:'no-store',credentials:'omit'},12000,op.controller.signal),
   getCatalog(op.controller.signal)
  ])
  if(!alive(op))return
  if(r.status===401||r.status===403){revoke();return}
  if(!r.ok)throw Error()
  const book=normalizeBook(r.data,id),meta=books.find(b=>b.id===id)
  if(!meta)throw Error()
  if(!alive(op))return
  screen={book:{...book,...meta},fromCatalog,tab:'history',planRevealed:false}
  showBook()
 }catch{if(alive(op))failure('Материалы пока недоступны','Подключитесь к интернету или повторите позднее. Закрытые материалы не сохраняются на устройстве.',retry,back)}
}
const part=(title,content)=>{const a=node('section','sc-curator-section');a.append(node('h3','sc-curator-section-title',title),content);return a}
function paragraph(text){return node('p','sc-curator-paragraph',text)}
function spoiler(text){
 if(!text)return null
 const section=node('div','sc-curator-spoilerbox')
 const toggle=btn('Показать спойлер','sc-curator-spoiler-toggle',()=>{
  if(!screen||!current(proof)){revoke();return}
  const open=toggle.getAttribute('aria-expanded')==='true'
  section.querySelector('.sc-curator-secret')?.remove()
  toggle.setAttribute('aria-expanded',String(!open));toggle.textContent=open?'Показать спойлер':'Скрыть спойлер'
  if(!open)section.append(node('p','sc-curator-secret',text))
 })
 toggle.setAttribute('aria-expanded','false');section.append(toggle);return section
}
function historyPane(book,pane){
 pane.append(part('Мир, в котором появилась книга',paragraph(book.history.overview)))
 if(book.history.timeline.length){
  const timeline=node('ol','sc-curator-timeline')
  for(const event of book.history.timeline){const row=node('li');row.append(node('strong','',event.year),paragraph(event.event));timeline.append(row)}
  pane.append(part('Хронология эпохи',timeline))
 }
 pane.append(part('Как контекст помогает понять книгу',paragraph(book.history.relevance)))
 if(book.history.sources.length){
  const links=node('ul','sc-curator-sources')
  for(const source of book.history.sources){const li=node('li')
   try{const u=new URL(source.url);if(!['https:','http:'].includes(u.protocol))throw Error()
    const a=node('a','',source.title||u.hostname);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';li.append(a)
   }catch{li.append(node('span','',source.title))}
   links.append(li)
  }
  pane.append(part('Источники для подготовки',links))
 }
}
function characterPane(book,pane){
 const intro=node('div','sc-curator-warning','Детали развязки скрыты. Раскрывайте только нужные спойлеры.')
 intro.setAttribute('role','note');pane.append(intro)
 const chars=node('div','sc-curator-card-grid')
 for(const c of book.characters){
  const card=node('article','sc-curator-card'),lead=node('header','sc-curator-character-head')
  const avatar=node('span','sc-curator-monogram',c.name.trim().split(/\s+/).slice(0,2).map(v=>v.slice(0,1)).join(''));avatar.setAttribute('aria-hidden','true')
  const copy=node('div');copy.append(node('h4','',c.name),node('small','',c.role));lead.append(avatar,copy);card.append(lead,paragraph(c.description))
  const secret=spoiler(c.spoiler);if(secret)card.append(secret);chars.append(card)
 }
 pane.append(part('Карточки персонажей',chars))
 const relationships=node('div','sc-curator-card-grid')
 for(const rel of book.relationships){
  const card=node('article','sc-curator-card'),link=node('div','sc-curator-rel')
  const arrow=node('span','sc-curator-rel-arrow','↔');arrow.setAttribute('aria-hidden','true')
  link.append(node('strong','',rel.from),arrow,node('strong','',rel.to));card.append(link,paragraph(rel.description))
  const secret=spoiler(rel.spoiler);if(secret)card.append(secret);relationships.append(card)
 }
 if(!relationships.children.length)relationships.append(paragraph('Отдельные связи не выделены.'))
 pane.append(part('Отношения между персонажами',relationships))
}
const hm=mins=>String(Math.floor(mins/60))+':'+String(mins%60).padStart(2,'0')
function meetingPane(book,pane){
 const badge=node('div','sc-curator-meeting-total');badge.append(node('strong','','180'),node('span','','минут · 3 часа'),node('p','','План на всю встречу, включая перерывы и индивидуальные задания.'))
 pane.append(badge)
 const warning=node('div','sc-curator-warning','План обсуждения может содержать сюжетные спойлеры.')
 const toggle=btn(screen.planRevealed?'Скрыть план':'Открыть полный план','sc-curator-primary',()=>{if(!screen||!current(proof)){revoke();return}screen.planRevealed=!screen.planRevealed;drawPane(pane)})
 toggle.setAttribute('aria-expanded',String(screen.planRevealed));pane.append(warning,toggle)
 if(!screen.planRevealed)return
 let t=0
 const timeline=node('ol','sc-curator-agenda')
 for(const block of book.plan){
  const step=node('li','sc-curator-agenda-step'),meta=node('div','sc-curator-agenda-meta')
  meta.append(node('span','',hm(t)+'–'+hm(t+block.minutes)),node('small','',block.minutes+' мин'));t+=block.minutes
  const content=node('article','sc-curator-card')
  content.append(node('h4','',block.title),node('small','sc-curator-format',block.format))
  const activities=node('ul','sc-curator-activities');for(const x of block.activities)activities.append(node('li','',x))
  content.append(activities);step.append(meta,content);timeline.append(step)
 }
 pane.append(timeline)
}
function drawPane(pane){
 if(!screen||!current(proof)){revoke();return}
 pane.replaceChildren()
 if(screen.tab==='history')historyPane(screen.book,pane)
 else if(screen.tab==='characters')characterPane(screen.book,pane)
 else meetingPane(screen.book,pane)
}
function showBook(){
 const s=screen;if(!s||!current(proof))return
 const f=frame('SHELF CARE · КУРАТОР',s.book.title,'',{back:s.fromCatalog?()=>openCatalog():undefined})
 const card=node('div','sc-curator-introcard'),copy=node('div','sc-curator-bookcopy')
 copy.append(node('span','sc-curator-eyebrow','КЛУБ · 2027 · ТОЛЬКО ДЛЯ АДМИНА'),node('h3','',s.book.title),node('p','',s.book.author))
 card.append(cover(s.book.id),copy)
 const tabs=node('nav','sc-curator-tabs'),pane=node('div','sc-curator-pane')
 tabs.setAttribute('aria-label','Разделы материалов')
 for(const [id,label] of [['history','Контекст'],['characters','Герои и связи'],['plan','План встречи']]){
  const b=btn(label,'sc-curator-tab',()=>{
   if(!screen||!current(proof)){revoke();return}
   screen.tab=id;for(const other of tabs.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other.dataset.tab===id));drawPane(pane)
  })
  b.dataset.tab=id;b.setAttribute('aria-pressed',String(s.tab===id));tabs.append(b)
 }
 f.content.append(card,tabs,pane,node('small','sc-curator-private','Закрытый раздел · материалы не сохраняются на устройстве.'));drawPane(pane);focus(f.heading)
}
async function openCatalog(origin){
 const op=beginOperation(origin,'Материалы куратора');if(!op)return
 try{
  if(await verify(true)!=='ok'){if(alive(op))failure('Материалы недоступны','Подключитесь к интернету для подтверждения доступа.',()=>openCatalog(origin));return}
  if(!alive(op))return
  const books=await getCatalog(op.controller.signal);if(!alive(op))return
  const f=frame('SHELF CARE · КУРАТОР','Материалы куратора','Выберите книгу программы 2027: эпоха, персонажи, отношения и трёхчасовой сценарий встречи.')
  const search=node('input','sc-curator-search');search.type='search';search.placeholder='Найти книгу или автора';search.setAttribute('aria-label','Найти книгу или автора')
  const list=node('div','sc-curator-catalog');list.dataset.curatorList=''
  f.content.append(search,list)
  const draw=()=>{const q=search.value.trim().toLocaleLowerCase('ru');list.replaceChildren()
   books.filter(b=>(b.title+' '+b.author).toLocaleLowerCase('ru').includes(q)).forEach(b=>{
    const card=btn('','sc-curator-catalog-card',()=>openBook(b.id,null,true),'curatorCatalogBook');card.dataset.curatorBook=String(b.id)
    const c=node('span','sc-curator-catalog-copy');c.append(node('strong','',b.title),node('small','',b.author))
    card.append(cover(b.id),c,svg('arrow'));list.append(card)
   });if(!list.children.length)list.append(node('p','sc-curator-empty',q?'Нет совпадений.':'Каталог пока пуст.'))}
  search.addEventListener('input',draw);draw();focus(f.heading)
 }catch{if(alive(op))failure('Каталог недоступен','Повторите загрузку.',()=>openCatalog(origin))}
}
// Direct signed-in role verification avoids exposing entries based on stale
// cached account metadata. Core identity/role events synchronously wipe UI.
window.addEventListener('shelfcare:account',e=>{
 const a=session(),d=e.detail
 if(!a||d?.needsReauth||d?.user?.id!==a.id||d?.user?.isAdmin!==true){if(proof||dialog||verifyTask)revoke();return}
 if(proof&&!equal(a,proof))revoke()
 void verify()
})
window.addEventListener('storage',e=>{if(e.key===sessionKey||e.key==='shelfcare.account.owner.v1'||e.key===null){if(!equal(session(),proof))revoke();void verify()}})
window.addEventListener('shelfcare:remote',e=>{if(e.detail?.identityChanged){if(!equal(session(),proof))revoke();void verify()}scheduleScan()})
window.addEventListener('offline',()=>{if(proof||dialog||verifyTask)revoke()})
window.addEventListener('online',()=>{if(session())void verify(true)})
window.addEventListener('focus',()=>{if(proof||session())void verify(true);scheduleScan()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(proof||session()))void verify(true)})
document.addEventListener('click',scheduleScan,true)
document.addEventListener('change',scheduleScan,true)
window.addEventListener('resize',scheduleScan)
void verify()
