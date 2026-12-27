const shell = document.querySelector('#app-shell')
if (shell && new URLSearchParams(location.search).get('app') === '1') {
  const booksRoot = shell.querySelector('.app-audio-books')
  const detailRoot = shell.querySelector('.app-audio-detail')
  const pageLink = shell.querySelector('[data-app-page-link="audio"]')
  const audio = new Audio()
  audio.preload = 'metadata'
  audio.playsInline = true

  let catalog = null
  let catalogPromise = null
  let activeBookID = null
  let activeTrackIndex = -1
  let activeTrack = null
  let isSeeking = false
  let objectUrl = ''
  let requestNumber = 0

  // Audio chosen by the reader stays in this browser's storage.
  const openLibrary = () => new Promise((resolve, reject) => {
    const request = indexedDB.open('shelfcare-audio', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('tracks')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  const libraryTrack = async (id, file) => {
    const db = await openLibrary()
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('tracks', file ? 'readwrite' : 'readonly')
      const store = transaction.objectStore('tracks')
      const request = file ? store.put(file, id) : store.get(id)
      transaction.oncomplete = () => { db.close(); resolve(file || request.result) }
      transaction.onerror = () => { db.close(); reject(transaction.error) }
      transaction.onabort = () => { db.close(); reject(transaction.error) }
    })
  }

  const showTrackOptions = (track, bookID, index) => {
    detailRoot.querySelector('.app-track-options')?.remove()
    const panel = make('section', 'app-track-options')
    panel.append(make('strong', '', track.title), make('p', '', 'Выбери аудиофайл на устройстве или найди трек в музыкальном сервисе.'))
    const label = make('label', 'app-primary', 'Выбрать аудиофайл')
    const input = make('input', 'app-track-file')
    input.type = 'file'
    input.accept = 'audio/*,.m4a,.mp3,.wav,.ogg,.flac'
    input.addEventListener('change', async () => {
      const file = input.files?.[0]
      if (!file) return
      try { await libraryTrack(track.id, file) } catch { /* Playback still works for this session. */ }
      startAudio(track, bookID, index, file)
    })
    label.append(input)
    panel.append(label)
    for (const [name, href] of [
      ['Найти в Apple Music ↗', `https://music.apple.com/ru/search?term=${encodeURIComponent(track.title)}`],
      ['Найти в Spotify ↗', `https://open.spotify.com/search/${encodeURIComponent(track.title)}`]
    ]) {
      const link = make('a', 'app-track-service', name)
      link.href = href
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      panel.append(link)
    }
    detailRoot.querySelector('.app-audio-detail-heading')?.after(panel)
    panel.scrollIntoView({ block: 'nearest', behavior: 'auto' })
  }

  const make = (tag, className, text) => {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  const formatTime = seconds => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
    const value = Math.floor(seconds)
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`
  }

  const selectedBook = () => catalog?.books.find(book => book.id === activeBookID) || null

  const updateQuery = id => {
    const url = new URL(location.href)
    url.searchParams.set('app', '1')
    if (id) url.searchParams.set('playlist', id)
    else url.searchParams.delete('playlist')
    history.replaceState(null, '', url)
  }

  const setTrackState = () => {
    detailRoot.querySelectorAll('[data-track-index]').forEach(button => {
      const current = Number(button.dataset.trackIndex) === activeTrackIndex && activeBookID === button.dataset.bookId
      button.classList.toggle('is-playing', current && !audio.paused)
      const icon = button.querySelector('.app-track-play-icon')
      if (icon) icon.textContent = current && !audio.paused ? 'Ⅱ' : '▶'
      button.setAttribute('aria-label', `${current && !audio.paused ? 'Пауза' : 'Включить'}: ${button.dataset.trackTitle}`)
    })

    const player = detailRoot.querySelector('.app-audio-player')
    if (!player) return
    const cover = player.querySelector('.app-player-cover')
    const title = player.querySelector('.app-player-title')
    const status = player.querySelector('.app-player-status')
    const toggle = player.querySelector('[data-player-toggle]')
    const range = player.querySelector('[data-player-range]')
    const elapsed = player.querySelector('[data-player-elapsed]')
    const total = player.querySelector('[data-player-total]')
    const book = selectedBook()
    if (activeTrack && book) {
      player.hidden = false
      cover.src = `./${book.cover}`
      cover.alt = ''
      title.textContent = activeTrack.title
      status.textContent = book.title
      toggle.disabled = false
      toggle.textContent = audio.paused ? '▶' : 'Ⅱ'
      toggle.setAttribute('aria-label', audio.paused ? 'Продолжить' : 'Пауза')
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0
      range.max = String(Math.max(1, duration))
      if (!isSeeking) range.value = String(audio.currentTime || 0)
      elapsed.textContent = formatTime(audio.currentTime)
      total.textContent = formatTime(duration)
    } else {
      player.hidden = true
    }
    setTrackState()
  }

  const renderCatalog = () => {
    booksRoot.replaceChildren()
    const count = catalog.books.reduce((sum, book) => sum + book.tracks.length, 0)
    const meta = make('p', 'app-audio-count', `${catalog.books.length} ПЛЕЙЛЕТОВ · ${count} ТРЕКОВ`)
    booksRoot.append(meta)

    const grid = make('div', 'app-audio-grid')
    for (const book of catalog.books) {
      const button = make('button', 'app-audio-book')
      button.type = 'button'
      button.dataset.bookId = book.id
      button.setAttribute('aria-pressed', String(book.id === activeBookID))
      const cover = make('img', 'app-audio-cover')
      cover.src = `./${book.cover}`
      cover.alt = ''
      cover.loading = 'lazy'
      const copy = make('span', 'app-audio-book-copy')
      copy.append(make('strong', '', book.title), make('small', '', `${book.tracks.length} треков`))
      button.append(cover, copy)
      button.addEventListener('click', () => selectBook(book.id, true))
      grid.append(button)
    }
    booksRoot.append(grid)
  }

  const renderDetail = () => {
    const book = selectedBook()
    if (!book) {
      detailRoot.hidden = true
      detailRoot.replaceChildren()
      return
    }

    detailRoot.hidden = false
    detailRoot.replaceChildren()
    const back = make('button', 'app-audio-back', '‹ Все плейлисты')
    back.type = 'button'
    back.addEventListener('click', () => selectBook(null))
    detailRoot.append(back)
    const heading = make('div', 'app-audio-detail-heading')
    heading.append(make('h2', '', book.title), make('p', '', `${book.author} · ${book.tracks.length} треков`))
    detailRoot.append(heading)

    const list = make('div', 'app-audio-track-list')
    book.tracks.forEach((track, index) => {
      const row = make('button', 'app-audio-track')
      row.type = 'button'
      row.dataset.bookId = book.id
      row.dataset.trackIndex = String(index)
      row.dataset.trackTitle = track.title
      row.append(make('span', 'app-track-play-icon', '▶'))
      const copy = make('span', 'app-track-copy')
      copy.append(make('strong', '', track.title), make('small', '', `${String(index + 1).padStart(2, '0')} · ТРЕК`))
      row.append(copy)
      row.addEventListener('click', () => playTrack(book.id, index))
      list.append(row)
    })
    detailRoot.append(list)

    const player = make('section', 'app-audio-player')
    player.hidden = true
    player.setAttribute('aria-label', 'Аудиоплеер')
    const top = make('div', 'app-player-top')
    const cover = make('img', 'app-player-cover')
    const copy = make('div', 'app-player-copy')
    copy.append(make('strong', 'app-player-title', ''), make('small', 'app-player-status', ''))
    const toggle = make('button', 'app-player-toggle', '▶')
    toggle.type = 'button'
    toggle.dataset.playerToggle = ''
    toggle.setAttribute('aria-label', 'Продолжить')
    toggle.addEventListener('click', () => {
      if (!activeTrack) return
      if (audio.paused) audio.play().catch(() => showError('Не удалось включить трек. Попробуй ещё раз.'))
      else audio.pause()
    })
    top.append(cover, copy, toggle)

    const controls = make('div', 'app-player-controls')
    const previous = make('button', 'app-player-skip', '‹')
    previous.type = 'button'
    previous.setAttribute('aria-label', 'Предыдущий трек')
    previous.addEventListener('click', () => playTrack(activeBookID, Math.max(0, activeTrackIndex - 1)))
    const range = make('input', 'app-player-range')
    range.type = 'range'
    range.min = '0'
    range.max = '1'
    range.value = '0'
    range.dataset.playerRange = ''
    range.setAttribute('aria-label', 'Позиция в треке')
    range.addEventListener('input', () => {
      isSeeking = true
      player.querySelector('[data-player-elapsed]').textContent = formatTime(Number(range.value))
    })
    range.addEventListener('change', () => {
      audio.currentTime = Number(range.value)
      isSeeking = false
      updatePlayerProgress()
    })
    const next = make('button', 'app-player-skip', '›')
    next.type = 'button'
    next.setAttribute('aria-label', 'Следующий трек')
    next.addEventListener('click', () => playTrack(activeBookID, Math.min((selectedBook()?.tracks.length || 1) - 1, activeTrackIndex + 1)))
    controls.append(previous, range, next)

    const times = make('div', 'app-player-times')
    times.append(make('small', '', '0:00'), make('small', '', '0:00'))
    times.children[0].dataset.playerElapsed = ''
    times.children[1].dataset.playerTotal = ''
    player.append(top, controls, times)
    list.before(player)
    updatePlayerProgress()
  }

  const showError = message => {
    const existing = detailRoot.querySelector('.app-audio-error')
    if (existing) existing.remove()
    const error = make('p', 'app-audio-error', message)
    detailRoot.prepend(error)
  }

  const updatePlayerProgress = () => {
    const range = detailRoot.querySelector('[data-player-range]')
    const elapsed = detailRoot.querySelector('[data-player-elapsed]')
    const total = detailRoot.querySelector('[data-player-total]')
    if (!range || !elapsed || !total) return
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0
    range.max = String(Math.max(1, duration))
    if (!isSeeking) range.value = String(audio.currentTime || 0)
    elapsed.textContent = formatTime(audio.currentTime)
    total.textContent = formatTime(duration)
  }

  const startAudio = (track, bookID, index, file) => {
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    objectUrl = URL.createObjectURL(file)
    activeBookID = bookID
    activeTrackIndex = index
    activeTrack = track
    audio.src = objectUrl
    renderDetail()
    audio.play().catch(() => showError('Не удалось воспроизвести этот файл. Попробуй другой формат.'))
  }

  const playTrack = async (bookID, index) => {
    const book = catalog?.books.find(item => item.id === bookID)
    const track = book?.tracks[index]
    if (!book || !track) return
    if (activeTrack?.asset === track.asset && !audio.paused) {
      audio.pause()
      return
    }
    if (activeTrack?.asset === track.asset && audio.src) {
      audio.play().catch(() => showError('Не удалось продолжить воспроизведение.'))
      return
    }
    const request = ++requestNumber
    let file
    try { file = await libraryTrack(track.id) } catch { /* Storage may be disabled. */ }
    if (request !== requestNumber || activeBookID !== book.id) return
    if (file) startAudio(track, book.id, index, file)
    else {
      audio.pause()
      showTrackOptions(track, book.id, index)
    }
  }

  const selectBook = (id, shouldScroll = false) => {
    if (!id) {
      ++requestNumber
      audio.pause()
      activeBookID = null
      activeTrack = null
      activeTrackIndex = -1
      booksRoot.hidden = false
      detailRoot.hidden = true
      detailRoot.replaceChildren()
      updateQuery(null)
      shell.querySelector('.app-main').scrollTop = 0
      return
    }
    const book = catalog?.books.find(item => item.id === String(id))
    if (!book) return
    if (activeBookID !== book.id) {
      audio.pause()
      activeTrack = null
      activeTrackIndex = -1
    }
    activeBookID = book.id
    booksRoot.hidden = true
    renderCatalog()
    renderDetail()
    updateQuery(book.id)
    if (shouldScroll) shell.querySelector('.app-main').scrollTop = 0
  }

  const loadCatalog = async () => {
    if (catalog) return catalog
    if (!catalogPromise) {
      catalogPromise = fetch('./audio/user-playlists.json', { cache: 'no-cache' })
        .then(response => {
          if (!response.ok) throw new Error('Плейлисты не загрузились.')
          return response.json()
        })
        .then(data => {
          if (!Array.isArray(data.books) || !data.books.length) throw new Error('Каталог плейлистов повреждён.')
          catalog = data
          renderCatalog()
          return catalog
        })
        .catch(error => {
          catalogPromise = null
          booksRoot.replaceChildren(make('p', 'app-loading', error.message || 'Плейлисты не загрузились. Обнови страницу.'))
          throw error
        })
    }
    return catalogPromise
  }

  const openPlaylist = async id => {
    try {
      await loadCatalog()
      if (!catalog.books.some(book => book.id === String(id))) return
      if (pageLink && !pageLink.classList.contains('is-active')) pageLink.click()
      selectBook(String(id), true)
    } catch { /* The playlist view already shows the loading error. */ }
  }

  const openBook = id => catalog?.books.some(book => book.id === String(id))

  window.ShelfcareAudio = { open: openPlaylist, hasBook: openBook }
  pageLink?.addEventListener('click', () => {
    loadCatalog().then(() => {
      const urlID = new URLSearchParams(location.search).get('playlist')
      const id = catalog.books.some(book => book.id === activeBookID) ? activeBookID : urlID
      if (id && catalog.books.some(book => book.id === id)) selectBook(id)
    }).catch(() => {})
  })

  window.addEventListener('shelfcare:app-page', event => {
    if (event.detail?.name !== 'audio') {
      audio.pause()
      updateQuery(null)
    }
  })
  audio.addEventListener('play', updatePlayerProgress)
  audio.addEventListener('pause', updatePlayerProgress)
  audio.addEventListener('timeupdate', updatePlayerProgress)
  audio.addEventListener('loadedmetadata', updatePlayerProgress)
  audio.addEventListener('ended', () => {
    const book = selectedBook()
    if (book && activeTrackIndex + 1 < book.tracks.length) playTrack(book.id, activeTrackIndex + 1)
  })

  const requestedPlaylist = new URLSearchParams(location.search).get('playlist')
  if (requestedPlaylist) openPlaylist(requestedPlaylist)
}
