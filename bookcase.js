import { esc, icon, personal, pref, reduced } from './ui.js'

export function bookcase(container, strip, books, activeId, select, month, saved, open) {
  let index = Math.max(0, books.findIndex(book => book.id === activeId))
  container.innerHTML = `<section class="showcase" aria-label="Программа чтения 2027">
    <div class="case-stage" role="group" tabindex="0" aria-label="Книги на полке, перелистывайте стрелками">
      <div class="case-track">${books.map((b, i) => `<button class="volume" data-index="${i}" tabindex="-1" aria-label="${esc(b.title)}">
        <i class="leaves"></i><img draggable="false" src="covers/${b.id}.webp" alt=""><i class="binding"></i></button>`).join('')}</div>
      <div class="case-step" ${books.length < 2 ? 'hidden' : ''}>
        <button class="ic" data-step="-1" aria-label="Предыдущая книга">${icon('chevron-left',22)}</button>
        <button class="ic" data-step="1" aria-label="Следующая книга">${icon('chevron-right',22)}</button>
      </div>
    </div>
    <div class="case-info">
      <div class="case-caption" aria-live="polite" aria-atomic="true">
        <div class="case-month"></div>
        <h2></h2>
        <button class="case-author"><span></span>${icon('chevron-right',15)}</button>
      </div>
      <div class="case-actions">
        <button class="primary case-read">${icon('book-open',19)}<span></span></button>
        <button class="case-details">О книге</button>
        <button class="ic save-book"></button>
      </div>
    </div>
  </section>`
  strip.innerHTML = `<div class="case-strip">${books.map((b,i) => `
    <button class="tile" data-index="${i}" aria-label="Выбрать «${esc(b.title)}»">
      <span class="cover"><img loading="lazy" src="covers/${b.id}.webp" alt=""></span>
      <span class="by"><b>${esc(b.title)}</b><small>${esc(b.author)}</small></span>
    </button>`).join('')}</div>`
  const $ = selector => container.querySelector(selector)
  const stage = $('.case-stage')
  const row = strip.firstElementChild
  const volumes = [...container.querySelectorAll('.volume')]
  // Position stays fractional throughout a drag and an interrupted snap.
  const count = books.length
  const wrap = v => (v % count + count) % count
  let position = index, frame = 0, drag, suppress = false
  const around = d => count < 3 ? d : wrap(d + count / 2) - count / 2
  function draw(value) {
    position = value
    volumes.forEach((el,i) => {
      const x = around(i - value), d = Math.abs(x)
      const hidden = d >= Math.min(2.85, count >= 3 ? count / 2 : 3)
      if (el.hidden !== hidden) {el.hidden = hidden; el.setAttribute('aria-hidden',String(hidden))}
      if (hidden) return
      const a = Math.min(1,d), b = Math.max(0,d-1)
      const opacity = Math.max(0, Math.min(1-.14*d, (Math.min(2.85,count>=3?count/2:3)-d)*2))
      const y = 9*a + 4*b
      const angle = -11*(1-a) - Math.sign(x)*(34*a+13*b)
      el.style.transform = 'translate3d('+(-50+Math.sign(x)*(88*a+65*b))+'%,'+(-y)+'%,0) rotateY('+angle+'deg) scale('+(1-.26*a-.12*b)+')'
      el.style.opacity = opacity
      el.style.zIndex = 300 - Math.round(100*d)
      el.style.pointerEvents = opacity < .25 ? 'none' : ''
      if (el.getAttribute('aria-hidden')!==String(d>1.85)) el.setAttribute('aria-hidden',String(d>1.85))
    })
  }
  function settle(target) {
    cancelAnimationFrame(frame)
    const from = position, delta = target-from
    if (reduced() || Math.abs(delta)<.001) {draw(wrap(target));return}
    const start = performance.now(), duration = Math.min(445,175+Math.abs(delta)*145)
    function tick(time) {
      if (!stage.isConnected) return
      const p = Math.max(0,Math.min(1,(time-start)/duration))
      draw(p===1 ? wrap(target) : from + delta*(1-(1-p)**3))
      if (p<1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  function show(next, remember = true, destination) {
    index = wrap(next)
    const book = books[index]
    if (remember) select(book.id)
    const target = destination ?? (position+around(index-position))
    if (Math.abs(position-target)>2) position=target-Math.sign(target-position)
    settle(target)
    volumes.forEach((el,i)=>row.children[i].ariaPressed=String(i===index))
    const thumb = row.children[index]
    if (thumb.offsetLeft < row.scrollLeft || thumb.offsetLeft + thumb.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({left:thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2, behavior:remember && !reduced() ? 'smooth' : 'instant'})
    }
    $('.case-month').textContent = month(book.id) + ' 2027'
    $('.case-caption h2').textContent = book.title
    $('.case-author span').textContent = book.author
    $('.case-author').dataset.act = 'author:' + book.id
    const pos = pref(personal('place.' + book.id))
    $('.case-read span').textContent = pos ? 'Продолжить' : 'Читать'
    $('.case-read').dataset.act = 'read:' + book.id
    $('.case-details').dataset.act = 'info:' + book.id
    const mark = $('.save-book'), marked = saved().includes(book.id)
    mark.dataset.act = 'save:' + book.id
    mark.ariaPressed = String(marked)
    mark.ariaLabel = mark.title = marked ? 'Убрать закладку' : 'В закладки'
    mark.innerHTML = icon(marked ? 'bookmark-check' : 'bookmark')
    if (remember && !reduced()) {
      $('.case-caption').animate([{ opacity: .4, transform:'translateY(5px)' },{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'ease-out'})
    }
  }
  stage.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || drag) return
    suppress = false
    if (count === 1 || e.target.closest('.case-step')) return
    cancelAnimationFrame(frame)
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,base:position,px:e.clientX,t:e.timeStamp,v:0,
      width:Math.max(88,Math.min(270,volumes[index].offsetWidth*.88 || stage.clientWidth*.43))}
    e.target.setPointerCapture(e.pointerId)
  }
  stage.onpointermove = e => {
    if (e.pointerId !== drag?.id) return
    const dx = e.clientX-drag.x, dy=e.clientY-drag.y
    if (!drag.active) {
      const ax = Math.abs(dx), ay = Math.abs(dy)
      // A fingertip can drift vertically a few pixels before the user settles
      // on a direction. Do not throw away a whole slow swipe on that noise.
      // Leave native pan-y and pinch-zoom available until horizontal intent wins.
      if (ax < 2 || ax <= ay * 1.15) {
        if (ay >= 9 && ay > ax * 1.3) {suppress = true; finish(e,true)}
        return
      }
      stage.setPointerCapture(e.pointerId)
      drag.active = suppress = true
      stage.classList.add('moving')
    }
    const dt = e.timeStamp-drag.t
    if (dt>0) {
      const speed = (drag.px-e.clientX)/dt
      drag.v = dt>85 ? 0 : drag.v+(speed-drag.v)*(1-Math.exp(-dt/32))
      drag.px = e.clientX
      drag.t = e.timeStamp
    }
    const pos = drag.base - dx/drag.width
    drag.pos = count===2 ? Math.min(1, Math.max(0,pos)) : pos
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(()=>draw(drag.pos))
  }
  function finish(e, cancel) {
    if (drag?.id!==e.pointerId) return
    const done=drag
    drag=null
    stage.classList.remove('moving')
    cancelAnimationFrame(frame)
    if (done.pos!=null) draw(done.pos)
    if (!done.active || cancel) {settle(position+around(index-position));return}
    const v = e.timeStamp-done.t<75 ? done.v : 0
    let target = Math.round(position+Math.min(.68,Math.max(-.68,v*140/done.width)))
    if (count===2) target = Math.max(0,Math.min(1,target))
    show(target,wrap(target)!==index,target)
  }
  stage.onpointerup = e=>finish(e,false)
  stage.onpointercancel = e=>finish(e,true)
  stage.onlostpointercapture = e=>{
    // When capture moves from a cover to the stage the old target bubbles a loss.
    if (e.target === stage || !stage.hasPointerCapture(e.pointerId)) finish(e,true)
  }
  stage.onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      show(index + (e.key === 'ArrowLeft' ? -1 : 1))
    }
    if (e.key === 'Enter' && e.target === stage) open('info:' + books[index].id)
  }
  stage.onclick = e => {
    const button = e.target.closest('button')
    if (!button || (suppress && e.detail)) return
    if (button.dataset.step) show(index + Number(button.dataset.step))
    else if (+button.dataset.index === index) open('info:' + books[index].id)
    else show(+button.dataset.index)
  }
  row.onclick = e => {
    const button = e.target.closest('[data-index]')
    if (!button) return
    if (+button.dataset.index === index) open('info:' + books[index].id)
    else {
      show(+button.dataset.index)
      container.closest('.page').scrollTo({top:0,behavior:reduced()?'instant':'smooth'})
    }
  }
  show(index, false)
}
