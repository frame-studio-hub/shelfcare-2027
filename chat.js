import { icon, button, esc, session, pref, set, reduced } from './ui.js'
import { labels, capture, prepare, display, validateAttachment } from './media.js'

const api = 'https://shelfcare-accounts-preview.slatinakim9.workers.dev/v1/chat/'
const stamp = (v) => new Date(typeof v === 'number' && v < 1e12 ? v * 1000 : v)
const name = (m) => m.author.displayName || m.author.username || 'Читатель'
const messageText = (m) => m.message || labels[m.attachment?.kind] || 'Вложение'
const clock = new Intl.DateTimeFormat('ru', { hour: '2-digit', minute: '2-digit' })
const day = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', year: 'numeric' })
const controls = (id, glyph, label) =>
  `<button data-chat="${id}" aria-label="${label}" title="${label}">${icon(glyph)}</button>`
const bookLine = b => '📖 «' + b.title + '» — ' + b.author
const strip = (m) =>
  messageText(m)
    .replace(/^↪ [^\n]+\n/, '')
    .replace(/\s+/g, ' ')
    .slice(0, 100)
function sample() {
  const now = Date.now()
  return [
    ['1', 'Лиза', 'Кто уже дочитал «Службу доставки книг»? 📚', 1440],
    ['2', 'Маша', 'Я! Теперь хочется пройти весь маршрут Карла по городу.', 1438],
    ['1', 'Лиза', 'На встрече давайте обменяемся книгами, как в романе?', 52],
    [
      'me',
      'Вы',
      '↪ Лиза · На встрече давайте обменяемся книгами, как в романе?\nДавайте! Завернём их в бумагу и оставим по подсказке.',
      48,
    ],
    ['2', 'Маша', 'Моя подсказка — маяк и две сестры 🌊', 45],
    ['2', 'Маша', 'Угадаете?', 44],
    ['1', 'Лиза', 'У меня есть версия…', 32],
  ].map(([id, displayName, message, mins], i) => ({
    id: 'demo' + i,
    author: { id, displayName },
    message,
    createdAt: now - mins * 60000,
    canEdit: id === 'me',
    canDelete: id === 'me',
  }))
}
export function chat(page, ui) {
  const { toast, act, modal, sheet, closeTitle, group, catalog } = ui
  let preview = false,
    demo = sample(),
    channel,
    queued = ''
  const $ = (q) => page.querySelector(q)
  const header = (subtitle) =>
    `<div class="chat-head">${button('exit', 'chevron-left', 'Назад')}<div><b>Книжный клуб</b><small>${subtitle}</small></div><img src="mark.svg" alt=""></div>`
  function enter() {
    leave()
    const auth = session()
    if (!auth?.user && !preview) {
      page.innerHTML =
        header('Shelfcare') +
        `<div class="guest"><div><div class="salon-art" aria-hidden="true"><img src="covers/2.webp"><img src="covers/0.webp"><img src="covers/1.webp"></div><h2>Чат клуба</h2><p>Обсуждайте книги и договаривайтесь о встречах. Переписка доступна участникам клуба.</p><button class="primary" data-act="pop:account">Войти в клуб</button><button data-chat="demo">Попробовать демочат</button></div></div>`
      $('[data-chat=demo]').onclick = () => {
        preview = true
        enter()
      }
      return
    }
    channel = conversation(preview ? null : auth)
    if (queued) {
      channel.compose(queued)
      queued = ''
      toast('Текст в черновике')
    }
  }
  function leave() {
    channel?.dispose()
    channel = null
    page.onclick = null
    page.replaceChildren()
  }
  function conversation(auth) {
    const local = !auth,
      owner = auth?.user.id || 'me',
      key = 'shelfcare.conversation.3.' + (local ? 'demo' : owner)
    const controller = new AbortController(),
      { signal } = controller
    const media = new Map(),
      urls = new Set()
    const draft = pref(key, {}, sessionStorage)
    let quote = draft.quote,
      editing = null,
      attachment = null,
      previewURL,
      requestId = draft.requestId,
      loading = false,
      sending = false,
      timer,
      unread = 0,
      before = null,
      items = [],
      hits = [],
      hit = 0,
      searching = false,
      mutating = false
    const savedKey = key + '.stars'
    let stars = new Set(pref(savedKey, []))
    page.innerHTML =
      header(local ? 'Демочат · только на устройстве' : 'Подключение…') +
      `
      <div class="lookup" hidden><input type="search" aria-label="Поиск по переписке" placeholder="Поиск в чате"><small role="status" aria-live="polite" aria-label="Результаты поиска"></small>${controls('prev', 'chevron-up', 'Назад')}${controls('next', 'chevron-down', 'Вперёд')}${controls('cancelSearch', 'x', 'Закрыть поиск')}</div>
      <div class="feed" role="log" aria-label="Сообщения" aria-live="off"><button data-chat="older" hidden>Загрузить ещё</button><div class="messages"></div></div>
      <div class="foot">
      <button class="jump" data-chat="down" hidden aria-label="К последним">${icon('arrow-down')}<b></b></button>
      <div class="problem" hidden role="status"></div><div class="context" hidden></div>
      <div class="record" hidden></div><div class="pending" hidden></div>
      <div class="composer">${controls('attach', 'paperclip', 'Прикрепить')}
      <label><textarea rows="1" placeholder="Сообщение" aria-label="Сообщение"></textarea>${controls('emoji', 'smile', 'Эмодзи')}</label>
      ${controls('voice', 'mic', 'Голосовое сообщение')}${controls('send', 'arrow-up', 'Отправить')}</div>
      <div class="extras" hidden></div><input hidden type="file" accept="image/*,video/mp4,audio/mp4,.m4a,.pdf,.txt"></div>`
    $('.chat-head').insertAdjacentHTML(
      'beforeend',
      controls('search', 'search', 'Искать') + controls('more', 'ellipsis', 'Меню чата'),
    )
    const text = $('textarea'),
      feed = $('.feed'),
      list = $('.messages'),
      older = $('[data-chat=older]'),
      jump = $('.jump'),
      context = $('.context'),
      extra = $('.extras'),
      pending = $('.pending'),
      lookup = $('.lookup'),
      search = $('.lookup input'),
      file = $('[type=file]'),
      problem = $('.problem')
    text.value = draft.value || ''
    const near = () => feed.scrollHeight - feed.scrollTop - feed.clientHeight < 90
    function down() {
      feed.scrollTop = feed.scrollHeight
      unread = 0
      jump.hidden = true
    }
    function fail(msg) {
      delete problem.dataset.sync
      problem.hidden = !msg
      problem.textContent = msg || ''
      if (msg) problem.insertAdjacentHTML('beforeend', controls('dismiss', 'x', 'Скрыть ошибку'))
    }
    function changed() {
      requestId = null
      update()
    }
    function update() {
      text.style.height = 'auto'
      text.style.height = Math.min(122, text.scrollHeight) + 'px'
      const enabled = !!(text.value.trim() || attachment)
      $('[data-chat=send]').hidden = !enabled
      $('[data-chat=voice]').hidden = enabled
      $('[data-chat=send]').disabled = sending
      $('[data-chat=attach]').disabled = !!editing || sending
      const current = editing || quote
      context.hidden = !current
      context.innerHTML = current
        ? `${icon(editing ? 'pencil' : 'reply', 19)}<span><b>${editing ? 'Изменение' : esc(name(quote))}</b><small>${esc(strip(current))}</small></span>${controls('clear', 'x', 'Отменить')}`
        : ''
      if (!editing)
        set(
          key,
          {
            quote: quote
              ? { id: quote.id, author: { displayName: name(quote) }, message: strip(quote) }
              : null,
            value: text.value,
            requestId,
          },
          sessionStorage,
        )
    }
    function compose(value) {
      text.value += (text.value && !text.value.endsWith('\n') ? ' ' : '') + value
      changed()
      text.focus({ preventScroll: true })
    }
    function store(blob) {
      const url = URL.createObjectURL(blob)
      urls.add(url)
      return url
    }
    function clean() {
      if (previewURL) {
        URL.revokeObjectURL(previewURL)
        urls.delete(previewURL)
      }
      attachment = null
      pending.hidden = true
      pending.replaceChildren()
    }
    async function addFile(blob, kind) {
      if (!blob || sending || editing) return
      try {
        const data = await prepare(blob, kind)
        if (signal.aborted || sending || editing) return
        clean()
        attachment = data
        blob = data.blob
        previewURL = store(blob)
        pending.innerHTML = display(blob, kind, previewURL) + controls('remove', 'x', 'Убрать вложение')
        pending.hidden = false
        fail()
        changed()
        down()
      } catch {
        if (!signal.aborted)
          fail('Не удалось прикрепить файл. Выберите фото, MP4, M4A, PDF или TXT до 600 КБ.')
      }
    }
    file.onchange = () => {
      const f = file.files[0]
      file.value = ''
      if (f)
        addFile(
          f,
          f.type.startsWith('image/')
            ? 'image'
            : f.type.startsWith('video/')
              ? 'video'
              : f.type.startsWith('audio/')
                ? 'voice'
                : 'file',
        )
    }
    async function request(path, method = 'GET', data) {
      if (signal.aborted || session()?.user?.id !== owner || local) throw Error('Сеанс завершён')
      let resp
      try {
        resp = await fetch(api + path, {
          method,
          signal: AbortSignal.any([signal, AbortSignal.timeout(22000)]),
          headers: {
            Authorization: 'Bearer ' + auth.token,
            ...(data ? { 'Content-Type': 'application/json' } : {}),
          },
          body: data ? JSON.stringify(data) : undefined,
          credentials: 'omit',
          cache: 'no-store',
        })
      } catch (error) {
        if (signal.aborted) throw error
        throw Error(error?.name === 'TimeoutError'
          ? 'Сервер чата не ответил вовремя. Повторите попытку.'
          : 'Нет связи с чатом. Проверьте подключение к интернету.')
      }
      if (path.startsWith('media/') && resp.ok) return resp.blob()
      const json = await resp.json().catch(() => ({}))
      if (!resp.ok)
        throw Error(
          json.error?.message || (resp.status === 401 ? 'Войдите в аккаунт заново.' : 'Нет связи с чатом.'),
        )
      return json
    }
    function bubble(m, same, last) {
      const mine = m.author.id === owner,
        who = name(m)
      const color = Array.from(who).reduce((a, c) => a + c.charCodeAt(0), 0) % 6
      const [_, source, content] = m.message.match(/^↪ ([^\n]+)\n([\s\S]*)$/) || []
      const file = m.attachment,
        loaded = media.get(file?.id)
      const avatar = m.author.avatar?.dataUrl
      const face =
        typeof avatar === 'string' && /^data:image\/(png|jpeg|webp);base64,/.test(avatar)
          ? `<img alt="" src="${esc(avatar)}">`
          : esc(who[0]?.toUpperCase())
      const lines = (content ?? m.message).split('\n')
      const body = lines.map(line => {
        const book = line.startsWith('📖 ') && catalog().find(b => bookLine(b) === line)
        return book ? `<button class="book-message" data-chat="book" data-book="${book.id}"><img src="covers/${book.id}.webp" alt=""><span><small>На полке клуба</small><strong>${esc(book.title)}</strong>${esc(book.author)}</span>${icon('chevron-right',16)}</button>` : esc(line)
      }).join('\n')
      return `<article data-id="${esc(m.id)}" class="tone${color} ${mine ? 'mine' : ''} ${same ? 'grouped' : ''} ${last ? 'last' : ''}">
      ${!mine ? `<div class="ava">${last ? face : ''}</div>` : ''}<div class="bubble" tabindex="0" role="group" aria-keyshortcuts="Enter Space" aria-label="${esc(who)}">
      ${!mine && !same ? '<b>' + esc(who) + '</b>' : ''}
      ${source ? '<button class="quoted" data-chat="original">' + esc(source) + '</button>' : ''}
      ${file ? loaded || `<button class="download" data-chat="load">${icon('download', 17)} ${esc(labels[file.kind] || 'Файл')} · ${Math.ceil(file.sizeBytes / 1024)} КБ</button>` : ''}
      <span dir="auto">${body}</span><time>${stars.has(m.id) ? '★ ' : ''}${m.editedAt ? 'изм. ' : ''}${clock.format(stamp(m.createdAt))}${mine ? ' ✓' : ''}</time></div></article>`
    }
    function render(kind = '') {
      const bottom = near(),
        y = feed.scrollTop,
        h = feed.scrollHeight
      let date = ''
      const same = (a, b) =>
        a &&
        b &&
        a.author.id === b.author.id &&
        Math.abs(stamp(a.createdAt) - stamp(b.createdAt)) < 300000 &&
        day.format(stamp(a.createdAt)) === day.format(stamp(b.createdAt))
      const today = day.format(Date.now()),
        yesterday = day.format(Date.now() - 86400000)
      older.hidden = !before
      list.innerHTML =
        items
          .map((m, i) => {
            const d = day.format(stamp(m.createdAt))
            const div =
              d === date
                ? ''
                : `<div class="date"><span>${d === today ? 'Сегодня' : d === yesterday ? 'Вчера' : d}</span></div>`
            date = d
            return div + bubble(m, same(m, items[i - 1]), !same(m, items[i + 1]))
          })
          .join('') || '<div class="date"><span>Здесь пока тихо. Начните обсуждение!</span></div>'
      if (kind === 'older') feed.scrollTop = y + feed.scrollHeight - h
      else if (kind === 'down' || (bottom && !searching)) down()
      else feed.scrollTop = y
      if (searching) find(false)
      position()
    }
    function position() {
      jump.hidden = near()
      if (jump.hidden) unread = 0
      jump.querySelector('b').textContent = unread || ''
    }
    feed.onscroll = position
    async function sync(past = false) {
      if (local || loading || signal.aborted || sending || mutating || document.hidden) return
      loading = true
      older.disabled = true
      try {
        const result = await request(
          'messages?limit=40' + (past ? '&before=' + encodeURIComponent(before) : ''),
        )
        if (signal.aborted || sending || mutating) return
        if (!Array.isArray(result?.messages)) throw Error('Сервер чата вернул неполный ответ. Повторите попытку.')
        const batch = result.messages,
          first = !items.length,
          was = JSON.stringify(items)
        const earliest = stamp(batch[0]?.createdAt)
        const kept = past
          ? items
          : batch.length && result.nextBefore
            ? items.filter((m) => stamp(m.createdAt) < earliest)
            : []
        const incoming = batch.filter(
          (m) => items.length && stamp(m.createdAt) > stamp(items.at(-1).createdAt),
        )
        const merged = new Map([...kept, ...batch].map((m) => [m.id, m]))
        if (past || first || !kept.length) before = result.nextBefore
        items = [...merged.values()].sort(
          (a, b) => stamp(a.createdAt) - stamp(b.createdAt) || a.id.localeCompare(b.id),
        )
        if (problem.dataset.sync === 'true') {
          fail()
          delete problem.dataset.sync
        }
        if (!past && !near()) unread += incoming.length
        if (first || was !== JSON.stringify(items)) render(past ? 'older' : first ? 'down' : '')
        $('.chat-head small').textContent = 'Shelfcare'
      } catch (e) {
        if (!signal.aborted) {
          $('.chat-head small').textContent = 'Нет связи · повторяем'
          if (!items.length && !text.value) {
            fail('Не удалось загрузить чат. ' + e.message)
            problem.dataset.sync = 'true'
          }
        }
      } finally {
        loading = false
        older.disabled = false
      }
    }

    function go(id) {
      const el = list.querySelector('[data-id="' + CSS.escape(id) + '"]')
      if (!el) return
      el.scrollIntoView({ block: 'center', behavior: reduced() ? 'instant' : 'smooth' })
      if (!reduced())
        el.querySelector('.bubble').animate(
          [{ boxShadow: '0 0 0 4px #9282ec' }, { boxShadow: '0 0 0 0 transparent' }],
          { duration: 1200 },
        )
    }
    function find(scroll = true) {
      const q = search.value.trim().toLowerCase()
      hits = q
        ? items.filter((m) => (name(m) + ' ' + messageText(m)).toLowerCase().includes(q)).reverse()
        : []
      hit = Math.min(hit, Math.max(0, hits.length - 1))
      $('.lookup small').textContent = q ? (hits.length ? hit + 1 + '/' + hits.length : '0') : ''
      for (const el of list.querySelectorAll('.bubble mark')) el.replaceWith(el.textContent)
      for (const el of list.querySelectorAll('.match-current')) el.classList.remove('match-current')
      if (q) {
        for (const m of hits) {
          const row = list.querySelector('[data-id="' + CSS.escape(m.id) + '"]')
          row?.classList.toggle('match-current', m.id === hits[hit]?.id)
          for (const part of row?.querySelectorAll('.bubble > span, .bubble > b, .quoted') || []) {
            part.normalize()
            const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT)
            const nodes = []
            while (walker.nextNode()) nodes.push(walker.currentNode)
            for (const node of nodes) {
              const value = node.textContent, folded = value.toLowerCase()
              let from = 0, at = folded.indexOf(q)
              if (at < 0) continue
              const fragment = document.createDocumentFragment()
              while (at >= 0) {
                const mark = document.createElement('mark')
                mark.textContent = value.slice(at, at + q.length)
                fragment.append(value.slice(from, at), mark)
                from = at + q.length
                at = folded.indexOf(q, from)
              }
              fragment.append(value.slice(from))
              node.replaceWith(fragment)
            }
          }
        }
      }
      if (scroll && hits.length) go(hits[hit].id)
    }
    search.oninput = () => {
      hit = 0
      find()
    }
    function reply(m) {
      if (sending || editing) return
      quote = m
      changed()
      text.focus()
    }
    function originals(m) {
      const line = m.message.split('\n')[0]
      const target = items
        .slice(0, items.indexOf(m))
        .reverse()
        .find((a) => '↪ ' + name(a) + ' · ' + strip(a) === line)
      if (target) go(target.id)
      else toast('Оригинала нет в загруженных сообщениях')
    }
    function edit(m) {
      if (!editing) text.dataset.restore = text.value
      editing = m
      text.value = m.message
      clean()
      update()
      text.focus()
    }
    function clear() {
      if (editing) {
        editing = null
        text.value = text.dataset.restore || ''
      } else quote = null
      changed()
    }
    async function send() {
      if (sending || mutating || (!text.value.trim() && !attachment) || !$('.record').hidden) return
      const value =
        (!editing && quote ? '↪ ' + name(quote) + ' · ' + strip(quote) + '\n' : '') + text.value.trim()
      if ([...value].length > 1500) {
        fail('Сократите сообщение до 1500 символов вместе с цитатой.')
        return
      }
      sending = true
      fail()
      text.readOnly = true
      requestId ??= crypto.randomUUID()
      update()
      extra.hidden = true
      try {
        const id = editing?.id || requestId
        let sent
        if (local) {
          sent = editing
            ? { ...editing, message: value, editedAt: Date.now() }
            : {
                id,
                author: { id: owner, displayName: 'Вы' },
                message: value,
                createdAt: Date.now(),
                canDelete: true,
                canEdit: true,
              }
          if (attachment) {
            sent.attachment = { id, kind: attachment.wire.kind, sizeBytes: attachment.blob.size }
            sent.demo = attachment.blob
            media.set(id, display(sent.demo, sent.attachment.kind, store(sent.demo)))
          }
        } else {
          const body = editing
            ? { message: value }
            : { message: value, requestId, attachment: attachment?.wire }
          const result = await request(
            editing ? 'messages/' + encodeURIComponent(id) : 'messages',
            editing ? 'PATCH' : 'POST',
            body,
          )
          if (!result.message?.id) throw Error('Сервер не подтвердил отправку.')
          sent = result.message
        }
        if (signal.aborted) return
        const patch = !!editing
        if (items.some((m) => m.id === sent.id)) items = items.map((m) => (m.id === sent.id ? sent : m))
        else items.push(sent)
        if (local) demo = items
        if (patch) clear()
        else {
          clean()
          text.value = ''
          quote = null
          changed()
        }
        render(patch ? '' : 'down')
        if (!reduced() && !patch)
          list.lastElementChild?.animate(
            [
              { opacity: 0, transform: 'translateY(12px) scale(.96)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 230 },
          )
      } catch (e) {
        if (!signal.aborted) fail('Не отправлено. ' + e.message + ' Черновик сохранён, повторите отправку.')
      } finally {
        sending = false
        text.readOnly = false
        if (!signal.aborted) update()
      }
    }
    function menu(title, actions) {
      modal(closeTitle(title) + group(actions.map(([label, g], i) => ['option' + i, g, esc(label)])))
      sheet.querySelectorAll('.row').forEach(
        (el, i) =>
          (el.onclick = () => {
            sheet.close()
            actions[i][2]()
          }),
      )
    }
    async function remove(m) {
      mutating = true
      try {
        if (!local) await request('messages/' + encodeURIComponent(m.id), 'DELETE')
        if (signal.aborted) return
        items = items.filter((a) => a.id !== m.id)
        if (local) demo = items
        if (editing?.id === m.id) clear()
        if (quote?.id === m.id) clear()
        stars.delete(m.id)
        set(savedKey, [...stars])
        render()
      } catch {
        if (!signal.aborted) fail('Не удалось удалить сообщение.')
      } finally {
        mutating = false
      }
    }
    function actions(m) {
      if (sending || mutating) return
      const options = [
        [
          'Ответить',
          'reply',
          () => {
            if (editing) clear()
            reply(m)
          },
        ],
        [
          'Скопировать',
          'copy',
          async () => {
            try {
              await navigator.clipboard.writeText(messageText(m))
              toast('Скопировано')
            } catch {
              toast('Нет доступа к буферу обмена')
            }
          },
        ],
        [
          stars.has(m.id) ? 'Убрать из избранного' : 'В избранное на устройстве',
          'bookmark',
          () => {
            if (stars.has(m.id)) stars.delete(m.id)
            else stars.add(m.id)
            set(savedKey, [...stars])
            render()
          },
        ],
      ]
      if (m.canEdit && m.message) options.push(['Изменить', 'pen-line', () => edit(m)])
      if (m.canDelete)
        options.push([
          'Удалить',
          'trash-2',
          () =>
            menu('Удалить сообщение?', [
              ['Удалить для всех', 'trash-2', () => remove(m)],
              ['Отмена', 'x', () => {}],
            ]),
        ])
      menu(name(m), options)
      const excerpt = document.createElement('blockquote')
      excerpt.className = 'message-excerpt'
      excerpt.textContent = strip(m)
      sheet.querySelector('.sheethead').after(excerpt)
      const picker = document.createElement('div')
      picker.className = 'quickreply'
      for (const value of ['❤️', '🔥', '👏', '😂', '😮', '📚']) {
        const btn = document.createElement('button')
        btn.textContent = value
        btn.ariaLabel = 'Ответить ' + value
        btn.onclick = () => {
          sheet.close()
          if (editing) clear()
          reply(m)
          compose(value)
        }
        picker.append(btn)
      }
      sheet.querySelector('.group').before(picker)
    }
    const match = (target) => items.find((m) => m.id === target.closest('article')?.dataset.id)
    let press, holdTimer, ignoreClickUntil = 0
    const endPress = () => {
      clearTimeout(holdTimer)
      if (press) {
        press.bubble.style.removeProperty('--shift')
        press.bubble.classList.remove('tracking', 'ready')
      }
      press = null
    }
    signal.addEventListener('abort', endPress, {once:true})
    list.onpointerdown = e => {
      const bubble = e.target.closest('.bubble')
      if (!bubble || e.button !== 0 || !e.isPrimary || e.target.closest('button,a,audio,video,img')) return
      endPress()
      const message = match(e.target)
      press = {bubble, message, x:e.clientX, y:e.clientY, moved:false}
      holdTimer = setTimeout(() => {
        endPress()
        ignoreClickUntil = performance.now() + 650
        actions(message)
      }, 480)
    }
    list.onpointermove = e => {
      if (!press) return
      const dx = e.clientX - press.x, dy = e.clientY - press.y
      if (Math.abs(dy) > Math.abs(dx) + 6 || dx > 12) { endPress(); return }
      if (dx > -8) return
      clearTimeout(holdTimer)
      press.moved = true
      list.setPointerCapture(e.pointerId)
      press.bubble.classList.add('tracking')
      press.bubble.classList.toggle('ready', dx <= -48)
      press.bubble.style.setProperty('--shift', Math.max(-68, dx * .78) + 'px')
    }
    list.onpointercancel = endPress
    list.onpointerleave = () => { if (!press?.moved) endPress() }
    list.onpointerup = e => {
      if (press?.moved) {
        ignoreClickUntil = performance.now() + 450
        if (e.clientX - press.x <= -48) reply(press.message)
      }
      endPress()
    }
    list.oncontextmenu = (e) => {
      const m = match(e.target)
      if (m) {
        e.preventDefault()
        endPress()
        if (!sheet.open) actions(m)
      }
    }
    list.onkeydown = (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.bubble')) {
        e.preventDefault()
        actions(match(e.target))
      }
    }
    text.oninput = changed
    text.onkeydown = (e) => {
      if (
        e.key === 'Enter' &&
        !e.isComposing &&
        !e.shiftKey &&
        (!matchMedia('(pointer:coarse)').matches || e.metaKey || e.ctrlKey)
      ) {
        e.preventDefault()
        send()
      }
    }
    text.onfocus = () => {
      extra.hidden = true
      if (near()) down()
    }
    function tray(id) {
      if (!extra.hidden && extra.dataset.mode === id) {
        extra.hidden = true
        return
      }
      extra.dataset.mode = id
      extra.hidden = false
      extra.innerHTML =
        id === 'emoji'
          ? [
              '❤️',
              '🔥',
              '👏',
              '😂',
              '😍',
              '🥹',
              '👍',
              '🤍',
              '✨',
              '📚',
              '🤔',
              '💯',
              '👀',
              '📖',
              '☕',
              '🙌',
              '💜',
              '⭐',
              '😄',
              '🌿',
              '🤝',
              '💬',
              '🙂',
              '🌙',
            ]
              .map((v) => `<button data-emoji="${v}">${v}</button>`)
              .join('')
          : [
              ['library', 'book-open', 'Книга клуба'],
              ['pick', 'image', 'Фото и файлы'],
              ['voice', 'mic', 'Голосовое'],
              ['video', 'video', 'Кружок'],
            ]
              .map(([a, i, t]) => `<button data-chat="${a}">${icon(i)}${t}</button>`)
              .join('')
      if (near() || feed.scrollHeight - feed.scrollTop - feed.clientHeight < extra.offsetHeight + 80) down()
    }

    page.onclick = async (e) => {
      const t = e.target,
        cmd = t.closest('[data-chat]')?.dataset.chat,
        m = match(t)
      if (list.contains(t) && performance.now() < ignoreClickUntil) return
      if (t.matches('.sentphoto')) {
        modal(closeTitle('Фотография') + '<img class="lightbox" alt="Фото" src="' + esc(t.src) + '">')
        return
      }
      if (!cmd && m && !t.closest('audio,video,a,img') && !window.getSelection()?.toString())
        return actions(m)
      if (t.dataset.emoji) {
        text.setRangeText(t.dataset.emoji, text.selectionStart, text.selectionEnd, 'end')
        changed()
        return
      }
      switch (cmd) {
        case 'search':
          searching = true
          lookup.hidden = false
          search.focus()
          break
        case 'cancelSearch':
          searching = false
          search.value = ''
          find(false)
          lookup.hidden = true
          break
        case 'next':
        case 'prev':
          if (hits.length) {
            hit = (hit + (cmd === 'prev' ? 1 : -1) + hits.length) % hits.length
            find()
          }
          break
        case 'more': {
          const options = [
            ['Поиск в загруженных сообщениях', 'search', () => $('[data-chat=search]').click()],
            [
              'Избранное',
              'bookmark',
              () => {
                const links = items
                  .filter((m) => stars.has(m.id))
                  .map((m) => [strip(m), 'star', () => go(m.id)])
                if (links.length) menu('Избранное', links)
                else toast('Среди загруженных сообщений нет избранных')
              },
            ],
          ]
          if (local)
            options.push([
              'Выйти из демочата',
              'arrow-left',
              () => {
                preview = false
                enter()
              },
            ])
          else options.push(['Обновить', 'refresh-cw', () => sync()])
          menu('Книжный клуб', options)
          break
        }
        case 'dismiss':
          fail()
          break
        case 'send':
          send()
          break
        case 'older':
          sync(true)
          break
        case 'original':
          originals(m)
          break
        case 'clear':
          if (!sending) clear()
          break
        case 'down':
          down()
          break
        case 'remove':
          if (!sending) {
            clean()
            changed()
          }
          break
        case 'attach':
        case 'emoji':
          if (!sending) tray(cmd)
          break
        case 'book':
          act('info:' + t.closest('[data-book]').dataset.book)
          break
        case 'library':
          extra.hidden = true
          modal(closeTitle('Книга в сообщение') + '<div class="pick-books">' + catalog().map(b =>
            `<button data-pick="${b.id}"><img loading="lazy" src="covers/${b.id}.webp" alt=""><span><b>${esc(b.title)}</b><small>${esc(b.author)}</small></span></button>`
          ).join('') + '</div>')
          for (const b of sheet.querySelectorAll('[data-pick]')) b.onclick = () => {
            sheet.close()
            const selected = catalog().find(book => book.id === +b.dataset.pick)
            compose((text.value.trim() ? '\n' : '') + bookLine(selected) + '\n')
          }
          break
        case 'pick':
          extra.hidden = true
          file.click()
          break
        case 'video':
        case 'voice':
          if (!$('.record').hidden || editing || sending) return
          extra.hidden = true
          fail()
          capture(cmd === 'voice' ? 'voice' : 'videoNote', $('.record'), addFile, fail, signal)
          break
        case 'load': {
          const { id, kind } = m.attachment
          const trigger = t.closest('button')
          trigger.disabled = true
          try {
            const blob = await request('media/' + encodeURIComponent(id))
            if (signal.aborted) return
            validateAttachment(blob, kind)
            const html = display(blob, kind, store(blob))
            media.set(id, html)
            trigger.outerHTML = html
          } catch {
            trigger.disabled = false
            if (!signal.aborted) fail('Не удалось загрузить вложение. Попробуйте ещё раз.')
          }
          break
        }
      }
    }
    const resize = new ResizeObserver(() => {
      if (jump.hidden && !searching) down()
    })
    resize.observe(feed)
    update()
    if (local) {
      items = demo
      for (const m of items) if (m.demo) media.set(m.id, display(m.demo, m.attachment.kind, store(m.demo)))
      render('down')
    } else {
      sync()
      timer = setInterval(() => sync(), 6000)
      document.addEventListener('visibilitychange', () => sync(), { signal })
    }
    return {
      owner,
      compose,
      dispose() {
        controller.abort()
        clearInterval(timer)
        resize.disconnect()
        for (const url of urls) URL.revokeObjectURL(url)
      },
    }
  }
  return {
    enter,
    leave,
    account() {
      if ((session()?.user?.id || null) !== (channel?.owner || null)) {
        preview = false
        enter()
      }
    },
    compose(value) {
      if (channel) channel.compose(value)
      else {
        queued = value
        toast('Войдите в чат или откройте демочат, чтобы продолжить')
      }
    },
  }
}
