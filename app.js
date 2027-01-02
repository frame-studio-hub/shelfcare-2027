import { catalogStatuses } from './catalog-shelf.js?v=release-94'
import { authors } from './authors.js'
import { readWishes, writeWishes } from './dates.js?v=release-33'
import { setMobileTheme, toggleSavedBook, renderMobileProfileAvatar } from './assets/club-phone.js?v=release-92'
import { bookcase } from './bookcase.js'
import { icon, button, esc, pref, set, personal, session, reduced, readerLocalKey } from './ui.js'
import { moments } from './moments.js'
import { reader } from './reader.js'
import { chat } from './chat.js?v=release-33'
import { audioShelf } from './audio.js?v=release-39'
import { openReadingPlaylist } from './reading-audio.js'
import { createMobileThemeSwitch } from './mobile-theme.js?v=release-36-theme'

const host = document.querySelector('#mobile'),
  root = host.attachShadow({ mode: 'open' })
const $ = (q) => root.querySelector(q),
  all = (q) => [...root.querySelectorAll(q)]
const doc = document.documentElement,
  dialog = document.querySelector('dialog')
host.toggleAttribute('native-ios', location.origin === 'http://127.0.0.1:42813' && window.top === window.self && !!window.webkit?.messageHandlers?.club && !!window.webkit?.messageHandlers?.notifications)
const tabs = [
  ['home', 'house', 'Главная'],
  ['shelf', 'library-big', 'Полка'],
  ['audio', 'headphones', 'Аудио'],
  ['chat', 'message-circle', 'Чат'],
  ['me', 'user-round', 'Профиль'],
]
root.innerHTML = `<link rel="stylesheet" href="shell.css?v=avatar91"><link rel="stylesheet" href="chat.css"><link rel="stylesheet" href="atelier.css?v=34"><link rel="stylesheet" href="mobile-ux.css?v=release-33"><link rel="stylesheet" href="mobile-communication.css?v=release-33">
<link rel="stylesheet" href="mobile-dark-theme.css?v=release-33"><link rel="stylesheet" href="reading-audio.css">
<div class="layout"><div class="pages">${tabs.map(([id, , name]) => `<section class="page" id="${id}" aria-label="${name}" hidden></section>`).join('')}</div>
<nav aria-label="Разделы"><img src="mark.svg" alt="Shelfcare">${tabs.map(([id, g, name]) => `<button data-act="tab:${id}"><span>${icon(g, 24)}</span>${name}</button>`).join('')}</nav>
<div class="toast" hidden role="status"></div>
<dialog id="sheet"><div></div></dialog></div><button id="return" data-act="return">${icon('arrow-left', 18)} В приложение</button>`
const sheet = $('#sheet')
let timer,
  current = '',
  previous = 'home',
  mode = 'case',
  toolsOpen = false,
  activeBook = pref('sc.shelf.active', 0),
  filter = 'all',
  month = -1,
  query = '',
  books = []
const months = 'Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ')
// Original programme swaps the May and December second picks.
const programme = [0, 1, 2, 3, 4, 5, 6, 7, 8, 22, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 9, 23]
const status = () => {
  const value = pref('shelfcare.reader.2027', {})?.status
  return value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value).filter(([id, state]) => /^\d+$/.test(id) && +id < 24 && [1,2,3].includes(state)))
    : {}
}
const bookIds = (key) => {
  const value = pref(key, [])
  return Array.isArray(value) ? [...new Set(value.filter(n => Number.isInteger(n) && n >= 0 && n < 24))] : []
}
const recent = () => bookIds(readerLocalKey('shelfcare.reader.recent.2027')).filter((n) => books[n])
const saved = () => bookIds('shelfcare-2027')
function toast(text) {
  $('.toast').hidden = false
  $('.toast').textContent = text
  clearTimeout(timer)
  timer = setTimeout(() => ($('.toast').hidden = true), 3100)
}
function modal(markup) {
  sheet.firstChild.innerHTML = markup
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
}
sheet.onclick = (e) => {
  if (e.target === sheet) sheet.close()
}
function theme() {
  host.toggleAttribute('dark', pref('sc.night', false))
  const dark = host.hasAttribute('dark')
  const logo = dark ? 'assets/logo-champagne.svg' : 'assets/logo-DxoMsz4v.svg'
  for (const node of all('header img.brand')) {
    if (node.getAttribute('src') !== logo) node.setAttribute('src', logo)
  }
  const syncAppearance = () => window.webkit?.messageHandlers?.appearance?.postMessage(document.querySelector('[data-site-intro]') ? true : dark)
  syncAppearance()
  if (document.querySelector('[data-site-intro]')) { const observer = new MutationObserver(() => { if (!document.querySelector('[data-site-intro]')) { observer.disconnect(); syncAppearance() } }); observer.observe(document.body, {childList:true}) }
  if (document.body.classList.contains('night') !== dark) document.body.classList.toggle('night', dark)
  document.querySelector('meta[name=theme-color]').content = dark ? '#17162e' : '#ede4fb'
  for (const node of all('[data-act=theme]')) {
    node.innerHTML = icon(dark ? 'sun' : 'moon')
    node.title = node.ariaLabel = dark ? 'Светлый режим' : 'Тёмный режим'
    node.setAttribute('aria-pressed', String(dark))
  }
}
const switchTheme = createMobileThemeSwitch({
  host, root, read: () => pref('sc.night', host.hasAttribute('dark')),
  write: night => set('sc.night', night), render: theme, sync: setMobileTheme,
  reducedMotion: reduced,
})
function site(action, value) {
  const trigger = document.createElement('button')
  trigger.hidden = true
  trigger.dataset[action] = value
  document.body.append(trigger)
  trigger.click()
  trigger.remove()
}
function full(view) {
  sheet.close()
  if (dialog.open) dialog.close()
  doc.classList.remove('handheld')
  host.setAttribute('full', '')
  site('view', view)
  window.dispatchEvent(new Event('resize'))
  window.scrollTo(0, 0)
}
function back() {
  if (host.hasAttribute('full')) set('sc.night', document.body.classList.contains('night'))
  doc.classList.add('handheld')
  host.removeAttribute('full')
  if (dialog.open) dialog.close()
  theme()
}
function popup(name) {
  sheet.close()
  site('popup', name)
}
function book(id, read = false) {
  sheet.close()
  site('book', String(id))
  if (read) dialog.querySelector('[data-room-open]')?.click()
}
const wordmark = '<img class="brand" alt="Shelfcare" src="assets/logo-DxoMsz4v.svg">'
function head(title, actions = '') {
  return `<header><h1>${title}</h1><div>${actions}</div></header>`
}
const titleRow = (label, action, text = 'Все') =>
  `<div class="rowtitle"><h2>${label}</h2><button data-act="${action}">${text} ${icon('chevron-right', 16)}</button></div>`
const cover = (b) => `<span class="cover"><img src="covers/${b.id}.webp" alt=""></span>`
const tile = (b) =>
  `<button class="tile" data-act="info:${b.id}">${cover(b)}<span class="by"><b>${esc(b.title)}</b><small>${esc(b.author)}</small></span></button>`
const row = (a, i, t, s = '') =>
  `<button class="row" data-act="${a}">${icon(i)}<span>${t}${s ? `<small>${s}</small>` : ''}</span>${icon('chevron-right', 17)}</button>`
const group = (items) => `<div class="group">${items.map((args) => row(...args)).join('')}</div>`
const album = [
  ['meetings', 'album/3.webp', 'Встречи', 'Минск'],
  ['pop:writersTable', 'writers/table.webp', 'Писательский стол', 'Мастерская'],
  ['pop:filmguide', 'assets/film-guide-cinema.webp', 'Киногид', 'Экранизации'],
  ['pop:album', 'album/40.webp', 'Фотоальбом', 'Клуб'],
  ['photo', 'writers/coffee-notes.webp', 'Фотокарточка', 'Студия'],
]
const groups = [
  [
    'Вместе',
    [
      ['pop:about', 'users-round', 'О клубе'],
      ['meetings', 'calendar-days', 'Встречи в Минске'],
      ['tab:chat', 'message-circle', 'Клубный чат'],
      ['pop:poll', 'chart-no-axes-column', 'Голосование'],
      ['pop:reviews', 'star', 'Отзывы читателей'],
      ['pop:creators', 'heart', 'Создатели'],
      ['pop:merch', 'shopping-bag', 'Мерч клуба'],
    ],
  ],
  [
    'Программа',
    [
      ['bookcase', 'library-big', 'Полка 3D · 2027'],
      ['full:archive2026', 'archive', 'Архив 2026'],
      ['full:summer', 'sun', 'Hot Girls’ Summer'],
      ['pop:map', 'map-pin', 'Книжная карта'],
      ['pop:blind', 'dice-5', 'Свидание вслепую'],
      ['wishes', 'bookmark', 'Хочу прочитать'],
      ['pop:character', 'sparkles', 'Какой ты персонаж?'],
    ],
  ],
  [
    'Мастерская',
    [
      ['pop:writersTable', 'feather', 'Писательский стол'],
      ['pop:filmguide', 'film', 'Киногид'],
      ['pop:album', 'image', 'Фотоальбом'],
      ['pop:cinema', 'video', 'Видео встреч'],
      ['photo', 'camera', 'Сделать фотокарточку'],
      ['pop:card', 'pen-line', 'Открытка по книге'],
      ['pop:passport', 'contact', 'Читательский паспорт'],
      ['pop:recap', 'trophy', 'Итоги года'],
    ],
  ],
]
const closeTitle = (t) => `<div class="sheethead"><h2>${esc(t)}</h2>${button('close', 'x', 'Закрыть')}</div>`
function club() {
  modal(
    closeTitle('Клуб Shelfcare') +
      groups.map(([label, links]) => `<h3>${label}</h3>${group(links)}`).join('') +
      group([['full:shelf', 'globe-2', 'Открыть весь сайт']]),
  )
}
function info(b) {
  const hasAudio = b.id >= 0 && b.id < 24,
    pos = pref(personal('place.' + b.id))
  const marked = saved().includes(b.id)
  modal(`<div class="jacket">
    <div class="book-top"><span>${months[programme.indexOf(b.id) >> 1]} 2027</span>${button('close', 'x', 'Закрыть')}</div>
    <div class="book-intro">${cover(b)}<div><h2>${esc(b.title)}</h2><p>${esc(b.author)}</p>
      ${pos ? `<div class="book-meter"><progress max="100" value="${pos.pct}"></progress>${pos.pct}%</div>` : ''}</div></div>
    <div class="actions"><button class="primary" data-act="read:${b.id}">${icon('book-open', 19)} ${pos ? 'Продолжить' : 'Читать'}</button>
    ${button('save:' + b.id, marked ? 'bookmark-check' : 'bookmark', marked ? 'Убрать закладку' : 'В закладки', 'ic save-book')}</div></div>
    <div class="status-pick" role="group" aria-label="Статус чтения">${['В планах', 'Читаю', 'Прочитано'].map((label, i) => `<button data-act="status:${b.id}:${i + 1}" aria-pressed="${status()[b.id] === i + 1}">${label}</button>`).join('')}</div>
    <button class="author-link" data-act="author:${b.id}"><img alt="" src="authors/${authors[b.id].photo}"><span><small>Об авторе</small>${esc(b.author)}</span>${icon('chevron-right', 17)}</button>
    ${group([['details:' + b.id, 'book-text', 'О книге и оценки'], ...(hasAudio ? [['playlist:' + b.id, 'headphones', 'Плейлист книги']] : []), ['discuss:' + b.id, 'messages-square', 'Обсудить в чате']])}`)
  $('.jacket .save-book').ariaPressed = String(marked)
}
function author(b) {
  const a = authors[b.id]
  const link = (url, label) => /^https?:\/\//.test(url) ? `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)}</a>` : esc(label)
  const credit = pic => `${link(pic.link,pic.credit||'Wikimedia Commons')} · ${link(pic.licenseURL,pic.license)}`
  const media = p => !p ? '' : `<figure class="life-photo">
    <img loading="lazy" decoding="async" src="life/${esc(p.file)}" alt="${esc(p.caption)}">
    <figcaption>${esc(p.caption)}<small>${credit(p)}</small></figcaption></figure>`
  modal(`<div class="author-nav">${button('info:' + b.id,'arrow-left','Вернуться к книге')}<button class="jump-toc">Содержание</button>${button('close','x','Закрыть')}</div>
  <article class="author-profile"><figure><img src="${a.photo ? 'authors/' + a.photo : 'covers/' + b.id + '.webp'}" alt="${esc(b.id === 20 ? a.caption : b.author)}"></figure>
  <div class="author-copy"><small>${esc(a.place)}</small><h2>${esc(b.author)}</h2><div class="life-story"></div>
  <aside><h3>Во время чтения</h3><p>${esc(a.prompt)}</p></aside>
  <button class="row" data-act="info:${b.id}">${icon('book-open')}<span>${esc(b.title)}</span>${icon('chevron-right')}</button>
  <footer>${link(a.source,'О писателе')}${a.extraSource ? ' · '+link(a.extraSource,'Дополнительный источник') : ''}${a.file ? ' · ' + link(a.file,a.caption || 'Источник фотографии') : ''}${a.credit ? '<br>' + esc(a.credit) : ''}${a.licenseURL ? ' · '+link(a.licenseURL,a.license) : ''}</footer></div></article>`)
  const story=$('.life-story')
  const scrollTo=node=>node?.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})
  $('.jump-toc').onclick=()=>scrollTo(story)
  const render=(chapters,loading=false)=>{
    const bio=chapters.filter(c=>!c.context).length
    const minutes=Math.max(1, Math.round(chapters.reduce((n,c)=>n+c.paragraphs.join(' ').length,0)/1100))
    const index=(c,i)=>`<button data-part="${i}"><span>${String(i+1).padStart(2,'0')}</span>${esc(c.title)}</button>`
    story.innerHTML=`<div class="author-contents" role="navigation" aria-label="Главы биографии">
      <strong>Биография ${loading?'':' · '+bio+' '+(bio%100>=11&&bio%100<=14?'глав':bio%10===1?'глава':[2,3,4].includes(bio%10)?'главы':'глав')}</strong>
      ${chapters.slice(0,3).map(index).join('')}
      ${chapters.length>3?`<details><summary>Все главы и материалы · ${minutes} мин</summary>${chapters.map((c,i)=>i<3?'':(i===bio?'<strong>Книги и эпоха</strong>':'')+index(c,i)).join('')}</details>`:''}
      ${loading?'<small>Загружаем главы…</small>':''}
    </div>`+chapters.map((c,i)=>`
      ${i===bio?'<div class="life-break"><h2>Книги и эпоха</h2><p>Справочные материалы о произведениях, героях и местах, связанных с автором. Возможны детали сюжета.</p></div>':''}
      <section class="author-section" id="bio-${b.id}-${i}">
      <small>${String(i+1).padStart(2,'0')} / ${chapters.length} · ${c.context?'Контекст':c.source?'Биографический очерк':'Shelfcare'}</small>
      <h3>${esc(c.title)}</h3>${c.paragraphs.map(t=>`<p>${esc(t)}</p>`).join('')}
      ${c.source?`<div class="life-source">Википедия · ${link(c.source,c.origin)} · ${link(c.source+'?action=history','Авторы')} · ${link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}<br>Текст сокращён и разбит на главы.</div>`:''}
      ${Array.isArray(c.references)&&c.references.length?`<div class="life-source">Источники: ${c.references.map(ref=>link(ref.url,ref.label||ref.url)).join(' · ')}</div>`:''}
      ${media(c.photo)}</section>`).join('')
  }
  story.onclick=e=>{
    const dest=e.target.closest('[data-part]')
    if(dest)scrollTo(root.getElementById('bio-'+b.id+'-'+dest.dataset.part))
  }
  render(a.sections,true)
  fetch('./portraits/'+b.id+'.json').then(r=>{if(!r.ok)throw Error();return r.json()})
    .then(data=>{if(story.isConnected)render(data.chapters)})
    .catch(()=>{
      if(!story.isConnected)return
      render(a.sections)
      story.querySelector('.author-contents').insertAdjacentHTML('beforeend','<button data-act="author:'+b.id+'">Загрузить полную версию ещё раз</button>')
    })
}
function renderHome() {
  const ids = recent(),
    id = ids[0] ?? 0,
    b = books[id],
    pos = pref(personal('place.' + id))
  const rail = [...new Set([...ids, ...saved(), ...programme])]
    .filter((k) => k !== id && books[k])
    .slice(0, 10)
  $('#home').innerHTML =
    head(
      wordmark,
      button('theme', 'moon', 'Сменить тему') + button('pop:saved', 'bookmark', 'Закладки'),
    ) +
    `
  <div class="homegrid"><div class="hero">
  <div class="cosmos" aria-hidden="true">${[1, 2, 3].map((i) => '<i></i>').join('')}${Array.from({ length: 31 }, (_, i) => `<span style="left:${(7 + 39 * i) % 99}%;top:${(17 + 67 * i) % 97}%;animation-delay:-${i * 0.23}s">${i % 6 === 0 ? '✦' : '·'}</span>`).join('')}</div>
  <div class="hero-copy"><div class="tag">${pos ? 'Сейчас читаю' : 'Выбор клуба'}</div>
  <h2 class="${b.title.length > 20 ? 'long' : ''}">${esc(b.title)}</h2><p>${esc(b.author)}</p>
  ${pos ? `<div class="meter"><progress max="100" value="${pos.pct}"></progress>${pos.pct}%</div>` : ''}
  <button class="primary" data-act="read:${id}">${icon('book-open', 18)} ${pos ? 'Продолжить' : 'Читать'}</button></div>
  <button class="hero-art" data-act="info:${id}" aria-label="О книге">${cover(b)}</button>
  </div>
  <div class="home-quick" role="group" aria-label="Быстрый доступ">
    <button data-act="tab:shelf">${icon('library-big',22)}<span>Библиотека</span></button>
    <button data-act="meetings">${icon('calendar-days',22)}<span>Встречи</span></button>
    <button data-act="club">${icon('users-round',22)}<span>Клуб</span></button>
  </div>
  <div class="homebooks">${titleRow('На полке', 'tab:shelf', 'Все книги')}<div class="rail">${rail.map((i) => tile(books[i])).join('')}</div></div>
  <div class="life">${titleRow('Жизнь клуба', 'club', 'Все разделы')}<div class="rail">${album.map(([a, img, title, tag]) => `<button class="photo" data-act="${a}"><img loading="lazy" src="${img}" alt=""><span><small>${tag}</small>${title}</span></button>`).join('')}</div></div>
  <div class="surprise"><button data-act="pop:blind"><span class="badge">${icon('sparkles')}</span><span>Свидание вслепую<small>Выбрать книгу по подсказкам</small></span>${icon('arrow-right')}</button></div>
  </div>`
  theme()
}
function renderShelf() {
  $('#shelf').innerHTML =
    head('Библиотека', button('meetings','calendar-days','Встречи') + button('theme', 'moon', 'Сменить тему')) +
    `<div class="shelf-searchbar">
      <label class="find">${icon('search', 20)}<input type="search" placeholder="Книга или автор" aria-label="Книга или автор" value="${esc(query)}"></label>
      <button class="filter-toggle" data-act="shelfsearch" aria-controls="shelf-filters">${icon('list-filter',20)}<span>Фильтры</span></button>
    </div>
    <div class="shelf-tools" id="shelf-filters" ${toolsOpen ? '' : 'hidden'}>
      <div class="chips" role="group" aria-label="Фильтр книг">${[
        ['all', 'Все'], ['recent', 'Недавние'], ['reading', 'Читаю'], ['saved', 'Закладки'], ['en', 'English'],
      ].map(([a,t]) => `<button data-act="filter:${a}">${t}</button>`).join('')}</div>
      <label class="month-picker"><span>Месяц</span><select aria-label="Месяц"><option value="-1">Все месяцы</option>${months.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select></label>
    </div>
    <div class="catalog-bar">
      <div class="catalog-meta"><h2>Все книги <span class="total" aria-live="polite"></span></h2><button class="catalog-reset" data-act="reset" hidden>Сбросить</button></div>
      <div class="shelf-tabs" role="group" aria-label="Вид полки">
        ${[['case',null,'Полка 3D'],['grid','grid-2x2','Сетка'],['list','list','Список']].map(([value,g,label])=>
          `<button data-act="mode:${value}" aria-label="${label}" title="${label}" aria-pressed="${mode===value}">${g ? icon(g,18) : ''}<span>${label}</span></button>`).join('')}
      </div>
    </div>
    <div id="spotlight"></div>
    <div id="results"></div>
    <button class="archive-link" data-act="full:archive2026">${icon('archive',18)} Архив программы 2026 ${icon('chevron-right',16)}</button>`
  theme()
  $('[data-act=shelfsearch]').setAttribute('aria-expanded',String(toolsOpen))
  $('#shelf input').oninput = (e) => {
    query = e.target.value
    results()
  }
  $('#shelf select').value = month
  $('#shelf select').onchange = (e) => {
    month = +e.target.value
    results()
  }
  results()
}
function results() {
  const normalize = (s) => s.toLowerCase().replaceAll('ё', 'е')
  const rows = (
    filter === 'recent' ? recent().map((id) => books[id]) : programme.map((id) => books[id])
  ).filter(
    (b) =>
      (month === -1 || programme.indexOf(b.id) >> 1 === month) &&
      (filter !== 'reading' || status()[b.id] === 2) &&
      (filter !== 'saved' || saved().includes(b.id)) &&
      (filter !== 'en' || b.en) &&
      normalize(b.words).includes(normalize(query.trim())),
  )
  all('.chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.act === 'filter:' + filter))
  const narrowed = filter !== 'all' || month >= 0 || !!query.trim()
  $('.catalog-bar h2').firstChild.textContent = narrowed ? 'Подборка ' : 'Все книги '
  $('.total').textContent = rows.length
  $('[data-act=shelfsearch]').classList.toggle('filtered', filter !== 'all' || month >= 0)
  $('.catalog-reset').hidden = !narrowed
  $('.catalog-bar').classList.toggle('narrowed', narrowed)
  $('#spotlight').replaceChildren()
  $('#results').className = mode
  $('#results').onclick = null
  if (rows.length && mode === 'case') {
    bookcase($('#spotlight'), $('#results'), rows, activeBook, (id) => {
      activeBook = id
      set('sc.shelf.active', id)
    }, id => months[programme.indexOf(id) >> 1], saved, act)
    return
  }
  $('#results').innerHTML = rows.length
    ? rows.map(tile).join('')
    : '<div class="empty">Здесь пока нет книг<button class="primary" data-act="reset">Показать все</button></div>'
}
function profile() {
  const u = session()?.user
  const counters = [...Object.values(status()), ...catalogStatuses()]
  $('#me').innerHTML =
    head('Профиль', button('theme', 'moon', 'Сменить тему')) +
    `
    <button class="identity" data-act="pop:account">${u ? renderMobileProfileAvatar(u.avatar, u.displayName || u.username) : '<img src="club-logo.jpg" alt="">'}<span>${esc(u?.displayName || u?.username || 'Войти в клуб')}<small>${u ? 'Мой аккаунт' : 'Чат и синхронизация чтения'}</small></span>${icon('chevron-right')}</button>
    <div class="profile-reading"><div class="profile-section-title"><h2>Моё чтение</h2><span>2027</span></div><button class="counters" data-act="pop:reader" aria-label="Моя полка и прогресс">${['В планах', 'Читаю', 'Прочитано'].map((t, i) => `<span><b>${counters.filter((n) => n === i + 1).length}</b><small>${t}</small></span>`).join('')}</button>
    </div><div class="profile-priority"><h3>Встречи клуба</h3>${group([
      ['meetings', 'calendar-days', 'Встречи и уведомления', 'Календарь · приглашения · регистрация'],
      ...(u?.isAdmin ? [['meetingadmin', 'bell', 'Управление встречами']] : []),
    ])}</div>
    <div class="profilegrid"><div><h3>Моя библиотека</h3>${group([
      ['pop:reader', 'book-marked', 'Моя полка и оценки'],
      ['pop:saved', 'bookmark', 'Закладки', saved().length + ' из 24'],
      ['history', 'history', 'Недавно открытые'],
      ['pop:passport', 'contact', 'Читательский паспорт'],
      ['pop:recap', 'trophy', 'Итоги года'],
    ])}</div>
    <div><h3>Клуб</h3>${group([
      ['club', 'library-big', 'Все разделы клуба'],
      ['photo', 'camera', 'Фотокарточка'],
      ['pop:writersTable', 'feather', 'Писательский стол'],
      ['full:shelf', 'globe-2', 'Полная версия сайта'],
      ['plus', 'sparkles', 'О Shelfcare Plus'],
    ])}</div></div><p class="version">Shelfcare · 3.4.7</p>`
  theme()
}
function tab(name) {
  if (current === 'chat' && name !== 'chat') room.leave()
  if (current === name) {
    $('#' + name).scrollTo({ top: 0, behavior: reduced() ? 'instant' : 'smooth' })
    return
  }
  if (current && current !== 'chat') previous = current
  current = name
  all('.page').forEach((p) => (p.hidden = p.id !== name))
  if (name === 'home') renderHome()
  if (name === 'shelf') renderShelf()
  if (name === 'me') profile()
  all('nav button').forEach((b) =>
    b.setAttribute('aria-current', b.dataset.act === 'tab:' + name ? 'page' : 'false'),
  )
  $('.layout').classList.toggle('writing', name === 'chat')
  if (name === 'chat') room.enter()
  if (name === 'home') $('#home').scrollTop = 0
  if (name === 'audio') player.open()
}
function act(action, origin) {
  const [a, v] = action.split(':'),
    b = books[+v]
  switch (a) {
    case 'tab':
      sheet.close()
      tab(v)
      break
    case 'theme':
      switchTheme(origin)
      break
    case 'meetings':
    case 'meetingadmin':
      sheet.close()
      window.dispatchEvent(new CustomEvent('shelfcare:meeting',{detail:a==='meetingadmin'?'admin':'list'}))
      break
    case 'wishes': {
      const list = readWishes()
      modal(button('close','x','Закрыть')+'<h2 data-wish-sheet>Хочу прочитать</h2>'+(list.length?list.map((t,i)=>'<button class="row" data-act="forget:'+i+'"><span>'+esc(t)+'</span>Убрать</button>').join(''):'<p>Здесь будут книги, которые вы сохранили в «Свидании вслепую» на этом устройстве.</p>'))
      break
    }
    case 'forget':
      if (!writeWishes(readWishes().filter((_,i)=>i!==+v))) toast('Не удалось изменить список желаний')
      act('wishes')
      break
    case 'club':
      club()
      break
    case 'close':
      sheet.close()
      break
    case 'pop':
      popup(v)
      break
    case 'full':
      full(v)
      break
    case 'return':
      back()
      break
    case 'listen':
      book(b.id, true)
      dialog.querySelector('.room-inner').dataset.listen = 'true'
      break
    case 'read':
      book(b.id, true)
      break
    case 'details':
      book(b.id)
      break
    case 'author':
      author(b)
      break
    case 'info':
      info(b)
      break
    case 'status': {
      const value = +action.split(':')[2]
      const node = document.createElement('select')
      node.dataset.status = v
      node.add(new Option('', status()[v] === value ? '' : String(value)))
      node.hidden = true
      document.body.append(node)
      node.dispatchEvent(new Event('change', { bubbles: true }))
      node.remove()
      for (const btn of all('.status-pick button'))
        btn.ariaPressed = String(+btn.dataset.act.split(':')[2] === status()[v])
      if (current === 'shelf') results()
      break
    }
    case 'save': {
      const selected = toggleSavedBook(b.id)
      if (selected === null) {
        toast('Не удалось сохранить закладку')
        break
      }
      for (const btn of all('[data-act="save:' + b.id + '"]')) {
        btn.ariaPressed = String(selected)
        btn.ariaLabel = btn.title = selected ? 'Убрать закладку' : 'В закладки'
        btn.innerHTML = icon(selected ? 'bookmark-check' : 'bookmark')
      }
      if (current === 'shelf' && filter === 'saved') results()
      break
    }
    case 'playlist':
      sheet.close()
      tab('audio')
      openReadingPlaylist(v)
      break
    case 'discuss':
      sheet.close()
      tab('chat')
      room.compose('«' + b.title + '» — ')
      break
    case 'photo':
      sheet.close()
      document.querySelector('#app-camera-dialog').showModal()
      break
    case 'plus':
      document.querySelector('#app-plus-dialog').showModal()
      break
    case 'shelfsearch':
      toolsOpen = !toolsOpen
      origin.setAttribute('aria-expanded',String(toolsOpen))
      $('#shelf .shelf-tools').hidden = !toolsOpen
      break
    case 'bookcase':
      sheet.close()
      if (dialog.open) dialog.close()
      mode = 'case'
      filter = 'all'
      query = ''
      month = -1
      if (current === 'shelf') renderShelf()
      else tab('shelf')
      break
    case 'mode':
      if (mode !== v) {
        mode = v
        $('#shelf').scrollTop = 0
        for (const btn of all('.shelf-tabs button')) btn.ariaPressed = String(btn === origin)
        results()
      }
      break
    case 'filter':
      filter = v
      results()
      break
    case 'reset':
      query = ''
      filter = 'all'
      month = -1
      renderShelf()
      break
    case 'history':
      month = -1
      query = ''
      filter = 'recent'
      toolsOpen = true
      tab('shelf')
      break
    case 'exit':
      tab(previous)
      break
  }
}
function refresh() {
  if (!books.length) return
  if (current === 'home') renderHome()
  if (current === 'shelf') results()
  if (current === 'me') profile()
}
root.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]')
  if (t) act(t.dataset.act, t)
})
root.addEventListener('keydown', (e) => e.stopPropagation())
document.addEventListener(
  'click',
  (e) => {
    if (e.target.closest('[data-popup=chat]')) {
      e.stopImmediatePropagation()
      back()
      tab('chat')
    }
    if (doc.classList.contains('handheld') && e.target.closest('dialog [data-view="shelf"],dialog [data-program-year="2027"]')) {
      e.stopImmediatePropagation()
      act('bookcase')
      return
    }
    if (
      doc.classList.contains('handheld') &&
      e.target.closest('dialog [data-view],dialog [data-program-year]')
    ) {
      host.setAttribute('full', '')
      doc.classList.remove('handheld')
    }
  },
  true,
)
dialog.addEventListener('close', () => {
  refresh()
  if (!host.hasAttribute('full')) {
    const url = new URL(location)
    url.searchParams.delete('book')
    history.replaceState(null, '', url)
  }
})
window.addEventListener('shelfcare:remote', refresh)
window.addEventListener('shelfcare:catalog-shelf', refresh)
window.addEventListener('shelfcare:account', () => {
  if (sheet.open && sheet.querySelector('[data-wish-sheet]')) act('wishes')
  refresh()
  if (current === 'chat') room.account()
})
const syncViewport = () => {
  const viewport = window.visualViewport
  if (!viewport) return
  host.style.setProperty('--vh', viewport.height + 'px')
  host.toggleAttribute('keyboard', (doc.clientHeight - viewport.height) > 125)
}
window.visualViewport?.addEventListener('resize', syncViewport)
window.addEventListener('orientationchange', syncViewport)
syncViewport()
moments(toast)
reader(dialog, (quote) => {
  dialog.close()
  tab('chat')
  room.compose(quote)
})
const room = chat($('#chat'), { toast, act, modal, sheet, closeTitle, group, catalog: () => books })
const player = audioShelf($('#audio'), { head, toast, act, cover })
try {
  const catalog = await fetch('./texts/index.json').then((r) => r.json())
  books = Object.entries(catalog.books).map(([id, { editions: e }]) => ({
    ...e.ru,
    id: +id,
    en: e.en,
    words: [e.ru.title, e.ru.author, e.en?.title, e.en?.author].join(' '),
  }))
  player.init([], books)
  tab('shelf')
  const pl = new URLSearchParams(location.search).get('playlist')
  if (pl && /^(?:[0-9]|1[0-9]|2[0-3])$/.test(pl)) act('playlist:' + pl)
} catch (err) {
  console.error(err)
  $('#home').hidden = false
  $('#home').innerHTML =
    '<p>Не удалось открыть библиотеку.</p><button class="primary" data-act="full:shelf">Открыть сайт</button>'
}
