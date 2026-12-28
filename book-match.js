// Shelfcare · club Book Match. No participation data persists on the device.
// HTTP session verification is authoritative; no account contact fields are read.
const API=new URL('/v1/book-match',document.querySelector('meta[name="meetings-api"]')?.content||'https://shelfcare-meetings.slatinakim9.workers.dev').href
const KEY='shelfcare.account.session.v1'
const OWNER='shelfcare.account.owner.v1'
let dialog=null,origin=null,auth=null,controller=null,timer=null,shadow=null,shadowObserver=null,queued=false
const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const button=(label,cls,action)=>{const x=node('button',cls,label);x.type='button';x.addEventListener('click',action);return x}
const equal=(a,b)=>!!a&&!!b&&a.id===b.id&&a.token===b.token
function session(){
 for(const kind of ['localStorage','sessionStorage'])try{
  const raw=window[kind].getItem(KEY)
  if(raw===null)continue
  const x=JSON.parse(raw)
  if(x===null)continue
  if(typeof x?.token!=='string'||x.token.length<32||typeof x.user?.id!=='string'||!x.user.id||x.user.id.length>256||
    Number.isFinite(x.expiresAt)&&x.expiresAt<=Date.now())return null
  const owner=localStorage.getItem(OWNER)
  if(owner!==null&&owner!==x.user.id&&owner!==JSON.stringify(x.user.id))return null
  return {token:x.token,id:x.user.id}
 }catch{return null}
 return null
}
function svg(arrow=false){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg')
 for(const [k,v] of Object.entries({width:arrow?'17':'22',height:arrow?'17':'22',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))s.setAttribute(k,v)
 for(const d of arrow?['m9 18 6-6-6-6']:['M12 21c-1.3-3-6-3.1-9-2V4c3-1.1 7-1.1 9 2 2-3.1 6-3.1 9-2v15c-3-1.1-7.7-1-9 2Z','M12 6v15','M6 8h3','M15 8h3']){
  const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);s.append(p)
 }
 return s
}
function entry(where){
 const e=button('',where==='shadow'?'row':where==='menu'?'sc-match-menu-entry':'sc-match-feature-entry',()=>open(e))
 e.dataset.scBookMatch=''
 if(where==='shadow'){
  const copy=node('span','','Книжный мэтч');copy.append(node('small','','Найдите единомышленников'));e.append(svg(),copy,svg(true))
 }else if(where==='menu'){e.append(svg(),node('span','','Книжный мэтч'))}
 else e.append(svg(),node('span','','Книжный мэтч · найти единомышленников'))
 return e
}
function scan(){
 queued=false
 // Keep the already crowded desktop header unchanged. The desktop
 // discovery entry lives near the reading programme, not in the nav.
 const intro=document.querySelector('body > main .intro')
 if(intro&&!intro.querySelector('[data-sc-book-match]')){
  const lead=intro.querySelector('.club-lead')
  if(lead)lead.after(entry('feature'));else intro.prepend(entry('feature'))
 }
 const menu=document.querySelector('dialog.menu')
 if(menu&&!menu.querySelector('[data-sc-book-match]')){
  const about=menu.querySelector('[data-popup="about"]')
  if(about)about.after(entry('menu'));else menu.append(entry('menu'))
 }
 // Native shell uses a shadow DOM and rerenders the profile after account changes.
 const root=document.querySelector('#mobile')?.shadowRoot
 if(root&&root!==shadow){
  shadowObserver?.disconnect();shadow=root;shadowObserver=new MutationObserver(scheduleScan)
  shadowObserver.observe(root,{subtree:true,childList:true})
 }
 const items=root?.querySelector('#me [data-act="club"]')?.parentElement
 if(items&&!items.querySelector('[data-sc-book-match]')){
  const writer=items.querySelector('[data-act="pop:writersTable"]')
  if(writer)writer.after(entry('shadow'));else items.append(entry('shadow'))
 }
}
function scheduleScan(){if(queued)return;queued=true;queueMicrotask(scan)}
function init(){
 const observer=new MutationObserver(scheduleScan);observer.observe(document.body,{childList:true,subtree:true})
 scheduleScan()
 // attachShadow is not itself a document mutation; app module may finish later.
 setTimeout(scheduleScan,500);setTimeout(scheduleScan,2500)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()
function revoke(){
 controller?.abort();controller=null;auth=null
 if(timer!==null){clearInterval(timer);timer=null}
 const old=dialog,focus=origin;dialog=null;origin=null
 if(old){if(old.open)old.close();old.replaceChildren();old.remove()}
 if(focus?.isConnected)try{focus.focus({preventScroll:true})}catch{}
}
function identityChanged(){
 if(dialog&&auth&&!equal(session(),auth))revoke()
 // A guest login that completes without explicit navigation also closes
 // the unauthenticated screen; re-open from the same entry.
 else if(dialog&&!auth&&session())revoke()
}
window.addEventListener('shelfcare:account',identityChanged)
window.addEventListener('storage',e=>{if(!e.key||e.key===KEY||e.key===OWNER)identityChanged()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)identityChanged()})
window.addEventListener('focus',identityChanged)
function open(source){
 if(dialog?.open)return
 const menu=source?.closest('dialog.menu')
 if(menu?.open)menu.close()
 origin=source;auth=session()
 dialog=node('dialog','sc-match-dialog');dialog.id='shelfcare-book-match';dialog.setAttribute('aria-labelledby','sc-match-title')
 const d=dialog
 d.addEventListener('cancel',e=>{e.preventDefault();revoke()})
 d.addEventListener('close',()=>{if(dialog===d)revoke()})
 d.addEventListener('click',e=>{if(e.target===d)revoke()})
 document.body.append(d);d.showModal()
 timer=setInterval(identityChanged,15000)
 if(auth)void refresh()
 else guest()
}
function frame(title,description){
 const d=dialog;if(!d)return null
 const wrap=node('div','sc-match-wrap'),head=node('header','sc-match-head')
 const lead=node('div','sc-match-headcopy')
 lead.append(node('small','sc-match-kicker','SHELF CARE · ЛЮДИ И КНИГИ'),node('h2','sc-match-title',title))
 lead.lastChild.id='sc-match-title';lead.lastChild.tabIndex=-1
 const close=button('×','sc-match-close',revoke);close.setAttribute('aria-label','Закрыть книжный мэтч')
 head.append(lead,close);wrap.append(head)
 const content=node('div','sc-match-content')
 if(description)content.append(node('p','sc-match-lead',description))
 wrap.append(content);d.replaceChildren(wrap)
 try{lead.lastChild.focus({preventScroll:true})}catch{}
 return content
}
function guest(){
 const c=frame('Книжный мэтч','Найдите людей из нашего клуба, которым нравятся похожие книги.')
 if(!c)return
 c.append(node('p','sc-match-note','Это добровольная возможность для участников клуба. Ваши данные никому не показываются без отдельного согласия.'),button('Войти в клуб','sc-match-primary',()=>{
  revoke();const trigger=document.createElement('button');trigger.hidden=true;trigger.dataset.popup='account';document.body.append(trigger);trigger.click();trigger.remove()
 }))
}
function failure(message,retry){
 const c=frame('Не получилось загрузить','Профиль и чтение не изменены. '+message)
 if(c)c.append(button('Повторить','sc-match-primary',retry),button('Закрыть','sc-match-secondary',revoke))
}
function loadScreen(message='Проверяем книжные вкусы…'){
 const c=frame('Книжный мэтч',message)
 if(c){const status=node('div','sc-match-loading');status.setAttribute('role','status');status.append(node('span','sc-match-spinner'),node('span','','Один момент'));c.append(status)}
}
function validResponse(v){
 if(!v||typeof v!=='object'||!Array.isArray(v.matches)||v.matches.length>6||!v.choices||!Array.isArray(v.choices.genres)||!Array.isArray(v.choices.themes)||!Array.isArray(v.choices.books))throw Error('Неверный ответ сервера.')
 const safeText=(x,n)=>typeof x==='string'&&x.trim().length&&x.length<=n
 const setOf=(items,kind,max)=>{
  if(items.length>max)throw Error('Неверный каталог.')
  for(const x of items)if(!x||!(kind==='books'?Number.isInteger(x.id)&&x.id>=0&&x.id<24&&safeText(x.title,240)&&safeText(x.author,200):safeText(x.id,40)&&safeText(x.label,100)))throw Error('Неверный каталог.')
  const ids=new Set(items.map(x=>x.id));if(ids.size!==items.length)throw Error('Неверный каталог.');return ids
 }
 const sets={genres:setOf(v.choices.genres,'genres',40),themes:setOf(v.choices.themes,'themes',40),books:setOf(v.choices.books,'books',24)}
 const list=(x,k,max)=>Array.isArray(x)&&x.length<=max&&new Set(x).size===x.length&&x.every(i=>sets[k].has(i))
 const tastes=x=>list(x.genres,'genres',5)&&list(x.themes,'themes',5)&&list(x.books,'books',6)
 const ident=x=>x&&safeText(x.alias,24)&&typeof x.code==='string'&&/^[A-F0-9]{8}$/.test(x.code)
 if(v.profile!==null&&(!ident(v.profile)||!tastes(v.profile)||!Number.isSafeInteger(v.profile.expiresAt)))throw Error('Неверный профиль.')
 if(!v.profile&&v.matches.length||v.matches.some(x=>!ident(x)||!tastes(x)||!Number.isInteger(x.score)||x.score<35||x.score>100))throw Error('Неверные результаты.')
 return v
}
async function request(payload,onSuccess,onFailure){
 const a=auth,slot=new AbortController()
 if(!a||!equal(session(),a)){revoke();return}
 controller?.abort();controller=slot
 const deadline=setTimeout(()=>slot.abort(),12000)
 const alive=()=>dialog?.open&&controller===slot&&equal(a,auth)&&equal(a,session())
 try{
  const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.token},body:JSON.stringify(payload),cache:'no-store',credentials:'omit',signal:slot.signal})
  const data=await res.json().catch(()=>null)
  if(!alive())return
  if(res.status===401||res.status===403){
   auth=null;guest();return
  }
  if(!res.ok)throw Error(typeof data?.error==='string'&&data.error.length<=250?data.error:'Проверьте соединение и повторите.')
  onSuccess(validResponse(data))
 }catch(e){if(alive())onFailure(slot.signal.aborted?'Сервис не ответил вовремя.':e instanceof TypeError?'Книжный мэтч временно недоступен.':String(e.message||'Попробуйте ещё раз.'))}
 finally{clearTimeout(deadline);if(controller===slot)controller=null}
}
function refresh(){
 if(!auth){guest();return}
 loadScreen()
 void request({op:'status'},showResult,msg=>failure(msg,refresh))
}
function choiceField(title,description,choices,selected,max){
 const field=node('fieldset','sc-match-field'),legend=node('legend','',title)
 field.append(legend,node('p','sc-match-hint',description));const grid=node('div','sc-match-chips')
 for(const x of choices){
  const label=node('label','sc-match-chip'),input=node('input')
  input.type='checkbox';input.checked=selected.has(x.id)
  input.addEventListener('change',()=>{
   if(input.checked&&selected.size>=max){input.checked=false;return}
   if(input.checked)selected.add(x.id);else selected.delete(x.id)
   update()
  })
  const copy=node('span','',x.label||x.title);if(x.author)copy.append(node('small','',x.author))
  label.append(input,copy);grid.append(label)
 }
 const count=node('p','sc-match-count')
 function update(){
  count.textContent=selected.size+' из '+max
  for(const input of grid.querySelectorAll('input'))input.disabled=!input.checked&&selected.size>=max
 }
 update();field.append(grid,count);return field
}
function form(data){
 const own=data.profile,choices=data.choices
 const c=frame(own?'Мои книжные вкусы':'Найдите своих читателей','Выберите то, что действительно нравится. Сходство считается только по конкретным совпадениям.')
 if(!c)return
 const field=node('form','sc-match-form'),label=node('label','sc-match-field','Псевдоним в клубе'),alias=node('input','sc-match-alias')
 alias.type='text';alias.required=true;alias.minLength=2;alias.maxLength=24;alias.placeholder='Например, Лисёнок';alias.value=own?.alias||'';alias.autocomplete='off';alias.setAttribute('aria-describedby','sc-match-alias-hint')
 const hint=node('small','sc-match-hint','2–24 буквы. Не указывайте контакты. Можно использовать имя, под которым вас знают в клубе.');hint.id='sc-match-alias-hint'
 label.append(alias,hint);field.append(label)
 const genres=new Set(own?.genres||[]),themes=new Set(own?.themes||[]),books=new Set(own?.books||[])
 field.append(choiceField('01. Любимые жанры','От двух до пяти',choices.genres,genres,5),choiceField('02. Интересные темы','От двух до пяти',choices.themes,themes,5))
 const details=node('details','sc-match-book-choices')
 details.open=books.size>0
 details.append(node('summary','','03. Любимые книги клуба · необязательно'),choiceField('Книги','До шести из программы 2027',choices.books,books,6));field.append(details)
 const consentLabel=node('label','sc-match-consent'),consent=node('input')
 consent.type='checkbox';consent.checked=!!own;consent.required=true
 consentLabel.append(consent,node('span','','Я хочу участвовать в книжном мэтче. Моё имя-псевдоним, случайный код и совпавшие книжные вкусы будут видны только другим участникам мэтча с подходящими интересами. Я могу удалить их в любой момент.'))
 field.append(consentLabel)
 const err=node('p','sc-match-error');err.hidden=true;err.setAttribute('role','alert');field.append(err)
 const save=node('button','sc-match-primary',own?'Сохранить и обновить мэтч':'Включить книжный мэтч');save.type='submit'
 field.append(save);if(own)field.append(button('Назад к результатам','sc-match-secondary',()=>showResult(data)))
 field.addEventListener('submit',e=>{
  e.preventDefault();err.hidden=true
  if(genres.size<2||themes.size<2){err.hidden=false;err.textContent='Выберите минимум два жанра и две темы.';return}
  const nickname=alias.value.normalize('NFC').trim().replace(/\s+/g,' ')
  if(!/^[\p{L}\p{M}][\p{L}\p{M} -]{0,22}[\p{L}\p{M}]$/u.test(nickname)){err.hidden=false;err.textContent='Псевдоним должен состоять из 2–24 букв.';return}
  if(!consent.checked){err.hidden=false;err.textContent='Подтвердите добровольное участие.';return}
  for(const el of field.querySelectorAll('button,input'))el.disabled=true
  void request({op:'save',alias:nickname,genres:[...genres],themes:[...themes],books:[...books],consent:true},showResult,msg=>{
   err.hidden=false;err.textContent=msg
   // Re-enable submission and then recalculate choice controls.
   for(const el of field.querySelectorAll('button,input'))el.disabled=false
   for(const box of field.querySelectorAll('.sc-match-chips')){
    const checked=[...box.querySelectorAll('input:checked')].length,max=box.closest('details')?6:5
    if(checked>=max)for(const i of box.querySelectorAll('input:not(:checked)'))i.disabled=true
   }
  })
 })
 c.append(field)
}
function showResult(data){
 const own=data.profile;if(!own){form(data);return}
 const c=frame('Ваш книжный мэтч','Это сходство читательских вкусов, а не рейтинг человека.')
 if(!c)return
 const status=node('div','sc-match-self')
 status.append(node('span','sc-match-badge','Вы участвуете'),node('strong','',own.alias+' · '+own.code),node('p','','Ваши контакты не публикуются. Согласие действует 180 дней и продлевается при сохранении предпочтений.'))
 c.append(status)
 const toolbar=node('div','sc-match-toolbar')
 toolbar.append(button('Изменить вкусы','sc-match-secondary',()=>form(data)),button('Обновить','sc-match-secondary',refresh));c.append(toolbar)
 if(data.matches.length){
  const next=node('section','sc-match-next')
  next.append(node('strong','','Представьтесь, если хотите'),node('p','','Можно добровольно назвать свой псевдоним и код на встрече или написать их в клубном чате. Мы не отправляем сообщения за вас.'))
  const actions=node('div','sc-match-toolbar')
  const copy=button('Скопировать мой код','sc-match-secondary',async()=>{
   try{await navigator.clipboard.writeText(own.alias+' · '+own.code);copy.textContent='Код скопирован'}
   catch{copy.textContent='Код: '+own.alias+' · '+own.code}
  }),chat=button('Открыть клубный чат','sc-match-secondary',()=>{
   revoke();const trigger=document.createElement('button');trigger.hidden=true;trigger.dataset.popup='chat';document.body.append(trigger);trigger.click();trigger.remove()
  })
  actions.append(copy,chat);next.append(actions);c.append(next)
 }
 if(!data.matches.length){
  const empty=node('section','sc-match-empty');empty.append(svg(),node('h3','','Пока нет подходящих совпадений'),node('p','','Совпадения появятся, когда другие участники клуба добровольно отметят схожие интересы. Здесь нет вымышленных анкет.'));c.append(empty)
 }else{
  const section=node('section','sc-match-results');section.append(node('h3','','Единомышленники'))
  const lookup=(key,id)=>data.choices[key].find(x=>x.id===id)
  for(const m of data.matches){
   const card=node('article','sc-match-card'),head=node('div','sc-match-card-head'),copy=node('div')
   copy.append(node('strong','',m.alias),node('small','',m.code))
   const pct=node('b','sc-match-score',m.score+'%');pct.setAttribute('aria-label',m.score+' процентов сходства вкусов')
   head.append(copy,pct);card.append(head)
   const bar=node('progress','sc-match-bar');bar.max=100;bar.value=m.score;bar.setAttribute('aria-label','Сходство вкусов');card.append(bar)
   for(const [key,title] of [['genres','Общие жанры'],['themes','Общие темы'],['books','Общие книги']]){
    if(!m[key].length)continue
    const row=node('div','sc-match-overlap');row.append(node('span','',title+': '))
    row.append(node('strong','',m[key].map(id=>{const a=lookup(key,id);return a.label||a.title}).join(' · ')));card.append(row)
   }
   section.append(card)
  }
  section.append(node('p','sc-match-note','Обсуждайте совпадения на встречах Shelf Care, если оба участника хотят познакомиться. Номера телефонов, почта и аккаунты здесь не показываются.'));c.append(section)
 }
 const foot=node('div','sc-match-foot');foot.append(node('p','sc-match-note','Как считаем: учитываем долю общих жанров, тем и, если выбраны у обоих, любимых книг. Одна общая категория сама по себе недостаточна.'))
 foot.append(button('Перестать участвовать','sc-match-remove',()=>{
  const confirm=node('p','sc-match-hint','Удалить ваши предпочтения и убрать псевдоним из результатов других участников?')
  const actions=node('div','sc-match-toolbar')
  const yes=button('Да, удалить мои данные','sc-match-remove',()=>{
   yes.disabled=true;void request({op:'withdraw'},showResult,msg=>{yes.disabled=false;confirm.textContent=msg})
  }),no=button('Отмена','sc-match-secondary',()=>showResult(data))
  actions.append(yes,no);foot.replaceChildren(confirm,actions)
 }));c.append(foot)
}

