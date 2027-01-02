// The curator-approved fragrance catalogue uses locally bundled packshot photographs.
// This is a playful visual reveal,
// not a claim that a phone can emit scent. No account data or remote requests.
const base = new URL('./', import.meta.url)
const bookId=id=>/^(?:[0-9]|1[0-9]|2[0-3])$/.test(String(id))
const perfumeGlyph='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 3.5h6v3H9zM10 6.5h4v3h-4zM8 9.5h8l2.5 3V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7.5L8 9.5Z"/><path d="M8.5 15h7v3.5h-7zM18.5 5.2h2m-1-1v2m1 2.8h1.5"/></svg>'
// A silent, decorative atomiser effect. The artwork is original SVG geometry;
// it is scoped to the bottle card and does not request sensors or remote media.
const sprayGlyph='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 10h6v3l3 2v5H2v-5l3-2zM5 7h6v3H5zM10 7V5h4"/><path d="M16 5h.01M19 3.5h.01M19 6.5h.01M22 2h.01M22 5h.01M22 8h.01" stroke-width="1.9"/></svg>'
const sprayMist='<svg class="sa-mist" viewBox="0 0 320 320" aria-hidden="true" focusable="false"><g class="sa-mist-bloom"><ellipse cx="227" cy="99" rx="60" ry="35" transform="rotate(-13 227 99)"/><ellipse cx="267" cy="92" rx="42" ry="34" transform="rotate(-12 267 92)"/></g><g class="sa-mist-fine"><path d="M160 111Q198 78 287 43M160 111Q210 104 309 84M160 111Q220 136 304 159"/><circle cx="181" cy="97" r="1.6"/><circle cx="188" cy="117" r="1.15"/><circle cx="195" cy="85" r="1.2"/><circle cx="199" cy="105" r="1.9"/><circle cx="205" cy="125" r="1.5"/><circle cx="211" cy="75" r="1.7"/><circle cx="217" cy="95" r="2"/><circle cx="223" cy="113" r="1.2"/><circle cx="227" cy="136" r="1.75"/><circle cx="232" cy="62" r="1.3"/><circle cx="239" cy="87" r="1.65"/><circle cx="244" cy="109" r="2.1"/><circle cx="250" cy="124" r="1.3"/><circle cx="254" cy="53" r="1.4"/><circle cx="263" cy="73" r="1.3"/><circle cx="266" cy="98" r="1.1"/><circle cx="269" cy="144" r="1.5"/><circle cx="278" cy="119" r="1.9"/><circle cx="280" cy="34" r="1.4"/><circle cx="285" cy="65" r="1.6"/><circle cx="292" cy="91" r="1.25"/><circle cx="296" cy="142" r="1.4"/><circle cx="301" cy="109" r="1.1"/><circle cx="306" cy="55" r="1.45"/><circle cx="309" cy="157" r="1.1"/></g><g class="sa-mist-glints"><circle cx="207" cy="99" r="2"/><circle cx="231" cy="81" r="1.4"/><circle cx="248" cy="97" r="1.7"/><circle cx="262" cy="124" r="1.25"/><circle cx="283" cy="79" r="1.4"/><circle cx="296" cy="119" r="1.6"/></g></svg>'
const fallbackURL=new URL('aroma-placeholder.svg',base).href
const configURL=new URL('aroma-data.json?v=release-94',base).href
let config={}
let configLoaded=false
const configReady=fetch(configURL,{credentials:'same-origin'}).then(r=>r.ok?r.json():{}).then(value=>{if(value&&typeof value==='object'&&!Array.isArray(value))config=value}).catch(()=>{}).finally(()=>{configLoaded=true})
const safeName=v=>typeof v==='string'?v.trim().slice(0,160):''
function fragrance(id){
 const v=Object.hasOwn(config,id)?config[id]:null
 if(!v||typeof v!=='object'||Array.isArray(v))return null
 const name=safeName(v.name),house=safeName(v.house),why=typeof v.why==='string'?v.why.trim().slice(0,600):''
 // Only locally bundled image names; never navigate to arbitrary URLs or
 // trust HTML/links from the catalogue.
 if(!name||typeof v.image!=='string'||!/^aroma-images\/[a-zA-Z0-9_-]+\.(?:png|webp|jpe?g)$/.test(v.image))return null
 return {name,house,why,image:new URL(v.image,base).href}
}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function makeButton(cls,label,fn){const b=el('button',cls);b.type='button';b.setAttribute('aria-label',label);b.title=label;b.addEventListener('click',fn);return b}
let ownDialog=null
function closeAroma(){if(ownDialog?.open)ownDialog.close()}
window.addEventListener('shelfcare:account',closeAroma)
function openAroma(id,book,trigger){
 if(!bookId(id))return
 closeAroma()
 const d=el('dialog','sa-dialog');d.id='sa-dialog';d.dataset.palette=String(+id%6);d.setAttribute('aria-labelledby','sa-title');d.setAttribute('aria-describedby','sa-joke');ownDialog=d
 const top=el('div','sa-top')
 const eyebrow=el('p','sa-eyebrow','SHELF CARE · SENSORY EDITION')
 const close=makeButton('sa-close','Закрыть аромат книги',closeAroma);close.textContent='×';top.append(eyebrow,close);d.append(top)
 const title=el('h2','sa-title','Аромат книги');title.id='sa-title'
 const subtitle=el('p','sa-book',book);d.append(title,subtitle)
 const scratch=el('div','sa-scratch')
 const circle=el('button','sa-round');circle.type='button';circle.setAttribute('aria-label','Потри экран, чтобы открыть аромат');circle.setAttribute('aria-describedby','sa-scratch-hint')
 circle.innerHTML='<span class="sa-light" aria-hidden="true"></span><svg class="sa-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="sa-ring-base" cx="50" cy="50" r="46"/><circle class="sa-ring-progress" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 50 50)"/></svg><span class="sa-orbit">'+perfumeGlyph+'<strong>Потри экран</strong><small>чтобы почувствовать<br>аромат</small></span>'
 const hint=el('p','sa-hint','Проведи пальцем или мышью по кругу');hint.id='sa-scratch-hint'
 const controls=el('div','sa-controls');
 const shake=makeButton('sa-shake','Потрясти флакон',shakeAroma);shake.textContent='Потрясти'
 const skip=makeButton('sa-skip','Показать аромат без жеста',()=>reveal('skip'));skip.textContent='Показать без жеста'
 controls.append(shake,skip);scratch.append(circle,hint,controls);d.append(scratch)
 const result=el('section','sa-result');result.hidden=true;result.setAttribute('aria-live','polite');d.append(result)
 const joke=el('p','sa-joke','Маленькая шутка клуба: экран не пахнет, это только визуальная ассоциация.');joke.id='sa-joke';d.append(joke)
 let revealed=false,opening=false,travel=0,point=null,pointer=null,animationTimer=null,motionTimer=null,motionHandler=null,motionGeneration=0,sprayTimer=null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const canMotion=matchMedia('(pointer: coarse)').matches&&typeof DeviceMotionEvent!=='undefined'
 if(canMotion){shake.textContent='Потрясти телефон';shake.setAttribute('aria-label','Потрясти телефон');shake.title='Потрясти телефон'}
 function stopMotion(){motionGeneration++;if(motionHandler){window.removeEventListener('devicemotion',motionHandler);motionHandler=null}clearTimeout(motionTimer);motionTimer=null;shake.disabled=false}
 async function shakeAroma(){
  if(revealed||opening||shake.disabled)return
  if(!canMotion){reveal('shake');return}
  const requestId=++motionGeneration;shake.disabled=true
  if(typeof DeviceMotionEvent.requestPermission==='function'){
   try{const permission=await DeviceMotionEvent.requestPermission();if(requestId!==motionGeneration||!d.isConnected)return;if(permission!=='granted'){reveal('shake');return}}catch{if(requestId===motionGeneration&&d.isConnected)reveal('shake');return}
  }
  if(requestId!==motionGeneration||!d.isConnected)return
  hint.textContent='Слегка встряхни телефон…';circle.dataset.phase='waiting'
  let previous=null
  motionHandler=e=>{const a=e.acceleration,raw=e.accelerationIncludingGravity;let strong=false;if(a&&[a.x,a.y,a.z].every(Number.isFinite))strong=Math.hypot(a.x,a.y,a.z)>8;else if(raw&&[raw.x,raw.y,raw.z].every(Number.isFinite)){if(previous)strong=Math.hypot(raw.x-previous[0],raw.y-previous[1],raw.z-previous[2])>9;previous=[raw.x,raw.y,raw.z]}if(strong)reveal('shake')};window.addEventListener('devicemotion',motionHandler)
  motionTimer=setTimeout(()=>{if(requestId===motionGeneration&&d.isConnected)reveal('shake')},4000)
 }
 const progress=circle.querySelector('.sa-ring-progress')
 const threshold=125
 const clearPointer=()=>{pointer=null;point=null}
 circle.addEventListener('pointerdown',e=>{
  if(revealed||opening||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return
  stopMotion();hint.textContent='Проведи пальцем или мышью по кругу';circle.dataset.phase='rubbing';pointer=e.pointerId;point=[e.clientX,e.clientY];circle.setPointerCapture?.(pointer)
 })
 circle.addEventListener('pointermove',e=>{
  if(pointer!==e.pointerId||!point||revealed||opening)return
  const dx=e.clientX-point[0],dy=e.clientY-point[1]
  travel+=Math.min(60,Math.hypot(dx,dy));point=[e.clientX,e.clientY]
  progress.setAttribute('stroke-dashoffset',String(Math.max(0,100-100*travel/threshold)))
  circle.dataset.energy=String(Math.min(4,Math.floor(travel/threshold*5)))
  if(travel>=threshold)reveal('rub')
 })
 circle.addEventListener('pointerup',clearPointer);circle.addEventListener('pointercancel',clearPointer);circle.addEventListener('lostpointercapture',clearPointer)
 circle.addEventListener('click',e=>{if(e.detail===0)reveal('skip')})
 function showResult(){
  if(!d.isConnected||!revealed)return
  const entry=fragrance(id),image=el('img','sa-image')
  image.alt=entry?'Фотография флакона '+[entry.name,entry.house].filter(Boolean).join(' — '):'Декоративная иллюстрация флакона; аромат ещё не выбран'
  image.src=entry?.image||fallbackURL;image.decoding='async'
  if(entry)image.addEventListener('error',()=>{image.src=fallbackURL;image.alt='Изображение аромата пока недоступно'},{once:true})
  const visual=el('div','sa-visual');visual.append(image)
  const name=el('h3','sa-name',entry?.name||'Аромат ещё не выбран')
  const note=el('p','sa-note',entry?.house||(!entry?'Куратор клуба готовит подборку духов для этой книги.':''))
  result.replaceChildren(visual,name);if(note.textContent){note.id='sa-brand';result.append(note)}
  if(entry){
   // The clear action works with touch, mouse, Enter and Space; the original
   // rub/shake reveal remains unchanged. Never assume a phone has a scent emitter.
   const mist=el('span','sa-mist-layer');mist.setAttribute('aria-hidden','true');mist.innerHTML=sprayMist;visual.append(mist)
   const ritual=el('div','sa-spray-ritual'),feedback=el('p','sa-spray-feedback','Тонкое облако парфюма');feedback.id='sa-spray-feedback'
   const spray=makeButton('sa-spray','Распылить аромат',()=>{
    if(!revealed||!d.open||!visual.isConnected)return
    clearTimeout(sprayTimer);delete visual.dataset.spray
    // Restart a bounded one-shot CSS effect when a reader wants another spray.
    void visual.offsetWidth;visual.dataset.spray='active';feedback.textContent='Визуальное распыление'
    sprayTimer=setTimeout(()=>{if(visual.isConnected)delete visual.dataset.spray;sprayTimer=null},reduced?900:1450)
   })
   spray.innerHTML=sprayGlyph+'<span>Распылить аромат</span>'
   spray.setAttribute('aria-describedby',feedback.id);ritual.append(spray,feedback);result.append(ritual)
  }
  if(entry?.why){const panel=el('section','sa-association');const heading=el('h4','sa-association-label','Почему этот аромат?');heading.id='sa-association-heading';const description=el('p','sa-association-copy',entry.why);description.id='sa-association-copy';panel.setAttribute('aria-labelledby',heading.id);panel.append(heading,description);result.append(panel);name.setAttribute('aria-describedby',[note.textContent?'sa-brand':'','sa-association-copy'].filter(Boolean).join(' '))}
  const repeat=makeButton('sa-repeat','Повторить раскрытие аромата',()=>{revealed=false;opening=false;travel=0;clearPointer();stopMotion();clearTimeout(sprayTimer);sprayTimer=null;result.replaceChildren();delete circle.dataset.phase;delete circle.dataset.energy;hint.textContent='Проведи пальцем или мышью по кругу';progress.setAttribute('stroke-dashoffset','100');result.hidden=true;scratch.hidden=false;circle.focus({preventScroll:true});d.scrollTop=0});repeat.textContent='Повторить';result.append(repeat)
  name.tabIndex=-1;name.focus({preventScroll:true});d.scrollTop=0
 }
 function reveal(mode='rub'){
  if(revealed||opening)return
  opening=true;stopMotion();clearPointer();circle.dataset.energy='4';circle.dataset.phase=mode==='shake'?'shaking':'dissolving';progress.setAttribute('stroke-dashoffset','0')
  const complete=async()=>{if(!configLoaded)await configReady;if(!d.isConnected||!d.open)return;revealed=true;opening=false;scratch.hidden=true;result.hidden=false;showResult()}
  if(reduced)complete();else animationTimer=setTimeout(complete,mode==='shake'?680:450)
 }
 d.addEventListener('click',e=>{if(e.target===d)closeAroma()})
 d.addEventListener('close',()=>{clearTimeout(animationTimer);clearTimeout(sprayTimer);stopMotion();d.remove();if(ownDialog===d){ownDialog=null;if(trigger?.isConnected)trigger.focus({preventScroll:true})}},{once:true})
 document.body.append(d);d.showModal();close.focus({preventScroll:true})
}
function attach(container,id,book,anchor){
 if(!bookId(id)||container.querySelector('[data-sa-aroma]'))return
 const b=makeButton('sa-trigger','Аромат книги',()=>openAroma(String(id),book,b))
 b.dataset.saAroma=String(id);b.innerHTML=perfumeGlyph
 if(anchor){anchor.before(b);return}
 const row=el('div','sa-entry');row.append(b);container.prepend(row)
}
let queued=false,observedShadow=null
function scan(){
 const mobile=document.querySelector('#mobile')?.shadowRoot
 if(mobile&&mobile!==observedShadow){
  observedShadow=mobile;new MutationObserver(schedule).observe(mobile,{childList:true,subtree:true})
  const link=el('link');link.rel='stylesheet';link.href=new URL('aroma.css?v=release-92',base).href;link.dataset.saCss='';mobile.prepend(link)
 }
 const jacket=mobile?.querySelector('#sheet .jacket')
 if(jacket){
  const id=jacket.querySelector('[data-act^="read:"]')?.dataset.act.split(':')[1],book=jacket.querySelector('h2')?.textContent?.trim()||'Книга'
  const top=jacket.querySelector('.book-top'),anchor=top?.querySelector('[data-act="close"]')
  if(top&&anchor)attach(top,id,book,anchor)
 }
 const context=document.querySelector('dialog[open] [data-book-context]')
 if(context){const slot=context.closest('.recto')?.querySelector('[data-sc-unified-aroma]')||context;attach(slot,context.dataset.bookContext,context.closest('.recto')?.querySelector('h2,h3')?.textContent?.trim()||'Книга')}
 // Reading-room controls are hidden automatically in focus reading mode.
 const room=document.querySelector('dialog[open] .room-inner'),tools=room?.querySelector('.cq-actions')
 if(room&&tools)attach(tools,room.dataset.roomBook,room.querySelector('.room-title h2')?.textContent?.trim()||'Книга')
}
function schedule(){if(!queued){queued=true;queueMicrotask(()=>{queued=false;scan()})}}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true})
scan();setTimeout(scan,1500)
