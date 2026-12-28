;(() => {
  const storage=window.ShelfOffline
  if(!storage)return
  const svg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>'
  const bytes=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' МБ':Math.max(1,Math.round(n/1000))+' КБ'
  const button=(label,action,icon='')=>{
    const b=document.createElement('button')
    b.type='button'
    b.className='sc-cache-button'
    if(icon)b.innerHTML=icon
    if(label){const span=document.createElement('span');span.textContent=label;b.append(span)}
    b.onclick=action
    return b
  }
  let manager, renderToken=0
  const live=()=>manager?.querySelector('.sc-cache-status')
  async function render() {
    if(!manager?.open)return
    const token=++renderToken
    const list=manager.querySelector('.sc-cache-list')
    const summary=manager.querySelector('.sc-cache-summary')
    try{
      const records=await storage.list(), catalog=await storage.catalog().catch(()=>null)
      if(token!==renderToken||!manager?.open)return
      list.replaceChildren()
      const total=records.reduce((n,row)=>n+row.bytes,0)
      summary.textContent=records.length?'Полных текстов: '+records.length+' · '+bytes(total):'Полные тексты ещё не сохранены'
      const books=new Map()
      for(const row of records){if(!books.has(row.id))books.set(row.id,[]);books.get(row.id).push(row)}
      for(const [id,editions] of books){
        const book=catalog?.books?.[id]?.editions?.ru
        const li=document.createElement('li'),copy=document.createElement('div'),title=document.createElement('strong'),desc=document.createElement('small')
        title.textContent=book?.title||'Книга '+(id+1)
        desc.textContent=editions.map(e=>e.file.includes('-en')?'EN':'RU').join(' · ')+' · '+bytes(editions.reduce((n,r)=>n+r.bytes,0))
        copy.append(title,desc)
        const del=button('Удалить',async()=>{
          del.disabled=true
          try{await storage.clear(id);live().textContent='Текст удалён. Прогресс и закладки сохранены.'}
          catch(e){live().textContent=e.message}
          finally{del.disabled=false;render()}
        })
        li.append(copy,del);list.append(li)
      }
      if(!records.length){const li=document.createElement('li');li.textContent='Откройте любую книгу с интернетом, чтобы сохранить её на устройстве.';list.append(li)}
    }catch{summary.textContent='Не удалось прочитать локальный кэш.'}
  }
  async function openManager(){
    if(!manager){
      manager=document.createElement('dialog');manager.id='sc-offline-cache'
      manager.setAttribute('aria-label','Книги без интернета')
      manager.innerHTML='<section class="sc-cache-panel"><header><div><small>Хранилище устройства</small><h2>Книги без интернета</h2></div><button type="button" class="sc-cache-close" aria-label="Закрыть">×</button></header><p>Открытые книги сохраняются автоматически. Их можно читать без сети. При удалении текста закладки, заметки, аккаунт и прогресс остаются.</p><p class="sc-cache-summary">Проверяем память…</p><ul class="sc-cache-list"></ul><p class="sc-cache-status" role="status" aria-live="polite"></p><button type="button" class="sc-cache-clear">Очистить кэш книг и просмотренных материалов</button><small class="sc-cache-hint">Основные файлы приложения не удаляются, чтобы Shelfcare запускался без интернета.</small></section>'
      manager.querySelector('.sc-cache-close').onclick=()=>manager.close()
      manager.querySelector('.sc-cache-clear').onclick=async e=>{
        if(!window.confirm('Удалить сохранённые тексты и просмотренные материалы с этого устройства? Прогресс чтения не изменится.'))return
        e.target.disabled=true
        try {await storage.clear();live().textContent='Кэш очищен. Прогресс сохранён.'}
        catch(e){live().textContent=e.message}
        finally{e.target.disabled=false;render()}
      }
      manager.addEventListener('click',e=>{if(e.target===manager)manager.close()})
      document.body.append(manager)
    }
    if(!manager.open)manager.showModal()
    render()
  }
  function downloadControl(id,language){
    const b=button('Скачать книгу',async()=>{
      b.disabled=true; b.querySelector('span').textContent='Загружаем…'
      try {
        await storage.download(id,language())
        b.querySelector('span').textContent='Сохранено офлайн'
        b.setAttribute('aria-label','Книга сохранена без интернета')
      }catch(e){
        b.querySelector('span').textContent='Повторить загрузку'
        b.setAttribute('title',e.message)
        const message=document.createElement('span');message.className='sc-cache-inline-error';message.setAttribute('role','status');message.textContent=e.message
        b.after(message);setTimeout(()=>message.remove(),6000)
      }finally{b.disabled=false}
    },svg)
    b.dataset.scDownload=String(id)
    b.setAttribute('title','Сохранить полный текст выбранного языка на устройстве')
    return b
  }
  let shadow, shadowObserver
  function syncShadow(){
    const root=document.querySelector('#mobile')?.shadowRoot
    if(!root)return
    if(root!==shadow){
      shadowObserver?.disconnect();shadow=root
      const style=document.createElement('link');style.rel='stylesheet';style.href='./offline-cache.css';root.append(style)
      shadowObserver=new MutationObserver(syncShadow);shadowObserver.observe(root,{childList:true,subtree:true})
    }
    const profile=root.querySelector('#me .profile-reading')
    if(profile&&!profile.querySelector('[data-sc-cache-manager]')){
      const b=button('Книги без интернета',openManager,svg)
      b.dataset.scCacheManager='1';profile.append(b)
    }
    const item=root.querySelector('#sheet .jacket .actions')
    const read=item?.querySelector('[data-act^="read:"]')
    if(read&&!item.querySelector('[data-sc-download]')){
      const id=Number(read.dataset.act.split(':')[1])
      if(Number.isInteger(id)&&id>=0&&id<=23)item.append(downloadControl(id,()=> 'ru'))
    }
  }
  function sync(){
    const tools=document.querySelector('body > header .actions')
    if(tools&&!tools.querySelector('[data-sc-cache-manager]')){
      const b=button('',openManager,svg);b.classList.add('icon');b.dataset.scCacheManager='1'
      b.title=b.ariaLabel='Книги без интернета / кэш';tools.append(b)
    }
    const room=document.querySelector('dialog.bookroom[open] .room-inner')
    const toolbar=room?.querySelector('.room-controls')
    const id=Number(room?.dataset.roomBook??room?.querySelector('[data-room-back]')?.dataset.book)
    if(toolbar&&Number.isInteger(id)&&id>=0&&id<=23&&!toolbar.querySelector('[data-sc-download]')){
      toolbar.append(downloadControl(id,()=>room.querySelector('[data-room-language]')?.value||'ru'))
    }
    syncShadow()
  }
  window.addEventListener('shelfcare:offline-cache-changed',()=>render())
  window.addEventListener('shelfcare:book-cache-cleared',e=>{
    for(const root of [document,shadow])for(const b of root?.querySelectorAll('[data-sc-download]')||[]){
      if(e.detail.id===null||Number(b.dataset.scDownload)===e.detail.id)b.querySelector('span').textContent='Скачать книгу'
    }
  })
  const start=()=>{
    new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
    sync()
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})()
