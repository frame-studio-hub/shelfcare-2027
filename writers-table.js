const WRITERS_COPY = `
  <div class="wt-shell">
    <button class="wt-close" type="button" aria-label="Закрыть страницу">×</button>
    <section class="wt-hero">
      <div class="wt-hero-copy">
        <span class="wt-eyebrow">SHELF CARE <i>✦</i> ПРОСТРАНСТВО ДЛЯ ТЕКСТА</span>
        <h2>Писательский <em>стол</em></h2>
        <p class="wt-lead">Книжный клуб ShelfCare с радостью анонсирует открытие «Писательского стола»!</p>
        <p>Эти встречи предназначены для всех, кто хочет поделиться своими произведениями и получить бережную обратную связь, а также для тех, кто только начинает свой путь в писательстве. Глава романа, стихотворение, эссе или рассуждение на любую тему — каждому найдётся место за общим столом.</p>
        <div class="wt-frequency"><span class="wt-frequency-mark">✎</span><span><b>Встречаемся раз в 2–3 месяца</b><small>В камерной и дружеской атмосфере клуба</small></span></div>
      </div>
      <figure class="wt-hero-image"><img src="./writers/table.webp" alt="Рабочий стол с ноутбуком, рукописями и заметками у окна"><figcaption>место, где начинается история</figcaption></figure>
    </section>
    <section class="wt-story">
      <figure class="wt-quote-image"><img src="./writers/just-write.webp" alt="Писательница работает над рукописью при свете свечи"></figure>
      <div><span class="wt-eyebrow">ПИСАТЬ · ЧИТАТЬ · РАСТИ</span><h3>У каждого текста есть <em>свой голос</em></h3>
        <p>Писательство — это не только способ выразить мысли и чувства, но и возможность лучше понять себя. Оно развивает креативность, помогает структурировать идеи и находить собственный голос. Каждое написанное слово — шаг к самовыражению.</p>
        <p>«Писательский стол» станет местом, где можно обсудить сомнения, услышать внимательные отклики и поддержать друг друга. Здесь не нужно быть профессионалом: достаточно любопытства, открытости и желания делиться.</p>
      </div>
    </section>
    <section class="wt-roles" aria-labelledby="wt-roles-title">
      <div class="wt-section-heading"><span class="wt-eyebrow">ДВА СПОСОБА БЫТЬ ЗА СТОЛОМ</span><h3 id="wt-roles-title">Выберите свою <em>роль</em></h3><p>Можно прийти со своим текстом или стать тем самым первым внимательным читателем.</p></div>
      <div class="wt-role-grid">
        <article class="wt-role wt-role-author"><span class="wt-role-no">01</span><span class="wt-role-icon" aria-hidden="true">✍</span><h4>Автор</h4><p>Если вы пишете и хотите обсудить свою работу — принесите главу, стихотворение, эссе или другой текст. Подойдёт и произведение, над которым вы только начали работать.</p><a href="https://www.instagram.com/shelfcare.by/" target="_blank" rel="noopener noreferrer">Подать заявку как автор <span aria-hidden="true">↗</span></a><small>Напишите организаторам в Direct: «Писательский стол — автор».</small></article>
        <article class="wt-role wt-role-reader"><span class="wt-role-no">02</span><span class="wt-role-icon" aria-hidden="true">☕</span><h4>Первый читатель</h4><p>Не пишете, но хотите участвовать? Читайте тексты, задавайте вопросы, делитесь впечатлениями и помогайте автору увидеть, как его история звучит для других.</p><a href="https://www.instagram.com/shelfcare.by/" target="_blank" rel="noopener noreferrer">Записаться первым читателем <span aria-hidden="true">↗</span></a><small>Напишите организаторам в Direct: «Писательский стол — читатель».</small></article>
      </div>
    </section>
    <section class="wt-photo-strip" aria-label="Атмосфера писательского стола">
      <figure><img src="./writers/author.webp" alt="Участница пишет за столом в тёплой атмосфере"><figcaption>найти время для своих слов</figcaption></figure>
      <figure><img src="./writers/coffee-notes.webp" alt="Чашка кофе, очки и рукописные заметки"><figcaption>заметки, вопросы и чашка кофе</figcaption></figure>
      <div class="wt-photo-note"><span>ПРИСОЕДИНЯЙТЕСЬ</span><p>Чтобы вдохновиться, обменяться идеями и, возможно, открыть в себе писательский талант.</p><a href="https://t.me/shelfclub" target="_blank" rel="noopener noreferrer">Клуб в Telegram ↗</a></div>
    </section>
    <footer class="wt-footer"><span>SHELF CARE · ПИСАТЕЛЬСКИЙ СТОЛ</span><b>Тексту нужно место. Вам — тоже.</b></footer>
  </div>`

let writersDialog
// Keep the header state in sync with the actual open navigation dialog.
const mainNavDialog=document.querySelector('body > dialog:not([id])')
function syncNavPopup(){
  const section=writersDialog?.open?'writersTable':
    mainNavDialog?.open&&mainNavDialog.classList.contains('library')?'reader':
    mainNavDialog?.open&&mainNavDialog.classList.contains('about')?'about':null
  const body=document.body
  if(section){if(body.dataset.navPopup!==section)body.dataset.navPopup=section}
  else if(body.hasAttribute('data-nav-popup'))delete body.dataset.navPopup
  for(const button of document.querySelectorAll('header nav button[data-popup]')){
    if(!['reader','about','writersTable'].includes(button.dataset.popup))continue
    const value=String(button.dataset.popup===section)
    if(button.getAttribute('aria-expanded')!==value)button.setAttribute('aria-expanded',value)
    if(!button.hasAttribute('aria-haspopup'))button.setAttribute('aria-haspopup','dialog')
  }
}
const navPopupObserver=new MutationObserver(syncNavPopup)
if(mainNavDialog)navPopupObserver.observe(mainNavDialog,{attributes:true,attributeFilter:['class','open']})
syncNavPopup()
function getDialog(){
  if(writersDialog)return writersDialog
  writersDialog=document.createElement('dialog')
  writersDialog.className='shelf-writers-dialog'
  writersDialog.setAttribute('aria-label','Писательский стол Shelf Care')
  writersDialog.innerHTML=WRITERS_COPY
  writersDialog.querySelector('.wt-close').addEventListener('click',()=>writersDialog.close())
  writersDialog.addEventListener('click',event=>{if(event.target===writersDialog)writersDialog.close()})
  document.body.append(writersDialog)
  navPopupObserver.observe(writersDialog,{attributes:true,attributeFilter:['open']})
  return writersDialog
}
function openWriters(){
  document.querySelector('dialog.menu[open]')?.close()
  const dialog=getDialog()
  if(!dialog.open)dialog.showModal()
  dialog.querySelector('.wt-close').focus({preventScroll:true})
}

function addMenuEntry(){
  const menu=document.querySelector('dialog.menu')
  if(!menu||menu.querySelector('[data-shelf-writers]'))return
  const button=document.createElement('button')
  button.type='button'
  button.dataset.shelfWriters='true'
  button.className='wt-menu-entry'
  button.innerHTML='<span aria-hidden="true">✎</span>Писательский стол'
  const about=menu.querySelector('[data-popup="about"]')
  if(about)about.after(button)
  else menu.append(button)
}

function addMeetingDetails(){
  const page=document.querySelector('dialog.meeting-page')
  if(!page||page.querySelector('.wt-meeting-note'))return
  const section=document.createElement('section')
  section.className='wt-meeting-note'
  section.setAttribute('aria-label','Подарки и участие во встречах')
  section.innerHTML='<span class="wt-meeting-gift" aria-hidden="true">✦</span><div><span class="wt-eyebrow">МАЛЕНЬКАЯ ТРАДИЦИЯ SHELF CARE</span><h3>На каждой встрече — <em>подарок</em></h3><p>Одна из сложившихся традиций нашего клуба — розыгрыш подарка каждую встречу. Обычно это книга, книжная канцелярия, блокноты, свечи и тому подобное.</p><p>Посещая встречи, читатели не только получают удовольствие от приятной компании и интересных обсуждений, но и пополняют свою библиотеку, открывают для себя новых авторов и их произведения и вдохновляются читать больше.</p><div class="wt-gift-gallery" aria-label="Примеры подарков на встречах"><figure><img src="./writers/gift-book.webp" alt="Книга «Щелкунчик и Мышиный король» и сумка Shelf Care" loading="lazy" decoding="async"><figcaption>Книги и подарки Shelf Care</figcaption></figure><figure><img src="./writers/gift-wrapped-book.webp" alt="Книга «Идиот» Фёдора Достоевского в подарочной упаковке" loading="lazy" decoding="async"><figcaption>Книжный сюрприз</figcaption></figure><figure><img src="./writers/gift-candle.webp" alt="Ароматическая свеча — уютный подарок для читателя" loading="lazy" decoding="async"><figcaption>Уютные мелочи для чтения</figcaption></figure></div><div class="wt-meeting-fee"><span>Взнос за каждую встречу</span><b>15 BYN</b></div></div>'
  const before=page.querySelector('.meeting-review-link,.meet-footer')
  if(before)page.insertBefore(section,before)
  else page.append(section)
}

document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-popup="writersTable"],[data-shelf-writers]')
  if(!trigger)return
  event.preventDefault()
  event.stopImmediatePropagation()
  openWriters()
},true)

const observer=new MutationObserver(()=>{addMenuEntry();addMeetingDetails()})
observer.observe(document.documentElement,{childList:true,subtree:true})
addMenuEntry()
addMeetingDetails()
