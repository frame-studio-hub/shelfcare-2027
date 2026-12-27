import {esc, session} from './ui.js'

const api = document.querySelector('meta[name=meetings-api]')?.content || null
const accountApi='https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/auth/me'
const channel = window.webkit?.messageHandlers?.notifications
const date = time => new Intl.DateTimeFormat('ru', {timeZone:'Europe/Minsk',weekday:'short',day:'numeric',month:'long'}).format(time)
const iso = time => new Date(time + 10800000).toISOString().slice(0,10)
const title = 'Встречи'
let data, active, screen='list', busy=false, timer, account, preparingPush=false
const dialog = document.createElement('dialog')
dialog.id='club-meetings'
dialog.innerHTML='<header><button data-back>Назад</button><strong>Встречи</strong><button data-close aria-label="Закрыть">×</button></header><div role="status"></div><section></section>'
document.body.append(dialog)
const content=dialog.querySelector('section')
const status=dialog.querySelector('[role=status]')
const event=()=>data?.events.find(m=>m.id===active)
let verifiedToken, lastPrefetch=0, prefetching=false, unreadCount=0
const badgeStyle='[data-meeting-unread]{position:relative}[data-meeting-unread]:not([data-meeting-unread="0"])::after{content:attr(data-meeting-unread);position:absolute;right:-2px;top:-3px;background:#7b4eb2;color:#fff;min-width:15px;height:15px;padding:0 3px;border-radius:10px;font:700 10px/15px system-ui;text-align:center;pointer-events:none}'
function publishCount(count){
 unreadCount=Number(count)||0
 document.querySelectorAll('[data-meeting-count]').forEach(x=>x.textContent=unreadCount||'')
 const mobile=document.querySelector('#mobile')?.shadowRoot
 for(const root of [document,mobile].filter(Boolean)){
  if(!root.querySelector('#meeting-badge-style')){
   const style=document.createElement('style');style.id='meeting-badge-style';style.textContent=badgeStyle
   ;(root===document?document.head:root).append(style)
  }
  root.querySelectorAll('[data-open-meetings],[data-act=meetings]').forEach(button=>{
   const label=unreadCount?'Встречи и уведомления · '+unreadCount+' новых':'Встречи и уведомления'
   button.dataset.meetingUnread=unreadCount>99?'99+':String(unreadCount)
   button.setAttribute('aria-label',label);button.title=label
  })
 }
}
async function prefetchMeetings(){
 const auth=session()
 if(!api||!auth?.token||auth.token!==verifiedToken||document.hidden||dialog.open||busy||prefetching||Date.now()-lastPrefetch<180000)return
 lastPrefetch=Date.now();prefetching=true
 try{
  const next=await request()
  if(!dialog.open&&session()?.token===auth.token&&next.uid===auth.user.id){data=next;account=next.uid;publishCount(next.notices.filter(n=>!n.seen).length)}
 }catch(e){if(e.status===401&&verifiedToken===auth.token)verifiedToken=undefined}
 finally{prefetching=false}
}
async function request(input={}){
 const auth=session()
 if(!auth?.token)throw Error('Войдите в аккаунт клуба')
 if(!api)throw Error('Сервис встреч ещё не подключён')
 const response=await fetch(api,{method:'POST',headers:{Authorization:'Bearer '+auth.token,'Content-Type':'application/json'},body:JSON.stringify(input),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)})
 if(session()?.token!==auth.token)throw Error('Сеанс изменился')
 let result
 try{result=await response.json()}
 catch{throw Object.assign(Error('Сервис встреч вернул неполный ответ. Повторите позже.'),{status:response.status})}
 if(!response.ok)throw Object.assign(Error(typeof result?.error==='string'?result.error:'Не удалось выполнить запрос'),{status:response.status,code:result?.code})
 return result
}
function message(text){status.textContent=text;status.hidden=!text}
// Older Workers collapse invalid sessions and upstream failures into the
// same string. Probe our normal read-only Auth endpoint, through the native
// URLSession bridge on Mac/iOS. Never log, display or persist the bearer.
async function sessionHealth(auth){
 if(!auth?.token)return 'invalid'
 const signal=AbortSignal.timeout(6000)
 try{
  const response=await Promise.race([
   fetch(accountApi,{method:'GET',headers:{Authorization:'Bearer '+auth.token,'Content-Type':'application/json'},cache:'no-store',credentials:'omit',signal}),
   new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}))
  ])
  if(session()?.token!==auth.token)return 'changed'
  if(response.status===401)return 'invalid'
  if(!response.ok)return 'unknown'
  const profile=await response.json()
  return profile?.user?.id===auth.user?.id?'valid':'unknown'
 }catch{return 'unknown'}
}
function showAuthProblem(health){
 data=null
 account=null
 document.querySelectorAll('[data-meeting-count]').forEach(x=>x.textContent='')
 if(health==='invalid'){
  content.innerHTML='<p data-auth-required>Сеанс клуба больше не действителен. Откройте аккаунт и войдите повторно. Если открыт профиль, сначала нажмите «Выйти из аккаунта». Полка и записи сохраняются для следующего входа.</p><button class="main" data-login>Открыть аккаунт</button><button data-refresh>Проверить снова</button>'
  message('Требуется повторный вход')
 }else{
  content.innerHTML='<p data-auth-unavailable>'+ (health==='valid'?'Вход в аккаунт действителен, но сервер встреч не смог его подтвердить. Повторный вход не требуется.':'Не удалось связаться с сервисом аккаунтов. Не выходите из аккаунта; проверьте подключение и повторите запрос.')+'</p><button class="main" data-refresh>Повторить</button><button data-login>Открыть аккаунт</button>'
  message('Встречи временно недоступны')
 }
}
function open(view='list',id){
 active=id
 screen=view
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('[data-back]').hidden=view==='list'
 dialog.querySelector('strong').textContent=({admin:'Панель администратора',inbox:'Уведомления',create:'Новая встреча',settings:'Уведомления'})[view]||title
 message('')
 render(true)
 refresh()
 clearInterval(timer)
 timer=setInterval(()=>{if(!content.querySelector('form:focus-within,details[open],form[data-create],form[data-settings],[data-auth-required]')&&!document.hidden)refresh()},12000)
}
dialog.onclose=()=>clearInterval(timer)
function dateField(value=''){
 return '<label>Дата<input type="date" name="dates" required min="'+iso(Date.now())+'" value="'+value+'"></label>'
}
function locationForm(m,g){
 return '<form data-location="'+g.time+'"><label>Место встречи<textarea maxlength="800" required name="text" placeholder="Название, адрес, как найти вход">'+esc(g.place)+'</textarea></label><button class="main">Отправить адрес · '+g.size+' чел.</button></form>'
}
function detail(m){
 const future=m.sessions.filter(g=>g.time>Date.now())
 const chosen=m.sessions.find(g=>g.assigned||g.position)
 const locked=chosen?.assigned&&chosen.time<=Date.now()
 const cards=m.sessions.map(g=>{
  const full=g.size>=m.capacity
  const next=future.find(x=>x!==g&&x.size<m.capacity)
  const info=g.assigned?'Вы записаны':g.position?'Очередь · место '+g.position:full?'Все места заняты':'Свободно '+(m.capacity-g.size)
  const time='<b>'+date(g.time)+'</b><span>'+g.size+' из '+m.capacity+'</span>'
  const actions=g.time<=Date.now()||m.cancel||locked?'':g.assigned||g.position?'<button data-op="leave">Отменить запись</button>':full?
   '<p>На этот вечер все места заняты.</p><button data-wait="'+g.time+'">Встать в очередь на эту дату</button>'+(next?'<button data-jump="'+next.time+'">Посмотреть свободную дату · '+date(next.time)+'</button>':''):
   '<button class="main" data-join="'+g.time+'">'+(chosen?'Перенести запись':'Смогу прийти')+'</button>'
  return '<article id="date-'+g.time+'" class="'+(g.assigned?'selected':'')+'"><div class="line">'+time+'</div><progress max="'+m.capacity+'" value="'+g.size+'"></progress><small>'+info+'</small>'+ (g.place?'<p>'+esc(g.place)+'</p>':'<p>Адрес сообщим позже</p>')+
   (m.organizer?'<small>В очереди · '+g.queue+'</small>':'')+actions+
   (g.assigned&&!m.cancel?'<button data-calendar="'+g.time+'">В календарь</button>':'')+
   (m.organizer&&!m.cancel&&g.time>Date.now()?'<details><summary>Сообщить место встречи</summary>'+locationForm(m,g)+'</details>':'')+'</article>'
 }).join('')
 const allFull=future.length&&future.every(g=>g.size>=m.capacity)
 const wait=m.cancel||(locked&&!m.organizer)?'':'<article class="wait-list"><h3>Лист ожидания</h3>'+
   '<small>Ждут · '+m.reserveCount+(m.organizer?' · из них только новую дату · '+m.reserve.filter(x=>x.mode==='new').length:'')+'</small>'+
   (m.reservePosition?'<p><b>Ваше место · '+m.reservePosition+'</b><br>'+(m.reserveMode==='any'?'Первое свободное место на любой дате':'Только дополнительная дата')+'</p><button data-op="leave">Выйти из листа</button>':
    chosen?.assigned?'':(!future.length?'':(allFull?'<p>Если освободится место, сначала попадёт читатель из очереди на этот день, затем первый из общего списка. При добавлении даты очередь общая.</p><button data-mode="any">Подойдёт любая дата</button>':'')+
    (m.sessions.length<12?'<p>Не подходят эти дни? Когда организатор добавит дату, запишем по порядку и сообщим в разделе «Уведомления». Запись можно отменить.</p><button data-mode="new">Ждать только новую дату</button>':'')))+
   (m.organizer&&m.sessions.length<12?'<details><summary>Добавить дату</summary><form data-append>'+dateField()+'<p>19:00 · до '+m.capacity+' мест. Сначала запишем читателей из листа ожидания.</p><button class="main">Открыть запись</button></form></details>':'')+'</article>'
 return '<h2>'+esc(m.title)+'</h2><p>'+esc(m.description)+'</p><p>19:00 · Минск · '+m.duration+' мин.</p>'+
 (m.cancel?'<b>Встреча отменена</b>':m.declined?'<b>Вы отметили, что не сможете прийти</b>':'')+cards+wait+
 (!m.cancel&&future.length&&!locked&&!m.declined?'<button data-op="decline">Не смогу прийти</button>':'')+
 (m.organizer&&!m.cancel&&future.length===m.sessions.length?'<p>Не смогут прийти · '+m.declinedCount+'</p><button data-op="cancel">Отменить встречу</button>':'')
}
function pushControls(){
 const supported=channel?!!data.apns:!!data.vapid&&!!navigator.serviceWorker&&typeof Notification!=='undefined'&&!!window.PushManager
 if(supported)return '<label><input type="checkbox" name="enabled" '+(data.enabled?'checked':'')+'> Push для моего аккаунта</label><p>Push требует разрешения системы; выключение относится ко всему аккаунту. Уведомления о встречах остаются внутри приложения.</p>'
 if(channel?data.apns:data.vapid)return '<p>На этом устройстве Push недоступен. На iPhone откройте установленное приложение или добавьте сайт на экран «Домой».</p>'
 return '<p><b>Push на телефон пока не подключён.</b> Уведомления о встречах, сообщения и объявления доступны в разделе «Уведомления» внутри приложения.</p>'
}
function render(force=false){
 if(!session()){content.innerHTML='<p>Войдите в клуб, чтобы выбрать дату встречи.</p><button class="main" data-login>Войти</button>';return}
 if(!api){content.innerHTML='<p>Сервис встреч ещё не подключён.</p>';return}
 if(!data){content.innerHTML='<p>Загружаем встречи…</p><button data-refresh>Обновить</button>';return}
 // A background refresh must not erase a form after the user has started editing.
 if(!force&&((screen==='create'&&data.admin&&content.querySelector('[data-create]'))||(screen==='settings'&&content.querySelector('[data-settings]'))))return
 if((screen==='admin'||screen==='create')&&!data.admin){screen='list';active=undefined;dialog.querySelector('[data-back]').hidden=true;dialog.querySelector('strong').textContent=title}
 const unread=data.notices.filter(n=>!n.seen).length
 const heading='<div class="line"><button data-screen="inbox">Уведомления'+(unread?' · '+unread:'')+'</button><button data-screen="settings">Настройки</button></div>'
 if(screen==='create'&&data.admin){
  content.innerHTML='<form data-create><label>Название книги или встречи<input name="title" required maxlength="150"></label><label>Описание<textarea name="description" maxlength="1000"></textarea></label><h3>19:00 · Минск</h3><div data-dates>'+dateField()+dateField()+'</div><button type="button" data-more>Добавить дату</button><button type="button" data-less>Убрать последнюю дату</button><p>До 11 участников на каждую дату. Адрес можно отправить позже.</p><button class="main">Опубликовать даты</button></form>'
 }else if(screen==='settings'){
  content.innerHTML='<form data-settings>'+pushControls()+'<label><input type="checkbox" name="chat" '+(data.settings?.chat===0?'':'checked')+'> Сообщения чата</label><label><input type="checkbox" name="announcements" '+(data.settings?.announcements===0?'':'checked')+'> Объявления клуба</label><button class="main">Сохранить</button></form>'
 }else if(screen==='inbox'){
  content.innerHTML=data.notices.map(n=>'<button class="notice" data-notice="'+esc(n.mid)+'">'+(!n.seen?'● ':'')+esc(n.body)+'</button>').join('')||'<p>Пока нет уведомлений</p>'
 }else if(screen==='detail'&&event())content.innerHTML=detail(event())
 else{
  const list=filter=>data.events.filter(filter).map(m=>'<button class="event" data-event="'+m.id+'"><b>'+esc(m.title)+'</b><small>'+m.sessions.map(g=>date(g.time)+' · '+g.size+'/'+m.capacity).join(' / ')+'</small><span>'+(m.cancel?'Отменена':m.declined?'Не смогу прийти':m.sessions.some(g=>g.assigned)?'Вы записаны':m.reservePosition?'В листе ожидания · № '+m.reservePosition:m.sessions.some(g=>g.position)?'В очереди':'19:00 · Минск')+'</span></button>').join('')
  const upcoming=m=>!m.cancel&&m.sessions.some(g=>g.time>Date.now())
  content.innerHTML=heading+(data.admin?'<button class="main" data-screen="create">Создать встречу</button><details '+(screen==='admin'?'open':'')+'><summary>Объявление для клуба</summary><form data-broadcast><label>Текст объявления<textarea required name="text" maxlength="800" placeholder="Напишите сообщение"></textarea></label><button class="main">Отправить участникам</button></form></details>':'')+
  '<h3>Предстоящие</h3>'+(list(upcoming)||'<p>Нет предстоящих встреч</p>')+'<h3>Прошедшие и отменённые</h3>'+(list(m=>!upcoming(m))||'<p>Пока нет встреч</p>')
 }
}
async function refresh(input={}){
 if(busy||!session()||!api)return
 const auth=session()
 busy=true
 try{
  const next=await request(input)
  if(account!==next.uid){data=null;account=next.uid}
  const changed=JSON.stringify(next)!==JSON.stringify(data)
  data=next
  if(changed||input.op)render()
  message(input.op==='broadcast'||input.op==='location'?'Уведомление добавлено в клубе':input.op==='reserve'?'Вы в листе ожидания':input.op==='append'?'Дата добавлена':input.op==='join'?'Ваш выбор сохранён':'')
  publishCount(data.notices.filter(n=>!n.seen).length)
 }catch(e){
  if(session()?.token!==auth?.token){data=null;account=null;render();return}
  if(e.status===401||e.code==='account_unavailable'||e.status===503&&e.message==='Не удалось проверить сессию'){
   const health=e.code==='session_expired'?'invalid':await sessionHealth(auth)
   if(session()?.token!==auth?.token||health==='changed'){data=null;account=null;render();return}
   if(health==='invalid')window.dispatchEvent(new Event('shelfcare:reauth-required'))
   publishCount(0)
   showAuthProblem(health)
   return
  }
  // After a conflicting edit, show the current seat rather than asking the user
  // to act on the same stale card again. Do not retry the mutation.
  if(e.status===409&&input.op){try{const current=await request();account=current.uid;data=current;render()}catch{}}
  message(e.message);if(!data)content.innerHTML='<button data-refresh>Повторить</button>'
 }
 finally{busy=false}
}
function change(op,extra={}){
 const m=event()
 return refresh({op,id:m.id,version:m.version,revision:m.revision,...extra})
}
dialog.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 // Fetching cannot disable local navigation, calendar export, or settings.
 const local='close' in d||'back' in d||'login' in d||'refresh' in d||d.screen||d.event||d.calendar||d.jump||'more' in d||'less' in d||d.notice
 if((busy||preparingPush)&&!local){message('Обновляем данные встречи. Повторите действие после загрузки.');return}
 if('close' in d)dialog.close()
 else if('back' in d)open()
 else if('login' in d){dialog.close();document.querySelector('[data-popup=account]')?.click()}
 else if('refresh' in d){if(busy)message('Обновляем встречи…');else refresh()}
 else if(d.screen)open(d.screen)
 else if(d.event)open('detail',d.event)
 else if(d.notice){markNotice(d.notice);if(d.notice==='chat'){dialog.close();goChat()}else if(d.notice!=='club')open('detail',d.notice)}
 else if(d.mode){
   if(!event().sessions.some(g=>g.position)||confirm('Заменить очередь на выбранный день общим листом ожидания?'))change('reserve',{mode:d.mode})
 }
 else if(d.join||d.wait){
   if((event().reservePosition||d.wait&&event().sessions.some(g=>g.assigned||g.position))&&!confirm('Текущая запись или место в листе ожидания будет заменено. Продолжить?'))return
   change('join',{start:Number(d.join||d.wait),wait:!!d.wait})
 }
 else if(d.op==='leave'){
   const m=event(), g=m.sessions.find(s=>s.assigned||s.position)
   const expected=g?{kind:g.assigned?'seat':'wait',start:g.time}:{kind:'reserve',mode:m.reserveMode}
   change('leave',{expected})
 }else if(d.op){if(d.op!=='cancel'||confirm('Отменить встречу для всех участников?'))change(d.op)}
 else if(d.jump){const card=content.querySelector('#date-'+d.jump);card.scrollIntoView({block:'center',behavior:'smooth'});card.querySelector('button').focus({preventScroll:true})}
 else if('more' in d&&content.querySelectorAll('[name=dates]').length<12)content.querySelector('[data-dates]').insertAdjacentHTML('beforeend',dateField())
 else if('less' in d&&content.querySelectorAll('[name=dates]').length>1)content.querySelector('[data-dates]').lastElementChild.remove()
 else if(d.calendar)calendar(event(),Number(d.calendar))
}
async function markNotice(id){
 const token=session()?.token
 const deadline=Date.now()+13000
 while(busy&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,100))
 if(!busy&&token&&session()?.token===token)refresh({op:'read',id})
}
dialog.onsubmit=async e=>{
 e.preventDefault()
 if(busy||preparingPush){message('Обновляем данные встречи. Повторите действие после загрузки.');return}
 const f=e.target,fields=new FormData(f)
 if('append' in f.dataset){
  await change('append',{date:fields.get('dates')})
 }else if('create' in f.dataset){
  await refresh({op:'create',title:fields.get('title'),description:fields.get('description'),dates:fields.getAll('dates')})
  if(!status.textContent)open()
 }else if('settings' in f.dataset){
  preparingPush=true
  try{
   const hasToggle=!!f.querySelector('[name=enabled]')
   if(hasToggle&&fields.has('enabled'))await enablePush()
   // No checkbox on an unsupported platform does not disable an existing device.
   await refresh({op:'prefs',enabled:hasToggle?fields.has('enabled'):!!data.enabled,chat:fields.has('chat'),announcements:fields.has('announcements')})
   if(!status.textContent)open()
  }catch(e){message(e.message||'Не удалось настроить уведомления. Повторите позже.')}finally{preparingPush=false}
 }else{
  const text=fields.get('text').trim()
  if(!text)return
  const key=f.dataset.key||=crypto.randomUUID()
  if(f.dataset.location)await change('location',{text,key,start:+f.dataset.location})
  else if(confirm('Отправить уведомление участникам клуба?'))await refresh({op:'broadcast',text,key})
 }
}
async function enablePush(){
 if(channel){
  if(!data.apns)throw Error('APNs ещё не подключён')
  const token=await channel.postMessage('register')
  if(typeof token!=='string'||!token)throw Error('Не удалось зарегистрировать устройство. Повторите позже.')
  await request({op:'device',device:{kind:'apns',endpoint:'apns:'+token}})
  return
 }
 if(!data.vapid)throw Error('Web Push ещё не подключён')
 if(!navigator.serviceWorker||!window.PushManager||typeof Notification==='undefined')throw Error('На iPhone добавьте сайт на экран «Домой» и откройте его оттуда')
 if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')throw Error('Разрешите уведомления в настройках устройства')
 let timeout
 let registration
 try{
  registration=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('Push пока недоступен. Перезапустите приложение и повторите.')),7000)})])
 }finally{clearTimeout(timeout)}
 const base64=String(data.vapid).replace(/-/g,'+').replace(/_/g,'/')
 let key
 try{key=Uint8Array.from(atob(base64.padEnd(Math.ceil(base64.length/4)*4,'=')),c=>c.charCodeAt(0))}catch{throw Error('Некорректная настройка Web Push на сервере')}
 if(key.length!==65)throw Error('Некорректная настройка Web Push на сервере')
 const sub=await registration.pushManager.getSubscription()||await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
 await request({op:'device',device:sub.toJSON()})
}
async function calendar(m,time){
 const g=m?.sessions.find(g=>g.time===time)
 if(!g||!Number.isFinite(time)||!Number.isFinite(m.duration)){message('Дата встречи недоступна. Обновите сведения.');return}
 const place=g.place||''
 if(channel){
  try{
   const added=await channel.postMessage({title:m.title,start:time,duration:m.duration,location:place,id:m.id})
   if(added===true)message('Событие добавлено в календарь')
   else message('Проверьте календарь устройства.')
  }catch(e){message(e?.message||'Не удалось добавить встречу в календарь')}
  return
 }
 const stamp=t=>new Date(t).toISOString().replace(/[-:]|\.\d{3}/g,'')
 const safe=s=>String(s??'').replace(/[\\,;]/g,'\\$&').replace(/\r\n|\r|\n/g,'\\n')
 // RFC 5545 content lines use CRLF and fold at 75 UTF-8 octets.
 const fold=line=>{
  const encoder=new TextEncoder()
  let result='',part='',bytes=0
  for(const char of line){
   const n=encoder.encode(char).length
   if(bytes+n>75){result+=part+'\r\n';part=' ';bytes=1}
   part+=char;bytes+=n
  }
  return result+part
 }
 const doc=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shelf Care//Club//RU','BEGIN:VEVENT','UID:'+safe(m.id)+'@shelfcare','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(time),'DTEND:'+stamp(time+m.duration*60000),'SUMMARY:'+safe(m.title),'LOCATION:'+safe(place),'END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([doc],{type:'text/calendar;charset=utf-8'}))
 link.download='ShelfCare-'+iso(time)+'.ics'
 link.hidden=true
 document.body.append(link)
 try{link.click();message('Файл календаря подготовлен. Откройте его в календаре устройства.')}
 catch(e){message('Не удалось подготовить файл календаря. Повторите позже.')}
 finally{link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}
function goChat(){
 const tab=document.querySelector('#mobile')?.shadowRoot?.querySelector('[data-act="tab:chat"]')
 if(tab)tab.click()
 else document.querySelector('[data-popup=chat]')?.click()
}
function deepLink(id){
 if(id==='chat')goChat()
 else if(id==='club')open('inbox')
 else if(id)open('detail',id)
}
window.addEventListener('shelfcare:meeting',e=>open(e.detail||'list'))
window.addEventListener('shelfcare:account',e=>{
 const auth=session()
 if(account!==auth?.user?.id){data=null;account=null;publishCount(0);if(dialog.open)open()}
 if(auth?.token!==verifiedToken){verifiedToken=undefined;lastPrefetch=0}
 const state=e.detail
 if(auth?.token&&state?.user?.id===auth.user?.id&&Number.isFinite(state.lastSyncedAt)&&state.lastSyncedAt>0&&!state.needsReauth){
  verifiedToken=auth.token;prefetchMeetings()
 }else if(state?.needsReauth||!auth)verifiedToken=undefined
 if(account===auth?.user?.id)publishCount(unreadCount)
})
window.addEventListener('focus',prefetchMeetings)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)prefetchMeetings()})
window.addEventListener('shelfcare:push',e=>deepLink(e.detail))
navigator.serviceWorker?.addEventListener('message',e=>deepLink(e.data?.mid))
const mid=new URL(location.href).searchParams.get('meeting')
window.addEventListener('shelfcare:token',async()=>{
 if(!api||!channel||!session())return
 try{
  const token=await channel.postMessage('token')
  if(token)await request({op:'device',device:{kind:'apns',endpoint:'apns:'+token}})
 }catch(e){if(dialog.open)message(e.message)}
})
if(mid)deepLink(mid)
document.addEventListener('click',e=>{
 if(e.target.closest('[data-open-meetings]'))open()
 if(e.target.closest('[data-admin-entry],[data-account-admin]'))queueMicrotask(()=>{
  const nav=document.querySelector('.admin-shell nav')
  if(nav&&!nav.querySelector('[data-meeting-admin]')){
   const b=document.createElement('button')
   b.dataset.meetingAdmin=''
   b.textContent='Встречи и уведомления'
   b.onclick=()=>open('admin')
   nav.append(b)
  }
 })
})
if(api){
 const original=window.fetch.bind(window)
 window.fetch=async (url,options)=>{
  const response=await original(url,options)
  if(response.ok&&options?.method==='POST'&&String(url)==='https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/chat/messages'){
   response.clone().json().then(result=>request({op:'chat',messageId:result.message.id})).catch(()=>{})
  }
  return response
 }
}
