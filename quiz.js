// Shelf Care · administrator reading quiz. No protected questions/facts are
// bundled or persisted. Only the server can authorize the quiz content.
const accountApi='https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/auth/me'
const meetingOrigin='https://shelfcare-meetings.slatinakim9.workers.dev'
const quizApi=meetingOrigin+'/v1/quiz'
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
 const paths={quiz:['M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3','M9 3h6v4H9z','m8 13 2 2 5-5','M8 18h8'],arrow:['m9 18 6-6-6-6'],back:['m12 19-7-7 7-7','M5 12h14'],close:['M6 6 18 18','M18 6 6 18'],star:['m12 3 2.5 6.3 6.7.5-5.1 4.4 1.6 6.5L12 17l-5.7 3.7 1.6-6.5-5.1-4.4 6.7-.5L12 3Z'],check:['m5 12 4 4L19 6']}
 for(const d of paths[name]||paths.quiz){const p=document.createElementNS(ns,'path');p.setAttribute('d',d);s.append(p)}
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
 document.querySelectorAll('[data-quiz-catalog],[data-quiz-entry],[data-quiz-finish]').forEach(x=>x.remove())
 document.querySelector('#mobile')?.shadowRoot?.querySelectorAll('[data-quiz-entry]').forEach(x=>x.remove())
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
 const el=btn('',where==='shadow'?'row':'quiz-entry',()=>openBook(id,el),'quizEntry')
 el.dataset.quizBook=String(id);el.append(svg('quiz'))
 const copy=node('span','quiz-entry-copy','Тест по книге');copy.append(node('small','', 'После чтения · спойлеры'));el.append(copy,svg('arrow'))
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
  if(adminNav&&!adminNav.querySelector('[data-quiz-catalog]')){
   const catalog=btn('','quiz-admin-tab',()=>openCatalog(catalog),'quizCatalog')
   catalog.title=catalog.ariaLabel='Тесты по книгам'
   catalog.append(svg('quiz'),node('span','native-admin-tab-label','Тесты'));adminNav.append(catalog)
  }
  const context=shared.querySelector('.recto .book-context[data-book-context]')
  const detailId=Number(context?.dataset.bookContext)
  if(context&&validId(detailId)&&!context.querySelector('[data-quiz-entry]'))context.insertBefore(makeEntry(detailId,'detail'),context.firstChild)
  const room=shared.querySelector('.room-inner[data-room-book]')
  if(room){
   const id=Number(room.dataset.roomBook),page=room.querySelector('[data-room-page]'),total=Number(page?.max),value=Number(page?.value),
    progress=room.querySelector('.room-progress'),text=room.querySelector('.room-text'),empty=room.querySelector('.room-empty'),
    next=room.querySelector('[data-room-step="1"]'),read=room.querySelector('.room-read')
   const final=validId(id)&&read&&!read.hidden&&!room.inert&&!room.classList.contains('clean')&&total>=2&&value===total&&next?.disabled&&progress&&!progress.hidden&&text&&!text.hidden&&text.textContent.trim()&&(!empty||empty.hidden)
   let finish=room.querySelector('[data-quiz-finish]')
   if(final&&!finish){
    finish=btn('','quiz-finish',()=>openBook(id,finish),'quizFinish');finish.dataset.quizBook=String(id)
    finish.append(svg('star'),node('span','', 'Последняя страница · пройти тест'),svg('arrow'));progress.after(finish)
   }else if(!final&&finish)finish.remove()
  }
 }
 const shadow=document.querySelector('#mobile')?.shadowRoot
 if(shadow&&observedShadow!==shadow){
  observedShadow=shadow;shadowObserver?.disconnect();shadowObserver=new MutationObserver(scheduleScan)
  shadowObserver.observe(shadow,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']})
 }
 const jacket=shadow?.querySelector('#sheet[open] .jacket')
 const readAct=jacket?.querySelector('[data-act^="read:"]')?.dataset.act
 const id=Number(readAct?.split(':')[1])
 if(jacket&&validId(id)&&!jacket.querySelector('[data-quiz-entry]')){
  const group=jacket.querySelector('.group')
  if(group)group.prepend(makeEntry(id,'shadow'))
  else jacket.append(makeEntry(id,'shadow'))
 }
}
function ensureDialog(origin){
 if(!dialog){
  dialog=node('dialog','sc-reading-quiz')
  dialog.id='shelfcare-quiz';dialog.setAttribute('aria-labelledby','sc-quiz-title')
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
 const wrap=node('div','sc-quiz-wrap'),head=node('header','sc-quiz-head')
 const lead=node('div','sc-quiz-headcopy')
 lead.append(node('small','sc-quiz-kicker',kicker),node('h2','sc-quiz-title',title))
 const heading=lead.lastChild;heading.id='sc-quiz-title'
 const close=btn('','sc-quiz-close',()=>endDialog(),'quizClose');close.ariaLabel='Закрыть тест';close.append(svg('close'))
 if(options.back){
  const back=btn('','sc-quiz-back',options.back,'quizBack');back.ariaLabel='К списку книг';back.append(svg('back'));head.append(back)
 }
 head.append(lead,close);wrap.append(head)
 const content=node('div','sc-quiz-content');content.tabIndex=0;content.setAttribute('aria-label','Содержимое')
 if(sub)content.append(node('p','sc-quiz-sub',sub))
 wrap.append(content);d.replaceChildren(wrap)
 return {content,heading}
}
function loading(title='Загружаем…'){
 const f=frame('SHELF CARE · ТЕСТЫ',title,'Проверяем доступ и открываем материал.')
 if(f){const x=node('div','sc-quiz-loading');x.setAttribute('role','status');x.append(node('span','sc-quiz-spinner'),node('span','','Один момент'));f.content.append(x);focus(f.heading)}
}
function failure(title,description,retry,back){
 const f=frame('SHELF CARE · ТЕСТЫ',title,description,{back})
 if(!f)return;const panel=node('div','sc-quiz-empty');panel.append(svg('quiz'),node('p','','Чтение и полка продолжают работать как обычно.'))
 if(retry)panel.append(btn('Повторить','sc-quiz-primary',retry,'quizRetry'))
 f.content.append(panel);focus(f.heading)
}
function beginOperation(origin,title){
 if(!proof||!equal(proof,session())){revoke();return null}
 ensureDialog(origin);stopRequest();screen=null;loading(title)
 const a=proof,g=generation,controller=new AbortController();request=controller
 return {a,g,controller}
}
function alive(op){return !!dialog&&dialog.open&&request===op.controller&&!op.controller.signal.aborted&&current(op.a,op.g)}
function normalizeBook(x,id){
 if(!x||x.id!==id||!bounded(x.title,300)||!bounded(x.author,240)||!Array.isArray(x.questions)||x.questions.length<1||x.questions.length>15||!Array.isArray(x.facts)||x.facts.length>12)throw Error()
 const questions=x.questions.map(q=>{
  if(!q||!bounded(q.prompt,480)||!Array.isArray(q.options)||q.options.length<2||q.options.length>6||!q.options.every(v=>bounded(v,300))||new Set(q.options).size!==q.options.length||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length||!bounded(q.explanation,1200))throw Error()
  return {prompt:q.prompt,options:[...q.options],answer:q.answer,explanation:q.explanation}
 })
 const facts=x.facts.map(f=>{if(!f||!bounded(f.text,1500)||!bounded(f.source,2000))throw Error();return {text:f.text,source:f.source}})
 return {id,title:x.title,author:x.author,questions,facts}
}
async function openBook(id,origin,fromCatalog=false){
 if(!validId(id))return
 const op=beginOperation(origin,'Готовим тест…');if(!op)return
 const retry=()=>openBook(id,origin,fromCatalog),back=fromCatalog?()=>openCatalog(origin):undefined
 try{
  const access=await verify(true)
  if(!alive(op))return
  if(access!=='ok'){failure('Нет доступа к тесту','Проверьте подключение и повторите. Материалы доступны только после подтверждения доступа.',retry,back);return}
  const r=await jsonFetch(quizApi,{method:'POST',headers:{Authorization:'Bearer '+op.a.token,'Content-Type':'application/json'},body:JSON.stringify({id}),cache:'no-store',credentials:'omit'},12000,op.controller.signal)
  if(!alive(op))return
  if(r.status===401||r.status===403){revoke();return}
  if(!r.ok)throw Error()
  const book=normalizeBook(r.data,id)
  if(!alive(op))return
  screen={book,fromCatalog,order:[],pos:0,score:0,pick:null,answered:false}
  intro()
 }catch{if(alive(op))failure('Тест пока недоступен','Подключитесь к интернету или повторите позднее. Материалы не сохраняются на устройстве.',retry,back)}
}
function cover(id){
 const img=node('img','sc-quiz-cover');img.alt='';img.src='./covers/'+id+'.webp';img.loading='lazy';img.decoding='async';return img
}
function intro(){
 const s=screen;if(!s)return
 const f=frame('SHELF CARE · ЧИТАТЕЛЬСКИЙ ТЕСТ','После последней страницы','',{back:s.fromCatalog?()=>openCatalog():undefined})
 const card=node('div','sc-quiz-introcard'),copy=node('div','sc-quiz-bookcopy')
 copy.append(node('span','sc-quiz-eyebrow','КЛУБ · 2027'),node('h3','',s.book.title),node('p','',s.book.author))
 card.append(cover(s.book.id),copy);f.content.append(card)
 const badges=node('div','sc-quiz-meta');badges.append(node('span','',s.book.questions.length+' вопросов'),node('span','','Без таймера'),node('span','','С объяснениями'));f.content.append(badges)
 const spoiler=node('div','sc-quiz-spoiler');spoiler.append(svg('star'),node('strong','','Осторожно: спойлеры'),node('p','','Вопросы раскрывают сюжет и смысл книги. Начните, когда готовы. После ответов откроются дополнительные факты.'))
 f.content.append(spoiler)
 f.content.append(btn('Начать тест','sc-quiz-primary',start,'quizStart'),node('small','sc-quiz-private','Результат доступен только в этом сеансе; вопросы и ответы не сохраняются.'))
 focus(f.heading)
}
function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){
 const s=screen;if(!s||!current(proof))return
 s.order=shuffle(s.book.questions).map(q=>{const opts=shuffle(q.options.map((text,index)=>({text,right:index===q.answer})));return {prompt:q.prompt,explanation:q.explanation,options:opts.map(x=>x.text),answer:opts.findIndex(x=>x.right)}})
 s.pos=0;s.score=0;s.pick=null;s.answered=false;question()
}
function question(){
 const s=screen;if(!s||!current(proof))return
 const q=s.order[s.pos],total=s.order.length
 const f=frame('SHELF CARE · ЧИТАТЕЛЬСКИЙ ТЕСТ',s.book.title,'')
 const progress=node('div','sc-quiz-progress'),bar=node('progress','sc-quiz-bar');bar.max=total;bar.value=s.pos+1;bar.setAttribute('aria-label','Вопрос '+(s.pos+1)+' из '+total)
 progress.append(node('span','','Вопрос '+(s.pos+1)+' из '+total),node('span','',''+Math.round((s.pos+1)*100/total)+'%'),bar);f.content.append(progress)
 const legend=node('h3','sc-quiz-question',q.prompt);legend.id='sc-quiz-question';f.content.append(legend)
 const options=node('div','sc-quiz-options');options.setAttribute('role','radiogroup');options.setAttribute('aria-labelledby','sc-quiz-question')
 let check
 q.options.forEach((value,i)=>{
  const l=node('label','sc-quiz-option');l.dataset.quizOption=String(i)
  if(s.answered){if(i===q.answer)l.classList.add('correct');if(i===s.pick&&i!==q.answer)l.classList.add('wrong')}
  const radio=node('input');radio.type='radio';radio.name='sc-quiz-answer';radio.value=String(i);radio.checked=s.pick===i;radio.disabled=s.answered
  const char=node('span','sc-quiz-letter',['А','Б','В','Г','Д','Е'][i]);char.setAttribute('aria-hidden','true')
  const text=node('span','sc-quiz-optiontext',value)
  l.append(radio,char,text)
  if(s.answered&&(i===q.answer||i===s.pick)){
   const marker=node('small','sc-quiz-marker',i===q.answer?'Верно':'Ваш ответ');l.append(marker)
  }
  radio.addEventListener('change',()=>{s.pick=i;if(check)check.disabled=false})
  options.append(l)
 });f.content.append(options)
 if(s.answered){
  const right=s.pick===q.answer,panel=node('div','sc-quiz-feedback '+(right?'correct':'wrong'))
  panel.setAttribute('role','status')
  const h=node('h4','',right?'Точно!':'Не совсем.');panel.append(h,node('p','',q.explanation));f.content.append(panel)
  const next=btn(s.pos+1===total?'Посмотреть результат':'Следующий вопрос','sc-quiz-primary',()=>{
   if(s.pos+1===total){result();return}
   s.pos++;s.pick=null;s.answered=false;question()
  },'quizNext');f.content.append(next);focus(h)
 }else{
  check=btn('Проверить ответ','sc-quiz-primary',()=>{
   if(s.pick===null||s.answered||!current(proof))return
   s.answered=true;if(s.pick===q.answer)s.score++;question()
  },'quizCheck');check.disabled=s.pick===null;f.content.append(check);focus(legend)
 }
}
function result(){
 const s=screen;if(!s||!current(proof))return
 const total=s.order.length,score=s.score,percent=Math.round(score*100/total),f=frame('SHELF CARE · ПОСЛЕ ЧТЕНИЯ','Тест завершён','')
 const award=node('div','sc-quiz-award'),ring=node('div','sc-quiz-score');ring.style.setProperty('--sc-percent',percent+'%');ring.setAttribute('aria-label',score+' из '+total+' правильных ответов')
 const inner=node('div','sc-quiz-score-inner');inner.append(node('strong','',score+'/'+total),node('small','','верных ответов'));ring.append(inner)
 const verdict=percent===100?'Великолепно!':percent>=70?'Отличное понимание':percent>=40?'Хорошее начало':'Есть над чем подумать'
 award.append(ring,node('h3','',verdict),node('p','',s.book.title+' · '+percent+'%'));f.content.append(award)
 if(s.book.facts.length){
  const h=node('h3','sc-quiz-facts-title','Ещё несколько фактов');h.dataset.quizFacts='';f.content.append(h)
  const facts=node('div','sc-quiz-facts')
  s.book.facts.forEach((fact,i)=>{
   const item=node('article','sc-quiz-fact');item.append(node('span','sc-quiz-fact-number',String(i+1).padStart(2,'0')),node('p','',fact.text))
   let source
   try{const u=new URL(fact.source);if(['https:','http:'].includes(u.protocol)){source=node('a','sc-quiz-source','Источник');source.href=u.href;source.target='_blank';source.rel='noopener noreferrer'}}catch{}
   if(!source)source=node('small','sc-quiz-source',fact.source)
   item.append(source);facts.append(item)
  });f.content.append(facts)
 }
 const buttons=node('div','sc-quiz-result-actions')
 buttons.append(btn('Повторить тест','sc-quiz-primary',()=>openBook(s.book.id,null,s.fromCatalog),'quizRetry'),
 btn(s.fromCatalog?'К списку книг':'Вернуться к книге','sc-quiz-secondary',s.fromCatalog?()=>openCatalog():()=>endDialog(),'quizDone'))
 f.content.append(buttons,node('small','sc-quiz-private','Результат не записан в профиль и не сохраняется на устройстве.'));focus(f.heading)
}
async function openCatalog(origin){
 const op=beginOperation(origin,'Тесты по книгам');if(!op)return
 try{
  if(await verify(true)!=='ok'){if(alive(op))failure('Тесты недоступны','Подключитесь к интернету для подтверждения доступа.',()=>openCatalog(origin));return}
  if(!alive(op))return
  const r=await fetch('./texts/index.json',{signal:op.controller.signal})
  if(!r.ok)throw Error()
  const data=await r.json(),books=Object.entries(data.books||{}).map(([id,x])=>({id:Number(id),title:x.editions?.ru?.title,author:x.editions?.ru?.author})).filter(x=>validId(x.id)&&bounded(x.title,300)&&bounded(x.author,240)).sort((a,b)=>a.id-b.id)
  if(!alive(op))return
  const f=frame('SHELF CARE · УПРАВЛЕНИЕ','Тесты по книгам','Выберите книгу программы 2027. В тестах есть спойлеры; доступ только для администратора.')
  const search=node('input','sc-quiz-search');search.type='search';search.placeholder='Найти книгу или автора';search.setAttribute('aria-label','Найти книгу или автора')
  const list=node('div','sc-quiz-catalog');list.dataset.quizList=''
  f.content.append(search,list)
  const draw=()=>{const q=search.value.trim().toLocaleLowerCase('ru');list.replaceChildren()
   books.filter(b=>(b.title+' '+b.author).toLocaleLowerCase('ru').includes(q)).forEach(b=>{
    const card=btn('','sc-quiz-catalog-card',()=>openBook(b.id,null,true),'quizCatalogBook');card.dataset.quizBook=String(b.id)
    const c=node('span','sc-quiz-catalog-copy');c.append(node('strong','',b.title),node('small','',b.author))
    card.append(cover(b.id),c,svg('arrow'));list.append(card)
   });if(!list.children.length)list.append(node('p','sc-quiz-empty',q?'Нет совпадений.':'Каталог пока пуст.'))}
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
