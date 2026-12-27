const appShell = document.querySelector('#app-shell')
if (appShell && new URLSearchParams(location.search).get('app') === '1') {
  appShell.hidden = false

  const appMain = appShell.querySelector('.app-main')
  const pageLinks = [...appShell.querySelectorAll('[data-app-page-link]')]
  const pages = [...appShell.querySelectorAll('[data-app-page]')]
  const camera = document.querySelector('#app-camera-dialog')
  const plus = document.querySelector('#app-plus-dialog')
  const photoInput = document.querySelector('#app-photo-input')
  const preview = document.querySelector('.app-photo-preview')
  const photoEmpty = document.querySelector('.app-photo-empty')
  const sharePhoto = document.querySelector('[data-photo-share]')
  const savePhoto = document.querySelector('[data-photo-save]')
  const toast = document.querySelector('#app-toast')
  const filters = {
    none: 'none',
    warm: 'sepia(.16) saturate(1.17) contrast(1.02)',
    paper: 'sepia(.3) saturate(.88) brightness(1.04)',
    ink: 'grayscale(.78) contrast(1.1)'
  }
  let selectedFilter = 'none'
  let photoUrl = ''
  let currentImage = null
  let toastTimer = 0

  const showToast = message => {
    toast.textContent = message
    toast.hidden = false
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { toast.hidden = true }, 3000)
  }

  const showPage = name => {
    pages.forEach(page => { page.hidden = page.dataset.appPage !== name })
    pageLinks.forEach(link => {
      const active = link.dataset.appPageLink === name
      link.classList.toggle('is-active', active)
      if (active) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    })
    appMain.scrollTop = 0
    if (name === 'books') requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    window.dispatchEvent(new CustomEvent('shelfcare:app-page', { detail: { name } }))
  }

  pageLinks.forEach(link => link.addEventListener('click', () => {
    const name = link.dataset.appPageLink
    showPage(name)
    if (name === 'chat') popupTrigger('chat')
  }))

  const popupTrigger = name => {
    const button = document.querySelector(`[data-popup="${CSS.escape(name)}"]`)
    if (button) {
      button.click()
      return
    }
    const menu = document.querySelector('[data-popup="menu"]')
    if (!menu) {
      showToast('Не получилось открыть этот раздел. Вернись на главную и попробуй ещё раз.')
      return
    }
    menu.click()
    window.setTimeout(() => {
      const menuEntry = document.querySelector(`dialog[open] [data-popup="${CSS.escape(name)}"]`)
      if (menuEntry) menuEntry.click()
      else showToast('Раздел не загрузился. Открой меню сайта и выбери его там.')
    }, 0)
  }

  appShell.addEventListener('click', event => {
    const popup = event.target.closest('[data-open-popup]')
    if (popup) {
      event.preventDefault()
      popupTrigger(popup.dataset.openPopup)
      return
    }
    const openCamera = event.target.closest('[data-open-camera]')
    if (openCamera) {
      event.preventDefault()
      camera.showModal()
      return
    }
    const openBook = event.target.closest('[data-open-book]')
    if (openBook) {
      const bookID = openBook.dataset.openBook
      if (['1', '2', '3', '4', '5', '6', '7', '10', '11'].includes(bookID)) {
        event.preventDefault()
        event.stopPropagation()
        window.ShelfcareAudio?.open(bookID)
        return
      }
      const url = new URL(location.href)
      url.searchParams.set('app', '1')
      url.searchParams.set('book', bookID)
      location.assign(url.href)
      return
    }
    const openView = event.target.closest('[data-open-view]')
    if (openView) {
      const url = new URL(location.href)
      url.searchParams.delete('app')
      url.searchParams.set('view', openView.dataset.openView)
      url.searchParams.delete('book')
      location.assign(url.href)
    }
  })

  document.querySelectorAll('[data-open-camera]').forEach(button => {
    if (button.closest('#app-shell')) return
    button.addEventListener('click', () => camera.showModal())
  })

  document.querySelectorAll('[data-camera-close]').forEach(button => button.addEventListener('click', () => camera.close()))
  camera.addEventListener('click', event => {
    if (event.target === camera) camera.close()
  })
  document.querySelectorAll('[data-plus-info]').forEach(button => button.addEventListener('click', () => plus.showModal()))
  document.querySelectorAll('[data-plus-close]').forEach(button => button.addEventListener('click', () => plus.close()))
  plus.addEventListener('click', event => {
    if (event.target === plus) plus.close()
  })

  photoInput.addEventListener('change', () => {
    const file = photoInput.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    photoUrl = URL.createObjectURL(file)
    preview.src = photoUrl
    preview.hidden = false
    photoEmpty.hidden = true
    currentImage = file
    preview.style.filter = filters[selectedFilter]
    sharePhoto.disabled = false
    savePhoto.disabled = false
  })

  document.querySelectorAll('.app-filter[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      selectedFilter = button.dataset.filter
      document.querySelectorAll('.app-filter').forEach(filter => filter.classList.toggle('is-selected', filter === button))
      preview.style.filter = filters[selectedFilter]
    })
  })

  const filteredBlob = () => new Promise((resolve, reject) => {
    if (!currentImage || !preview.naturalWidth) return reject(new Error('Сначала выбери фотографию.'))
    const canvas = document.createElement('canvas')
    const maxSide = 5000
    const scale = Math.min(1, maxSide / Math.max(preview.naturalWidth, preview.naturalHeight))
    canvas.width = Math.max(1, Math.round(preview.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(preview.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) return reject(new Error('Не удалось обработать изображение.'))
    context.filter = filters[selectedFilter]
    context.drawImage(preview, 0, 0, canvas.width, canvas.height)
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Не удалось подготовить фото.')), 'image/jpeg', .91)
  })

  savePhoto.addEventListener('click', async () => {
    try {
      const blob = await filteredBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'shelfcare-moment.jpg'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
      showToast('Карточка сохранена на устройстве.')
    } catch (error) {
      showToast(error.message || 'Не удалось сохранить фото.')
    }
  })

  sharePhoto.addEventListener('click', async () => {
    try {
      const blob = await filteredBlob()
      const file = new File([blob], 'shelfcare-moment.jpg', { type: 'image/jpeg' })
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ title: 'Мой читательский момент · Shelfcare', text: 'Книжная пауза с Shelfcare', files: [file] })
      } else {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'shelfcare-moment.jpg'
        link.click()
        setTimeout(() => URL.revokeObjectURL(url), 1500)
        showToast('Фото скачано — теперь его можно прикрепить в чате.')
      }
    } catch (error) {
      if (error.name !== 'AbortError') showToast(error.message || 'Не удалось подготовить фото.')
    }
  })

  const list = document.querySelector('.app-book-list')
  const search = document.querySelector('.app-search input')
  const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
  let books = []

  const renderBooks = () => {
    const query = (search.value || '').trim().toLocaleLowerCase('ru')
    const results = books.filter(book => `${book.title} ${book.author}`.toLocaleLowerCase('ru').includes(query))
    list.replaceChildren()
    if (!results.length) {
      const empty = document.createElement('p')
      empty.className = 'app-loading'
      empty.textContent = 'Ничего не нашлось. Попробуй другое название.'
      list.append(empty)
      return
    }
    for (const book of results) {
      const row = document.createElement('button')
      row.type = 'button'
      row.className = 'app-book-row'
      row.dataset.openBook = String(book.id)
      const cover = document.createElement('img')
      cover.src = `./covers/${book.id}.webp`
      cover.alt = ''
      cover.loading = 'lazy'
      const copy = document.createElement('span')
      copy.className = 'app-book-row-copy'
      const month = document.createElement('small')
      month.textContent = `${monthNames[Math.floor(book.id / 2)] || 'Клубная полка'} · 2027`
      const title = document.createElement('strong')
      title.textContent = book.title
      const author = document.createElement('span')
      author.textContent = book.author
      const arrow = document.createElement('span')
      arrow.className = 'app-book-arrow'
      arrow.textContent = '↗'
      copy.append(month, title, author)
      row.append(cover, copy, arrow)
      row.addEventListener('click', event => {
        if (['1', '2', '3', '4', '5', '6', '7', '10', '11'].includes(String(book.id))) {
          event.preventDefault()
          event.stopPropagation()
          window.ShelfcareAudio?.open(String(book.id))
          return
        }
        const url = new URL(location.href)
        url.searchParams.set('app', '1')
        url.searchParams.set('book', String(book.id))
        location.assign(url.href)
      })
      list.append(row)
    }
  }

  const booksPage = document.querySelector('.app-books-page')
  search.addEventListener('input', () => {
    booksPage.dataset.searching = search.value.trim() ? 'true' : 'false'
    renderBooks()
  })
  fetch('./texts/index.json').then(response => {
    if (!response.ok) throw new Error('Каталог недоступен')
    return response.json()
  }).then(index => {
    books = Object.entries(index.books || {})
      .map(([id, record]) => ({ ...record.editions?.ru, id: Number(id) }))
      .filter(book => Number.isInteger(book.id) && book.title && book.author && book.id >= 0 && book.id < 24)
      .sort((a, b) => a.id - b.id)
    renderBooks()
  }).catch(() => {
    list.innerHTML = '<p class="app-loading">Не получилось загрузить каталог. Проверь подключение и обнови страницу.</p>'
  })

  document.querySelectorAll('[data-app-page-link]').forEach(link => {
    if (link.dataset.appPageLink === 'profile') link.setAttribute('aria-label', 'Открыть профиль')
  })

  // Reuse the live website components instead of drawing a second, approximate shelf.
  // Moving these exact nodes preserves the original 3D shelf, book data, month navigation,
  // transitions, voting, spoiler prompts, ratings and the complete book reader.
  const originalShelfMount = document.querySelector('[data-original-shelf-mount]')
  const originalIntro = document.querySelector('body > main > .intro')
  const originalSearch = document.querySelector('.app-search')
  const originalShelf = document.querySelector('body > main > .shelf')
  const originalCatalog = document.querySelector('body > main > .catalog')

  if (originalShelfMount && originalIntro && originalSearch && originalShelf && originalCatalog) {
    originalShelfMount.append(originalIntro, originalSearch, originalShelf, originalCatalog)
  } else {
    showToast('Не удалось подключить оригинальную книжную полку. Обнови страницу.')
  }

  document.querySelectorAll('[data-app-page-link]').forEach(link => {
    if (link.dataset.appPageLink === 'profile') link.setAttribute('aria-label', 'Открыть профиль')
  })
}
