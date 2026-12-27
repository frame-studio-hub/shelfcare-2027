import { icon, button, esc } from './ui.js'

export function audioShelf(page, { head, toast, act, cover }) {
  let books = [],
    lists = [],
    album,
    track = null,
    url,
    files = new Map(),
    sleep
  const player = new Audio()
  const $ = (q) => page.querySelector(q)
  const time = (t) =>
    isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00'
  function render() {
    const b = album && books[album.id]
    page.innerHTML =
      head('Аудио', album ? button('local', 'plus', 'Добавить аудиофайлы') : '') +
      `
    <input type="file" id="local" multiple accept="audio/*" hidden>
    <div class="deck" hidden>
      <b></b><small></small>
      <input type="range" min="0" value="0" step=".1" aria-label="Перемотка">
      <div class="timing"><span>0:00</span><span>0:00</span></div>
      <div class="transport">${button('slow', 'timer', 'Выключить через 15 минут')}${button('prev', 'skip-back', 'Предыдущий трек')}${button('pause', 'play', 'Воспроизвести')}${button('next', 'skip-forward', 'Следующий трек')}<button data-act="speed">1×</button></div>
    </div>
    ${
      b
        ? `<button data-act="albums" class="back">${icon('chevron-left', 18)} Все плейлисты</button>
    <button class="recordbook" data-act="info:${b.id}">${cover(b)}<span><h2>${esc(b.title)}</h2><small>${esc(b.author)}</small></span></button>
    <button class="primary" data-act="local">${icon('plus', 18)} Добавить с устройства</button>
    <p class="hint">Выберите свои аудиофайлы по названиям или в порядке треков. Они останутся на устройстве до закрытия приложения.</p>
    <div class="group">${album.tracks.map((t, i) => `<button class="row" data-track="${i}"><small>${String(i + 1).padStart(2, '0')}</small><span>${esc(t.title)}<small>${esc(files.get(t.id)?.name || 'Выбрать файл')}</small></span>${icon(files.has(t.id) ? 'circle-play' : 'plus')}</button>`).join('')}</div>`
        : `<div class="recordings"><div class="tag">Аудиокниги · English</div><h2>Слушать по главам</h2><p>Записи LibriVox в читалке</p>${[6, 10, 18].map((id) => `<button data-act="listen:${id}">${esc(books[id].title)} ${icon('arrow-up-right', 16)}</button>`).join('')}</div>
    <div class="rowtitle"><h2>Плейлисты</h2><small>${lists.length} подборок</small></div>
    <div class="albums">${lists.map((l) => `<button class="row" data-album="${l.id}">${cover(books[l.id])}<span>${esc(books[l.id].title)}<small>${l.tracks.length} треков</small></span>${icon('chevron-right')}</button>`).join('')}</div>`
    }
    `
    $('.deck input').oninput = (e) => {
      if (isFinite(player.duration)) player.currentTime = +e.target.value
    }
    $('#local').onchange = (e) => {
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
        if (t) files.set(t.id, f)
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
    $('.deck small').textContent = books[track.list.id].title
    const pause = $('[data-act=pause]')
    pause.innerHTML = icon(player.paused ? 'play' : 'pause')
    pause.ariaLabel = player.paused ? 'Продолжить' : 'Пауза'
    $('[data-act=speed]').textContent = player.playbackRate + '×'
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
  function play(list, i) {
    const t = list.tracks[i],
      f = t && files.get(t.id)
    if (!f) return
    if (url) URL.revokeObjectURL(url)
    url = URL.createObjectURL(f)
    track = { list, i, filename: f.name }
    player.src = url
    player.play().catch(() => toast('Не удалось проиграть этот файл'))
    update()
  }
  function skip(dir) {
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
