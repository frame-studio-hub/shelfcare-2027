import { icon, button, esc } from './ui.js'
import { renderReadingShelf, openAudioStorage } from './reading-audio.js'
import {audioRecords,audioFile,storeAudio,removeAudio} from './reading-audio-store.js'

export function audioShelf(page, { head, toast, act, cover }) {
  let books = [],
    lists = [],
    album,
    track = null,
    url,
    files = new Map(),
    sleep
  const player = new Audio()
  player.preload = 'none'
  player.playsInline = true
  let playToken = 0
  function stopLegacy() {
    playToken++; player.pause(); player.removeAttribute('src'); player.load()
    if (url) URL.revokeObjectURL(url)
    url = null; track = null
    if ($('.deck')) $('.deck').hidden = true
  }
  window.addEventListener('shelfcare:audio-play',e=>{if(e.detail!=='legacy')stopLegacy()})
  async function refreshFiles() {
    const records=await audioRecords()
    files=new Map([...records].filter(([id])=>!id.startsWith('reading:')))
    if(track && !files.has(track.list.tracks[track.i].id))stopLegacy()
  }
  window.addEventListener('shelfcare:audio-storage-changed',()=>refreshFiles().then(()=>{if(!page.hidden&&page.childElementCount)render()}).catch(()=>{}))
  const $ = (q) => page.querySelector(q)
  const time = (t) =>
    isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00'
  const countTracks = n => n + ' ' + (n % 100 >= 11 && n % 100 <= 14 ? 'треков' : n % 10 === 1 ? 'трек' : [2,3,4].includes(n % 10) ? 'трека' : 'треков')
  function render() {
    const b = album && books[album.id]
    page.innerHTML =
      head('Аудио', album ? button('local', 'plus', 'Добавить аудиофайлы') : '') +
      `
    <input type="file" id="local" multiple accept="audio/*" hidden>
    <div class="deck" hidden role="region" aria-label="Аудиоплеер">
      <small class="deck-label">Сейчас в плеере</small><b></b><small></small>
      <input type="range" min="0" max="1" value="0" step=".1" aria-label="Позиция в аудиозаписи">
      <div class="timing"><span>0:00</span><span>0:00</span></div>
      <div class="transport">${button('slow', 'timer', 'Выключить через 15 минут')}${button('prev', 'skip-back', 'Предыдущий трек')}${button('pause', 'play', 'Воспроизвести')}${button('next', 'skip-forward', 'Следующий трек')}<button data-act="speed" aria-label="Скорость воспроизведения: 1×" title="Изменить скорость">1×</button></div>
    </div>
    ${
      b
        ? `<button data-act="albums" class="back">${icon('chevron-left', 18)} Все плейлисты</button>
    <button class="recordbook" data-act="info:${b.id}" aria-label="О книге: ${esc(b.title)}">${cover(b)}<span><span class="tag">Плейлист · ${countTracks(album.tracks.length)}</span><h2>${esc(b.title)}</h2><small>${esc(b.author)}</small></span>${icon('chevron-right',16)}</button>
    <button class="primary audio-import" data-act="local">${icon('plus', 18)} Выбрать аудиофайлы</button>
    <p class="hint">Добавьте свои файлы по названиям или в порядке списка. Они сохраняются на этом устройстве и доступны офлайн.</p>
    <div class="tracks" aria-label="Треки плейлиста">${album.tracks.map((t, i) => `<div class="sc-legacy-track"><button class="row" data-track="${i}" data-ready="${files.has(t.id)}" aria-label="${files.has(t.id) ? 'Воспроизвести' : 'Выбрать файл для'}: ${esc(t.title)}"><small class="track-no">${String(i + 1).padStart(2, '0')}</small><span class="track-label">${esc(t.title)}<small>${esc(files.get(t.id)?.name || 'Нужен файл с устройства')}</small></span><span class="track-action" aria-hidden="true">${icon(files.has(t.id) ? 'circle-play' : 'plus')}</span></button>${files.has(t.id)?'<button class="sc-audio-button" data-remove-track="'+i+'">Удалить файл</button>':''}</div>`).join('')}</div>`
        : `<div class="recordings"><div class="tag">LibriVox · English</div><h2>Слушать по главам</h2><p>3 книги · английский язык</p>${[6, 10, 18].map((id) => `<button data-act="listen:${id}" aria-label="Слушать аудиокнигу: ${esc(books[id].title)}"><span>${esc(books[id].title)}</span>${icon('arrow-up-right', 16)}</button>`).join('')}</div>
    <section class="sc-reading-shelf"></section>
    <div class="rowtitle"><h2>Мои аудиофайлы</h2><small>${lists.length} прежних подборок</small></div>
    <p class="album-subtitle">Прежние подборки и личные файлы сохраняются отдельно.</p><button class="sc-audio-button" data-act="audio-storage">Управлять аудиофайлами</button>
    <div class="albums">${lists.map((l) => `<button class="row" data-album="${l.id}">${cover(books[l.id])}<span>${esc(books[l.id].title)}<small>${countTracks(l.tracks.length)}<span class="album-meta">${esc(books[l.id].author)}</span></small></span>${icon('chevron-right')}</button>`).join('')}</div>`
    }
    `
    $('.deck input').oninput = (e) => {
      if (isFinite(player.duration)) player.currentTime = +e.target.value
    }
    const reading=page.querySelector('.sc-reading-shelf'); if(reading)renderReadingShelf(reading)
    $('#local').onchange = async (e) => {
      const chosen = [...e.target.files]
      if (!chosen.length) return
      if (!album) {
        album = lists[0]
        if (!album) return
      }
      const start = +e.target.dataset.start || 0
      const available = album.tracks.slice(start)
      for (const f of chosen) {
        const index = available.findIndex(
          (t) =>
            t.asset === f.name || f.name.replace(/\.[^.]*$/, '').toLowerCase() === t.title.toLowerCase(),
        )
        const t = available.splice(index < 0 ? 0 : index, 1)[0]
        if (t) try { files.set(t.id, await storeAudio(t.id,f)) } catch(error) { toast(error.message||'Не удалось сохранить файл') }
      }
      render()
      if (chosen.length > 1)
        toast('Добавлено файлов: ' + Math.min(chosen.length, album.tracks.length - start))
    }
    update()
  }
  function update() {
    if (!track || !$('.deck')) return
    $('.deck').hidden = false
    $('.deck b').textContent = track.filename
    $('.deck > small:not(.deck-label)').textContent = books[track.list.id].title
    const pause = $('[data-act=pause]')
    pause.innerHTML = icon(player.paused ? 'play' : 'pause')
    pause.ariaLabel = player.paused ? 'Продолжить' : 'Пауза'
    const speed = $('[data-act=speed]')
    speed.textContent = player.playbackRate + '×'
    speed.ariaLabel = 'Скорость воспроизведения: ' + speed.textContent
    $('[data-act=slow]').ariaPressed = String(!!sleep)
    progress()
  }
  function progress() {
    const range = $('.deck input')
    if (!range) return
    range.max = player.duration || 1
    range.value = player.currentTime
    $('.timing span').textContent = time(player.currentTime)
    $('.timing span:last-child').textContent = time(player.duration)
  }
  async function play(list, i) {
    const t = list.tracks[i], token=++playToken
    if(!t)return
    const f=await audioFile(t.id)
    if(token!==playToken)return
    if(!f){toast('Выберите аудиофайл');return}
    window.dispatchEvent(new CustomEvent('shelfcare:audio-play',{detail:'legacy'}))
    player.pause()
    if(url)URL.revokeObjectURL(url)
    url=URL.createObjectURL(f.blob)
    track={list,i,filename:f.name}
    player.src=url
    player.play().catch(()=>toast('Не удалось проиграть этот файл'))
    update()
  }
  function skip(dir) {
    if (!track) return
    for (let i = track.i + dir; i >= 0 && i < track.list.tracks.length; i += dir) {
      if (files.has(track.list.tracks[i].id)) return play(track.list, i)
    }
    player.currentTime = 0
    player.pause()
  }
  player.ontimeupdate = progress
  player.onloadedmetadata = update
  player.onplay = update
  player.onpause = update
  player.onended = () => skip(1)
  page.onclick = (e) => {
    const t = e.target.closest('button')
    if (!t) return
    const { album: id, track: index, act: a } = t.dataset
    if(t.dataset.removeTrack!=null&&album){
      const item=album.tracks[+t.dataset.removeTrack]
      if(track?.list===album&&track.i===+t.dataset.removeTrack)stopLegacy()
      removeAudio(item.id).then(()=>refreshFiles()).then(render).catch(()=>toast('Не удалось удалить файл'))
      return
    }
    if(a==='audio-storage')return openAudioStorage()
    if (id) return open(id)
    if (index != null && files.has(album.tracks[index].id)) return play(album, +index)
    if (index != null || a === 'local') {
      if (!album) {
        toast('Выберите плейлист для своих файлов')
        return
      }
      $('#local').dataset.start = index || 0
      $('#local').click()
    }
    if (a === 'albums') {
      album = null
      render()
      page.scrollTop = 0
    }
    if (a === 'pause') {
      if (player.paused) player.play().catch(() => toast('Не удалось открыть файл'))
      else player.pause()
    }
    if (a === 'prev' || a === 'next') skip(a === 'prev' ? -1 : 1)
    if (a === 'speed') {
      const rates = [1, 1.25, 1.5, 2, 0.75]
      player.playbackRate = rates[(rates.indexOf(player.playbackRate) + 1) % rates.length]
      update()
    }
    if (a === 'slow') {
      if (sleep) {
        clearTimeout(sleep)
        sleep = null
        toast('Таймер выключен')
      } else {
        sleep = setTimeout(() => {
          player.pause()
          sleep = null
          update()
        }, 900000)
        toast('Пауза через 15 минут')
      }
      update()
    }
  }
  function open(id) {
    if (id) album = lists.find((b) => b.id === id)
    render()
    refreshFiles().then(()=>{if(!page.hidden)render()}).catch(()=>{})
    page.scrollTop = 0
  }
  return {
    open,
    init: (data, catalog) => {
      lists = data
      books = catalog
    },
  }
}
