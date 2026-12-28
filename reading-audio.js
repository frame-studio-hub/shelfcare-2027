import {readingTrackKey,storeAudio,audioFile,audioRecords,removeAudio,clearAudio} from './reading-audio-store.js'
const icons={
  headphones:'<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 1-2Zm18 0h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-1-2Z"/>',
  play:'<path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
  prev:'<path d="M6 5v14m12-14L8 12l10 7V5Z" fill="currentColor"/>',
  next:'<path d="M18 5v14M6 5l10 7-10 7V5Z" fill="currentColor"/>',
  back:'<path d="m15 18-6-6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  storage:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M6 7V4h12v3M8 15h8"/>',
  music:'<path d="M9 18V5l11-2v13"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="17" cy="16" rx="3" ry="3"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
}
const svg=name=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
const action=(label,fn,cls='sc-audio-button')=>{const b=make('button',cls,label);b.type='button';b.onclick=fn;return b}
const iconButton=(name,label,fn,cls='sc-audio-icon')=>{const b=action('',fn,cls);b.innerHTML=svg(name);b.setAttribute('aria-label',label);b.title=label;return b}
const setIcon=(button,name,label)=>{if(button){button.innerHTML=svg(name);button.setAttribute('aria-label',label);button.title=label}}
const cover=book=>{
  const frame=make('span','sc-audio-art'),img=make('img','sc-audio-cover');img.alt='';img.loading='lazy'
  img.src=/^(?:\.\/)?covers\/\d+\.webp$/.test(book.cover)?book.cover:'./covers/'+Number(book.id)+'.webp'
  frame.append(img);return frame
}
const UNAVAILABLE='Аудиозапись пока не добавлена'
let catalogPromise, manager, view='catalog', activeBook, renderToken=0, playing, objectURL, startToken=0, mini, metadata=new Map(), approved=new Map(), catalogData
let playingNotice=''
const audio=new Audio();audio.preload='none';audio.playsInline=true
const bytes=n=>n==null?'размер неизвестен':n===0?'0 КБ':n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' МБ':Math.max(1,Math.round(n/1000))+' КБ'
const time=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00'
const available=(book,t)=>metadata.has(readingTrackKey(book,t))||approved.has(readingTrackKey(book,t))
const playable=book=>book?.tracks.filter(t=>available(book,t))||[]
export function loadReadingCatalog(){
  return catalogPromise||(catalogPromise=fetch('./audio/reading-playlists.json').then(r=>{if(!r.ok)throw Error('Подборки недоступны');return r.json()}).then(d=>{
    if(!Array.isArray(d.books))throw Error('Каталог повреждён')
    const books=d.books.map(b=>({id:String(b.id),title:String(b.title),author:String(b.author),mood:b.mood||'',cover:b.cover,tracks:Array.isArray(b.tracks)?b.tracks:[]}))
    return catalogData={books}
  }).then(async data=>{
    // Owner-approved first-party recordings only. No external media URL is accepted.
    // The shipped manifest is deliberately empty until the owner supplies licensed files.
    const valid=new Set(data.books.flatMap(b=>b.tracks.map(t=>readingTrackKey(b,t))))
    try{
      const r=await fetch('./audio/approved-recordings.json')
      if(!r.ok)throw Error('Manifest unavailable')
      const manifest=await r.json()
      const extensions={mp3:'audio/mpeg',m4a:'audio/mp4',wav:'audio/wav',ogg:'audio/ogg',flac:'audio/flac',aac:'audio/aac',opus:'audio/ogg'}
      if(manifest.version===1&&Array.isArray(manifest.recordings)){
        for(const entry of manifest.recordings){
          const key='reading:'+String(entry.bookId)+':'+String(entry.trackId)
          const match=/^audio\/recordings\/([a-zA-Z0-9][a-zA-Z0-9_-]{0,120})\.(mp3|m4a|wav|ogg|flac|aac|opus)$/.exec(String(entry.path||''))
          if(!match||!valid.has(key)||entry.mime!==extensions[match[2]])continue
          const url=new URL(entry.path,new URL('./',location.href))
          if(url.origin!==location.origin||url.search||url.hash)continue
          approved.set(key,{url:url.href,mime:entry.mime})
        }
      }
    }catch{}
    return data
  }).catch(e=>{catalogPromise=null;throw e}))
}
function card(book){
  const b=action('',()=>openReadingPlaylist(book.id),'sc-audio-book')
  b.dataset.readingAlbum=book.id
  const copy=make('span','sc-audio-book-copy')
  copy.append(make('strong','',book.title),make('small','',book.author),make('small','sc-audio-book-count',book.tracks.length+' композиций'))
  b.append(cover(book),copy)
  return b
}
function catalogGrid(data){
  const grid=make('div','sc-audio-books')
  for(const book of data.books)grid.append(card(book))
  return grid
}
function catalogSearch(data,grid){
  const search=make('input','sc-audio-search');search.type='search';search.placeholder='Найти книгу или автора';search.setAttribute('aria-label','Найти плейлист')
  search.oninput=()=>{const q=search.value.toLowerCase().trim();grid.replaceChildren(...data.books.filter(b=>(b.title+' '+b.author).toLowerCase().includes(q)).map(card))}
  return search
}
function storageControl(){return iconButton('more','Настройки аудио и файлы на устройстве',openAudioStorage,'sc-audio-icon sc-audio-settings')}
export async function renderReadingShelf(root) {
  if(!root)return
  const token=Symbol();root._readingToken=token
  root.replaceChildren(make('p','sc-audio-muted','Открываем музыкальные подборки…'))
  try{
    const data=await loadReadingCatalog()
    if(root._readingToken!==token||!root.isConnected)return
    const header=make('div','sc-audio-shelf-head'),h=make('div','')
    h.append(make('small','sc-audio-kicker','SHELFCARE · МУЗЫКАЛЬНАЯ КОЛЛЕКЦИЯ'),make('h2','','Музыка к книгам'),make('p','sc-audio-muted',data.books.length+' подборки · '+data.books.reduce((a,b)=>a+b.tracks.length,0)+' композиций'))
    header.append(h,storageControl())
    const grid=catalogGrid(data)
    root.replaceChildren(header,catalogSearch(data,grid),grid)
  }catch(e){if(root._readingToken===token)root.replaceChildren(make('p','sc-audio-muted',e.message),action('Повторить',()=>renderReadingShelf(root)))}
}
function getManager(){
  if(manager)return manager
  manager=make('dialog','sc-reading-audio');manager.id='sc-reading-audio';manager.setAttribute('aria-label','Музыка к книгам')
  const panel=make('section','sc-audio-panel'),head=make('header','sc-audio-header')
  const back=iconButton('back','Назад к подборкам',()=>openReadingPlaylist());back.dataset.audioBack='1';back.hidden=true
  head.append(back,make('div','sc-audio-heading'),iconButton('close','Закрыть',()=>manager.close(),'sc-audio-icon sc-audio-close'))
  const status=make('p','sc-audio-status','');status.setAttribute('role','status');status.setAttribute('aria-live','polite')
  panel.append(head,make('div','sc-audio-body'),status,make('div','sc-audio-player'))
  manager.append(panel);document.body.append(manager)
  manager.addEventListener('click',e=>{if(e.target===manager)manager.close()})
  manager.addEventListener('close',()=>syncMini())
  return manager
}
const say=t=>{playingNotice=t;const n=manager?.querySelector('.sc-audio-status');if(n)n.textContent=t}
function stop(clear=true){
  startToken++;audio.pause();audio.removeAttribute('src');audio.load()
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=null;if(clear)playing=null
  syncPlayer()
}
window.addEventListener('shelfcare:audio-play',e=>{if(e.detail!=='reading')stop()})
function relativeTrack(direction){
  if(!playing)return null
  const list=playing.book.tracks
  const at=list.indexOf(playing.track)
  for(let i=at+direction;i>=0&&i<list.length;i+=direction)if(available(playing.book,list[i]))return list[i]
  return null
}
function skip(direction) {
  const next=relativeTrack(direction)
  if(next)return play(playing.book,next)
  if(direction===-1&&playing&&audio.currentTime>0)audio.currentTime=0
}
function toggle(){
  if(!playing)return
  if(audio.paused)audio.play().catch(e=>say('Не удалось начать воспроизведение. '+e.message))
  else audio.pause()
}
function syncMini(){
  if(!playing){mini?.remove();mini=null;return}
  if(!mini){
    mini=make('div','sc-audio-mini')
    const main=action('',()=>openReadingPlaylist(playing.book.id),'sc-audio-mini-main')
    main.append(make('span','sc-mini-art'),make('span','sc-mini-copy'))
    const controls=make('div','sc-mini-controls')
    controls.append(iconButton('prev','Предыдущая запись',()=>skip(-1)),iconButton('play','Продолжить',toggle),iconButton('next','Следующая запись',()=>skip(1)))
    controls.children[0].dataset.miniPrev='1';controls.children[1].dataset.miniToggle='1';controls.children[2].dataset.miniNext='1'
    const progress=make('i','sc-mini-progress')
    mini.append(main,controls,progress);document.body.append(mini)
  }
  const miniArt=mini.querySelector('.sc-mini-art');if(miniArt.dataset.book!==playing.book.id){miniArt.dataset.book=playing.book.id;miniArt.replaceChildren(cover(playing.book))}
  const copy=mini.querySelector('.sc-mini-copy')
  if(!copy.firstChild)copy.append(make('strong',''),make('small',''))
  copy.firstChild.textContent=playing.track.title;copy.lastChild.textContent=playing.track.artist||playing.book.title
  setIcon(mini.querySelector('[data-mini-toggle]'),audio.paused?'play':'pause',audio.paused?'Продолжить':'Пауза')
  mini.querySelector('[data-mini-prev]').disabled=!relativeTrack(-1)
  mini.querySelector('[data-mini-next]').disabled=!relativeTrack(1)
  mini.querySelector('.sc-mini-progress').style.width=(Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration*100:0)+'%'
  mini.hidden=!!manager?.open
}
function makePlayer(player){
  const h=make('div','sc-audio-now'),art=make('span','sc-audio-now-art'),copy=make('div','sc-audio-now-copy')
  copy.append(make('strong','sc-audio-now-title'),make('small','sc-audio-now-subtitle'))
  h.append(art,copy)
  const center=make('div','sc-audio-player-center'),transport=make('div','sc-audio-transport')
  const prev=iconButton('prev','Предыдущая запись',()=>skip(-1)),tog=iconButton('play','Продолжить',toggle,'sc-audio-toggle'),next=iconButton('next','Следующая запись',()=>skip(1))
  prev.dataset.playerPrev='1';next.dataset.playerNext='1'
  transport.append(prev,tog,next)
  const controls=make('div','sc-audio-controls'),range=make('input','sc-audio-range')
  range.type='range';range.min='0';range.step='.1';range.value='0';range.setAttribute('aria-label','Позиция записи')
  range.oninput=()=>{if(playing&&Number.isFinite(audio.duration))audio.currentTime=+range.value}
  controls.append(make('span','sc-audio-elapsed'),range,make('span','sc-audio-duration'))
  center.append(transport,controls)
  const end=make('div','sc-audio-player-end')
  end.append(iconButton('close','Остановить',()=>stop(),'sc-audio-stop'))
  player.replaceChildren(h,center,end)
}
function syncPlayer(){
  syncMini()
  const player=manager?.querySelector('.sc-audio-player');if(!player)return
  if(!playing){player.hidden=true;return}
  player.hidden=false
  if(!player.querySelector('.sc-audio-controls'))makePlayer(player)
  const art=player.querySelector('.sc-audio-now-art')
  if(art.dataset.book!==playing.book.id){art.dataset.book=playing.book.id;art.replaceChildren(cover(playing.book))}
  player.querySelector('.sc-audio-now-title').textContent=playing.track.title
  player.querySelector('.sc-audio-now-subtitle').textContent=playing.track.artist||playing.book.title
  setIcon(player.querySelector('.sc-audio-toggle'),audio.paused?'play':'pause',audio.paused?'Продолжить':'Пауза')
  player.querySelector('[data-player-prev]').disabled=!relativeTrack(-1)
  player.querySelector('[data-player-next]').disabled=!relativeTrack(1)
  const range=player.querySelector('.sc-audio-range');range.max=String(Number.isFinite(audio.duration)?audio.duration:1);range.value=audio.currentTime||0;range.disabled=!Number.isFinite(audio.duration)
  player.querySelector('.sc-audio-elapsed').textContent=time(audio.currentTime)
  player.querySelector('.sc-audio-duration').textContent=time(audio.duration)
  for(const n of manager.querySelectorAll('[data-audio-play]')){
    const current=playing.key===n.dataset.audioPlay&&!audio.paused
    setIcon(n,current?'pause':'play',current?'Пауза':'Воспроизвести')
    n.closest('.sc-audio-track')?.classList.toggle('is-playing',current)
  }
}
for(const ev of ['loadedmetadata','timeupdate','play','pause','durationchange'])audio.addEventListener(ev,syncPlayer)
audio.addEventListener('ended',()=>{const next=relativeTrack(1);if(next)play(playing.book,next);else stop()})
audio.addEventListener('error',()=>say('Файл не удалось воспроизвести. Проверьте поддерживаемый формат.'))
async function play(book,track){
  const key=readingTrackKey(book,track)
  if(!available(book,track))return
  if(playing?.key===key){toggle();return}
  const token=++startToken
  try{
    const file=metadata.has(key)?await audioFile(key):null
    const source=approved.get(key)
    if(token!==startToken)return
    if(!file&&!source){metadata.delete(key);say(UNAVAILABLE);render();return}
    window.dispatchEvent(new CustomEvent('shelfcare:audio-play',{detail:'reading'}))
    audio.pause();if(objectURL)URL.revokeObjectURL(objectURL)
    objectURL=file?URL.createObjectURL(file.blob):null
    playing={key,book,track};audio.src=objectURL||source.url
    await audio.play();say('');syncPlayer()
  }catch(e){say('Не удалось проиграть файл. '+e.message);syncPlayer()}
}
function trackRow(book,t,index){
  const row=make('li','sc-audio-track');row.dataset.readingTrack=t.id
  row.append(make('span','sc-audio-number',String(t.number||index+1).padStart(2,'0')))
  const copy=make('div','sc-audio-track-copy')
  copy.append(make('strong','',t.title),make('small','',t.artist||'Исполнитель не указан'))
  const key=readingTrackKey(book,t),saved=metadata.get(key),published=approved.has(key),ready=!!saved||published
  const availability=make('span','sc-audio-availability',saved?'На устройстве':published?'Доступно в приложении':UNAVAILABLE)
  if(ready){availability.classList.add('is-available');if(saved)availability.title=bytes(saved.bytes)}
  const btn=iconButton('play',ready?'Воспроизвести «'+t.title+'»':UNAVAILABLE,()=>play(book,t),'sc-audio-row-play')
  btn.disabled=!ready
  if(ready)btn.dataset.audioPlay=key
  row.append(copy,availability,btn);return row
}
function select(tag,label,opts){
  const wrap=make('label','sc-audio-field',label),select=make('select','sc-audio-select')
  select.setAttribute('aria-label',label)
  for(const x of opts){const option=make('option','',x.label);option.value=x.id;select.append(option)}
  wrap.append(select);return {wrap,select}
}
function importPanel(catalog) {
  const details=make('details','sc-audio-import-panel'),summary=make('summary','','Добавить свою аудиозапись')
  details.append(summary,make('p','sc-audio-muted','Только файлы, которыми вы вправе пользоваться. Аудиозапись сохраняется исключительно на этом устройстве.'))
  const book=select('book','Книга',catalog.books.map(b=>({id:b.id,label:b.title}))),track=select('track','Композиция',[])
  const file=make('input','sc-audio-file');file.type='file';file.accept='audio/*,.m4a,.mp3,.wav,.ogg,.flac,.aac,.opus';file.hidden=true;file.setAttribute('aria-label','Выбрать собственную аудиозапись')
  const submit=action('Выбрать и сохранить файл',()=>file.click(),'sc-audio-button sc-audio-primary')
  const update=()=>{
    const b=catalog.books.find(x=>x.id===book.select.value)
    track.select.replaceChildren(...(b?.tracks||[]).map(t=>{const o=make('option','',t.title+' — '+t.artist);o.value=t.id;return o}))
  }
  if(activeBook&&catalog.books.some(b=>b.id===activeBook))book.select.value=activeBook
  book.select.onchange=update;update()
  file.onchange=async()=>{
    const f=file.files?.[0],b=catalog.books.find(x=>x.id===book.select.value),t=b?.tracks.find(x=>x.id===track.select.value)
    if(!f||!t)return
    submit.disabled=true;say('Сохраняем аудиозапись…')
    try{
      await storeAudio(readingTrackKey(b,t),f)
      activeBook=b.id
      say('Аудиозапись добавлена и доступна без интернета.')
      render()
    }catch(e){say(e.message||'Не удалось сохранить файл');submit.disabled=false}
  }
  details.append(book.wrap,track.wrap,file,submit)
  return details
}
async function render(){
  const token=++renderToken,d=getManager(),body=d.querySelector('.sc-audio-body'),head=d.querySelector('.sc-audio-heading')
  body.replaceChildren(make('p','sc-audio-muted','Загрузка…'))
  try{
    const [catalog,records]=await Promise.all([loadReadingCatalog(),audioRecords()])
    if(token!==renderToken||!d.open)return
    metadata=records
    head.replaceChildren()
    d.querySelector('[data-audio-back]').hidden=view==='catalog'
    if(view==='storage'){
      head.append(make('small','sc-audio-kicker','ХРАНИЛИЩЕ УСТРОЙСТВА'),make('h2','','Аудиофайлы'))
      const total=[...records.values()].reduce((s,r)=>s+(r.bytes||0),0),unknown=[...records.values()].filter(r=>r.bytes==null).length
      const list=make('ul','sc-audio-storage-list')
      const labels=new Map(catalog.books.flatMap(b=>b.tracks.map(t=>[readingTrackKey(b,t),{book:b.title,track:t.title,artist:t.artist}])))
      for(const r of records.values()){
        const item=make('li',''),c=make('div',''),l=labels.get(r.id)
        c.append(make('strong','',l?l.track:r.name),make('small','',l?l.artist+' · '+l.book:'Ранее добавленный личный файл'),make('small','',bytes(r.bytes)))
        item.append(c,action('Удалить',async()=>{
          try{if(playing?.key===r.id)stop();await removeAudio(r.id);say('Файл удалён.');render()}catch(e){say('Не удалось удалить файл.')}
        }));list.append(item)
      }
      if(!records.size)list.append(make('li','sc-audio-muted','На устройстве пока нет сохранённых аудиозаписей.'))
      body.replaceChildren(make('p','sc-audio-muted',records.size+' файлов · '+bytes(total)+(unknown?' · ранее сохранённых без размера: '+unknown:'')),importPanel(catalog),list,
        action('Очистить аудиофайлы',async()=>{
          if(!window.confirm('Удалить только ранее добавленные аудиофайлы на этом устройстве? Подборки, книжный кэш и прогресс чтения сохранятся.'))return
          try{stop();await clearAudio();say('Аудиофайлы очищены.');render()}catch(e){say('Удалены не все файлы. Повторите попытку.')}
        }))
      d.querySelector('[data-audio-back]').onclick=()=>activeBook?openReadingPlaylist(activeBook):openReadingPlaylist()
    }else if(view==='book'){
      const book=catalog.books.find(b=>b.id===activeBook)
      if(!book){view='catalog';return render()}
      head.append(make('small','sc-audio-kicker','МУЗЫКА К КНИГАМ'),make('h2','',book.title))
      const hero=make('div','sc-audio-hero'),c=make('div','sc-audio-hero-copy')
      c.append(make('div','sc-audio-kicker','АВТОРСКАЯ ПОДБОРКА'),make('h3','',book.title),make('strong','',book.author),make('p','sc-audio-mood',book.mood),make('p','sc-audio-album-count',book.tracks.length+' композиций'))
      hero.append(cover(book),c)
      const bar=make('div','sc-audio-album-actions'),tracks=playable(book)
      const playAll=iconButton('play',tracks.length?'Воспроизвести подборку':UNAVAILABLE,()=>play(book,tracks[0]),'sc-audio-album-play')
      playAll.disabled=!tracks.length
      bar.append(playAll,make('div','sc-audio-album-state',tracks.length?tracks.length+' доступно':UNAVAILABLE),storageControl())
      const list=make('ol','sc-audio-tracks')
      book.tracks.forEach((t,i)=>list.append(trackRow(book,t,i)))
      body.replaceChildren(hero,bar,list)
      d.querySelector('[data-audio-back]').onclick=()=>openReadingPlaylist()
    }else{
      head.append(make('small','sc-audio-kicker','SHELFCARE · МУЗЫКАЛЬНАЯ КОЛЛЕКЦИЯ'),make('h2','','Музыка к книгам'))
      const grid=catalogGrid(catalog),bar=make('div','sc-audio-catalog-actions')
      bar.append(make('p','sc-audio-muted',catalog.books.length+' подборки · '+catalog.books.reduce((a,b)=>a+b.tracks.length,0)+' композиций'),storageControl())
      body.replaceChildren(bar,catalogSearch(catalog,grid),grid)
    }
    say(playingNotice);syncPlayer()
  }catch(e){body.replaceChildren(make('p','sc-audio-muted',e.message||'Подборки недоступны'),action('Повторить',render))}
}
export function openReadingPlaylist(bookID=null){
  const d=getManager();view=bookID!==null?'book':'catalog';activeBook=bookID===null?null:String(bookID);playingNotice=''
  if(!d.open)d.showModal();d.querySelector('.sc-audio-body').scrollTop=0;d.scrollTop=0;render();syncMini()
}
export function openAudioStorage(){const d=getManager();view='storage';playingNotice='';if(!d.open)d.showModal();render();syncMini()}
window.addEventListener('shelfcare:audio-storage-changed',async()=>{
  metadata=await audioRecords()
  if(playing&&!metadata.has(playing.key)&&!approved.has(playing.key))stop()
  if(manager?.open)render()
})
function syncUI(){
  const header=document.querySelector('body > header .actions')
  if(header&&!header.querySelector('[data-reading-audio-entry]')){
    const b=iconButton('headphones','Аудио · Музыка к книгам',()=>openReadingPlaylist(),'icon sc-audio-entry');b.dataset.readingAudioEntry='1';header.append(b)
  }
  const existing=document.querySelector('#sc-offline-cache .sc-cache-panel')
  if(existing&&!existing.querySelector('[data-sc-audio-storage]')){
    const b=action('Аудиофайлы на устройстве',openAudioStorage);b.dataset.scAudioStorage='1';existing.append(b)
  }
}
function start(){new MutationObserver(syncUI).observe(document.body,{subtree:true,childList:true});syncUI()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
