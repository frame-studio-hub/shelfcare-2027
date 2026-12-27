import { paperTurn } from './leaf.js'
import { icon, set, pref, personal } from './ui.js'

export function reader(dialog, discuss) {
  let active,
    dispose = () => {}
  const setup = () => {
    const inner = dialog.open && dialog.querySelector('.room-inner')
    if (inner && active && inner !== active) dispose()
    if (!inner || inner === active) {
      if (!inner && active) {
        dispose()
        active = null
      }
      return
    }
    active = inner
    const id = inner.dataset.roomBook
    const $ = (q) => inner.querySelector(q)
    const page = $('.room-viewport'),
      read = $('.room-read'),
      toolbar = $('.room-controls')
    const drawer = document.createElement('div')
    drawer.className = 'reading-drawer'
    drawer.hidden = true
    const more = document.createElement('button')
    more.innerHTML = icon('ellipsis')
    more.setAttribute('aria-label', 'Язык, аудио и закладки')
    more.setAttribute('aria-expanded', 'false')
    const toggle = (show) => {
      drawer.hidden = !show
      more.setAttribute('aria-expanded', String(show))
      if (show) inner.querySelector('[data-room-panel][aria-expanded=true]')?.click()
    }
    more.onclick = () => toggle(drawer.hidden)
    toolbar.append(more)
    const link = $('[data-room-audio-link]')
    link
      .querySelector('i')
      ?.replaceWith(...new DOMParser().parseFromString(icon('headphones'), 'text/html').body.children)
    link.addEventListener('click', () => toggle(false))
    for (const node of inner.querySelectorAll(
      '.room-language,.room-access,.room-recordings-host,.room-links,.room-source',
    ))
      drawer.append(node)
    read.insertBefore(drawer, page)
    const name = $('.room-title h2').textContent
    const chat = document.createElement('button')
    chat.textContent = 'Обсудить в чате'
    chat.onclick = () => {
      const excerpt = $('.room-excerpt').textContent.trim()
      if (excerpt)
        discuss('«' + excerpt.slice(0, 480) + (excerpt.length > 480 ? '…' : '') + '»\n— ' + name + '\n')
    }
    $('.room-lookup').append(chat)
    const key = personal('place.' + id)
    const listen = !!inner.dataset.listen
    const saved = listen ? { lang: 'en' } : pref(key)
    if (listen) toggle(true)
    const bar = $('.room-bar')
    const label = document.createElement('strong')
    label.textContent = name
    bar.insertBefore(label, $('.room-tabs'))
    for (const node of toolbar.querySelectorAll('[data-room-panel]')) {
      node.ariaLabel = node.textContent.trim()
      node.title = node.ariaLabel
      node.addEventListener('click', () => toggle(false))
    }
    const progress = $('.room-progress')
    const slider = document.createElement('input')
    slider.type = 'range'
    slider.min = '1'
    slider.ariaLabel = 'Позиция в книге'
    const number = $('[data-room-page]'),
      lang = $('[data-room-language]')
    const marksKey = personal('page-marks.' + id)
    let marks = pref(marksKey, [])
    const ribbon = document.createElement('button')
    ribbon.className = 'page-ribbon'
    const markList = document.createElement('div')
    markList.className = 'page-marks'
    drawer.prepend(markList)
    toolbar.insertBefore(ribbon, more)
    function drawMarks() {
      const here = marks.some(m => m.page === +number.value && m.lang === lang.value)
      ribbon.innerHTML = icon(here ? 'bookmark-check' : 'bookmark')
      ribbon.ariaLabel = here ? 'Убрать закладку со страницы' : 'Поставить закладку на странице'
      ribbon.title = ribbon.ariaLabel
      ribbon.setAttribute('aria-pressed', String(here))
      markList.replaceChildren()
      for (const mark of marks.filter(m => m.lang === lang.value).sort((a,b) => a.page-b.page)) {
        const jump = document.createElement('button')
        jump.textContent = 'Закладка · стр. ' + mark.page
        jump.onclick = () => {
          number.value = mark.page
          number.dispatchEvent(new Event('change'))
          toggle(false)
        }
        markList.append(jump)
      }
    }
    ribbon.onclick = () => {
      if (!+number.value || !+number.max) return
      const mark = {lang:lang.value, page:+number.value}
      const other = marks.filter(m => m.page !== mark.page || m.lang !== mark.lang)
      marks = other.length === marks.length ? [...other,mark] : other
      set(marksKey, marks)
      drawMarks()
    }
    drawMarks()
    slider.oninput = () => {
      $('[data-room-progress]').textContent = Math.round((100 * slider.value) / slider.max) + '%'
    }
    slider.onchange = () => {
      number.value = slider.value
      number.dispatchEvent(new Event('change'))
    }
    progress.prepend(slider)
    const save = () => {
      if (
        !number.max ||
        !number.value ||
        +number.max < 2 ||
        lang.value === '' ||
        personal('place.' + id) !== key
      )
        return
      set(key, {
        page: +number.value,
        max: +number.max,
        pct: Math.round((1000 * number.value) / number.max) / 10,
        lang: lang.value,
        y: page.scrollTop,
      })
    }
    let restoring = true,
      scrollTimer
    const sync = () => {
      if (!number.max || Number(number.max) < 2) return
      drawMarks()
      slider.max = number.max
      slider.value = number.value
      if (
        restoring &&
        saved?.lang === 'en' &&
        lang.value !== 'en' &&
        lang.querySelector('[value=en]:not(:disabled)')
      ) {
        restoring = false
        lang.value = 'en'
        lang.dispatchEvent(new Event('change'))
        return
      }
      if (saved && saved.lang === lang.value && saved.page === +number.value && saved.y) {
        const y = saved.y
        saved.y = 0
        requestAnimationFrame(() => (page.scrollTop = y))
      }
      restoring = false
      save()
      if (listen) {
        const details = $('.room-recordings-host details')
        if (details) details.open = true
      }
    }
    const watch = new MutationObserver(sync)
    watch.observe($('.room-text'), { childList: true })
    page.addEventListener(
      'scroll',
      () => {
        clearTimeout(scrollTimer)
        scrollTimer = setTimeout(save, 150)
      },
      { passive: true },
    )
    const releaseLeaf = paperTurn(page,number,()=>toggle(false))
    page.addEventListener('click', () => toggle(false))
    const focus = $('[data-room-fullscreen]')
    focus.onclick = () => {
      const clean = inner.classList.toggle('clean')
      focus.setAttribute('aria-pressed', String(clean))
      focus.ariaLabel = clean ? 'Вернуть инструменты' : 'Режим фокуса'
      toggle(false)
    }
    const timerBtn = document.createElement('button')
    timerBtn.className = 'read-clock'
    timerBtn.textContent = 'Таймер чтения · 15 мин'
    let until = 0,
      interval
    timerBtn.onclick = () => {
      clearInterval(interval)
      if (until) {
        until = 0
        timerBtn.textContent = 'Таймер чтения · 15 мин'
        return
      }
      until = Date.now() + 900000
      toggle(false)
      const tick = () => {
        let sec = Math.max(0, Math.ceil((until - Date.now()) / 1000))
        const text = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0')
        timerBtn.textContent = 'Остановить · ' + text
        label.textContent = text + '  ·  ' + name
        if (!sec) {
          clearInterval(interval)
          until = 0
          timerBtn.textContent = 'Ещё 15 минут'
          label.textContent = 'Время для перерыва'
        }
      }
      tick()
      interval = setInterval(tick, 1000)
    }
    drawer.prepend(timerBtn)
    sync()
    dispose = () => {
      clearTimeout(scrollTimer)
      clearInterval(interval)
      releaseLeaf()
      watch.disconnect()
      save()
    }
  }
  new MutationObserver(setup).observe(dialog, {
    childList: true,
    attributes: true,
    attributeFilter: ['open'],
  })
  dialog.addEventListener('close', setup)
  window.addEventListener('pagehide', () => dispose())
  setup()
}
