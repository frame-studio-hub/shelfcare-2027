import {readingTrackKey,storeAudio,audioFile,audioRecords,removeAudio,clearAudio} from './reading-audio-store.js'
const svg='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 1-2Zm18 0h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-1-2Z"/></svg>'
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
const action=(label,fn,cls='sc-audio-button')=>{const b=make('button',cls,label);b.type='button';b.onclick=fn;return b}
const cover=book=>{const img=make('img','sc-audio-cover');img.alt='';img.loading='lazy';img.src=/^covers\/\d+\.webp$/.test(book.cover)?'./'+book.cover:'./covers/'+Number(book.id)+'.webp';return img}
let catalogPromise, manager, view='catalog', activeBook, renderToken=0, playing, objectURL, startToken=0, mini
const audio=new Audio();audio.preload='none';audio.playsInline=true
const bytes=n=>n==null?'размер неизвестен':n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' МБ':Math.max(1,Math.round(n/1000))+' КБ'
const time=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00'
export function loadReadingCatalog(){
  return catalogPromise||(catalogPromise=fetch('./audio/reading-playlists.json').then(r=>{if(!r.ok)throw Error('Подборки недоступны');return r.json()}).then(d=>{
    if(!Array.isArray(d.books))throw Error('Каталог повреждён')
    const books=d.books.map(b=>({id:String(b.id),title:String(b.title),author:String(b.author),mood:b.mood||'',cover:b.cover,tracks:Array.isArray(b.tracks)?b.tracks:[]}))
    return {books}
  }).catch(e=>{catalogPromise=null;throw e}))
}
const provider=(track,name)=>{
  const query=encodeURIComponent([track.title,track.artist].filter(Boolean).join(' '))
  const a=make('a','sc-audio-link',name+' ↗')
  a.href=name==='Spotify'?'https://open.spotify.com/search/'+query:'https://music.apple.com/ru/search?term='+query
  a.target='_blank';a.rel='noopener noreferrer'
  a.setAttribute('aria-label','Найти «'+track.title+'» в '+name+' (внешний сервис)')
  return a
}
function card(book){
  const b=action('',()=>openReadingPlaylist(book.id),'sc-audio-book')
  b.dataset.readingAlbum=book.id
  const copy=make('span','sc-audio-book-copy')
  copy.append(make('strong','',book.title),make('small','',book.author+' · '+book.tracks.length+' треков'))
  b.append(cover(book),copy,make('span','sc-audio-arrow','›'))
  return b
}
export async function renderReadingShelf(root) {
  if(!root)return
  const token=Symbol();root._readingToken=token
  root.replaceChildren(make('p','sc-audio-muted','Открываем подборки…'))
  try{
    const data=await loadReadingCatalog()
    if(root._readingToken!==token||!root.isConnected)return
    const header=make('div','sc-audio-shelf-head')
    header.append(make('h2','','Музыка к книгам'),make('small','',data.books.length+' подборки · '+data.books.reduce((a,b)=>a+b.tracks.length,0)+' позиций'))
    const note=make('p','sc-audio-muted','Выберите книгу. Слушать можно во внешних музыкальных сервисах или из личных аудиофайлов.')
    const grid=make('div','sc-audio-books')
    for(const book of data.books)grid.append(card(book))
    root.replaceChildren(header,note,grid,action('Аудиофайлы на устройстве',openAudioStorage))
  }catch(e){if(root._readingToken===token)root.replaceChildren(make('p','sc-audio-muted',e.message),action('Повторить',()=>renderReadingShelf(root)))}
}
function getManager(){
  if(manager)return manager
  manager=make('dialog','sc-reading-audio');manager.id='sc-reading-audio';manager.setAttribute('aria-label','Музыка к книгам')
  const panel=make('section','sc-audio-panel'),head=make('header','sc-audio-header')
  head.append(make('div','sc-audio-heading'),action('×',()=>manager.close(),'sc-audio-close'))
  head.lastChild.setAttribute('aria-label','Закрыть')
  panel.append(head,make('div','sc-audio-player'),make('div','sc-audio-body'),make('p','sc-audio-status',''))
  panel.querySelector('.sc-audio-status').setAttribute('role','status')
  panel.querySelector('.sc-audio-status').setAttribute('aria-live','polite')
  manager.append(panel);document.body.append(manager)
  manager.addEventListener('click',e=>{if(e.target===manager)manager.close()})
  manager.addEventListener('close',()=>syncMini())
  return manager
}
const say=t=>{const n=manager?.querySelector('.sc-audio-status');if(n)n.textContent=t}
function stop(clear=true){
  startToken++;audio.pause();audio.removeAttribute('src');audio.load()
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=null;if(clear)playing=null
  syncPlayer()
}
window.addEventListener('shelfcare:audio-play',e=>{if(e.detail!=='reading')stop()})
function syncMini(){
  if(!playing){mini?.remove();mini=null;return}
  if(!mini){
    mini=make('div','sc-audio-mini')
    mini.append(make('button','sc-audio-mini-title'),action('Ⅱ',()=>audio.paused?audio.play().catch(()=>say('Не удалось воспроизвести')):audio.pause()))
    mini.firstChild.type='button';mini.firstChild.onclick=()=>openReadingPlaylist(playing.book.id)
    document.body.append(mini)
  }
  mini.firstChild.textContent='♫ '+playing.track.title
  mini.lastChild.textContent=audio.paused?'▶':'Ⅱ'
  mini.lastChild.setAttribute('aria-label',audio.paused?'Продолжить':'Пауза')
  mini.hidden=!!manager?.open
}
function syncPlayer(){
  syncMini()
  const player=manager?.querySelector('.sc-audio-player');if(!player)return
  if(!playing){player.hidden=true;player.replaceChildren();return}
  player.hidden=false
  if(!player.querySelector('.sc-audio-controls')){
    const h=make('div','sc-audio-now'),copy=make('div','')
    copy.append(make('strong','sc-audio-now-title'),make('small','sc-audio-now-subtitle'))
    h.append(copy,action('Ⅱ',()=>audio.paused?audio.play().catch(()=>say('Не удалось воспроизвести')):audio.pause(),'sc-audio-toggle'),action('■',()=>stop(),'sc-audio-stop'))
    h.querySelector('.sc-audio-toggle').setAttribute('aria-label','Пауза')
    h.querySelector('.sc-audio-stop').setAttribute('aria-label','Остановить')
    const controls=make('div','sc-audio-controls'),range=make('input','sc-audio-range')
    range.type='range';range.min='0';range.step='.1';range.value='0';range.setAttribute('aria-label','Позиция записи')
    range.oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=+range.value}
    controls.append(make('span','sc-audio-elapsed'),range,make('span','sc-audio-duration'))
    player.replaceChildren(h,controls)
  }
  player.querySelector('.sc-audio-now-title').textContent=playing.track.title
  player.querySelector('.sc-audio-now-subtitle').textContent=playing.track.artist||playing.book.title
  const toggle=player.querySelector('.sc-audio-toggle');toggle.textContent=audio.paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',audio.paused?'Продолжить':'Пауза')
  const range=player.querySelector('.sc-audio-range');range.max=String(Number.isFinite(audio.duration)?audio.duration:1);range.value=audio.currentTime||0
  player.querySelector('.sc-audio-elapsed').textContent=time(audio.currentTime)
  player.querySelector('.sc-audio-duration').textContent=time(audio.duration)
  for(const n of manager.querySelectorAll('[data-audio-play]'))n.textContent=playing.key===n.dataset.audioPlay&&!audio.paused?'Пауза':'Воспроизвести'
}
for(const ev of ['loadedmetadata','timeupdate','play','pause'])audio.addEventListener(ev,syncPlayer)
audio.addEventListener('ended',()=>stop())
audio.addEventListener('error',()=>say('Файл не удалось воспроизвести. Проверьте поддерживаемый формат.'))
async function play(book,track){
  const key=readingTrackKey(book,track)
  if(playing?.key===key){audio.paused?audio.play().catch(()=>say('Не удалось воспроизвести')):audio.pause();return}
  const token=++startToken
  try{
    const file=await audioFile(key)
    if(token!==startToken)return
    if(!file){say('Сначала выберите свой аудиофайл');return}
    window.dispatchEvent(new CustomEvent('shelfcare:audio-play',{detail:'reading'}))
    audio.pause();if(objectURL)URL.revokeObjectURL(objectURL)
    objectURL=URL.createObjectURL(file.blob);playing={key,book,track};audio.src=objectURL
    await audio.play();say('');syncPlayer()
  }catch(e){say('Не удалось проиграть файл. '+e.message);syncPlayer()}
}
function localSelect(book,track){
  const id=readingTrackKey(book,track)
  const input=make('input','sc-audio-file');input.type='file';input.accept='audio/*,.m4a,.mp3,.wav,.ogg,.flac,.aac,.opus';input.hidden=true
  input.setAttribute('aria-label','Выбрать свой файл для '+track.title)
  input.onchange=async()=>{
    const f=input.files?.[0];if(!f)return
    say('Сохраняем аудиофайл…')
    try{await storeAudio(id,f);say('Аудиофайл сохранён на этом устройстве. Теперь можно слушать без интернета.')}
    catch(e){say(e.message||'Не удалось сохранить файл')}
    render()
  }
  const b=action('Выбрать свой файл',()=>input.click())
  return [b,input]
}
function trackRow(book,t,index,records){
  const row=make('li','sc-audio-track');row.dataset.readingTrack=t.id
  row.append(make('span','sc-audio-number',String(t.number||index+1).padStart(2,'0')))
  const copy=make('div','sc-audio-track-copy')
  copy.append(make('strong','',t.title),make('small','',t.artist||'Исполнитель не указан'))
  if(t.category)copy.append(make('small','sc-audio-category',({recognizable:'Известная композиция',atmospheric:'Атмосферная подборка'})[t.category]||t.category))
  const links=make('div','sc-audio-track-actions');links.append(provider(t,'Spotify'),provider(t,'Apple Music'))
  const key=readingTrackKey(book,t),saved=records.get(key)
  if(saved){
    const p=action('Воспроизвести',()=>play(book,t));p.dataset.audioPlay=key
    links.append(p,action('Удалить файл',async()=>{if(playing?.key===key)stop();await removeAudio(key);say('Аудиофайл удалён.');render()},'sc-audio-button sc-audio-delete'))
    copy.append(make('small','sc-audio-saved','На устройстве · '+bytes(saved.bytes)))
  }else links.append(...localSelect(book,t))
  copy.append(links);row.append(copy);return row
}
async function render(){
  const token=++renderToken, d=getManager(),body=d.querySelector('.sc-audio-body'),head=d.querySelector('.sc-audio-heading')
  body.replaceChildren(make('p','sc-audio-muted','Загрузка…'))
  try{
    const [catalog,records]=await Promise.all([loadReadingCatalog(),audioRecords()])
    if(token!==renderToken||!d.open)return
    head.replaceChildren()
    if(view==='storage'){
      head.append(make('small','','Только на этом устройстве'),make('h2','','Мои аудиофайлы'))
      const total=[...records.values()].reduce((s,r)=>s+(r.bytes||0),0),unknown=[...records.values()].filter(r=>r.bytes==null).length
      const list=make('ul','sc-audio-storage-list')
      for(const r of records.values()){
        const item=make('li',''),c=make('div','')
        c.append(make('strong','',r.name),make('small','',bytes(r.bytes)));item.append(c,action('Удалить',async()=>{if(playing?.key===r.id)stop();await removeAudio(r.id);render()}));list.append(item)
      }
      body.replaceChildren(make('p','sc-audio-muted',records.size+' файлов · '+(total?bytes(total):'0 КБ')+(unknown?' · ранее сохранённых без размера: '+unknown:'')),list,
        action('Очистить все аудиофайлы',async()=>{if(!window.confirm('Удалить только выбранные ранее аудиофайлы на этом устройстве? Книжный кэш, прогресс и плейлисты сохранятся.'))return;stop();await clearAudio();say('Аудиофайлы очищены.');render()}),action('К подборкам',()=>openReadingPlaylist()))
    }else if(view==='book'){
      const book=catalog.books.find(b=>b.id===activeBook)
      if(!book){view='catalog';return render()}
      head.append(make('small','','Музыка к книгам'),make('h2','',book.title))
      const back=action('‹ Все подборки',()=>openReadingPlaylist()),hero=make('div','sc-audio-hero'),c=make('div','')
      c.append(make('strong','',book.author),make('p','',book.tracks.length+' треков'),make('p','sc-audio-muted',book.mood))
      hero.append(cover(book),c)
      const note=make('p','sc-audio-muted','Spotify и Apple Music открывают поиск во внешних сервисах; условия подписки и доступность зависят от сервиса. Здесь можно включать только свои сохранённые аудиофайлы.')
      const list=make('ol','sc-audio-tracks')
      book.tracks.forEach((t,i)=>list.append(trackRow(book,t,i,records)))
      body.replaceChildren(back,hero,note,action('Аудиофайлы на устройстве',openAudioStorage),list)
    }else{
      head.append(make('small','','Shelfcare · Музыкальная коллекция'),make('h2','','Музыка к книгам'))
      const grid=make('div','sc-audio-books')
      for(const book of catalog.books)grid.append(card(book))
      const search=make('input','sc-audio-search');search.type='search';search.placeholder='Найти книгу или автора';search.setAttribute('aria-label','Найти плейлист')
      search.oninput=()=>{const q=search.value.toLowerCase().trim();grid.replaceChildren(...catalog.books.filter(b=>(b.title+' '+b.author).toLowerCase().includes(q)).map(card))}
      body.replaceChildren(make('p','sc-audio-muted',catalog.books.length+' подборки · '+catalog.books.reduce((a,b)=>a+b.tracks.length,0)+' позиций'),search,action('Мои аудиофайлы',openAudioStorage),grid)
    }
    syncPlayer()
  }catch(e){body.replaceChildren(make('p','sc-audio-muted',e.message||'Подборки недоступны'),action('Повторить',render))}
}
export function openReadingPlaylist(bookID=null){
  const d=getManager();view=bookID!==null?'book':'catalog';activeBook=bookID===null?null:String(bookID)
  if(!d.open)d.showModal();d.querySelector('.sc-audio-body').scrollTop=0;d.scrollTop=0;render();syncMini()
}
export function openAudioStorage(){const d=getManager();view='storage';if(!d.open)d.showModal();render();syncMini()}
window.addEventListener('shelfcare:audio-storage-changed',async()=>{
  if(playing&&!(await audioRecords()).has(playing.key))stop()
  if(manager?.open)render()
})
function syncUI(){
  const header=document.querySelector('body > header .actions')
  if(header&&!header.querySelector('[data-reading-audio-entry]')){
    const b=action('',()=>openReadingPlaylist(),'icon sc-audio-entry');b.innerHTML=svg;b.dataset.readingAudioEntry='1';b.title=b.ariaLabel='Аудио · Музыка к книгам';header.append(b)
  }
  const existing=document.querySelector('#sc-offline-cache .sc-cache-panel')
  if(existing&&!existing.querySelector('[data-sc-audio-storage]')){
    const b=action('Аудиофайлы на устройстве',openAudioStorage);b.dataset.scAudioStorage='1';existing.append(b)
  }
}
function start(){new MutationObserver(syncUI).observe(document.body,{subtree:true,childList:true});syncUI()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
