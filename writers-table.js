const WRITERS_COPY = `
  <div class="wt-shell">
    <button class="wt-close" type="button" aria-label="Закрыть страницу">×</button>
    <section class="wt-hero">
      <div class="wt-hero-copy">
        <span class="wt-eyebrow">SHELF CARE <i>✦</i> ПРОСТРАНСТВО ДЛЯ ТЕКСТА</span>
        <h2>Писательский <em>стол</em></h2>
        <p class="wt-lead">Книжный клуб ShelfCare с радостью анонсирует открытие «Писательского стола»!</p>
        <p>Эти встречи предназначены для всех, кто хочет поделиться своими произведениями и получить бережную обратную связь, а также для тех, кто только начинает свой путь в писательстве. Глава романа, стихотворение, эссе или рассуждение на любую тему — каждому найдётся место за общим столом.</p>
        <div class="wt-frequency"><span class="wt-frequency-mark">✎</span><span><b>Встречаемся раз в 2–3 месяца</b><small>В камерной и дружеской атмосфере клуба</small></span></div>
      </div>
      <figure class="wt-hero-image"><img src="./writers/table.webp" alt="Рабочий стол с ноутбуком, рукописями и заметками у окна"><figcaption>место, где начинается история</figcaption></figure>
    </section>
    <section class="wt-story">
      <figure class="wt-quote-image"><img src="./writers/just-write.webp" alt="Писательница работает над рукописью при свете свечи"></figure>
      <div><span class="wt-eyebrow">ПИСАТЬ · ЧИТАТЬ · РАСТИ</span><h3>У каждого текста есть <em>свой голос</em></h3>
        <p>Писательство — это не только способ выразить мысли и чувства, но и возможность лучше понять себя. Оно развивает креативность, помогает структурировать идеи и находить собственный голос. Каждое написанное слово — шаг к самовыражению.</p>
        <p>«Писательский стол» станет местом, где можно обсудить сомнения, услышать внимательные отклики и поддержать друг друга. Здесь не нужно быть профессионалом: достаточно любопытства, открытости и желания делиться.</p>
      </div>
    </section>
    <section class="wt-roles" aria-labelledby="wt-roles-title">
      <div class="wt-section-heading"><span class="wt-eyebrow">ДВА СПОСОБА БЫТЬ ЗА СТОЛОМ</span><h3 id="wt-roles-title">Выберите свою <em>роль</em></h3><p>Можно прийти со своим текстом или стать тем самым первым внимательным читателем.</p></div>
      <div class="wt-role-grid">
        <article class="wt-role wt-role-author"><span class="wt-role-no">01</span><span class="wt-role-icon" aria-hidden="true">✍</span><h4>Писатель</h4><p>Если вы пишете и хотите обсудить свою работу — принесите главу, стихотворение, эссе или другой текст. Подойдёт и произведение, над которым вы только начали работать.</p><button type="button" class="wt-role-button" data-wt-role="writer"><span data-wt-cta>Податься как писатель</span><span aria-hidden="true">↗</span></button><small>Заявка поступит организатору клуба прямо здесь.</small></article>
        <article class="wt-role wt-role-reader"><span class="wt-role-no">02</span><span class="wt-role-icon" aria-hidden="true">☕</span><h4>Первый читатель</h4><p>Не пишете, но хотите участвовать? Читайте тексты, задавайте вопросы, делитесь впечатлениями и помогайте автору увидеть, как его история звучит для других.</p><button type="button" class="wt-role-button" data-wt-role="reader"><span data-wt-cta>Податься как читатель</span><span aria-hidden="true">↗</span></button><small>Заявка поступит организатору клуба прямо здесь.</small></article>
      </div>
      <div data-wt-status class="wt-application-status" aria-label="Моя заявка" aria-live="polite"></div>
    </section>
    <section class="wt-photo-strip" aria-label="Атмосфера писательского стола">
      <figure><img src="./writers/author.webp" alt="Участница пишет за столом в тёплой атмосфере"><figcaption>найти время для своих слов</figcaption></figure>
      <figure><img src="./writers/coffee-notes.webp" alt="Чашка кофе, очки и рукописные заметки"><figcaption>заметки, вопросы и чашка кофе</figcaption></figure>
      <div class="wt-photo-note"><span>ПРИСОЕДИНЯЙТЕСЬ</span><p>Чтобы вдохновиться, обменяться идеями и, возможно, открыть в себе писательский талант.</p><a href="https://t.me/shelfclub" target="_blank" rel="noopener noreferrer">Клуб в Telegram ↗</a></div>
    </section>
    <footer class="wt-footer"><span>SHELF CARE · ПИСАТЕЛЬСКИЙ СТОЛ</span><b>Тексту нужно место. Вам — тоже.</b></footer>
  </div>`

let writersDialog
// Keep the header state in sync with the actual open navigation dialog.
const mainNavDialog=document.querySelector('body > dialog:not([id])')
function syncNavPopup(){
  const section=writersDialog?.open?'writersTable':
    mainNavDialog?.open&&mainNavDialog.classList.contains('library')?'reader':
    mainNavDialog?.open&&mainNavDialog.classList.contains('about')?'about':null
  const body=document.body
  if(section){if(body.dataset.navPopup!==section)body.dataset.navPopup=section}
  else if(body.hasAttribute('data-nav-popup'))delete body.dataset.navPopup
  for(const button of document.querySelectorAll('header nav button[data-popup]')){
    if(!['reader','about','writersTable'].includes(button.dataset.popup))continue
    const value=String(button.dataset.popup===section)
    if(button.getAttribute('aria-expanded')!==value)button.setAttribute('aria-expanded',value)
    if(!button.hasAttribute('aria-haspopup'))button.setAttribute('aria-haspopup','dialog')
  }
}
const navPopupObserver=new MutationObserver(syncNavPopup)
if(mainNavDialog)navPopupObserver.observe(mainNavDialog,{attributes:true,attributeFilter:['class','open']})
syncNavPopup()
function getDialog(){
  if(writersDialog)return writersDialog
  writersDialog=document.createElement('dialog')
  writersDialog.className='shelf-writers-dialog'
  writersDialog.setAttribute('aria-label','Писательский стол Shelf Care')
  writersDialog.innerHTML=WRITERS_COPY
  bindWriterDialog(writersDialog)
  writersDialog.querySelector('.wt-close').addEventListener('click',()=>writersDialog.close())
  writersDialog.addEventListener('click',event=>{if(event.target===writersDialog)writersDialog.close()})
  document.body.append(writersDialog)
  navPopupObserver.observe(writersDialog,{attributes:true,attributeFilter:['open']})
  return writersDialog
}
function openWriters(){
  document.querySelector('dialog.menu[open]')?.close()
  const dialog=getDialog()
  if(!dialog.open)dialog.showModal()
  dialog.querySelector('.wt-close').focus({preventScroll:true})
  writerOpened()
}

function addMenuEntry(){
  const menu=document.querySelector('dialog.menu')
  if(!menu||menu.querySelector('[data-shelf-writers]'))return
  const button=document.createElement('button')
  button.type='button'
  button.dataset.shelfWriters='true'
  button.className='wt-menu-entry'
  button.innerHTML='<span aria-hidden="true">✎</span>Писательский стол'
  const about=menu.querySelector('[data-popup="about"]')
  if(about)about.after(button)
  else menu.append(button)
}

function addMeetingDetails(){
  const page=document.querySelector('dialog.meeting-page')
  if(!page||page.querySelector('.wt-meeting-note'))return
  const section=document.createElement('section')
  section.className='wt-meeting-note'
  section.setAttribute('aria-label','Подарки и участие во встречах')
  section.innerHTML='<span class="wt-meeting-gift" aria-hidden="true">✦</span><div><span class="wt-eyebrow">МАЛЕНЬКАЯ ТРАДИЦИЯ SHELF CARE</span><h3>На каждой встрече — <em>подарок</em></h3><p>Одна из сложившихся традиций нашего клуба — розыгрыш подарка каждую встречу. Обычно это книга, книжная канцелярия, блокноты, свечи и тому подобное.</p><p>Посещая встречи, читатели не только получают удовольствие от приятной компании и интересных обсуждений, но и пополняют свою библиотеку, открывают для себя новых авторов и их произведения и вдохновляются читать больше.</p><div class="wt-gift-gallery" aria-label="Примеры подарков на встречах"><figure><img src="./writers/gift-book.webp" alt="Книга «Щелкунчик и Мышиный король» и сумка Shelf Care" loading="lazy" decoding="async"><figcaption>Книги и подарки Shelf Care</figcaption></figure><figure><img src="./writers/gift-wrapped-book.webp" alt="Книга «Идиот» Фёдора Достоевского в подарочной упаковке" loading="lazy" decoding="async"><figcaption>Книжный сюрприз</figcaption></figure><figure><img src="./writers/gift-candle.webp" alt="Ароматическая свеча — уютный подарок для читателя" loading="lazy" decoding="async"><figcaption>Уютные мелочи для чтения</figcaption></figure></div><div class="wt-meeting-fee"><span>Взнос за каждую встречу</span><b>15 BYN</b></div></div>'
  const before=page.querySelector('.meeting-review-link,.meet-footer')
  if(before)page.insertBefore(section,before)
  else page.append(section)
}

document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-popup="writersTable"],[data-shelf-writers]')
  if(!trigger)return
  event.preventDefault()
  event.stopImmediatePropagation()
  openWriters()
},true)

const observer=new MutationObserver(()=>{addMenuEntry();addMeetingDetails()})
observer.observe(document.documentElement,{childList:true,subtree:true})
addMenuEntry()
addMeetingDetails()

// Writer's Desk applications: one verified account, one active server-side application.
// All applicant details remain in memory only; the API is authoritative.
const writerMeetingMeta=document.querySelector('meta[name="meetings-api"]')?.content
const writerApi=writerMeetingMeta?new URL('/v1/writer-desk',writerMeetingMeta).href:null
const writerProfileApi='https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/auth/me'
const WR_SESSION='shelfcare.account.session.v1'
const WR_OWNER='shelfcare.account.owner.v1'
const WR_ROLE={writer:'Писатель',reader:'Читатель'}
const WR_STATES={pending:'Заявка принята',scheduled:'Встреча назначена',completed:'Встреча завершена'}
const wrText=(value,max=240)=>typeof value==='string'&&value.trim().length>0&&value.length<=max
const wrNode=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=String(txt);return n}
const wrButton=(txt,cls,fn)=>{let b=wrNode('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
function writerAuth(){
 // An existing broken or ordinary local session must never fall back to an obsolete privileged session.
 for(const key of ['localStorage','sessionStorage']){
  let raw
  try{raw=window[key].getItem(WR_SESSION)}catch{return null}
  if(raw===null)continue
  try{
   const a=JSON.parse(raw)
   if(a===null)continue
   if(!wrText(a?.token,8192)||a.token.length<32||!wrText(a.user?.id,256)||Number.isFinite(a.expiresAt)&&a.expiresAt<=Date.now())return null
   const owner=localStorage.getItem(WR_OWNER)
   if(owner!==null&&owner!==a.user.id&&owner!==JSON.stringify(a.user.id))return null
   return {token:a.token,id:a.user.id,maybeAdmin:a.user.isAdmin===true}
  }catch{return null}
 }
 return null
}
const wrSame=(a,b)=>!!a&&!!b&&a.id===b.id&&a.token===b.token
const wrFriendlyTime=ms=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Minsk',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(ms)
let writerContext=null,writerSeq=0,writerAbort=null,writerApp=undefined,writerBusy=false,writerError='',writerWithdraw=false,writerAuthInvalid=false
let adminProof=null,adminVerifying=null,adminAttempt=0,adminQueued=false,writerAdminDialog=null,writerAdminTrigger=null,adminSeq=0,adminAbort=null,adminData=null,adminBusy=false,adminSelection=new Set(),adminRetry=null,adminConfirm=false
async function wrFetch(url,auth,body,signal,ms=12000){
 const abort=new AbortController()
 const cancel=()=>abort.abort()
 if(signal?.aborted)abort.abort();else signal?.addEventListener('abort',cancel,{once:true})
 const timeout=setTimeout(cancel,ms)
 try{
  const response=await fetch(url,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+auth.token,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:abort.signal,credentials:'omit',cache:'no-store'})
  if(!wrSame(auth,writerAuth()))throw Object.assign(Error('Аккаунт изменился'),{changed:true})
  let result
  try{result=await response.json()}catch{throw Object.assign(Error('Сервис временно недоступен. Повторите запрос позже.'),{status:response.status})}
  if(!response.ok)throw Object.assign(Error(response.status===401?'Сеанс клуба требует повторного входа.':response.status===403?'Недостаточно прав.':wrText(result?.error,180)?result.error:'Не удалось выполнить запрос. Повторите позже.'),{status:response.status,code:result?.code})
  return result
 }finally{clearTimeout(timeout);signal?.removeEventListener('abort',cancel)}
}
function writerRequest(auth,op,more={},signal){
 if(!writerApi)return Promise.reject(Error('Сервис заявок пока не подключён.'))
 return wrFetch(writerApi,auth,{op,...more},signal)
}
function writerApplication(result){
 const a=result?.application
 if(a===null)return null
 if(!a||!wrText(a.id,256)||!['writer','reader'].includes(a.role)||!['pending','scheduled','completed'].includes(a.status))throw Error('Сервис вернул неполное состояние заявки.')
 if(a.status==='scheduled'&&(!Number.isFinite(a.meeting?.startsAt)||a.meeting.startsAt<=0||!wrText(a.meeting?.id,256)))throw Error('Сервис вернул неполное состояние встречи.')
 return a
}
function writerOpenAccount(){
 writerAdminDialog?.close();writersDialog?.close()
 const shadow=document.querySelector('#mobile')?.shadowRoot
 const target=document.querySelector('header [data-popup="account"]')||document.querySelector('[data-popup="account"]')||shadow?.querySelector('[data-act="pop:account"]')
 if(target)target.click()
}
function writerOpenMeetings(){
 writersDialog?.close()
 window.dispatchEvent(new CustomEvent('shelfcare:meeting',{detail:'inbox'}))
}
function writerNotice(container,heading,body,tone=''){
 const label=wrNode('div','wt-application-card')
 label.dataset.tone=tone
 label.append(wrNode('strong','wt-state-title',heading),wrNode('p','',body));container.append(label);return label
}
function renderWriterState(){
 const dlg=writersDialog
 if(!dlg?.open)return
 const auth=writerAuth(),box=dlg.querySelector('[data-wt-status]')
 if(!box)return
 box.replaceChildren()
 for(const b of dlg.querySelectorAll('[data-wt-role]')){
  const role=b.dataset.wtRole,chosen=writerApp?.role===role&&wrSame(auth,writerContext)
  b.disabled=!!auth&&(writerBusy||writerApp===undefined||writerApp?.status==='scheduled'||chosen&&writerApp?.status==='pending')
  b.classList.toggle('is-selected',Boolean(chosen))
  b.setAttribute('aria-pressed',String(Boolean(chosen)))
  b.querySelector('[data-wt-cta]').textContent=!auth||!writerApp||writerApp.status==='completed'?(role==='writer'?'Податься как писатель':'Податься как читатель'):chosen?'Вы выбрали эту роль':writerApp.status==='pending'?(role==='writer'?'Изменить роль на писателя':'Изменить роль на читателя'):(role==='writer'?'Податься как писатель':'Податься как читатель')
 }
 if(!auth){const card=writerNotice(box,'Войдите в клуб','Ваш выбор будет сохранён в аккаунте. После входа вернитесь сюда и выберите роль.','guest');card.append(wrButton('Войти в аккаунт','wt-action',writerOpenAccount))}
 else if(writerApp===undefined){const card=writerNotice(box,writerBusy?'Проверяем заявку…':'Статус заявки недоступен',writerError||'Загружаем ваш выбор и назначенные встречи.','wait');if(!writerBusy){card.append(wrButton('Повторить','wt-action-secondary',()=>void refreshWriter()));if(writerAuthInvalid)card.append(wrButton('Открыть аккаунт','wt-action',writerOpenAccount))}}
 else{
  if(writerApp===null)writerNotice(box,'Вы ещё не подали заявку','Выберите одну роль. Организатор увидит заявку и сообщит вам о встрече.','guest')
  else{const a=writerApp,head=WR_STATES[a.status]+' · '+WR_ROLE[a.role];let copy=a.status==='pending'?'Вы в списке заявок. Когда организатор назначит встречу, получите уведомление. До назначения можно изменить роль.':a.status==='completed'?'Вы можете подать заявку на следующий «Писательский стол».':'Организатор назначил вам встречу.'
   const card=writerNotice(box,head,copy,a.status==='pending'?'wait':a.status==='scheduled'?'ok':'done')
   if(a.status==='scheduled'&&a.meeting){card.append(wrNode('b','wt-meeting-when',wrFriendlyTime(a.meeting.startsAt)+' · Минск'));if(wrText(a.meeting.title,150))card.append(wrNode('span','wt-meeting-name',a.meeting.title));card.append(wrNode('small','wt-meeting-place',wrText(a.meeting.place,800)?a.meeting.place:'Место сообщим позже'));card.append(wrButton('Открыть уведомления','wt-action-secondary',writerOpenMeetings))}
   if(a.status==='pending'||a.status==='scheduled'&&a.meeting?.startsAt>Date.now()){
    if(!writerWithdraw){const b=wrButton('Отозвать заявку','wt-link-action',()=>{writerWithdraw=true;renderWriterState()});b.disabled=writerBusy;card.append(b)}
    else{card.append(wrNode('p','wt-withdraw-confirm','Отозвать заявку и, если встреча назначена, отменить участие?'));const actions=wrNode('div','wt-inline-actions');const y=wrButton('Да, отозвать','wt-action',()=>void writeWriter('withdraw'));y.disabled=writerBusy;const n=wrButton('Оставить заявку','wt-action-secondary',()=>{writerWithdraw=false;renderWriterState()});n.disabled=writerBusy;actions.append(y,n);card.append(actions)}
   }
  }
  if(writerError){const error=wrNode('p','wt-api-error',writerError);error.setAttribute('role','alert');box.append(error);box.append(wrButton('Проверить статус','wt-action-secondary',()=>void refreshWriter()))}
 }
 if(auth&&wrSame(auth,adminProof)){const footer=wrNode('div','wt-admin-inline');footer.append(wrNode('span','wt-eyebrow','ОРГАНИЗАТОР SHELF CARE'));const b=wrButton('Управлять заявками и встречами','wt-action-secondary',()=>void openWriterAdmin(b));b.dataset.wtAdminInline='';footer.append(b);box.append(footer)}
}
function writerContextSync(){
 const auth=writerAuth()
 if(!wrSame(auth,writerContext)&&(auth||writerContext)){writerSeq++;writerAbort?.abort();writerAbort=null;writerContext=auth;writerApp=undefined;writerBusy=false;writerError='';writerWithdraw=false;writerAuthInvalid=false}
 if(!auth){writerContext=null;writerApp=undefined}
 return auth
}
async function refreshWriter(){
 const auth=writerContextSync()
 if(!auth){renderWriterState();return}
 if(writerBusy)return
 const g=++writerSeq,abort=new AbortController();writerAbort?.abort();writerAbort=abort;writerBusy=true;writerError='';renderWriterState()
 try{
  const r=await writerRequest(auth,'status',{},abort.signal)
  if(g!==writerSeq||!wrSame(auth,writerAuth()))return
  writerApp=writerApplication(r);writerAuthInvalid=false
 }catch(e){if(g===writerSeq&&wrSame(auth,writerAuth())){writerError=e.name==='AbortError'?'Сервис не ответил. Проверьте подключение.':e.message||'Не удалось проверить статус.';if(e.status===401||e.status===403){writerApp=undefined;writerAuthInvalid=true;revokeWriterAdmin()}}}
 finally{if(g===writerSeq){writerBusy=false;writerAbort=null;renderWriterState()}}
}
async function writeWriter(op,role){
 const auth=writerContextSync()
 if(!auth){writerOpenAccount();return}
 if(writerBusy||writerApp===undefined||op==='apply'&&!['writer','reader'].includes(role))return
 if(op==='apply'&&(writerApp?.status==='scheduled'||writerApp?.status==='pending'&&writerApp.role===role))return
 const g=++writerSeq,abort=new AbortController();writerAbort?.abort();writerAbort=abort;writerBusy=true;writerError='';renderWriterState()
 try{
  const r=await writerRequest(auth,op,op==='apply'?{role}:{},abort.signal)
  if(g!==writerSeq||!wrSame(auth,writerAuth()))return
  writerApp=writerApplication(r);writerWithdraw=false;writerAuthInvalid=false
 }catch(e){if(g===writerSeq&&wrSame(auth,writerAuth())){writerError=e.name==='AbortError'?'Не удалось подтвердить результат. Проверьте статус перед повтором.':e.message||'Не удалось обработать заявку.';writerApp=undefined;writerWithdraw=false;if(e.status===401||e.status===403){writerAuthInvalid=true;revokeWriterAdmin()}}}
 finally{if(g===writerSeq){writerBusy=false;writerAbort=null;renderWriterState()}}
}
function writerOpened(){writerContextSync();writerWithdraw=false;renderWriterState();void refreshWriter();void verifyWriterAdmin()}
function writerClosed(){writerWithdraw=false;writerSeq++;writerAbort?.abort();writerAbort=null;writerBusy=false;writerApp=undefined;writerError=''}
function bindWriterDialog(dlg){
 dlg.addEventListener('click',event=>{const role=event.target.closest('[data-wt-role]')?.dataset.wtRole;if(role){event.preventDefault();void writeWriter('apply',role)}})
 dlg.addEventListener('close',writerClosed)
}


// Admin access is independently confirmed by account API and each writer-desk admin operation.
function revokeWriterAdmin(){
 adminProof=null;adminVerifying=null;adminAttempt=Date.now();adminSeq++;adminAbort?.abort();adminAbort=null;adminBusy=false;adminData=null;adminSelection.clear();adminRetry=null;adminConfirm=false
 document.querySelectorAll('[data-wt-admin-entry]').forEach(n=>n.remove())
 if(writerAdminDialog){if(writerAdminDialog.open)writerAdminDialog.close();writerAdminDialog.replaceChildren();writerAdminDialog.remove();writerAdminDialog=null}
 if(writersDialog?.open)renderWriterState()
}
async function verifyWriterAdmin(force=false){
 const auth=writerAuth()
 if(!auth?.maybeAdmin){if(adminProof||writerAdminDialog||adminVerifying)revokeWriterAdmin();return false}
 if(adminProof&&!wrSame(auth,adminProof))revokeWriterAdmin()
 if(!force&&wrSame(auth,adminProof)&&Date.now()-adminProof.at<60000){scheduleWriterAdminEntry();return true}
 if(adminVerifying&&wrSame(auth,adminVerifying.auth))return adminVerifying.promise
 if(!force&&!adminProof&&Date.now()-adminAttempt<20000)return false
 adminAttempt=Date.now()
 const slot={auth,promise:null}
 slot.promise=(async()=>{
  try{const r=await wrFetch(writerProfileApi,auth,undefined,null,8000)
   if(adminVerifying!==slot||!wrSame(auth,writerAuth()))return false
   if(r?.user?.id!==auth.id||r.user.isAdmin!==true){revokeWriterAdmin();return false}
   adminProof={...auth,at:Date.now()};scheduleWriterAdminEntry();renderWriterState();return true
  }catch{if(adminVerifying===slot&&wrSame(auth,writerAuth()))revokeWriterAdmin();return false}
  finally{if(adminVerifying===slot)adminVerifying=null}
 })()
 adminVerifying=slot;return slot.promise
}
function scheduleWriterAdminEntry(){
 if(adminQueued)return
 adminQueued=true;queueMicrotask(()=>{adminQueued=false;scanWriterAdminEntry()})
}
function scanWriterAdminEntry(){
 const auth=writerAuth()
 if(adminProof&&!wrSame(auth,adminProof)){revokeWriterAdmin();return}
 if(!auth?.maybeAdmin){if(adminProof)revokeWriterAdmin();return}
 const nav=document.querySelector('dialog.admin .admin-shell .admin-nav')||document.querySelector('.admin-shell nav')
 if(!nav)return
 if(!adminProof){void verifyWriterAdmin();return}
 if(nav.querySelector('[data-wt-admin-entry]'))return
 const b=wrButton('','wt-admin-nav',()=>void openWriterAdmin(b));b.dataset.wtAdminEntry='';b.title='Писательский стол · заявки и встречи';b.setAttribute('aria-label','Писательский стол · заявки и встречи')
 b.append(wrNode('span','wt-admin-nav-symbol','✎'),wrNode('span','native-admin-tab-label','Писательский стол'))
 nav.append(b)
}
function writerAdminList(result){
 if(!result?.counts||!Array.isArray(result.applications)||result.applications.length>10000)throw Error('Сервис вернул неполный список заявок.')
 const c=result.counts,counts={}
 for(const k of ['writer','reader','total','pendingWriter','pendingReader','scheduledWriter','scheduledReader']){
  if(!Number.isInteger(c[k])||c[k]<0)throw Error('Сервис вернул некорректные счётчики заявок.')
  counts[k]=c[k]
 }
 const used=new Set(),apps=[]
 for(const a of result.applications){
  if(!wrText(a?.id,256)||used.has(a.id)||!['writer','reader'].includes(a.role)||!['pending','scheduled'].includes(a.status)||!wrText(a.name,512))throw Error('Сервис вернул некорректную заявку.')
  used.add(a.id);apps.push(a)
 }
 return {counts,applications:apps}
}
function writerAdminClose(){
 adminSeq++;adminAbort?.abort();adminAbort=null;adminBusy=false;adminData=null;adminSelection.clear();adminRetry=null;adminConfirm=false
 const dlg=writerAdminDialog;if(dlg){dlg.replaceChildren();dlg.remove();writerAdminDialog=null}
 if(writerAdminTrigger?.isConnected)try{writerAdminTrigger.focus({preventScroll:true})}catch{}
 writerAdminTrigger=null
}
function adminMessage(text,tone=''){
 const n=writerAdminDialog?.querySelector('[data-wta-message]')
 if(n){n.hidden=!text;n.textContent=text||'';n.dataset.tone=tone}
}
const adminControls=()=>writerAdminDialog?.querySelector('[data-wta-form]')
function formValues(){
 const f=adminControls()
 if(!f)return null
 return {title:f.elements.title.value.trim(),date:f.elements.date.value,time:f.elements.time.value,place:f.elements.place.value.trim(),description:f.elements.description.value.trim(),duration:Number(f.elements.duration.value)}
}
function wrDateInput(now=Date.now()){
 const dt=new Date(now+10800000)
 return dt.toISOString().slice(0,10)
}
function newRequestId(){
 if(typeof crypto.randomUUID==='function')return crypto.randomUUID()
 const x=crypto.getRandomValues(new Uint8Array(16));x[6]=(x[6]&15)|64;x[8]=(x[8]&63)|128
 const h=Array.from(x,a=>a.toString(16).padStart(2,'0')).join('')
 return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')
}
function ensureWriterAdminDialog(){
 if(writerAdminDialog)return writerAdminDialog
 const dlg=document.createElement('dialog');writerAdminDialog=dlg
 dlg.className='shelf-writers-admin';dlg.setAttribute('aria-label','Писательский стол · управление заявками')
 dlg.innerHTML=`<header class="wta-header"><div><span class="wt-eyebrow">SHELF CARE · ОРГАНИЗАТОР</span><h2>Писательский <em>стол</em></h2><p>Заявки и назначение встречи</p></div><button type="button" class="wta-close" aria-label="Закрыть">×</button></header>
 <div class="wta-message" role="status" aria-live="polite" data-wta-message hidden></div>
 <section class="wta-main"><div class="wta-top"><div data-wta-counts></div><button type="button" class="wt-action-secondary" data-wta-refresh>Обновить заявки</button></div>
 <div class="wta-list-head"><div><span class="wt-eyebrow">УЧАСТНИКИ</span><h3>Кто подался</h3></div><b data-wta-selected aria-live="polite">Выбрано: 0</b></div>
 <div class="wta-filter"><button type="button" class="wt-action-secondary" data-wta-select-all>Выбрать всех ожидающих</button><button type="button" class="wt-link-action" data-wta-deselect>Снять выбор</button></div>
 <div data-wta-list class="wta-list"></div>
 <form data-wta-form class="wta-form"><div><span class="wt-eyebrow">НОВАЯ ВСТРЕЧА</span><h3>Назначить дату и время</h3><p>Только выбранные ожидающие получат приглашение и запись в календаре. Остальные останутся в списке.</p></div>
 <label>Название<input name="title" required maxlength="150" value="Писательский стол"></label>
 <div class="wta-form-row"><label>Дата<input name="date" type="date" required></label><label>Время (Минск)<input name="time" type="time" required value="19:00"></label></div>
 <label>Продолжительность, мин.<input name="duration" type="number" min="30" max="240" step="5" value="120" required></label>
 <label>Место встречи<input name="place" maxlength="800" placeholder="Адрес или «Сообщим позже»"></label>
 <label>Комментарий участникам<textarea name="description" maxlength="1000" rows="3" placeholder="Что принести с собой"></textarea></label>
 <div data-wta-confirm class="wta-confirm" hidden></div><button class="wt-action wta-submit" type="submit">Подготовить встречу</button>
 </form></section>`
 dlg.querySelector('.wta-close').addEventListener('click',()=>dlg.close())
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})
 dlg.addEventListener('close',()=>{if(writerAdminDialog===dlg)writerAdminClose()})
 dlg.querySelector('[data-wta-refresh]').addEventListener('click',()=>void refreshWriterAdmin())
 dlg.querySelector('[data-wta-select-all]').addEventListener('click',()=>{if(!adminData||adminBusy)return;adminSelection=new Set(adminData.applications.filter(x=>x.status==='pending').map(x=>x.id));adminRetry=null;setAdminConfirm(false);drawWriterAdminList()})
 dlg.querySelector('[data-wta-deselect]').addEventListener('click',()=>{if(adminBusy)return;adminSelection.clear();adminRetry=null;setAdminConfirm(false);drawWriterAdminList()})
 const form=dlg.querySelector('[data-wta-form]');form.elements.date.min=wrDateInput()
 let previousForm=JSON.stringify(formValues())
 const onFormChange=()=>{const now=JSON.stringify(formValues());if(now===previousForm)return;previousForm=now;adminRetry=null;if(adminConfirm)setAdminConfirm(false);else updateWriterAdminControls()}
 form.addEventListener('change',onFormChange)
 form.addEventListener('input',onFormChange)
 form.addEventListener('submit',e=>{e.preventDefault();void prepareWriterMeeting()})
 document.body.append(dlg);return dlg
}
function updateWriterAdminControls(){
 const dlg=writerAdminDialog;if(!dlg?.open)return
 const form=adminControls(),n=adminSelection.size
 const can=Boolean(adminData)&&!adminBusy
 const selected=dlg.querySelector('[data-wta-selected]'),selectionLabel='Выбрано: '+n;if(selected.textContent!==selectionLabel)selected.textContent=selectionLabel
 for(const b of dlg.querySelectorAll('[data-wta-refresh],[data-wta-select-all],[data-wta-deselect]'))b.disabled=adminBusy||(!adminData&&!b.hasAttribute('data-wta-refresh'))
 for(const input of form.querySelectorAll('input,textarea'))input.disabled=!can
 for(const input of dlg.querySelectorAll('[data-wta-applicant]'))input.disabled=!can||input.dataset.state!=='pending'
 const submit=form.querySelector('[type=submit]')
 submit.disabled=!can||n===0
 const submitLabel=adminBusy?'Подождите…':adminConfirm?'Назначить встречу и уведомить · '+n:'Подготовить встречу · '+n;if(submit.textContent!==submitLabel)submit.textContent=submitLabel
}
function drawWriterAdminList(){
 const dlg=writerAdminDialog;if(!dlg?.open)return
 const list=dlg.querySelector('[data-wta-list]'),counts=dlg.querySelector('[data-wta-counts]')
 list.replaceChildren();counts.replaceChildren()
 if(!adminData){list.append(wrNode('p','wta-empty',adminBusy?'Загружаем заявки…':'Список недоступен. Обновите заявки.'));updateWriterAdminControls();return}
 const c=adminData.counts
 for(const [role,name,num,pending,assigned] of [['writer','Писатели',c.writer,c.pendingWriter,c.scheduledWriter],['reader','Читатели',c.reader,c.pendingReader,c.scheduledReader]]){
  const card=wrNode('article','wta-count');card.append(wrNode('span','',name),wrNode('strong','',num),wrNode('small','',pending+' ожидают · '+assigned+' назначены'));counts.append(card)
  const group=wrNode('section','wta-role-group');group.append(wrNode('h4','',name+' · '+num))
  const apps=adminData.applications.filter(a=>a.role===role).sort((a,b)=>Number(a.createdAt||0)-Number(b.createdAt||0))
  if(!apps.length)group.append(wrNode('p','wta-empty','Пока нет заявок.'))
  for(const a of apps){
   const row=wrNode('label','wta-applicant');const input=document.createElement('input');input.type='checkbox';input.dataset.wtaApplicant=a.id;input.dataset.state=a.status;input.checked=adminSelection.has(a.id);input.disabled=adminBusy||a.status!=='pending';input.setAttribute('aria-label','Выбрать '+a.name)
   input.addEventListener('change',()=>{if(!adminData||adminBusy||a.status!=='pending')return;input.checked?adminSelection.add(a.id):adminSelection.delete(a.id);adminRetry=null;setAdminConfirm(false);updateWriterAdminControls()})
   const copy=wrNode('span','wta-applicant-copy');copy.append(wrNode('b','',a.name),wrNode('small','',a.status==='pending'?'Ожидает встречи':'Назначена встреча'+(Number.isFinite(a.meeting?.startsAt)?' · '+wrFriendlyTime(a.meeting.startsAt):'')))
   row.append(input,copy,wrNode('span','wta-pill',a.status==='pending'?'Ожидает':'Назначена'));row.dataset.state=a.status;group.append(row)
  }
  list.append(group)
 }
 updateWriterAdminControls()
}
function setAdminConfirm(value,text=''){
 adminConfirm=Boolean(value);const c=writerAdminDialog?.querySelector('[data-wta-confirm]')
 if(c){c.hidden=!adminConfirm;c.textContent=adminConfirm?text:''}
 updateWriterAdminControls()
}
async function openWriterAdmin(trigger){
 if(!await verifyWriterAdmin(true))return
 const auth=writerAuth();if(!wrSame(auth,adminProof))return
 writerAdminTrigger=trigger;const dlg=ensureWriterAdminDialog()
 if(!dlg.open)dlg.showModal()
 dlg.querySelector('.wta-close')?.focus({preventScroll:true})
 await refreshWriterAdmin()
}
async function refreshWriterAdmin(){
 const dlg=writerAdminDialog,auth=writerAuth()
 if(!dlg?.open||adminBusy||!wrSame(auth,adminProof))return
 const g=++adminSeq,abort=new AbortController();adminAbort?.abort();adminAbort=abort;adminBusy=true;setAdminConfirm(false);adminMessage('Обновляем заявки…');drawWriterAdminList()
 try{
  const r=await writerRequest(auth,'adminList',{},abort.signal)
  if(g!==adminSeq||!wrSame(auth,writerAuth())||!dlg.open)return
  adminData=writerAdminList(r)
  const pending=new Set(adminData.applications.filter(a=>a.status==='pending').map(a=>a.id));adminSelection=new Set([...adminSelection].filter(id=>pending.has(id)))
  adminMessage('')
 }catch(e){if(g===adminSeq&&wrSame(auth,writerAuth())){if([401,403].includes(e.status)){revokeWriterAdmin();return}adminData=null;adminSelection.clear();adminRetry=null;adminMessage(e.name==='AbortError'?'Сервис не ответил. Повторите обновление.':e.message||'Не удалось загрузить заявки.','error')}}
 finally{if(g===adminSeq){adminBusy=false;adminAbort=null;drawWriterAdminList()}}
}
function validateWriterMeeting(){
 const v=formValues(),pending=new Set(adminData?.applications.filter(a=>a.status==='pending').map(a=>a.id)||[])
 const ids=[...adminSelection].filter(id=>pending.has(id)).sort()
 if(!v||!ids.length)throw Error('Выберите хотя бы одного ожидающего участника.')
 if(!wrText(v.title,150)||v.place.length>800||v.description.length>1000||!Number.isInteger(v.duration)||v.duration<30||v.duration>240)throw Error('Проверьте название, место и продолжительность встречи.')
 if(!/^\d{4}-\d\d-\d\d$/.test(v.date)||!/^\d\d:\d\d$/.test(v.time))throw Error('Укажите дату и время встречи.')
 const startsAt=Date.parse(v.date+'T'+v.time+':00+03:00')
 if(!Number.isFinite(startsAt)||startsAt<=Date.now())throw Error('Выберите дату и время в будущем (Минск).')
 return {title:v.title,startsAt,place:v.place||'Адрес сообщим позже',description:v.description,duration:v.duration,applicantIds:ids}
}
async function prepareWriterMeeting(){
 const auth=writerAuth(),dlg=writerAdminDialog
 if(!dlg?.open||adminBusy||!adminData||!wrSame(auth,adminProof))return
 let payload
 try{payload=validateWriterMeeting()}catch(e){adminMessage(e.message,'error');setAdminConfirm(false);return}
 const finger=JSON.stringify(payload)
 if(!adminConfirm){setAdminConfirm(true,'Проверьте: '+payload.title+' · '+wrFriendlyTime(payload.startsAt)+' (Минск) · '+payload.applicantIds.length+' участников. Следующее нажатие назначит встречу и отправит уведомления только выбранным.');adminMessage('');requestAnimationFrame(()=>adminControls()?.querySelector('[type=submit]')?.scrollIntoView({block:'nearest',behavior:'instant'}));return}
 if(!adminRetry||adminRetry.finger!==finger)adminRetry={finger,id:newRequestId()}
 const g=++adminSeq,abort=new AbortController();adminAbort?.abort();adminAbort=abort;adminBusy=true;adminMessage('Назначаем встречу…');updateWriterAdminControls()
 try{
  const r=await writerRequest(auth,'createMeeting',{...payload,requestId:adminRetry.id},abort.signal)
  if(g!==adminSeq||!wrSame(auth,writerAuth())||!dlg.open)return
  if(!r?.meeting||!wrText(r.meeting.id,256)||!Number.isFinite(r.meeting.startsAt))throw Error('Сервис не подтвердил назначение. Повтор с тем же запросом безопасен.')
  adminData=writerAdminList(r);adminSelection.clear();adminRetry=null;setAdminConfirm(false)
  const count=Number.isInteger(r.applicationCount)?r.applicationCount:payload.applicantIds.length
  adminMessage('Встреча назначена: '+wrFriendlyTime(r.meeting.startsAt)+'. Уведомления созданы для '+count+' участников.','success')
  const form=adminControls();if(form){form.elements.date.value='';form.elements.place.value='';form.elements.description.value=''}
  writerApp=undefined;if(writersDialog?.open)void refreshWriter()
 }catch(e){if(g===adminSeq&&wrSame(auth,writerAuth())){if([401,403].includes(e.status)){revokeWriterAdmin();return}adminMessage(e.name==='AbortError'?'Не удалось подтвердить ответ. Не изменяйте форму и повторите отправку: тот же запрос не создаст дубликат.':(e.message||'Не удалось подтвердить назначение.')+(e.status===409?' Обновите список, чтобы увидеть актуальные заявки.':''),'error');if(e.status===409){adminRetry=null;setAdminConfirm(false)}}}
 finally{if(g===adminSeq){adminBusy=false;adminAbort=null;drawWriterAdminList()}}
}
function writerAccountChanged(){
 const before=writerContext,now=writerContextSync()
 if(adminProof&&!wrSame(now,adminProof)||adminVerifying&&!wrSame(now,adminVerifying.auth))revokeWriterAdmin()
 if(writersDialog?.open){renderWriterState();if(!wrSame(before,now)||writerApp===undefined&&!writerBusy)void refreshWriter()}
 if(now?.maybeAdmin)void verifyWriterAdmin(!wrSame(before,now))
 scheduleWriterAdminEntry()
}
window.addEventListener('shelfcare:account',writerAccountChanged)
window.addEventListener('storage',e=>{if(!e.key||e.key===WR_SESSION||e.key===WR_OWNER)writerAccountChanged()})
window.addEventListener('focus',()=>{writerAccountChanged();if(writersDialog?.open&&!writerBusy)void refreshWriter()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)writerAccountChanged()})
new MutationObserver(scheduleWriterAdminEntry).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','class']})
scheduleWriterAdminEntry()
