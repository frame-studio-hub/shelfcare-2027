(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.querySelector(`meta[name="theme-color"]`),t=e.content,n={winter:`#f3eafa`,spring:`#f6e6eb`,summer:`#fff0d7`,autumn:`#f8e4d1`},r=12345,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``);function o(e,t){let n=[``,``,``],r=1440/e,a=``,o=``;for(let s=0;s<e;s++){let e=s*r,c=Math.round(32+t*22+i()*36),l=Math.round(8+i()*14),u=c-l;a+=`M`+e+` `+c+`l`+r/2+` -`+l+` `+r/2+` `+l+`v122h-`+r+`ZM`+(e+8)+` `+(u-3)+`h5v20h-5Z`,o+=`M`+e+` `+c+`l`+r/2+` -`+l+` `+r/2+` `+l+`M`+(e+7)+` `+(u-3)+`h7`;for(let t=0;t<5;t++)for(let a=0;a<Math.floor(r/12);a++)i()<.45&&(n[Math.floor(i()*3)]+=`M`+(e+a*12+5)+` `+(c+t*13+6)+`h4v7h-4Z`)}return`<path fill="${t?`#191a36`:`#38365a`}" d="${a}"/>
    <path fill="none" stroke="#e8c2ca" opacity=".26" d="${o}"/>
    ${n.map((e,t)=>`<path d="${e}" fill="${t===0?`#ffdc97`:`#ffa765`}" opacity="${[.92,.68,.31][t]}"/>`).join(``)}`}function s(){let e=a(3,e=>`<g class="starscape" style="animation-delay:-${e*2}s">
    ${a(44,e=>{let t=Math.floor(i()*1200),n=Math.floor(i()*370);return e%8==0?`<path transform="translate(${t} ${n})" d="M0-5Q0 0 3.5 0Q0 0 0 5Q0 0-3.5 0Q0 0 0-5Z"/>`:`<circle cx="${t}" cy="${n}" r="${(.45+i()*.78).toFixed(2)}" opacity="${(.4+i()*.6).toFixed(2)}"/>`})}</g>`);document.querySelector(`.intro`).insertAdjacentHTML(`beforebegin`,`<div class="dusk" aria-hidden="true">
    <svg class="firmament" viewBox="0 0 1200 390" preserveAspectRatio="xMidYMin slice" fill="#fff4cf">${e}</svg>
    <div class="moonlight"><svg viewBox="0 0 100 100" fill="#ae774c">
      <path opacity=".16" d="M9 40Q14 21 26 19Q32 18 31 27L36 31Q39 36 32 38Q26 45 15 44ZM35 19Q39 13 45 15L52 23L45 31Q39 33 35 28ZM46 44Q42 40 47 35L59 31L68 34Q74 40 69 44L58 48L50 46ZM68 63Q80 50 91 53Q94 58 86 64L76 78Q66 74 68 63Z"/>
      <g opacity=".13">${a(27,()=>`<circle cx="${Math.round(i()*100)}" cy="${Math.round(i()*100)}" r="${(1+i()*3.7).toFixed(1)}"/>`)}</g>
    </svg></div>
    <div class="beam"></div>
  <svg class="pendant" viewBox="0 0 210 218">
   <defs>
   <linearGradient id="brass"><stop stop-color="#573023"/><stop offset=".22" stop-color="#c7833b"/><stop offset=".46" stop-color="#fff4b1"/><stop offset=".64" stop-color="#be773b"/><stop offset="1" stop-color="#4b231b"/></linearGradient>
   <radialGradient id="silk" cy="80%" r="79%"><stop stop-color="#fffdd3"/><stop offset=".48" stop-color="#ffe199"/><stop offset=".82" stop-color="#e39645"/><stop offset="1" stop-color="#9c522c"/></radialGradient>
   <radialGradient id="bulb"><stop stop-color="white"/><stop offset=".65" stop-color="#fff3b5"/><stop offset="1" stop-color="#ffb251"/></radialGradient>
   </defs>
   <path stroke="url(#brass)" stroke-width="5" d="M104 -3L105 66"/>
   <g fill="url(#brass)"><ellipse cx="105" cy="55" rx="7" ry="10"/><path d="M89 83Q93 68 102 66H108Q117 68 121 83Z"/><rect x="83" y="78" width="44" height="9" rx="4"/></g>
   <path d="M12 169 Q39 157 53 118 Q67 84 89 84H121Q143 84 157 118Q171 157 198 169L193 178H17Z" fill="url(#silk)" stroke="#ecae61" stroke-width="2"/>
   ${a(17,e=>`<path d="M${89+e*2} 85 Q${63+e*5.25} 113 ${16+e*11.13} 171" stroke="${e%2?`#fff1b4`:`#9f5527`}" stroke-width="1.6" opacity=".43" fill="none"/>`)}
   <path d="M21 164Q105 151 189 164M77 89H133" stroke="#a45e2a" fill="none" stroke-width="2"/>
   <ellipse cx="105" cy="174" rx="94" ry="11" fill="url(#brass)"/><ellipse cx="105" cy="174" rx="89" ry="8" fill="url(#bulb)"/>
   <path d="M84 175Q87 206 105 206Q123 206 126 175" fill="url(#bulb)"/>
   <path stroke="#d2a059" stroke-width="1.5" stroke-dasharray="2 1" d="M166 181v30"/><circle cx="166" cy="211" r="4" fill="url(#brass)"/>
  </svg>
  </div>`),document.querySelector(`.stage`).insertAdjacentHTML(`beforeend`,`
    <div class="city" aria-hidden="true">
      <svg class="town" viewBox="0 0 1440 168" preserveAspectRatio="xMidYMin slice">
        ${o(36,0)}${o(24,1)}
      </svg>
    </div>
    <div class="booklight" aria-hidden="true"></div>`)}function c(){let r=document.body.dataset.view===`summer`,i=document.body.classList.contains(`night`);e.content=r?`#fff4d8`:i?`#17162e`:n[document.body.dataset.season]||t,i&&!r&&!document.querySelector(`.dusk`)&&s();let a=i&&!r;for(let e of document.querySelectorAll(`[data-night]`))e.setAttribute(`aria-pressed`,String(a)),e.title=a?`Вернуть дневной свет`:`Режим «Вечер»`,e.setAttribute(`aria-label`,e.title)}var l=new MutationObserver(c);l.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-view`,`data-season`]}),l.observe(document.querySelector(`dialog`),{attributes:!0,attributeFilter:[`class`]}),c();var u=`https://docs.google.com/forms/d/e/1FAIpQLSfzrT4rYLhPbKrO2Wk0yyDlez8cvSyX8XdkVtuoCubxiyxu6Q/formResponse`;function d(e){e(`panel letter`,`<button class="backlink" data-popup="reviews"><i data-lucide="arrow-left"></i>Отзывы</button>
  <div class="postmark" aria-hidden="true"><span>shelfcare</span><i data-lucide="book-open"></i><small>BOOK CLUB</small></div>
  <svg aria-hidden="true" class="stamp-lines" viewBox="0 0 90 45" fill="none" stroke="currentColor"><path d="M1 9q11-8 22 0t22 0t22 0t22 0M1 17q11-8 22 0t22 0t22 0t22 0M1 25q11-8 22 0t22 0t22 0t22 0M1 33q11-8 22 0t22 0t22 0t22 0"/></svg>
  <h2>Письмо <em>клубу</em></h2>
  <form class="review-form">
    <label for="impression">Что запомнилось на встрече?</label>
    <div class="ruled"><textarea id="impression" maxlength="1500" required placeholder="Хочу поделиться…"></textarea><output aria-live="off">0 / 1500</output></div>
    <div class="signing"><button type="button" aria-pressed="true" data-sign="no"><i data-lucide="eye-off"></i>Анонимно</button><button type="button" aria-pressed="false" data-sign="yes"><i data-lucide="pen-line"></i>С именем</button></div>
    <input maxlength="60" name="author" aria-label="Имя или псевдоним" autocomplete="off" placeholder="Имя или псевдоним" hidden disabled>
    <div class="write-end"><small>Письмо для организатора. <br>На сайте его не увидят.</small><button type="submit" class="primary">Отправить отзыв <i data-lucide="arrow-up-right"></i></button></div>
    <div role="status"></div>
  </form>
  <div class="received" hidden><div class="envelope"><i>♡</i></div><h3>Спасибо за письмо!</h3><p>Мы отправили отзыв через Google Формы. Сервис не сообщает сайту, дошло ли письмо.</p><button class="primary" data-close>К полке</button></div>`);let t=document.querySelector(`.review-form`),n=t.querySelector(`textarea`),r=t.elements.author,i=t.querySelector(`[type=submit]`),a=t.querySelector(`[role=status]`);function o(){n.setCustomValidity(n.value.trim()?``:`Напишите пару слов о встрече.`),r.setCustomValidity(r.disabled||r.value.trim()?``:`Укажите имя или выберите «Анонимно».`),t.querySelector(`output`).textContent=n.value.length+` / 1500`}t.oninput=o,t.querySelectorAll(`[data-sign]`).forEach(e=>e.onclick=()=>{r.hidden=r.disabled=e.dataset.sign===`no`,r.required=!r.disabled,t.querySelectorAll(`[data-sign]`).forEach(t=>t.setAttribute(`aria-pressed`,t===e)),r.disabled||r.focus(),o()}),t.onsubmit=async e=>{if(e.preventDefault(),o(),i.disabled||!t.reportValidity())return;let s=new URLSearchParams({"entry.529883887":n.value.trim()});r.disabled||s.append(`entry.217347991`,r.value.trim()),i.disabled=!0,a.textContent=`Отправляем письмо…`,t.querySelectorAll(`input,textarea,[data-sign]`).forEach(e=>e.inert=!0);try{await fetch(u,{method:`POST`,body:s,mode:`no-cors`,credentials:`omit`,referrerPolicy:`no-referrer`,signal:AbortSignal.timeout(2e4)}),t.hidden=!0;let e=t.nextElementSibling;e.hidden=!1,e.querySelector(`button`).focus({preventScroll:!0})}catch{a.textContent=`Не удалось подтвердить отправку. Проверьте соединение и попробуйте снова.`,i.disabled=!1,t.querySelectorAll(`input,textarea,[data-sign]`).forEach(e=>e.inert=!1)}}}function f(e,t,n,r,i){e(`panel rendezvous`,`<button class="backlink" data-popup="reader"><i data-lucide="arrow-left"></i>Моя полка</button>
  <h2>Свидание <em>вслепую</em></h2>
  <div class="pills">${n.map(([e],t)=>`<button data-mood="${t}" aria-pressed="${r===t}">${e}</button>`).join(``)}</div>
  <div class="gift-space" data-parcel="${r}">
  <svg class="orbit-print" viewBox="0 0 560 410" aria-hidden="true" fill="currentColor">
   <g><path d="M78 80q2 18 14 18-12 1-14 18-2-17-14-18 12 0 14-18M475 292q1 19 14 20-13 1-14 20-1-19-14-20 13-1 14-20"/>
     <circle cx="39" cy="153" r="2"/><circle cx="511" cy="262" r="2"/><circle cx="64" cy="121" r="2.5"/></g>
   <g><path d="M473 60q2 13 10 13-8 1-10 13-1-12-10-13 9 0 10-13M90 290q1 14 10 15-9 0-10 14-1-14-10-14 9-1 10-15"/>
     <circle cx="57" cy="298" r="2"/><circle cx="497" cy="95" r="2"/></g>
   <path d="M93 58Q-25 131 76 266m405-155q101 101 5 160" stroke="currentColor" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/>
  </svg>
  <div class="present">
    <button class="prize" data-book="${t.id}" aria-label="Открыть книгу" disabled><img src="${t.cover}" data-mini="${t.id}" alt="" fetchpriority="high" decoding="async"></button>
    <div class="wrap-paper">
      <div class="fold west"></div><div class="fold east"></div><div class="fold north"></div><div class="fold south"></div>
      <div class="tag"><small>✦　 shelfcare 　✦</small>${i.split(` · `).map(e=>`<span>${e}</span>`).join(``)}</div>
      <div class="ribbon lhs"></div><div class="ribbon rhs"></div>
      <div class="seal"><i data-lucide="${[`book-open`,`moon`,`stars`,`heart`,`sun`][r]}"></i></div>
      <div class="tear" aria-hidden="true">${Array.from({length:12},(e,t)=>`<i style="--t:${t*30+10}deg;--s:${.58+t%5*.16};--p:${t%3*41}ms"></i>`).join(``)}</div>
    </div>
    <button class="touch-wrap" data-unwrap aria-label="Снять обёртку"></button>
  </div>
  </div>
  <div class="before-gift"><button class="primary" data-unwrap>Снять обёртку <i data-lucide="stars"></i></button></div>
  <div class="reveal" hidden><button data-book="${t.id}"><strong>${t.title} ↗</strong><span>${t.author}</span></button></div>
  <button class="again" data-mood="${r}"><i data-lucide="refresh-cw"></i>Выбрать другую книгу</button>`);let a=document.querySelector(`.rendezvous`),o=a.querySelector(`.prize img`),s=a.querySelector(`.present`),c=o.decode().catch(()=>{}),l=s.querySelector(`.tag`);function u(){if(!l.isConnected||!l.offsetWidth)return;l.style.removeProperty(`font-size`);let e=[...l.querySelectorAll(`span`)],t=Math.min(...e.map(e=>e.clientWidth/e.scrollWidth));t<1&&(l.style.fontSize=parseFloat(getComputedStyle(l).fontSize)*t*.98+`px`)}let d=new ResizeObserver(u);d.observe(l),document.fonts.ready.then(u);let f=new MutationObserver(()=>{s.isConnected&&a.open||(d.disconnect(),f.disconnect())});f.observe(a,{childList:!0,attributes:!0,attributeFilter:[`open`]});async function p(){if(s.classList.contains(`opening-gift`))return;a.querySelectorAll(`[data-unwrap]`).forEach(e=>e.disabled=!0),s.classList.add(`opening-gift`),a.querySelector(`.before-gift button`).textContent=`Распаковываем…`;let e=s.querySelector(`.wrap-paper`).getAnimations().find(e=>e.animationName===`parcel-out`);if(await Promise.all([Promise.race([c,new Promise(e=>setTimeout(e,1450))]),e?.finished.catch(()=>{})]),!s.isConnected||!a.open)return;if(!o.naturalWidth){let e=o.cloneNode();o.src=t.mini,e.src!==o.src&&e.decode().then(()=>{o.isConnected&&(o.src=e.src)}).catch(()=>{})}s.classList.add(`uncovered`),a.querySelector(`.before-gift`).hidden=!0,a.querySelector(`.reveal`).hidden=!1,a.querySelector(`.prize`).disabled=!1,o.alt=t.title,a.querySelector(`.prize`).setAttribute(`aria-label`,`Открыть книгу «`+t.title+`»`);let n=a.querySelector(`.reveal button`);n.focus({preventScroll:!0}),n.getBoundingClientRect().bottom>a.getBoundingClientRect().bottom&&n.scrollIntoView({block:`nearest`,behavior:matchMedia(`(prefers-reduced-motion:reduce)`).matches?`instant`:`smooth`})}a.querySelectorAll(`[data-unwrap]`).forEach(e=>e.onclick=p)}var p=`Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь`.split(` `),m=[[`Служба доставки книг`,`Карстен Хенн`,`Современная проза`,`Каждый вечер Карл Кольхофф разносит книги постоянным читателям. Он придумал для каждого литературное имя и точно знает, кому какая история нужна. Однажды на его маршруте появляется девятилетняя Шаша и решает, что теперь они будут ходить вместе.`,`Какую книгу вы бы отнесли человеку, о котором знаете только то, что он читает?`],[`Верные враги`,`Ольга Громыко`,`Фэнтези`,`Оборотень Шелена оказывается в одной компании с теми, кто привык охотиться на таких, как она. Общая дорога требует доверия, а старые обиды и острый язык Шелены совсем этому не помогают.`,`Когда вынужденный союз превращается в дружбу?`],[`Честь`,`Трити Умригар`,`Социальный роман`,`Журналистка Смита возвращается в Индию и берётся рассказать историю Мины. Брак с человеком другой веры обернулся для Мины трагедией. Чем внимательнее Смита слушает её, тем труднее ей молчать о собственной семье.`,`Кто вправе рассказывать чужую историю?`],[`Я исповедуюсь`,`Жауме Кабре`,`Исторический роман`,`Пока память ещё служит ему, Адриа Ардевол пишет письмо любимой женщине. В нём детство в Барселоне переплетается с судьбой старинной скрипки, которая на протяжении веков переходила из рук в руки.`,`Можно ли унаследовать ответственность за чужой поступок?`],[`Крёстный отец`,`Марио Пьюзо`,`Криминальная сага`,`В день свадьбы дочери Вито Корлеоне принимает просителей. Любую услугу здесь однажды придётся вернуть. Его младший сын Майкл хочет жить по другим правилам, но вскоре именно ему предстоит решить судьбу семьи.`,`В какой момент верность семье становится оправданием?`],[`Рассказчица`,`Джоди Пиколт`,`Историческая проза`,`Сейдж печёт хлеб по ночам и сторонится людей. Подружившись с пожилым Йозефом, она узнаёт его давнюю тайну. Чтобы ответить на его просьбу, Сейдж обращается к воспоминаниям своей бабушки, пережившей Холокост.`,`Можно ли простить человека от имени других?`],[`Жерминаль`,`Эмиль Золя`,`Социальный роман`,`Этьен Лантье приходит в шахтёрский посёлок в поисках работы. Он спускается под землю вместе с семьёй Маэ и видит, как трудно им прокормиться. Когда меняются расценки на труд, в посёлке начинается забастовка.`,`Как меняется наше отношение к Этьену по ходу забастовки?`],[`Солярис`,`Станислав Лем`,`Научная фантастика`,`Психолог Крис Кельвин прибывает на станцию над планетой, покрытой живым океаном. Экипаж ведёт себя странно, а вскоре в каюте Криса появляется женщина, которую он потерял много лет назад.`,`Чего Кельвин на самом деле ждёт от контакта с океаном?`],[`Велнесс`,`Нейтан Хилл`,`Современный роман`,`В Чикаго девяностых Джек и Элизабет наблюдают друг за другом из окон соседних домов. Спустя двадцать лет у них есть сын, планы на новую квартиру и очень разные версии того, что случилось с их любовью.`,`Какие истории пара рассказывает себе, чтобы остаться вместе?`],[`Сирены Титана`,`Курт Воннегут`,`Сатирическая фантастика`,`Миллионер Малаки Констант привык полагаться на удачу. Загадочный путешественник предсказывает ему маршрут через Марс и Меркурий до спутника Сатурна. Каждая попытка свернуть с пути приближает исполнение пророчества.`,`Что остаётся от свободы выбора в мире Воннегута?`],[`Жёлтые обои. Женландия`,`Шарлотта Перкинс Гилман`,`Рассказ и утопия`,`Героине «Жёлтых обоев» запрещают писать и предписывают полный покой. В «Женландии» трое путешественников попадают в страну, которую женщины веками строили сами. Две истории о том, кому принадлежит право решать, как женщине жить.`,`Где в этих историях проходит граница между заботой и контролем?`],[`Невидимые женщины`,`Кэролайн Криадо Перес`,`Нон-фикшн`,`От расписания транспорта до размеров смартфонов и медицинских исследований. Криадо Перес разбирает, как отсутствие данных о жизни женщин влияет на повседневные решения, которые касаются всех.`,`Какую привычную деталь своего города вы заметили после чтения?`],[`Плохие девчонки Древней Греции`,`Лиззи Тиффин`,`Мифология`,`Что станет с древнегреческими мифами, если в центре рассказа окажутся богини, царицы и чудовища, которым обычно достаются вторые роли? Лиззи Тиффин с юмором пересказывает знакомые сюжеты от Медузы до Геры.`,`Чья история сильнее всего изменилась вместе с точкой зрения?`],[`Тоже Эйнштейн`,`Мари Бенедикт`,`Биографический роман`,`Милева Марич приезжает в Цюрих изучать физику и знакомится с Альбертом Эйнштейном. В художественной версии её биографии научные амбиции, любовь и семейные ожидания всё чаще вступают в конфликт.`,`Каким вы представляете равноправное творческое партнёрство?`],[`Жена башмачника`,`Адриана Трижиани`,`Семейная сага`,`Энца и Чиро встречаются в итальянских Альпах, а затем по разным причинам уезжают за океан. В Нью-Йорке Энца пробивает себе дорогу от швейной мастерской до оперного театра. Их пути продолжают пересекаться.`,`Как меняется представление Энцы о доме?`],[`Три любви`,`Арчибальд Кронин`,`Психологический роман`,`Люси Мур умеет отдаваться одному чувству без остатка. Муж, сын, вера поочерёдно становятся центром её жизни. С каждым новым увлечением всё труднее разглядеть желания тех, ради кого она старается.`,`В каких эпизодах самоотверженность Люси становится властностью?`],[`К востоку от Эдема`,`Джон Стейнбек`,`Семейная сага`,`В калифорнийской долине Салинас переплетаются судьбы Трасков и Гамильтонов. В каждом поколении братья борются за родительскую любовь, вновь разыгрывая древнюю историю Каина и Авеля.`,`Кому из героев удаётся выйти из семейного сценария?`],[`Долорес Клейборн`,`Стивен Кинг`,`Психологический триллер`,`Долорес подозревают в гибели женщины, за которой она много лет ухаживала. В полицейском участке Долорес решает рассказать всё по порядку, начиная с давнего солнечного затмения и смерти собственного мужа.`,`Как меняется доверие к Долорес, пока она говорит?`],[`Собор Парижской Богоматери`,`Виктор Гюго`,`Исторический роман`,`Париж, 1482 год. На площади танцует Эсмеральда, с колоколен за ней наблюдает Квазимодо, а в стенах собора архидьякон Фролло пытается совладать со своей одержимостью. У каждого из них свой Париж.`,`В каких сценах собор становится самостоятельным героем?`],[`Медвежий угол`,`Фредрик Бакман`,`Социальный роман`,`Для маленького шведского города победа юниорской хоккейной команды стала последней надеждой на будущее. После одной вечеринки жителям предстоит решить, чем они готовы пожертвовать ради долгожданного успеха.`,`Кто первым решается нарушить общее молчание и почему?`],[`Фарфор`,`Юрий Каракур`,`Сборник рассказов`,`Попутчики в поезде, пожилые соседи, дети и родители встречаются на страницах коротких рассказов. Каракур всматривается в крошечные бытовые подробности, за которыми внезапно проступает целая жизнь.`,`Какая деталь из рассказов осталась с вами дольше всего?`],[`Театр`,`Сомерсет Моэм`,`Психологический роман`,`Джулия Ламберт привыкла к полным залам и умеет вызвать у публики любую эмоцию. Роман с молодым поклонником застаёт её врасплох. Теперь даже наедине с собой ей трудно понять, когда заканчивается спектакль.`,`Перед кем Джулия может позволить себе не играть?`],[`Соловей`,`Кристин Ханна`,`Исторический роман`,`В оккупированной Франции две сестры выбирают разные способы сопротивления. Вианна старается уберечь дом и дочь, Изабель прокладывает опасный путь через Пиренеи. Обеим приходится хранить тайны.`,`Какой поступок сестёр изменил ваше представление о смелости?`],[`О дивный новый мир`,`Олдос Хаксли`,`Антиутопия`,`В Мировом Государстве каждому с рождения отведено место, а от грусти есть универсальное средство. Джон, выросший на Шекспире вдали от цивилизации, впервые видит эту систему в действии.`,`От чего жители этого мира отказались в обмен на счастье?`]],h=[[568,900],[578,900],[604,900],[672,1e3],[590,900],[570,900],[569,900],[575,900],[573,900],[572,900],[587,900],[610,900],[609,900],[605,900],[585,900],[574,900],[575,900],[575,900],[575,900],[810,1260],[572,900],[575,900],[592,900],[575,900]],g=m.map(([e,t,n,r,i],a)=>({width:h[a][0],height:h[a][1],mini:[`data:image/webp;base64,UklGRlQXAABXRUJQVlA4IEgXAABwYwCdASqOAOEAPpU+mkmloyIoqVSNeRASiUAYV16zTGEtUUfW256ftwhzpLlaeY/8Pw781vxL3K9hXNH2Aal/dP+59af+B3//KnUC9ub+KAf9K/uHnE/Xf9D0j+zP/S9wD+efuh6/f8/xZPxX/C9gX+ff4L1gP8vyVfWfsI/sB1r/3d9oBwSuxcHVNNUndonJWvZe23l1PBTC1oOFY4IOO+UCj8sBNS6zUj4sLJBABGV6DDtcIemfRHz3C+vOk8w7wDyeYWoa/yp0RVF5g0w32KiG/7ja0JQ4uyFd+P1RLGckDvJ6CLvjKyFdT9v7YJnaVnbJbfXNApI/OQDP4OPbsX2uu+poUiB8mqnXRetxCsH23PdxtP1iIf+7S+qu2u3UQfWqCnq4uJfOnKJegBdTaYM0w6ZMhGAJzH3EsEOsq1sWK1agDB2Gh4gPbjbeQrsMTkZdW1J4M6teoDlRrVm7FGZVt6DpDKtF2bGLEN0nY+HBNU2hS25HDTQ8L7Km+7eUa1XeTy5MnSaaUL1friq7PDa+vK1hYTAveU7uqF2U4L4Hx9T+bNitLBTwghOnvWopZJGy3rf25oXGtOKuEqe1XSgQ2/NtUj87wjl0eZbfdD4Ia5H2BSLMErrPrMHlhLv/7jomV/3ixkeqZdIMOYQqBrYnE6Wh24nfx+/WMkK0tciNwZbHcT0oHryjPKTcGMrV0N8oJiZpLQa044QGuclUift4tpN0nKxZylsDqyn4UfEJ8jBgqcr79caQi6EtFL0f7m97De9fLyXwYcfTU8oqAUGZ2TeUpqrzns/3+xyWfhbYq62sBdSEqi06cTBrCVPmcrv9rcaGRURI7luitrSEXwnDqFiBggXyDM7pW2SV4IIpu25HGo+IKgfir8fAPjBuRmZhT6vQZnB00045gGaRnC8hVh2n7c4ap31krSwDnd20d55UIev+DqpsuyuEA5RJxY/sqdz2BuvM2UKmZkxgpEvzYkpt/X6BBYRm5fVxH7ezTufmJHciFLts6RPkN4SMbD9cK0IwCDooLrC+vh79iO955LLeHEgUJOgnIC65xVvcNwAA/vj+fzPptOGRE+4bx/NCcOagX0XVlVrT2cOm86ntqTaN9HCk4M4tR3aoqa/5FVM2hLLPtKXtGer+D8dmS7NpMrwI9mvBqsN9EvkBnphicbIVHCaTpzAcj5og3lX6DZhOqRb2hwDPn3epSUQG1912VZE0J+QpbBweMN2sE4T1mR4K5Xjbye5gpIpZjQC7JnsR28R8L7pLnEcXF1XcSfUXDu4mw/pmjVz1h8vXosBdS9yd4zizC/ei7LeF4nnZhpxk4CM1/x3PWjGlOCKf+GKpdDAlfPfd0++XxNHI3Pg8CwNjGMhbcwJ7tkYalkSEOK1CgZwmjxgvsSvBQEjzn6sSfIAdlvGmEybLyzA9BYMxZfcpDSnqJ77Yk6UFSn7iQtvJFypfjBif51JmHqIIthU7pYxv3XH7luVQbMhQ7jkBpXHgBEFCRkiOgId4qSMlyAlxO9Eh+a9JO8CIeOtsH8J5mC0T2I5/YULo83pbjh804NVKiaH6ffvvlVT48UX4H66Q2bqAbvSC8a8xMmEuy75pXIfhGz+m4Llhd20MVcDdVsa238gcnMFzoQPQ7R2izQ4ZEHzdY5v7aSBWGtUANWWmZU86d3BbnXE6QigR224goTjF5ZNvM6BaptFpynhsjD0x7eJkw3BClp47yUV4qkY8bakmRH5KzTIL6PMXmPkMsmef62G7VXF4A/hlDjT0nVncEFPLmR6RRU5jC1QuoV2su6c+oJ8R5Hu7/0+WM+ke1pLzvi/bo409pTcwJvelEeBfN0mH9Q7BIDGdY3HYYOKBy/8IkVbmatqeEP696krY5XKFwQs5Gv4ExLHbaoN5EfefYYrRrzvG8DBTlqVctGclRq10MsFXafIL4K88b/Ov9by1Q4nrMJs8K1mXF3Wb9+adP2eKnYE04vgnnI+fdLFytvytqf+otGvZxvJrylfDGUpCIKTvFaBepTRvqo/OZhyCVF3zVF4Wxa+BMWrv9YiNhYi7UIK+ZPP9S8GuE+GgEtBBGtbIFDOARUC1baBNyyhfFIg98X5jjEOm15aMiWNiYo4PyD+y0kPcvnJ+sWDTMvLhlZeTjH9N0EVi0YxZuYNJLolp6rdT02TM1Ar383JX5OTTDg3T/dTFEqcXNbH11cXir3dT9ZfurmLwu7bB8WnUbr8yRhxYd2KmTge5J4ETp3+XFGGvtaYWZs7LUhZrojL9qXAa/vXYLhdYOtP1k3fnlpbUoTJt2hDyLgc0on2NvHUaNiSTEZ/j9/mjaFXM3feF4byVNeN9v9M2LnpRZQsyR3AWpVsmbg7CG+qZtOcPh5L6NQeZsAJ7V0zmvpxiyRJpEFRM44nYKgUb6x+nPKtzXJ1nIsfIs9T2lW4pVz96yusSIhw9i3m3TBkynpfPRf54l2eG0AQ9n89cPt3gBtveIFnTTKOw1xowHJDUUmhMs9JqETf8NcssVlFDxhPR2toOO8fZTBN9aWHW4BQHAd/F313Tdm8TZZjgGBslcAlwcUsQI/x1P/isIOO+Bzrb0PozI8OR7ZDC9WmkVtXaq7gh4H88kq82P8R8G9W8Fcc6Y/NxpQI5Ha+IIWTmg8earS0VfnT0XzggKbUuSlPLuThuhCENMeOREBL6kBHQ2bwRG3j7RaXe14phS8qMd1V+U5xkA5c59aT1FQDmU4D4l4HJir43EAWMhIcBoMyUhOhUL5ZsbWkCPZZZfKZGCVqR7VmACsQ89cFzXj8kbO3yq+ynzbRiZbaXgMubV0lDdeQG25xE2OA8E0alJTEWKUdBr7wXJh9/jQcphZBKCs+tqEyft2L30I9JJbsiX85mNM8uBLM0BkXX9TS6JpwKLEACiiWBsBN1tX+W+6ksmY0bNLxM8AlUJRRgAtUjVCtgkSYd7RLXs6FmQ4YFsaNhBti7ex2LEEMYuSmEXrBf+WOl4MRc8Fivm+NMTg2OmpIZ0BTp8X3zF78aBX9q6aFZx6utDyNMBJZPF2tscoQMRgciAzvQTIxMhgZY/glT+HIvPyiDvWnn9lqc4GfhflS0rWC5L42KJ5g8RLj9Hw9SXeKGZr7aaWoe+kovKXeL9RACZDMHcT+x56FMvOz+7wOS4oVAVR23d4l7B32CZejXmHrrvEBdgW1l9XA7Hjk4Wk/K4CaKW/3kw1rYu5AGuAz4IeW/L4OOj70RLu2MW0pvg7BoDAAt0h67dBjHong1P+cN98v6ztsosgoQnPrOm9A6mzJX7JKcZJ4U4oYsCZaU4561UWrlokxjd9rU4cQvTXJBb3FupvXkrB4YLIOe9YR3fW5sO8LXmaoA92pAer78OsFq9Wf/YFAiA82GgDhmSvbiUbjItyuMeh940LtQZXffZd+PA2GSTy1puXdWTPHcZn95hsasXjd3YD2Vcv1X/66fZ+Z+WsAquISbiW5z0hXVTnauRw1aFq7k4dKdT0V7oj+QAHxMeHpSUBR298NTpyajvFegjxNOV5vxWxFZSgYNzuApQaZjNlXXba3tSMlfP8KAsewppu7SrH2Irm/Qks0QxBh6dXOB7ZzgDFDOmlI/Mv6bDcPtYYUVwVP3OMOIQMuv2fKhbURfqqCRspTWwWbHfi3k1gAlPanTz9lwfsrriYj0yxTpwhxt9j05MfQJAdjWqFHw32IrxYMm8k9IHshjjAtCamatzqlibKKvRcCN8ZpdHOVhVaPnsfXThUls5gpcXW6jCr/u++y1OcEiE6tNAVrjo4dlyMca7O6Xm0McCcXX1kBLYFWz7v2o/A2oCmesl7OGYA50ZksVzM1kzbAOsbKOG0TtY/ZWHrpRtpEy5RtnlkdXyw9fckAPExcPLduybnUvQ6aWUv6UMBorJ4uMur4OBP6f0bWWeb3bMcacitnyRIuHFo/aG7DIXrDsk7vnED6PNR0SDLPpkXWA3J+AxV+8/kVU7ujpz3SfPuzX3iTRfWl7mYlfpRwKZTp4BX4wAAuLcLsiUgsllVF5SmoNa6IqZxo52BqP62lnzdoqob9Zk271v2W6ii7Wa0SIwLsTcXUkebbwE/FeLI3MvH/whb6SSdweh9BseF1k0TugfPevOQXLYJBOFT/O39xUrRKy4exE3uLn9blPW4hPv5AmSyZtgGMpr4JpcJcs0jp7+SbVUcmkJ+4/zwSqdgNmosHe6jXLbn+/f3s9k9mTUNB2d0NGKNT7R/+tugU+I/BQyARSdeHtj0DFXwULUQbSsNkVXlKtlngFtRtHv/bL9bYtLPn5tcH8wxxUY8Cq8r1k/2NG+6yDY9jjFg1HKxJ2eXJN1/AUxcg3pj4m3k8IF5wWe4KzbZwTXQQ+Xuy0KiOOKDdNODwwXuTSIvheiuPNDsg6xo9HhgHgdxmBNBFOfKsApPlGSpjBLl0Eg1FiV1LE7sySO1R5TeFJ2ioCcl/oTmK1r0sK0Wk0JqnzzmnL7b5piYN2r9Lf+IC1O0+E8MA1FyrMK7mNnX/trDnn/K0FxV6kj5rpxGPDOv2SDf99SWF9TqcNJgtKsF4vGwHxopnekNyULCcviAu4ACNZNmiEVoQ2o1vbyxz6Mi0W78jGy6hpDLD61cpMWZvqliWosQT4cmORUXj5dM2vBSpHcayK5BA+snzrv2jK6BLPpMAE6o+XuQh0jR1kZ+lROAxNEVo2/mG4G8396HelRNWUF5AFhppTAzzg4d5OWyIUYGOM9M+BJ4MTgRGX+JQkmHfeHcKwl+dCiMBB7aMAUwuNsGec+nwweDPnzNO7QeXvwu61Pvp5lbJYlPiSzxLkANsFvD7R5bj1CfU78LH5an0rVwpdJC7x49AVzHOK107hO1Z2A46x9EPIXmP1kzKiQ9L0aImIfUMVZmCUaXfkS6AmZK/IAP2PgvzJUzj1sNj/iIqNfJjJBhAk6PDltt6aW//s2fuu/HIrAK/FD9Eo14Dd5EjOwp57Y9ZuO/UY14xS8aS0Ecsc5tuA+mH5B0uyJUBQyTskUrOBHusjSguNaxP/yTqcTQLXAXs/Ad/BOJ6Ci+sjBPQqnZpK/6oruEPTVO48tskKksZAJdRYu0V9sxqcI8znsdB625qI3wu3z1tFsiQoKkjL0TQL9+GjGjeoATWfWYWCDG44SkiycnvwYj5QWGgYGfJtsVQEFptVG+L7iDzwIzOtqf7E8EsJAwB57IV8ALRmCNgfGZbtQ4xED6Ap1ZiuHU0i7PS1tQ5QahGnwr+UoFMdyn6Jc1fIuNgP8TRd1KoYGSmGuZHBk9iW27z/KnZy+gVRj75f+YI8J8up8PniM4sBXQsipZf1BRFVde3V5PicN6E8OQ4jYVPPT4xAzvvpgrFI0NL2PVDfA0gUPd4TsbHkIOgZQCf0hFu+qaeAI9Hu7bLfBpS1gThnJwsU8nyYLcerslNaacLlSsF6M/rnUik5YOi7XwD0ENXCGKk0lQIdIjmZCOxSqFbw2dwGsCUENAsuD6q5yHWmFUORl/MZQBNvcBM8bqWL4bKif3nf3vNx08ZFZpjKyLo13dOcvUH0tKHjiw8UgcQMfBYmguAdoOf8CtCJHU71Y3NWfZWsNx1ABRNjbJ7fqT51g2wz8/2FSvUSnCAICmUp+SPmhGJws1/H5UvnADvN7x7bgweB3Gr2W1Hhrel01rxZ/EgBBoL7iJLl3aLT2XqI5lwpCClIdQEou1hPEkVqaF1+9DQqlCwjMfH1/m31i0+Vq8608ZDm4i5ClRX04mdu2tn/MXlx7v4nY9HeyCHztAtZ3pX1+Ri8LFIjocmqVh0/qg6RKcXyvszGIG7pcUKaUKbQSHMxrbImc7s/MlMao8+tZHENwYJEuIh1kiecwsKbgD0/TC3+m685pP9GqTc2u+mzPXNX30LmdRsoY6UPYDFilsHnyQJPtS7U4ts4cbfhDW1JvT6DP2i5S08dVeWFKHzNKM0l2IB5wmwQf4/lkiRK5ShgvVcN5iNsJkT+W8PHN/NaCnoZNFBhpzcS6dt2mJzqsGUTU2+ui76BYlxl1aetcuJaUWCDpqbO0kHtLIQMV3u/iGAaLiif72GzRmSf6yVC6cL1rYgxeTuj832PcZtACAu339RBhKCGE24P7cgla47tlzAJ9cuP1hUNle4dqnuVdU2akFlxbHx/YbNBd4mRB3TaLbCtkpttaZzlWQ0TFV5tLoOBzNynHn3P8loUyEOhEWS4rz4cp3hiW1T3k/HCRMn97/zzTr3q4c/ywvIyZS6h8cp9KmcUVulBd0A1v3NxqpGTeHDw99e7ApwLRbn9PIn/AJRuZCgYSxMhdE+ZivOFSgQ+Ic9dRvQXuJdFZ8nH7iEGfCtpFNumjCmJ8TocUVChs7csKWSpsC4v4oH/dyVWYIZt9OvjV9NskskD3hrIW3ayMGkgFsDhPYAcB5y/amvgUS2mOvnTMKhibANWzMcZK+vJWdLaDDtaoxwPxPSKpLnYNyMa5WVOsNINDUWF+0eWLKXuuUCPcHxgRuGRGCt9RysCkWIIbNOP2cPpSu88cGgg/BTs+biYm8ak9eyHdxggEzU0yh6KiDLfuKOX+KCDyNp15+tPia1j/jOqR2SEP/eM7rKkrgHmV4djFddeI0kx+dnh8YDAkxI8CDtkLlF8YZc3b/YebPVns2nZLntjuDCs/YTm4W+MSG82HPd8btDAriuHCtPgZiTz6BaDdvfxw/aW+/VETgWP4EPLBS23Z8j+BLweCZRFgmldKlvTSqicqSUwlQ+u4UrTTPBIJoww7qKCj4ipCETNobDUgUQqW/MXV5ZFMsLjE/al5bqyS8QAHf1xyU9Z/qsqaxFYtrhrlDdpVJfuJjPsDe17KCtIzlw5tqNiN1V6u8vmLJEKmu11eCs+N1nv5NYR/qcwOEbZyGVHjkJbOH2VVBbcwNiLs6Lk3LDfyBBKaoCRDhXT598fNoa6WToWXR0Dma+miAd85utqNmFqf1RswRoPUOFwgO1Dl+bTn48ccM2vZ54ilhdbO7jz8D83HprKitSMF4EFmor1bRvl3iJa2PKIjB0D+R42wqFyFwS+677DMlbuzXpfFeNymmWRzGGrA0pILdXNsCBi4327BRSzKG2Xq7Ol2OFGlMWhEOF/2DruLqlrvVUke6Ss9RIuVilwZjAA3f3V41cAvC4YRwfTwSvps/Q4evY4Wm+dYvsyPi/U/Da0fBqfPcs/9xAHtyVwCItcYlONS9ikzCKW6LftrFUhvIpRpEQvMqq2KudyXQjqqBZbzmHiuqjD205YimxJFNSPPUs495xLcvvsZDra48+ozoA3y4+6BZ0wgAgdbpVHuab2OkCK4EOSN648Pug6I43jzJPJcP2pXjWcZPgpgKMHsYwenVC4vzhBmyHsRhBrOfgpHhR1s+zt3m2cKm+V4KwxesPVZ767815inyLZw08oS+LThzmYVt52yxf4l274M7oVkmzguB5KacFnjCwUds58lrC56wZN0o1S7Y/NGcVHnp4l9VbgD5RIYhZ0zZbbbZmGcsb4Hg2ugXIN3pnn74vlCTPEwWnaHDxS2/FGZnJRX2AJzUSU216dk1GoNyWV06SDf9f/ReulG1xjfoAk57x7w3YhXu9pDjxNtYwawE6Ly1KO5/n25YAVl7USv/w5mxzIWOHuQ/yqc9hKFSfopMEvFDC3sc0fTCMDGYtjRIGv2Dg5VoV+6fZD6i8Kh0/snV4C9ZyRuORTxp0a6CTuoNzbYJl/cUP3oMUcMMzP2L/q8A7DIBSNigfI42Ang13thBxJxYcoNbwZLBkchvZCMT37Ukre6wEPjR28q3kS2MVhOEOHYYShgKzxWPwdc5QSexwyfiWMErOdYyv9EzQDjKisulAC/ZrOu7IIYBUzMKq77DoqcjNPlTkWaVIADFHLUg/Yrpq3LgB9jBUA5xB67HwdTzRrSwrYIksWYXDnzv2zi1fXYX1pjT6VCxTjjxAAAA==`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,UklGRmAbAABXRUJQVlA4IFQbAADwYwCdASqPAOEAPpVAmUilo6IqKvlsqUASiWYAvVAwEoypOUe/OPvgC+DZi/vPfB/7HrH3Cn9u9HH7getZ6c/7T6KvUqegt5d3tA/33zpNNtlgti9i30X5pewfnH7M9S/vH/b/3v018B/m5qBew/OEiz81aBvz/+4+dZ9D5v/ZL/g+4B+sfp3/v/CL8z9gT+mf3j/x/3n3df8T/5+ZL6y/9vuHfrr/3fXP///ui/cj//+6n+1SB2sh+bJWT1YhUukoQPLqhowid1xixHGf9kEko2GFC3t1vgccDKYhftE17f9FCt50AeAeDQv2vW11jfBoM74RHhIB87VrQJfD5borVMKaFnM0kvkL6WKOSBy5VFnNdi5yF2kY4ZmVWHjUMbw6MFe02O/7wu6RWDE+RC0Z4M7jmC+cBUqFPs9mYjh7a9JFW/hTWg36IOkqDLnwzxpF2NMYh9kAIjiB2U8g3ZH/q8aY+0aG2yLJt5s64gDS/LNwR16wp3JGAf40hC5BEmM/X9s3nirqURNkOFcAtWYBcmk1TwuCYNNbaZkDh2mI5bgf7hA25FEIX8ChUAL5IxNWXsMoOh521wwDb9fuiBH/h5lG4Uuqxz4b4RbeXs/FN30jRZpTDzokc/369/W1X+OUpaKv0ilZgRgZvrFuIc8LEQNs6/aqyUhUxe8knYVsXxUi+VdLmdtJcRft1gSlnI+BjlJeHQ2k5GqEJ2lUuAkwTQ0rRii7yR7u0ivk0skDILqCkuhOAmF33Ipo0O9mDd5hfOHHWm1/BWTlgWmEyeW+SJCikgqBfMnYmzQ76ZSLvpEL7OXov9fbx84afDHMkq85N8k0wJlec4nqzw+o78yNJhRxrOlR50lRxvJXWqKGGY95t4RTf5BGx+sg/M83qa7PSGUSdT+ecQEj2B7GM1QlrNwZyCvinUKIGwW5rwifOGJzjzZieUnPPAoIbLemtm98c1eGu5TCn+DS8JnzFyewVQt5ZMhCAIpQhmFkuYmoiK+G8Mx3EeObn7HeT3pB64R+iSHFohXyDztNW0uqzdWmP2sXGemNGpDCzn3/K/lFoNfVo+5NecoAAP79VjMx3xx0zvYT9CI15I6MQIfZD8WHCa/hCX0FLdaBkmHYRxXJeyDFPVw6NcLrZMXXVvlBgOhqX2t2hrbAehiQ1WwbZaAmN0JusUMs8XMBlO1xFH2Z7fCAKrjBSI0lhNC2U6/hfQhoGiv1V3mqFCehM04kf7Y9RKjVUXP/3FDbWPcEP26XDgW1gvyLWPv3+XmO9LlQxOWylkczXdqW1xxhIMZzq19x4C7gm3BPkL5P5b0lFShU1UHfGI79axkvdumXAjmf7+dKOzsgFiOKU00ndzM8eHr43Jp7Ll+DK/uVP8Lxvpz/H4Xp/zERyeshrQWlRxCCpnoDQtK++0e6XvDgXh5N6Hr0FCvbYjC1DFhW+OONDDI/7WWCHkXKGJj8gdwjopgNlrdeqdvSIiIeSqCjj6HsaBU3dp50FzAvDAe4UEqWjyFougy+mFwczNxHHWHKFbxrWJEhzJQTLfNJeI1EPyIIY22jVzqPgcHGp0jc2NObWxtJ8KEGIeIrqqX2+hTr8F83Gfdrv8rwKK+ZslATYILwhZFBYnj1aUDp3Nx38HB+LJiKN+jtoofVzpkkuaHXRVaUJhK/2hVGrdmIIvVHmVmgY3DCht172SU8BJJag9sw90hO4ns+SyXv6gyDfUKUYdTyOGo+sD7A/P+ptOO7sNF+O1wivdbqtptI1cDGdXiM74q53NxEjNlTptGaWfnraAlQQ2EpaaT9V+IV40r47yvtXFnaLgNQ6FBh8KC9ROB+FZU2Y2ig/oPIzgtTY7ZGYsR9ppjwaoTPUkm607jMDLgmEFgEppMCeD0/VOUn0fA2B7WMYe6RsVm2iDqvLV/zU97y51kfbujCK0aeyF46eee/5JMyZEYy42P6VaFczd4+Vzx8LQlgZuTRzXffHy9/jPjap6p5ifEAeN0FoTic/3EOzs8KPXJxHmFmUn4blWh/rjRQdpYu6xF+yHEe6TL+8F6UTrW22Iw03jANukNP09NtQBmDv8yzoWBlEFGhZPsN/GySc+GSikH4d2RengXc/azPCVdV8SyPHa9Ju8qxZpUzbiFJmNorZnA/ik0QPMCpvce6jzw0DhuCOrVytN26496bd8NwbAw7ZEA8iwGRMo3aQXblfRQWULHDMpeLLIbmfCcQTVFbnu/zcHTcAJ1xXJoPD8XjoczSz64lbD9PywoXpLAxcO+3kbEKW7H6YKG0csw2J7wZsPo2ZlKr1S6MNz5V2VfSxftQPGB2FzSnmME2Hw0z6w4/XOBO1KX9TKxl4RHNop4iJ0NMIBktUPZsKAFuEXIucHN97bbhNVw3uM3noMZLpd8FKjx20voirBzxnmUHG0FDoGStmQtTHiI34yAP6yqAkpmav3I00iTYnQvUENamYZlHP8oT/2HVs3JOCCKBCJhaJvaVLn6WA1NcUh23k+54f9ErM/0rB+eeu3d6Puu+CeWoohoQ2KJbEmlD3d44UP1GYW4sDjVnFsA4maqdoGMk46WuSM8wBByMF7ZRle0RiQIG6CgqBisPnwdvkKbqatV3K0FJ8F8ddU4aeWXhAUMdN1l6o1Litw39oqPEShieTbLfkqFVYEoooeGB+s4/uIOMdFL7lMLeH2eBvPyqQS71gh9D9PDM0lbSQHzS3j3UIB/IG+VjYKzjEPoOHldPdfWl7bA2Q7aIXrT6EwnllRPSzkLwCVkkb5Vvx/BSJwYMIuQcejUd/tRSgTkcljtRSvF1uXLLJlE35tgSo6O05/PfHWTBrwYwlKit03YR9KEModlhyUuKtcjmIyVfydn1Iatj9XH6QJc7KSVa0DiBcXHlwrBwATeyZMngslUohGvplo+MrRduJG3q4WqnSnp59LJ2Mj60n0DDs6OjgK0OHzZ0LESgwy3/P6byOut/x3R9YNfNCeNROyYc7FWOnRVbCGC/UtI569du3Ehl04v9ND5mLNIdkCF1uLOvIf3ypukAavFDg3edpVpN/pjX5Q9BztbKfeclGOCEVejPSTGvJF4e/7y2kZuBbdojwipSXfUTaPrB7CbtdaLOQ/p8jXJPM+6UWhyytCu4UmproZRo8teIH0bq5gXtztwwnQ/VnPkq30zpEvnpDFcjOFy7AzLhNnFe/5QhaWCViEenWJCQEmQ+yjqEN4U2IFiFCJ72uloQ9hutbS+5IdqSOKEBLLO56F3FO1yz80DIAch9zAd42j1CF7brrxF+r95R1oQLdVnKqSvIbBPCfmH51sghCs6QH43V2nfuXDUJZRUUybaW4EV2i6lnR/kRYx3wx2/Rdag2cYdpipIhVYpaBTtFVo0/huAFyGM2nUhqDxDmLnDIkHzyOelMerm5bSHCP+dJxeKBKRDGg9H/WxbANrWOzkr5mj4AShurj4cxF6FaSrmRKYhy1zWKl0KBNn6cBGye22afJoT9oq7RPt9Mi0AY9181xJno8muqXzhrq20FUaLp39+WqNf3VmvoJwnkrhsXBaYGL7Cn5oNPJ4pRf7tvgmFPpTZm6gzyBwFRM43OZDWsn29TRzEqpOWkeV3zUGL1CxGjzRCOFrNtYvdPs2ibZKUn6lSlJhHGxmiRqQcA0QQwBXqGufm55ttx6SpIsi6U2W8adkDT9uB/3F+wDcR5lK10jH743ewaUsA0uk7Qi+YZm34VX7fiXCjr6M+dooPLPggbfNIjCpZGsIzyfSzNSe3nS4Qr4e5xfBEYMzH6x71NB2NcpRQy5/qQZ4HYcsDOLKNf+Vi1gpVkrSiD8wgNrpNcnm0lpyW5csltPMpzqEE8n59rcPCt7HvSyXTqlh9r/b8Dg6BE4UOQYEcjDow621nyrHjQh5X0yhPea+bbWBVNWB59mDEEDeJIgB6yiFGzYKCjQL4jCHgHW6IG8Z0BXt29bXMdpAKA1r4BCaBaOaFNQxJYB/JF6QkMUuQftfqku9Sy6bbh5ilLCGWB9T3xKgeNkc31McLznHX+9iVKNj4by4L6w5nEtCx+rNi7ZHI6/nEQHheA4oGm7V5Yfct1EVTGYns2UWT7AAQ8a+lf8H2uA11zfBgSv0kI/TartjsHj23HetIDJXMdle6dP+8+5lTR0ZWGFDkTny1hCFumOiBjhztAZbRxfKdUL+oz9bVZSxOLJnMFoK/S0EBcapBwMjYl3kCKN/JHWdGV4oa6APf6B7xAXsqze1814HoFXF4f4NpZ3t+R0AXsIdffTY/zfFO1FvFxvqSMGB8E1wWmJweO0dmdMmUaYqoB6ekXTqeepg9yVH+R72pLaOO2xPshL3CMjntICmpRVReRsNp1zowA9Z9Bc5s92Wau1K+n8AiXpppRiMAuJBEFh87ElUjIeQk8nrhCrCSXTcQsZSYSL6bcCMRpnw7DijR/ULgyb0oTOkZxFNF/XMXMEA/eFGO+itBcBn8oYtvrf0T7tgerCgUx61sH3NY+xSDujEt7aY7/hiOg+6yWMhEBQfmp/0gR9ASLsNN7VEjmCCQeoJGWKrvHUss0Pz930tdMKZKzgvwvFm+O+EnC1q9RK3i8jG64JIwX4p9VOXVr/9Olv/y5YoaIsAdTjad7YLE4I2QMFn3EtVNljuSQm84wKX3cS1LSz3zVDn8MlmUtPiUNs/DBsJG0b5OflX0F1XzC6Gddc4G/JBxJfByzVfSHCswfUjMEeQPKr+yEDXegDWWTUC4tzyE4M+C/MLmAATKk1Rm009ujJ9MXAGbdioFLLOfII9tE7r7UGJ9J0ri+/0TGZvTL3kQnMERDePYPjrTc7DilwVMQ8pACdCTQKKJFAz73exZ02xPvF3MjG1mHTF0m/AqoJqVyP54AiAu1px+y09ospAsyP0NHvNukHik0b9r8YA1BFpbJdhB56z79hGvw6BWEFXBd3eOQzJBixDTFLDSrkx3mWIW3ARK107zGCpI80taQHuEy3zUQfLvBtePHQLoT5IRT1PI+aMlSLvR39XwcocFjGfBFLvOIVFdeOVNjHi281/CHyCglLVWOTYdYXuIud1bQT1rj3fRodV1DM/tId7qwI3qxCsG6B4pDDkdZQLURsLEoHzuJ0X1IxmFMLW2iN/tgXdHquJvLybI5blClCoDpfmNzFwpEgVQQRBlbMUok2vJPKpODaNpLDWYll+YPcP+YYz5i3JPTBrR49OzUWo8zb8oMTWIbtEw1W2Pt+bGyPVVc7o7Y5shubAvJfF3GDVEo2qJijST6E41e6wULNmFDy9SeLts8KtJOx1F0pNASnImkmCNaCt/s/cd4oRpbnFJQ2fVDrARvZm62vbGkbbIeaJ2lEk8cNFDXJe5WCQV01tAuysmEtgfGrHggjEiKMK5kGxTrWFqLjAVMAq/Vcbg+1dLFy9v0vGHBEKRu30UIhanUJB0tkB4gHOremANNgj7NM0BKN81olbKPWXXSaLAuyqfTizZlJbsmgGixOS1i0Hr6eRp7xKh5N863f2TRg+mzFEJmjJCB+5v3im4yfCX0AhdJ2g+vYcgirIvAZm47nJ4yWaSbFHQGP+6Aw5xMvfLFkZ9T45OJ6Ktr6/3isTaHa2iYZ0ce7p0W+X6M0ZECE1+UAOL4uURO8xuDyfGbmgJDb/WhV7dsir104G+3/gk51ziX/v0TiQ75ced1PhbHIgBvrckHe35xRn0L34tBK0Law4jp6RyLFW8hZZys8clhICaEPql5IgbXC+SJ9j2bb4la3RKtsgT5ncfbMFmZppTqG8M/C6FiFse1Oa+LHZkU+IxxXgGrkFTVnyXCtS9Bhn5kLMIsheJNmbFQLXNczxtWkwWF/9x8M9+3yucNiRhWypYu+JcJW05AByQmg8cZPb0T8hoDAM/07nbtxga5xvlHa2y6bORERotITUr4XWKt8DP71VIwsbXHJlplb8rAd7P1ybEZJcLVgGM5F6ObgnDVvuD8St50ULmSpSWZg1XtC37l2b5SJFNS+xulGLTU+T8Fqk2zmelIQ6BupFZ9cRXwoNoIKbw5m3KPW4+Bw9de11ndLhz26THQbh9Tgq3rRes1pUSTe/A8wY9k0kkHTtz50oPzcble/WShsal6+atYxhC03CkUjwI/wewVwqTiM6Tsq5ttBJkpAIPoaYUvOtgPpNvYauIjSpVaOpuw52mQ50QVzekjF1BWIq6nnS4bddv+UvfJQGj5MdmhMKYnQP86bacbUQp6efUYQbjCUe2KfJNHXCj2V6iLRXY6Mxm9g5CtR5b5g18gx8C+J/9wpCZgNBIbcY6kX23jOpc69N/9yrM4t8qTpR1NAyh74cQ+MK7Fi/cmaRmG7mSjbCTqCmhYPZfwov9V+geoaAGDpq3f7PtAo+Nvg/Dy3SPWsWRr8juh+5SYNHnNeBG5vn6PkB9PN6yJ//AfixMPlTFiB6w1jrrtIbv6YhcMsrTiOL1XR20wXuFKpugQUlniupiFSjtzcH7NvJF4NEQJhycmhHHTto3NCFwu0/1Fn17yJ3w0a4k+y5OTfnkfUzrP8xXAXXgLqbiWZP2XsKixwkzmkCEGQRK1nbrvWSZRAdEwZVKu/DWlB2JP6+8+vkBNr71CBrmGc5Job6gbTO88PZrp+YYxjfGoeYxWtRoNYb4NJovlAZeBJBzZ0MuWuB/ehrGm76wCe1UtR9aKV9KfPIhs0AhSy7hHbTUmRVwxru5pK1KbqaviXNCT0sKKezzRyuHrOTTTdycgPgqujVrZfWUchEZzrT3fvRSL2O9b6W+odxjNwfJMK3jc3XvlmE8iqZ1rmI4UYK/YMWnQW0hFeiTyiGIDxP7JwdgnZCgQkgu8K4q8bucL49LZgbLANun7JyrgiE4U48dDtb50Cs78E2aA74IXNJg/zus9f3QaPIQJDShw0SnHvt+/k2nAYCWhXQUi4vxqY3ZXfE3T4YEO+++wQXMNuskQn1xdKNMohI7Lcw2ZDDE4tIIpc97ZaeHGj994NWPCglsCpdBz0XgFbOwszAlK5UevPnxEY3lc40Qd4CPIVdj0mnKOd7z87LLsc50GgCcGtcjiqYFe2CmEF7AGfYg0i7SC8dt1UR94J7IOemcWY2hThTx/B2pOh8lcmQQDJGxDrxqdcbMEpf1ksCggvljYmnb3n/ovtp+VvPMgOQLec0y0M/UxXXB4t43/Y/oLFc9U70xIZQN+3T7E0qc7mq90ZrlIz0sY4HmjYyOrVmn1bb3HckcK3T7udNcq4wt6RhAO/XnUI5tAvMvoI59BSLM9JUmodVeTbDHQ9f+zYt0jcmN4+PRke6yL60t6rf0TZOiz0cydqlbcgjBpY9K0EkeooCtCVy0Spb+XzAPYDoTjbt2iuMg2YWqMz2XhsxICT8dRFcnF/y7++rt/59wdH9HactjFh0ewGvaoM0gjrllIRi3Ju2tjJEhHBoT7XWhXt/NafGlS2CKfL6HZ92kG2Ple67ykY+IDkiP/bKSDTkkzSnpW6CnjIyjPcRYE7VrdjNce8uDWwILFQrdVJTKxlYqJy4toSnXgD4N0eNYxruhXi4Jz9jDLzzwxX0n9EUdcsyFuTf/575GucLeZ2bya+f+Un9Mrv6N/oJbAwIxyu7h/4pw73F5r7+05XXRuhjDFxPj0dv9qgM9FIMC+WYza5QTpScn40PBvnEhYj4zlIxBX0HNQioPTgfRV3R9eIdGBjk7FxpBBrNevxvMrU7KgbUc29rf7R5sFeigASM0T//y8OTqvDx98R4P+oZxgmgvEZ55xVOQoNJCI+iUsv1eVqrkBNe/sJSWB2TfF+07og4VTcnkNfCLRVn7buCRiiVZygV2RzdYOa5yxGcGBxwr7edQijIZE9N01LOJJandVdcqPSmDe3/2La/KvShZNljwDrGG4uRZ8kZBieZc7AiTcijien9MbirtD/LrIAg2ZpfxgSeT9jGFTeKZCNZcGvEgqdtE4DdETYvIt9JxPUeIn3MvO3zyGAxLXHCtw6WZ1xnO7kkV5lSFkwrUGd7SI7F5KrjXsNjCZu5nJYu8saVHpIAkCgPnAgOcNNvv1iEtqlH1CZrQiY6Zsq+8aZLL/eoBwnEUG+zbR6XCH4mU5xel08TreLNR6TtwJsvzbrmM2dkjItAoW5g+sRhf3bOnp++rUZdqDi5VH3qQ2Xcm+sU7IAg0bH2R80bss+Qjb0oyJczCtkAlvb0mrB4jGUAvgpTV0u29n7d8pYjjMa0RXTLke7/478WUWtJIzNOfrKeoE0Dtrz8FA3K9zbz6+xBMCMqDETpZSTMkJwzLZCsf0xfKPhstGL7pZDsQzspsptGzb656vYijgZ93u/wPwAnXkXudaeugAaK5XtTe2hOSOhvweHe591znPTRc2MqVxC3vWsBWhx6qzdc7bhHICOM9yIVpUwCPchiKs98iEFvelz5yAzGBUqCyu2UJjSbQamyZHJJwVYuUcj940TgX7dq2Z7uxEY76iAgupFh3PBAbS7BlhwL4nGugMUsm25l4pDok9itEUNOiltKhFqt0T4P3FSqU2+XnMfi7+mZaKA68QrBTlNR76ATvGD12eDHX2zU4zrKdnbs2yHbPzH2y19TeVWjtHRbW5JSLzyn9nRryniefHTbZ/ua4k+PVEwk3FT9E7UlkPWVSggDPzcJYW0vtDpyuKDyvd7PKM2EVLyg3D4Jufvt7rC2/s2uD6rVC4iWhIF/HxLl+23uboxVwCU0ZQ2f32lhhIjjWXRneGKIGG7FTHjobrrhE1cHQ/a7u6gHHertuABHPwT8vq5b3Z2PvJ+56aotaaAIhCcmj7wZDwsskfgTRnJtnA/UJSolmPK9tBSGclIjfauI4OkuOftrXTTKgy9QTDe96eozKi/f9erlP1QDsb5GaGHvH4NpZSo6DOy/fTcdScfb2Kac3mb2gw0WiBsKhS5urcX6MRP33/LoLUfeiBxnPhvDxzYOcfU0p9Y0Yr3iYx2ifsmxEdSmuFZdo64P0V+H/ca9LfdcBf+qlyWcsIgLVHrgWa6IF2iH3wIM8SeFWA6A7ItcKdR7AcpzsgvCiFGQ/gVarmk+afuumNaz6yfPrR1PshL+Sfj4Z7pWkxEAIgXzBcV9ViUHYomgXAgWgNhV6yFFxKsEws4C1i/U29RcDXS5JcEjFmdsyTb/gXA3yxsJAhcRkktj5aEbYhCS/9CYQjH9FA6bopug9PtqP1grmYufRfD8x1IiEJCrlTsupD2qQH3AxyWDaDxlUxKuWYe1LnZS3Qa8HQwJhawBewjqlUJoeygAWAPF72m63tHDTiNmSqIYUVz35BLH+CIgvaEOu0IY+Wn11uvGRJgoAceHeA2gmVGhsAnAARWpXLpCe0ykI+AAA=`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,UklGRkoWAABXRUJQVlA4ID4WAAAwXACdASqQAOEAPpU8mEgloyKhKvWfKLASiWYAyYZqXR6fZ3+OL254650jnvI/52/5fq9/0nrZ/PXsGfqf07PMT+yv7q+8N/oP2H9zv7QfjB8gH9Q8672Vf3Q9hz9qvTm9nf+7/9b0xMx460niD5fPivuB+6PQgig93/631vds/zB1EfaG+mgC/O/6993foMf2fol9nfYA/m/9g9KP+n4x32T/gewF/Kv7b/3PV10OvW3sLfz7/CdaJI38CWhEgfPHLZiGddatj+eJKi/MsBeAHI5rC/8M7YLn+Z5d1DLjnXzxeYYqYuD+atj0Ieipo6g1Casy6FnHGZJ59wlUoanjXicG61ZeL8b38YGvfwZNyx1REJOpvqYLegdUdY5nR71iCJ1h4E7+/9VmvLWhwNi/Jg2HIfePydF8ZVRPNZ6vacXEmSHr9h8RmWBVne6kEjMaz6JCvh2wj8gipDuTvNBCyN2lew7v12FskEc9KyvTSTPQ4HYjBFjhkY2jIaKyOkQEkYKKQ8exxyZAwzQKFPDQxk7D2MRkqY4MpiVqD1TjmntVJAhjlEd96Do35zqa6zWyySGiOGGS92cs6Utr5cbo5eNuQl7C0oYWE27KPDv1uSXEjX0OUKtH+XhNFP068mQzAy2piQ7C+tsY4otK9MaGl4Slgy/DTtoMYzThFZtgcJgClrezLzK5Lcn5LBHPCmccuwVtA04/T6AZl07TfeItLvRFeCt2RzkNg8vBsUJnzcGZ7zOtd4ns+T2eC6ZxbE1TFHriW7IZFPorzF9xZeBZXHMRBbv16Dfdmfqw/Yhh2TkFLSzmFMsm2JZYlUhZl6mVtUA49PYji/3eRgPlVY1Ui7EwCX4f9caqMSpLiZhoqX2C4t0scyLKJD8Bh0AqDIjZTgT+woyROtyD3ozFOPy+MDeugGyFzyR4l+XiP3YeNOrfFL+yOAqoDCWDVbvaWpm01U+ra6hmbfPk97HVc8htQ2aCXjlYEvHBAAD+8ch0GDsZ+11l9SWJx4qoUf8/+sXo+0Nr5YY3/Vn2fmeAN5BkX0pcnwCCOKxQAJFLZrdauPmXjcudWg1G988KJyB7S42RaonsrWCE4Civk+DGJc98GSLf+26t/4GGBko/+Blcxgn6A+7Dbws8dmdVQ3cuU8J1Psk90xVHKtp1ur1Rdn0CTWnSI3CkrCUk5lrrdH8IpiVB3/Ren273+d7GM8Vj67K41VGaDayDVLlzWgAh6lXW1//1zYqYfD+M1L2w8BKIgL+wuEfp7dsf2UsaJcdwkt/bBgGDuN62Jx5c/ZE5RorhU40wLjrd4hs+QFIHUtHqhmSmm2kEfyUgCP0cdXz+xT5WaS1PGeBa0gWu/jdeCSCWvz0ONPPTShnyt3MeWJ36Giemo5hUPoMhtFhyg+ByL9OQ6kKNeB8ZAvXemtN5imaPgfTbx2onYySEf6iN6uZ3Cnbp+/bSFQtINMDn02CVZn5zX/6XTokWf6eepBRFvlGunFDWeFKhY9Dv8luHxRpXsZaBEE5tiHzoj1DT26vExNH9Dk8qTdZ6tsJ/moJvWRWPWY+UQlmxSxjF6j3pEXewsEQNkvUVIwR9iGbk4+rW3knPDOgQ3LVqK1szsfBRlXd4Tl0dvOLwxR9+B8YBAQhxD5pcJRpsMHvpDcpePbE3tgmEGnEFg/nvR97IIhJtKRplJzmTXkumF4qYvSN6KwOFignf2b/oYohRgy85b7UqecZl/9qdXTYaqdBLVQdUfwU4+CZJKoimGP1zx25xZ6KSYLwy6fBwUk8GdMD2THHrngt2aT1t4H/sFFy/vH8pJTvcOSHbjy6JMcAxoiAPDlvGfldAZDHkps4pQWPAn5fnqWNY9AZQkVkBR2S/JKayskkDQYOzYD/NMVtzDKU29iI+pVPU+n87A9LaBNJnBZJ+Nh0EYPVYYjfxcyABKNvilxBuhMm/esyia9hVPaKQZuy9Nal3C4vxhiG9BeTC2tq3/DuXl5z2T/b0NNqLigWq2helracm12lsifmVpirj6e25yxA/XD20IIlfVgnl0HbXP7Jr/zspa/jg31IQyehR0+Pa2r/GgeWUbrtmx452Q0F7pue3L8n+EjCkM9qk8UZOrSPewlWnNgzxdLN9m4fS8QhHodpJLwHGcP6pA5XPmYdkmLBnFCX8tjvJ2+0gq4pyRx1T3xmd0qUKtQtZ8iC6CI6vDcfSD8iQV8lc4LYL/njHKlG7ircuFJYB9BVBCqhvRE3v7m3cjMzMQezY6Th53CscCr6U3166g0w23ZzCjdMasKt7hlLzcVJWc6WvxpF7l+hXofRSfHA7Ri+gAVyuYywkDKAnEnEXyj4h/b5UnNqDbBFJwntYqeL06M9KSdTuSGkPVuuI+lqvDGCFnrVhK9SBE2bZyRrzumY8T/orLjpnk33TqulfWm2UY1hSZOruqilUBEDd2Dl4veed2E9D5bgMByezofkGqYqy8j3Hb3CKnHNGTR3boqJ3BEKOz6GVG94j1Jac2r8n9Yp+tjz02Ds5dR8MT0KZGx10Sjw/TW7rSa7aY8rfQyQfAZ/UHE6pNOZdrIvAIyW93EpfM/FYv+AVJ1Ylz6nAo/lZR+YYiQnOg6HRjhpUeBvhqXyeRUEbXBUBAv+P2JA27to5I1az4d8rZzurwDjkIH1ZE7wJv5vi0hcBlcvHNyVPXfVb9dMGuzuh0K88o6TrqEV4UjL0fpVWyFAzyixvhLM6M80lplj+n4TjTtUcPYVmUjaq4GySCst6HHrA3QN24M3TIOO8gxJvu5ercZ7yRDf9efkz+kVyaa0hK+ZW5gIbNUbJZE3ptRAj9trYSTvSE5smANUhwWvQE72g6gJwCQoU2PicSVz4ZQrtMqHFDf1WLACwcW3c1ZiPuOrW09zMLlzZ6VSJ9EixFGKv/DRxP1Idb26mRCy6cZgRXTmG10ABInRwZhAecI9jFIVnhY6hbJ+21M4ooJ/nScxe/dddU6JpeKQ6aBOlH4fVlUUz/YUEt7BfXPdtk1MAs3pouSZ2pSPEb14TjMB4us8nciYxIQb6TGyncP4NU5eP7UCP+qpYrmYZJffXOuo6GtnOWtvDN2gd1+yuOpOKHl12Ps7PEVVPFT10nGzhuIKoFxvUPQgXgsEYNAb3lYRHuxDbUAFd4kbxbX9fDuZEziMpgeC2VagmN+IQueKPJhPW8FkDbSUvk505bpVnEDYfiCjCKtzJ7haDcIRe3CasSJBNaIjzI0Jx19GwpbiqKYY1Bsf3wmd0sbzGul4MBoQB/KRajpAIPXlolbSKtn9twxWdJO+QFM8fLTRMj19sUu9+wVZ6Ql+P8PZgqsiZFMN2LIHmFKdLsIqdfnFGGrlG4yzNMBPqHc19IojlPSsiO2Xj/GsOUYd1r3x2RI4P647uSlqJv8RdKNTFS0N9ILvXsPziekl7h/KXIISlycuLVLUx+7jb/pveL/s66vo9RrbMnW5evVzaUppK5xlB//sNDZ0XA2x8iZgqYzR/F1mDJSjk/0pVSEUsmzYrCamNbsvJka8LRc6otSpceONC9USdBB4AjMWD4wfYHsGCff3qlop/QcrYUGPxrK4Ar+f+rP393SEzg8JqNBBid7ag9sbgtfu1i8a6V5MqeLbCu2NX2z0uFUQlPU6uGZMMBKtM66z28l/MD8bxtPaqybLpZFLxbNxZzFPR/vkOeRW6GPEpX2II0KDRVzkM/5pNHWQgW1EuRMdBric/wyMImm8YLJm++eJPjtm7XsELHN3Gw9hlthTRRaBH/Lm3AMX8UW0apwzFJaCr0u88hePD+sVkWhWcRVJSE8PvyMXKRQGkE+GSZs2aKEikteTy0AbXf7zF6B8pws1PVEOUnLE82Fr/y3dasmt0j7QwaYcbYefRI1LKxVG9TH1hOgzN7QZ6rXM6Lyn4KJPxWmLqpgOPu4MVvfdv8QS1oHCJ35gvUgkvrBF03ZKiWIgMe28KfLRFmM5lx0fKV719Nhv97i5gjiCSBE19/fE/+8MrisS62AWQ2LtuAtbc+vFaT64/G+mhQGj6UnsuykC/OOLZ75CwYccj5+eU/vb1FN+trfZXBCoNH/t2nxmHajJ8NOpjbi/9/LKs55G7x2kEfAo+wIq4lEG/Q4gs/eSsAsugfUoOFteLvu7X3fiU20UNgrHWKxagc6tqzkWwS7vslOIZ4o3YZfHOM4R6R6N2/wAQRMx/je3kvKJEYT2qUnx3O32P3gIXYwAtNF/T6QC4lk2j6JRjKR2pXBjuhA3XdKuzJrxc54ZDWathqVu12qJ9FEMNyGjyj2WZ6bOYg82bswi1DQZ7pAQLHUjoqMxhGJf8vUN7ITPQ8kpwEyF/0aSNYgWeM/6FjFBaJUKrGs/guRajPoDzuncxqJi4vBow6o1c/U+QmlVFr1MJbIT70thcZQm0RYBnNgJoJGG7BU75frBAoAka926Wjo/TWqUujLy7W3vQtXLBMcwm+3kXn1eiFsoDAcaUIp3gBHX9Dzqw190d6xrOGN3gN+2guAT4sjp1n6q4h4ob44HGeFT1AwtkxYwzfPGllr2PljQ4LIBL8PoTZXNq1SebAbBpfVxJGRDPqC2v3jN6cwjvWH39VAcvwP8qjr1onLAT8KndbG9Kw9O2y6aMUSS5XEDS7F1NqAlnXCr/GeF8pZPeJ/Th7fpMbu+35iKYtqVFaIU8hfXX99ef5ivHlIz915X9rb7SRRhWFooiNXoI6t3GD+3GRFwn7BArYfuWmai69IpoMmNH9EcaQQIsoYzX+yEerhPeqFkUWbQJ643DYf9LeKYsEQp/Wan15hd7NFccs3la1fU/S+C3M96k7UwP9ebmod6C4CHh31PyLNGd/Ep+zEoH7+McvacwqhQwOY5HKRIHuRz/GL/BpTCRF0dMcuRITJT7hBa89jLxyo8fF2fQU7jdzgu4kBcaeDBh/5wiwPbw+x2WHtdIyEB+ex6Y080Qs0Sqs7E6+wsejydQTkunNq/c2jyEaW4UuUtdERRqvfl5ZSJnwxeWIq+mlh5XdeSR8SwEO0nlLbS4NU8mvwk7+Iki9lQPMH7OH23zTEKvuwFqh1mFeHbMnKeLqvWegi0wEpJ8RIIOoJqeo0ff/Fnr9pAmLCkOwkVxz3KIoHT9A+LsMNdLCDGCsB+o3+GqcoBCaGYYe3WVl4AtMsh3UYL9pv/3ReS6V3ya+f47Z+JV2cfvkZ5oN0BPpe1FbApQ0rfbljZv95AaxvpRBKpE0fMeV///B5SqST+M6kNcsSYHKMqTrtmv5qFS/8HuPvIWnFp7j5uCQoIvv86DNt5Hx4Qcs1ue9n+mfXcDs9DKIM9iRM/M/pW3JdlI1XmpE9Vdu0sPHVYv6oLOWu8yMRugCAJck7QHTuRNnW8MzX6dyEVV9LXOa53rg+2x1hqs0lapht8MTYGXCZDU+pcQnnChv32iS1id76eF2u+za5gUobP305wl3pZ4h34mZRkDeSU1wj60bCv+mg8Q0KkZQc0InfMLorbxMg+V92Kfy5bm8zfvsTv2YVRPstIRnkM4Qb2mT+yi7ChMzBu2TK7iWzTbZ+bE4A88tJWSVsDH8f+i69lGE2oje/4eXvrUT+SyJH1xpYpKmsMQRfJ/N5z1HU382CSEDv3lbWMLBTvJjnpFH6vIo/7lMmwg8ZPqO93eY7UZkcutGJwi10AuG1qVRUQq20hQz8Ze+HFfZ+FozXdIWeRDHivKxQpj0ixRQJWuH44+rkeco2Jjc1pcBdhzC2B4/6zdGI5KDgypxf4VYp/jfJM4KugakXfrq9PeHjVlfpAw6Yzb5Oe6/j4OmQJAzFO0O59+CMmucpiVM+sVy74NzKjR+yKfZBdonKhlwoOlfdzaRZw3NqiSWgiktwihXMh2zJwNFQs1snbTw3dSS94O6gF8DN1O4wETe9dy9QCfdv+eFELs5etQz5/+wG2/qp6yz6f0w7OH23d3y4i6FLFFEygvQ/lM2nZ0PClU9Tgsr1nvGQRTZMb+lupEP+svid0JB4r8GCBd7RDRnxNvz5xKKSCXpL0LpTrNpLKrwUuVNUNCev9qhbAqLZ3zfUpATtBapPD3uWoU3X/sOwDJmg9nc7s4ZD0sPdtkNVxY2STJHhkbsk1cjbkX5hxu8jGtpAodDyORa8jT0OdSFz5SOhCd0OR5vRHumYSSb2Bj6dH8VA2W3n9CUjXl4A66rrVhL52Lwj02STKPcSgi++RGHD/SqaoyUoN7S6H/IR7WVkf5Brczee0n1QdkajlEwo8qJahLymhokDJExGpxAxrUtNgxyfVLubA34qaEpf9b5gy1UxCh7c64PW8jfLbrA5qpd+rUvui4giiZ3lgh7RqiDovWA4hQEn5GEp+vwvhhLgrqVWXI09D+Qnpu2n43utWOOgbw2/it2w+VjulpZfUk7e9SpSmfb55BPjLvgyRrAY7niHzsi0LtkWNEFBM5197GDoof9ctIMTCoGw7eWhb7yhJggo0d88fwVcdY2eePFWVIXccvb1zGE3oX0TJqoKlWh5yB+5grDDn3FFHz6aceQcdxfVm2Huj4GtkttgcLsPYs6safnFZeMEdaK/WjtA/Jm0ZI4UDrqqGNK03yQQXbG+KwvOowEqL4oioIgz4vNh51l6ZVeV1LKsuxFz9ss64raFsSCYbYjHAYfLOk/SCk67LZ2jW8ncalBa+p1xJy5yYKh8T1VP2kLNGijn2J2IiWQ8/EOWggSlqNrDbklKXiMFDj9tFO8O0EeB7cGH/TTviz0vRbDtDACziA4xhujiVc05GF6OmsPR5D62lyr8/as22yr/oIaTSmG90AlkB205hDbDRqmi3djt+0X/LlKhDuSqGcMlRMldNLxnBr8T/34kz3HC9xhOFAHJusIn9FCv8syDzcoVYAwPZsbb23GggB6sk6KiiLdwH2jE8/oNAsvt68Awj9Ushjhdj4gQQ3JP9KOlJHWki/0Fs3rOogUNf+x1FxTZBxw+VvXGAqpY0ErnTiWnm0HCqMW2SU0wMAITEpZmPqHoy6CI1kfzd7+N/pqaoL9MN8SXUkkUF6dmMvqPzTkuNNQxdjuxqUJ+c8Cg4TzmOziF2Jux7gx8/QiyK4cosCuF/8AO5GPvPLNzAZQTX+4w/uhKbofZA1reW30m/Ev8GhcSp4ztsyJNEqhquZRST8agEDvi316LJyOwWGuu0o9RWZuoB52WV+upTuqDyVCAZ/5v3TPailishAMl0yCRZ601xp6UXBsMnyikF7MAbFwfGKAjuKkKWeztKdn35bD4o/0qipObjPdpHa53zbOHqcoacpKjo3s2g3vtqLPyIah6XA98gb6vTeAdbkUMGnk4yiuZiPWxVl7GdolrGDJ93CMD8IvhQl/571JsiXI6EbG+eDJ8dUAC3Mx9bbLZ3qYMsUU9XHVSTzEaPgUjA70CH5euz4M9kAcWCQ2dKdfg+RaSYxa65Q/clUHPPofNSA2ayr3Ro4nJB5f7fziM3tiG4bN3dqnY4YWHNPDUR84bzyf1/0vcemUSIY+cdopHe3pLbKexQKPLqIANOigQg7v9K9fr1FUfV/EwhRFGr/AtDiDjzj4bPfjuhNImXCFbPNIFPqtTdhShNL1+5RXgAAAAAAAAA=`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`][a],id:a,title:e,author:t,genre:n,summary:r,question:i,month:p[Math.floor(a/2)],cover:`./covers/${a}.webp`,store:`https://www.wildberries.by/catalog/0/search.aspx?search=${encodeURIComponent(e+` `+t)}`})),_=matchMedia(`(prefers-reduced-motion: reduce)`),v=`cubic-bezier(.22,.7,.27,1)`,y=matchMedia(`(max-width:700px)`);function b(e,t,n,r){if(!_.matches){for(let t of e.getAnimations())t.id===`shelf-enter`&&t.cancel();e.animate([{opacity:.1,transform:`translate(${t}px,${n}px)`},{opacity:1,transform:`none`}],{duration:r,easing:v,id:`shelf-enter`})}}function x(e,t,n){let r=e.querySelector(`article`);if(y.matches){r.animate([{opacity:.5,transform:`translateX(${n*42}px)`},{opacity:1,transform:`none`}],{duration:330,easing:v}),r.querySelector(`.verso img`).animate([{transform:`perspective(680px) rotateY(${n*33}deg) scale(.94)`},{transform:`perspective(680px) rotateY(0deg) scale(1)`}],{duration:485,easing:v});return}let i=document.createElement(`div`);i.className=`leaf `+(n>0?`forward`:`back`),i.inert=!0;let a=t.cloneNode(!0),o=r.querySelector(n>0?`.verso`:`.recto`),s=o.cloneNode(!0);s.classList.add(`old-page`,`overleaf`);for(let e of[a,s])e.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),e.querySelectorAll(`button,select`).forEach(e=>e.disabled=!0);a.className+=` old-page`,i.setAttribute(`aria-hidden`,`true`),i.append(a,s),r.append(i);let c=i.animate([0,.24,.56,.85,1].map((e,t)=>({transform:`rotateY(${-n*e*180}deg) scaleX(${[1,.97,.955,.99,1][t]}) skewY(${n*[0,-1.2,.7,.5,0][t]}deg)`,offset:[0,.34,.55,.74,1][t]})),{duration:620,easing:`cubic-bezier(.35,.04,.26,1)`});c.onfinish=()=>i.remove(),o.animate([{opacity:.18},{opacity:1}],{duration:450,easing:v})}function S(e,t,n,r){if(e.getAnimations().filter(t=>t.effect.target===e).forEach(e=>e.cancel()),_.matches)return;if(n)return x(e,r,n);let i=e.querySelector(`article`),a=i.querySelector(`.verso img`);if(!t?.width){b(i,0,18,460);return}let o=y.matches,s=i.getBoundingClientRect(),c=a.getBoundingClientRect();if(!c.width){b(i,0,12,375);return}let l=o?Math.min(innerHeight*.46,innerWidth*1.06):Math.min(s.height,innerHeight*.78,s.width*.74),u=l*.64,d=document.createElement(`div`);d.className=`flight`,d.style.width=u+`px`,d.style.height=l+`px`;let f=a.cloneNode();f.alt=``,d.append(f),e.append(d);let p=(e,t,n,r)=>`translate3d(${e}px,${t}px,0) scale(${n/u},${r/l})`,m=p(t.left,t.top,t.width,t.height),h=p((innerWidth-u)/2,(innerHeight-l)/2,u,l),g=o?p(c.left,c.top,c.width,c.height):p(s.left+s.width/2,s.top+(s.height-l)/2,u,l),S=o?810:990,C=d.animate([{transform:m,offset:0,easing:`cubic-bezier(.24,.08,.18,1)`},{transform:h,offset:.48,easing:`cubic-bezier(.4,0,.18,1)`},{transform:g,offset:o?1:.81},{transform:g,offset:1}],{duration:S});o||f.animate([{transform:`rotateY(-7deg)`},{transform:`rotateY(0)`,offset:.46,easing:`cubic-bezier(.36,.02,.28,1)`},{transform:`rotateY(-172deg)`}],{duration:S,fill:`forwards`});let w=S*.43;i.animate([{opacity:0,transform:`scale(.87)`},{opacity:1,transform:`scale(1)`}],{duration:S-w,delay:w,easing:v,fill:`backwards`}),e.querySelector(`.close`).animate([{opacity:0},{opacity:1}],{delay:S*.67,duration:190,fill:`backwards`}),o&&a.animate([{opacity:0},{opacity:1}],{delay:S-50,duration:50,fill:`backwards`}),C.onfinish=()=>d.remove()}function C(e){if(_.matches){e.close();return}if(e.classList.contains(`closing`))return;e.classList.add(`closing`);let t=e.animate([{opacity:1,transform:`none`},{opacity:0,transform:`translateY(14px) scale(.94)`}],{duration:210,easing:`ease-in`});t.onfinish=()=>{e.classList.contains(`closing`)&&e.close()}}function w(e,t){let n=null,r=()=>{let t=e.style.translate;e.style.removeProperty(`translate`),t&&!_.matches&&e.animate([{translate:t},{translate:`0px`}],{duration:230,easing:v}),n=null};e.addEventListener(`pointerdown`,e=>{e.isPrimary?e.pointerType===`mouse`||e.target.closest(`button:not(.inspect-jacket),a,summary,select,input,textarea`)||e.clientX<18||innerWidth-e.clientX<18||(n={x:e.clientX,y:e.clientY,id:e.pointerId,locked:!1}):r()}),e.addEventListener(`pointermove`,t=>{if(t.pointerId!==n?.id)return;let i=t.clientX-n.x,a=t.clientY-n.y;if(!n.locked){if(Math.abs(a)>10&&Math.abs(a)>Math.abs(i))return r();if(Math.abs(i)<12||Math.abs(i)<Math.abs(a)*1.6)return;e.setPointerCapture(t.pointerId),n.locked=!0}_.matches||(e.style.translate=45*Math.tanh(i/150)+`px`)}),e.addEventListener(`pointerup`,i=>{if(i.pointerId!==n?.id)return;let a=n.x-i.clientX,o=n.y-i.clientY;n.locked&&Math.abs(a)>Math.max(46,1.5*Math.abs(o))&&!e.closest(`.closing`)?(n=null,t(Math.sign(a))):r()}),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,t=>{t.target===e&&t.pointerId===n?.id&&r()})}var T;function E(e,t){let n=document.documentElement,r=e.closest(`dialog`),i=(r?document.querySelector(`.hamburger`):e).getBoundingClientRect(),a=i.width?i.x+i.width/2:innerWidth*.9,o=i.height?i.y+i.height/2:innerHeight*.12,s=Math.hypot(Math.max(a,innerWidth-a),Math.max(o,innerHeight-o))+4;r?.close(),T?.skipTransition(),n.classList.add(`light-change`);function c(){t(),document.body.getBoundingClientRect()}function l(){n.classList.remove(`light-change`),n.style.removeProperty(`--light-origin`),n.style.removeProperty(`--light-radius`),T=void 0}if(_.matches||!document.startViewTransition){c(),l();return}n.style.setProperty(`--light-origin`,a+`px `+o+`px`),n.style.setProperty(`--light-radius`,s+`px`);let u=T=document.startViewTransition(c);u.ready.catch(()=>{}),u.finished.finally(()=>{T===u&&l()})}var D=e=>`./album/`+e+`.webp`,O=[12,11,33,34,9,18,20,21,23,22,14,15,17,19,36,37,31,32,35,24,28,27,2,30,39,40,41,29,42,16,25,26,10,13,44,3,43,46,45,47,4,5,48,6],k={12:`честно, не постановочный кадр`,11:`примерили роль детективов на себе`,33:`читаем на всех языках`,34:`начать книгу — никогда не поздно, даже на встрече по ней`,9:`в компании друзей`,18:`что хотел сказать автор?`,20:`раф на соевом или американо?`,21:`доволен, потому что никто не понял, что он не дочитал`,23:`сверимся с текстом`,22:`просто кадр со встречи`,14:`кинопросмотр 🍿`,15:`предъявите ваши билетики`,17:`особенные подарки на встречах`,19:`осенний книгообмен`,36:`приятный кадр`,37:`приятная атмосфера располагает к улыбкам`,31:`случайные кадры — самые живые`,32:`главная героиня`,35:`красивая Саша · и это она даже не позирует!`,24:`знакомьтесь, Владислав!`,28:`передаем за проезд`,27:`в свете неона`,2:`на уютной мансарде`,30:`ну это эстетика`,39:`главное — люди`,40:`летний пикник`,41:`неохота расходиться`,42:`вашему вниманию — Мишель Бюсси`,16:`в сумерках`,25:`включили свет`,26:`кто за камерой сегодня?`,10:`на память о вечере`,13:`собираем актерский каст`,44:`chin-chin 🥂`,3:`пусть идет снег ❄️`,43:`в окнах города`,46:`под елкой тоже есть место`,45:`слушать тоже приятно`,47:`новогодний корпоратив`,4:`девочки на красивом, Тимур на советском`,5:`молодые, красивые и счастливые`,48:`С новым годом! ❄️`,6:`атмосфера праздника`},A=`<g fill="currentColor"><path d="M3 4Q29 37 71 33M26 24Q34 31 39 49M42 31Q59 31 64 17" fill="none" stroke="currentColor" stroke-width="1.25"/>
  <path d="M15 17Q1 14 0 6Q10 5 15 17M22 21Q13 9 20 1Q29 9 22 21M33 26Q21 33 10 24Q16 18 33 26M40 32Q23 29 23 46Q32 42 40 32M48 32Q30 21 41 14Q52 18 48 32M53 33Q74 37 63 46Q57 44 53 33M60 25Q55 12 70 10Q68 17 60 25M68 34Q79 25 84 31Q78 39 68 34"/>
  <circle cx="34" cy="8" r="2"/><circle cx="11" cy="36" r="2"/><circle cx="39" cy="50" r="2.5"/></g>`,j=`<svg class="gold-branch" viewBox="0 0 200 55">${A}<g transform="translate(200 0) scale(-1 1)">${A}</g>
  <path fill="currentColor" d="M100 11Q102 31 114 31Q102 31 100 51Q98 31 86 31Q98 31 100 11Z"/></svg>`,M=`Фотоальбом`,N=e=>String(e).padStart(2,`0`);function P(e){let t=matchMedia(`(max-width:650px)`);e(`album`,`<div class="album-top"><button data-popup="about"><i data-lucide="arrow-left"></i> О клубе</button><h2>${M}</h2><button data-popup="cinema"><i data-lucide="film"></i> Видеозал</button></div><div class="album-stage">
    <div class="folio"><div class="under"></div><div class="swivel" inert></div></div></div>
    <div class="pager"><button data-prev aria-label="Предыдущая страница"><i data-lucide="arrow-left"></i></button>
    <button data-replay aria-live="polite" title="Посмотреть с начала"><span></span><i data-lucide="refresh-cw"></i></button>
    <button data-next aria-label="Следующая страница"><i data-lucide="arrow-right"></i></button></div>
    <button class="index-tab" aria-label="Все фотографии" data-grid><i data-lucide="grid-2x2"></i><span>Все фото</span></button>
    <div class="contact" hidden>
      <div class="gallery-top"><button class="return" data-backfolio><i data-lucide="arrow-left"></i> К альбому</button><strong>Все фотографии</strong></div>
      <div class="proofs">${O.map((e,t)=>`<button data-jump="${t}" aria-label="Фото ${t+1}${k[e]?`. `+k[e]:``}"><span class="proof-photo"><img src="${D(e)}" loading="lazy" decoding="async" alt=""></span><small>${N(t+1)}</small></button>`).join(``)}</div>
    </div>
    <div class="enlarge" hidden>
      <button class="zoom-out" aria-label="Вернуться к альбому"><img draggable="false" alt=""></button>
      <div class="shot-caption"></div><div class="viewer-nav">
        <button data-zprev aria-label="Предыдущее фото"><i data-lucide="arrow-left"></i></button>
        <span aria-live="polite"></span>
        <button data-znext aria-label="Следующее фото"><i data-lucide="arrow-right"></i></button>
      </div>
      <button class="zoom-back" aria-label="Свернуть фото" data-backfolio><i data-lucide="x"></i></button>
    </div>`);let n=document.querySelector(`dialog`),r=e=>n.querySelector(e),i=r(`.folio`),a=r(`.under`),o=r(`.swivel`),s=r(`.enlarge`),c=new AbortController,l={signal:c.signal},u=r(`.contact`),d=r(`.index-tab`),f=r(`.pager`),p=0,m=!1,h,g=0,v=-1/0,y,b=0,x=()=>t.matches?1:2;function S(e,t){let n=O[e],r=k[n]||``;return`<div class="sheet ${t}">${n?`<small>Shelf Care　✧　${N(e+1)}</small><button data-full="${n}" aria-label="Увеличить фото ${e+1}"><img draggable="false" src="${D(n)}" alt="${r||`Фото со встречи клуба`}"></button><span class="${r.length>41?`long-line`:``}">${r}</span>`:`<strong>До новой<br>встречи!</strong><button data-popup="reviews">Отзывы ↗</button>`}</div>`}function C(){d.disabled=m,r(`[data-prev]`).disabled=p===0,r(`[data-next]`).disabled=p+x()>=O.length,!n.contains(document.activeElement)&&s.hidden&&u.hidden&&r(`[data-replay]`).focus({preventScroll:!0});let e=N(p+1)+(x()===2&&p+1<O.length?`–`+N(p+2):``)+` / `+O.length;r(`[data-replay] span`).textContent=e,r(`[data-replay]`).setAttribute(`aria-label`,e+` · Посмотреть с начала`);for(let e=p+x();e<Math.min(O.length,p+x()*2);e++)new Image().src=D(O[e])}function w(e){return t.matches?S(e,`right`):S(e,`left`)+S(e+1,`right`)}function T(){let e=t.matches,n=document.createElement(`div`);n.className=`arrival`,n.inert=!0;let i=(e,t)=>{if(e<2)return S(e,t);let n=O[e];return`<div class="quick-page ${t}"><em>Shelf Care　✦　${N(e+1)}</em>${n?`<img src="${D(n)}" alt=""><span>${k[n]||``}</span>`:`<strong>До новой встречи</strong>`}</div>`},a=`<div class="cloth"><div><b>Shelf Care</b><br>КНИЖНЫЙ КЛУБ</div>${j}<strong>Истории<br><i>наших встреч</i></strong>${j}<span>Фотоальбом</span></div>`;n.innerHTML=`<div class="loom"><div class="hardback"></div><div class="left-stack">${i(0,`left`)}</div></div>`;let o=n.firstChild,s=Math.floor((O.length-1)/2),c=(e,t,n,r=0,i=`linear`)=>e.animate(t,{duration:n,delay:r,easing:i,fill:`both`});for(let e=0;e<=s;e++){let t=document.createElement(`div`),n=(s-e+1)*2;t.className=`rifle`+(e===0?` board`:``),t.innerHTML=`<div class="surface">${e?i(n,`left`):a}</div><div class="surface reverse">${e?i(n-1,`right`):`<div class="endpaper">`+j+`<b>До новой встречи!</b></div>`}</div>`,o.append(t);let r=e===0?835:1220+(e-1)/(s-1)*1200+((e-1)/(s-1))**7*175,l=e===0?850:e===s?770:482+((e-1)/(s-1))**4*160;c(t,[0,.16,.35,.5,.65,.84,1].map((t,n)=>{let r=(1-Math.cos(Math.PI*t))/2,i=e?Math.sin(t*Math.PI):0;return{offset:t,transform:`rotateY(${180*r}deg) skewY(${i*3.8}deg) scaleX(${1-.055*i})`,zIndex:String(n<=3?50-e:50+e)}}),l,r);for(let e of t.children){let t=e.appendChild(document.createElement(`div`));t.className=`shade`,c(t,[{opacity:0},{opacity:.94,offset:.5},{opacity:0}],l,r)}}let l=e?.46:1,u=(e,t,n,r,i,a)=>`translate3d(${e}%,${t}%,0) scale(${n}) rotateX(${r}deg) rotateY(${i}deg) rotateZ(${a}deg)`,d=c(o,[{offset:0,opacity:0,transform:u(6,12,.105,28,24,-14)},{offset:.05,opacity:1,transform:u(9,10,.21,21,20,-10)},{offset:.22,opacity:1,transform:u(e?21:24,0,e?.86:.96,5,8,-4)},{offset:.3,opacity:1,transform:u(e?20:22,-1,e?.8:.94,4,4,-3)},{offset:.46,opacity:1,transform:u(0,0,l*.91,11,-6,-2)},{offset:.76,opacity:1,transform:u(0,0,l*.94,6,5,1.2)},{offset:1,opacity:1,transform:u(e?25:0,0,1,0,0,0)}].map(e=>({...e,easing:`cubic-bezier(.38,.07,.32,.99)`})),3380);return r(`.album-stage`).append(n),{scene:n,entrance:d}}function E(){let e=++g;if(p=0,m=!0,a.innerHTML=w(0),C(),_.matches){m=!1,d.disabled=!1;return}let t=r(`.album-stage`);t.classList.add(`opening`);let{scene:o,entrance:s}=T(),l=document.createElement(`button`);l.className=`skip-album`,l.textContent=`Перейти к фото →`,n.append(l);function u(){e===g&&o.isConnected&&!c.signal.aborted&&(t.classList.remove(`opening`),i.animate([{opacity:0},{opacity:1}],{duration:260}),o.animate([{opacity:1},{opacity:0}],{duration:300,fill:`both`}).onfinish=()=>o.remove(),l===document.activeElement&&r(`[data-next]`).focus({preventScroll:!0}),l.remove(),m=!1,d.disabled=!1,g++)}l.onclick=u,l.focus({preventScroll:!0}),s.onfinish=u}async function A(e){let n=t.matches,r=e?p+e*x():0;if(m||r<0||r>=O.length)return;let s=++g;m=!0,d.disabled=!0;let l=e<0,u=S(p+ +(!n&&!l),l?`left`:`right`),f=n?`<div class="endpaper">✦</div>`:S(r+ +!!l,l?`right`:`left`);o.innerHTML=`<div class="surface">${u}</div><div class="surface reverse">${f}</div>`,o.className=`swivel`+(l?` reverse-turn`:``),a.innerHTML=n?S(r,`right`):S(l?r:p,`left`)+S(l?p+1:r+1,`right`);let h={duration:_.matches?1:n?535:680,fill:`both`,easing:`cubic-bezier(.35,.05,.22,1)`},v=l?1:-1,y=[0,.28,.6,1].map((e,t)=>({transform:`rotateY(${v*e*180}deg) scaleX(${[1,.985,.969,1][t]}) skewY(${[0,-1.6,1.4,0][t]*v}deg)`,offset:[0,.34,.64,1][t]})),b=o.animate(y,{...h,delay:0});o.querySelectorAll(`.surface`).forEach(e=>e.animate([{filter:`brightness(1)`},{filter:`brightness(.77)`,offset:.52},{filter:`brightness(1)`}],{...h,delay:0,fill:`backwards`})),await b.finished.catch(()=>{}),s===g&&i.isConnected&&!c.signal.aborted&&(p=r,a.innerHTML=w(p),b.cancel(),o.replaceChildren(),m=!1,C())}function P(e){let t=e===`zoom`,a=e===`grid`;s.hidden=!t,u.hidden=!a,r(`.album-top`).inert=i.inert=f.inert=d.inert=r(`.close`).inert=t||a,n.classList.toggle(`viewing`,t||a)}function F(e){if(e<0||e>=O.length)return;let t=Math.sign(e-b),n=r(`.zoom-out img`);b=e,n.src=D(O[e]),n.alt=k[O[e]]||`Фото со встречи клуба`,r(`.shot-caption`).textContent=k[O[e]]||``,r(`.viewer-nav span`).textContent=N(e+1)+` / `+O.length,r(`[data-zprev]`).disabled=e===0,r(`[data-znext]`).disabled=e===O.length-1,s.contains(document.activeElement)||r(`.zoom-out`).focus({preventScroll:!0}),_.matches||(n.getAnimations().forEach(e=>e.cancel()),n.animate([{opacity:.35,transform:`translateX(`+t*36+`px) scale(.976)`},{opacity:1,transform:`none`}],{duration:330,easing:`cubic-bezier(.26,.72,.24,1)`}));for(let t of[e-1,e+1])O[t]&&(new Image().src=D(O[t]))}function I(e){p=e-e%x(),a.innerHTML=w(p),C();let t=a.querySelector(`[data-full="`+O[e]+`"]`);_.matches||i.animate([{opacity:0,transform:`translateY(18px) rotateX(7deg) scale(.9)`},{opacity:1,transform:`none`}],{duration:415,easing:`cubic-bezier(.23,.61,.22,1)`}),t?.focus({preventScroll:!0})}function L(e){let t=!s.hidden;P(`folio`),e===void 0?t&&(!y?.isConnected||+y.dataset.full!==O[b])?I(b):(t?y:d).focus({preventScroll:!0}):I(e)}function ee(){if(m)return;P(`grid`);let e=u.querySelectorAll(`[data-jump]`);e.forEach((e,t)=>e.setAttribute(`aria-current`,t>=p&&t<p+x())),e[p].focus({preventScroll:!0}),e[p].scrollIntoView({behavior:`instant`,block:`center`})}n.addEventListener(`click`,e=>{if(!i.isConnected)return c.abort();let t=e.target.closest(`button`);if(t){if(t.dataset.jump!==void 0)return L(+t.dataset.jump);if(t.matches(`[data-grid]`))return ee();if(t.matches(`[data-znext],[data-zprev]`))return F(b+(t.matches(`[data-znext]`)?1:-1));if(t.matches(`[data-backfolio],.zoom-out`))return t.matches(`.zoom-out`)&&performance.now()-v<300?void 0:L();t.hasAttribute(`data-prev`)&&A(-1),t.hasAttribute(`data-next`)&&A(1),t.hasAttribute(`data-replay`)&&!m&&E(),t.dataset.full&&!m&&performance.now()-v>350&&(y=t,P(`zoom`),F(O.indexOf(+t.dataset.full)),r(`.zoom-out`).focus({preventScroll:!0}))}},l),document.addEventListener(`keydown`,e=>{if(!n.open||!i.isConnected)return c.abort();if(!(e.ctrlKey||e.altKey||e.metaKey)){if((!s.hidden||!u.hidden)&&e.key===`Escape`)e.preventDefault(),L();else if(!u.hidden){let t=e.target.closest(`[data-jump]`);if(!t)return;let n=getComputedStyle(r(`.proofs`)).gridTemplateColumns.split(` `).length,i={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.key];i&&(e.preventDefault(),r(`[data-jump="`+(+t.dataset.jump+i)+`"]`)?.focus())}else if([`ArrowLeft`,`ArrowRight`].includes(e.key)){e.preventDefault();let t=e.key===`ArrowLeft`?-1:1;s.hidden?A(t):F(b+t)}}},l);let te;s.ontouchstart=e=>te=e.touches.length===1?e.touches[0]:null,s.ontouchcancel=()=>te=null,s.ontouchend=e=>{if(!te)return;let t=e.changedTouches[0],n=te.clientX-t.clientX,r=te.clientY-t.clientY;te=null,Math.abs(n)>Math.max(36,1.22*Math.abs(r))&&(v=performance.now(),F(b+Math.sign(n)))},i.ontouchstart=e=>h=e.touches.length===1?e.touches[0]:null,i.ontouchcancel=()=>h=null,i.ontouchend=e=>{if(!h)return;let t=e.changedTouches[0],n=h.clientX-t.clientX,r=h.clientY-t.clientY;h=null,Math.abs(n)>Math.max(36,Math.abs(r))&&(v=performance.now(),A(Math.sign(n)))},t.addEventListener(`change`,()=>{if(!i.isConnected)return c.abort();g++,m=!1,r(`.arrival`)?.remove(),r(`.skip-album`)?.remove(),r(`.album-stage`).classList.remove(`opening`),i.getAnimations({subtree:!0}).forEach(e=>e.cancel()),o.replaceChildren(),t.matches||(p-=p%2),a.innerHTML=w(p),C()},l),n.addEventListener(`close`,()=>c.abort(),{once:!0,...l});let ne=new MutationObserver(()=>{i.isConnected||c.abort()});ne.observe(n,{childList:!0}),c.signal.onabort=()=>ne.disconnect(),E()}var F=[`#e6bf7d`,`#9f93c8`,`#ec997e`,`#99c6a9`,`#cb7388`,`#c7b9e9`,`#75ada3`,`#e5d5b1`],I=(e,t,n)=>`<button class="entry" data-popup="${e}"><i data-lucide="${t}"></i><span>${n}</span><i data-lucide="chevron-right"></i></button>`,L=`<svg class="pen-drawing" aria-hidden="true" viewBox="0 0 135 82" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
 <path d="M11 51Q32 40 61 55Q85 40 109 48L101 34Q77 30 61 45Q37 30 17 37ZM61 55V45M13 50L6 56Q38 49 61 60Q79 50 114 54L108 48M6 56V60Q42 54 61 64Q85 54 114 58V54M9 60L7 67Q39 60 60 69Q88 59 114 64L112 58M6 67V71Q36 64 59 74Q88 64 114 68V64M23 62L19 76L25 73L29 78L33 61M22 41Q34 39 48 44M19 45Q30 42 40 46M70 44Q82 36 95 38"/>
 <path d="M61 52Q71 26 104 7Q112 5 125 3Q119 13 110 17L119 14Q113 23 100 25L106 26Q88 32 79 32Q69 38 61 52ZM63 47Q87 20 113 10M81 30L90 18M90 25L101 23M97 17L107 11"/>
 <path fill="currentColor" stroke="none" d="M35 4Q38 17 46 17Q36 19 35 30Q33 19 24 17Q34 15 35 4M12 18Q12 25 18 25Q12 26 12 33Q11 26 7 25Q11 25 12 18M123 33Q124 42 130 42Q124 42 123 51Q122 42 114 42Q122 42 123 33"/>
 <circle cx="50" cy="25" r="1.5"/><circle cx="59" cy="9" r="1"/>
</svg>`;function ee({popup:e,state:t,labels:n,persistent:r,save:i,icons:a,recent:o=null}){e(`panel club library`,`
    <div class="exlibris">
      <div class="ex-title">
        <div><h2>Моя <em>полка</em></h2><p>Прочитано за год <b>${g.filter(e=>t.status[e.id]===3).length} из 24</b></p></div>
        ${L}
      </div>
      <div class="progress-books" aria-hidden="true">${g.map((e,n)=>`<span class="${t.status[n]===3?`finished`:``}" style="--i:${n};--h:${67+(n*19+29)%34}%;--hue:${F[n%8]}"></span>`).join(``)}</div>
    </div>
    <div class="library-body">
      <div class="shelves">${n.map((e,n)=>{let r=g.filter(e=>t.status[e.id]===n+1),i=`<button class="add-to" data-add="${n+1}" aria-label="Добавить книгу в раздел «${e}»"><i data-lucide="plus"></i><span>${r.length?`Добавить`:`Выбрать книгу`}</span></button>`;return`<section class="my-row">
      <h3>${e}<small>${r.length}</small></h3>
      <div class="mine">${r.map((e,n)=>`<button data-book="${e.id}" aria-label="${e.title}" title="${e.title}" style="--j:${Math.min(n,5)}">
        <img src="${e.cover}" data-mini="${e.id}" alt="${e.title}">${t.ratings[e.id]?`<small>★ ${t.ratings[e.id]}</small>`:``}</button>`).join(``)}${i}</div>
    </section>`}).join(``)}</div>
      <div class="tools">${I(`passport`,`stamp`,`Читательский паспорт`)}${I(`recap`,`chart-column`,`Итоги года`)}${I(`card`,`image`,`Открытка для сторис`)}${I(`blind`,`stars`,`Свидание вслепую`)}${I(`map`,`map-pin`,`Карта путешествий`)}${I(`character`,`sparkles`,`Какой ты книжный персонаж?`)}${I(`seasonBooks`,`trophy`,`Мой топ-3 за 2026 год`)}</div>
    </div>
    <p class="small storage">${r?`Ваши отметки хранятся в этом браузере.`:`Отметки сохранятся до перезагрузки страницы.`}</p>`);let s=document.querySelector(`dialog.library`);if(o!==null){let e=s.querySelector(`[data-book="`+o+`"]`);if(e){let t=e.parentNode;t.scrollLeft=e.offsetLeft-t.offsetLeft-t.clientWidth*.47,e.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`instant`}),_.matches||e.querySelector(`img`).animate([{transform:`translateY(-24px) rotate(-9deg)`,opacity:0},{transform:`translateY(1px) rotate(1deg)`,opacity:1,offset:.68},{transform:`none`,opacity:1}],{easing:`cubic-bezier(.25,.6,.22,1)`,duration:500})}}for(let o of s.querySelectorAll(`[data-add]`)){let s=+o.dataset.add;o.onclick=()=>{e(`panel club lookup add-book`,`<button class="backlink" data-popup="reader">← Моя полка</button>
        <h2>${n[s-1]}</h2>
        <div class="query"><i data-lucide="search"></i><input type="search" placeholder="Название или автор" aria-label="Название или автор"></div>
        <div class="results"></div>`);let o=document.querySelector(`.lookup input`),c=document.querySelector(`.lookup .results`),l=e=>e.toLowerCase().replaceAll(`ё`,`е`).replace(/[^а-яa-z0-9]+/gu,` `).trim();o.oninput=()=>{let e=l(o.value).split(` `),r=g.filter(t=>e.every(e=>l(t.title+` `+t.author).includes(e)));c.innerHTML=r.map(e=>{let r=t.status[e.id],i=r===s,a=i?`Уже на полке`:r?`Перенести из «${n[r-1]}»`:`Добавить`;return`<button class="row" data-pick="${e.id}" ${i?`disabled`:``}>
            <img src="${e.cover}" data-mini="${e.id}" alt="">
            <span><strong>${e.title}</strong>${e.author}<small>${a}</small></span><i data-lucide="${i?`check`:r?`arrow-right`:`plus`}"></i></button>`}).join(``)||`<p>Книг с таким названием или автором нет.</p>`,o.closest(`dialog`).scrollTop=0,a()},c.onclick=o=>{let c=o.target.closest(`button[data-pick]`);if(!c||c.disabled)return;let l=+c.dataset.pick;t.status[l]=s,i(),ee({popup:e,state:t,labels:n,persistent:r,save:i,icons:a,recent:l})},o.oninput(),matchMedia(`(pointer: coarse)`).matches||o.focus({preventScroll:!0})}}}var te=[[`Салинас`,`США`,-121.65,36.68,[16],`В долине Салинас Стейнбек поселил две семьи — Трасков и Гамильтонов.`],[`Чикаго`,`США`,-87.63,41.88,[8],`История Джека и Элизабет начинается с двух окон по разные стороны переулка.`],[`Нью-Йорк`,`США`,-74.01,40.71,[4,14],`Здесь Энца учится шить, а семейство Корлеоне собирается на свадьбу Конни.`],[`Лондон`,`Великобритания`,-.13,51.51,[21,23],`Два Лондона — за кулисами театра и в будущем, которое придумал Хаксли.`],[`Париж`,`Франция`,2.35,48.86,[18,22],`От колоколен собора Парижской Богоматери до улиц оккупированного города.`],[`Барселона`,`Испания`,2.17,41.39,[3],`В антикварной лавке отца Адриа хранится скрипка с долгой и запутанной историей.`],[`Цюрих`,`Швейцария`,8.54,47.37,[13],`В Цюрихском политехникуме Милева Марич знакомится с Альбертом Эйнштейном.`],[`Мумбаи`,`Индия`,72.88,19.07,[2],`Сюда возвращается журналистка Смита. Впереди у неё встреча с Миной.`]].map(([e,t,n,r,i,a])=>({name:e,country:t,list:i,copy:a,x:(n+147.5)/247.5,y:(82.5-r)/95})),ne=`<svg class="compass" viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">
  <circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="28" stroke-dasharray="1 3"/>
  ${Array.from({length:8},(e,t)=>`<g transform="rotate(${45*t} 50 50)"><path d="M44 44L50 ${t%2?17:6}L56 44L50 50Z" fill="#fff2d4"/><path d="M50 50V${t%2?17:6}L56 44Z" fill="currentColor"/></g>`).join(``)}
  <circle cx="50" cy="50" r="6" fill="#f7ba63"/><circle cx="50" cy="50" r="2" fill="currentColor"/>
</svg>`,re=[`M3 43Q13 30 33 38T75 34M4 34Q20 16 47 28T75 32M9 51Q34 32 71 46M29 54Q52 42 65 50M18 27a10 10 0 0 1 19-4M27 9V4M42 14l4-4M14 14l-4-4M48 40Q53 26 49 19Q43 21 48 40V45M61 40Q67 26 62 19Q56 28 61 40V44`,`M6 48H75M7 43V31H18V20H25V43M27 43V14H34V9H41V18H47V43M33 8V2M41 8V2M36 14V39M42 23V39M51 43V25H58V13H64V25H70V43M58 30V38M64 30V38M13 54L24 54M35 54H63`,`M3 48H76M7 44V32H17V24H23V44M25 44V19H32V15H36V10H40V2M40 10H44V15H47V19H53V44M33 24V40M40 21V40M47 24V40M56 44V32H61V18H69V32H74V44M11 53H64`,`M9 47H72M12 45V36L20 31V36L29 31V36L37 31V36L46 31V46M49 46V18L57 6L65 18V46M57 6V2M49 18H65M49 34H65M57 21a5 5 0 1 0 .01 0M57 23V27L60 28M54 38V45M60 38V45M19 40V45M26 40V45M34 40V45M40 40V45M16 53H66`,`M9 50H71M40 3V9M38 9Q35 37 17 50H27Q40 30 53 50H63Q45 37 42 9ZM24 39H56M31 29H49M34 20H46M18 49V42M16 45H9M64 49V41M68 42H72M36 27L43 21M44 27L37 21M33 36L44 31M47 36L36 31M14 23L19 26L24 23M56 11L61 14L66 11`,`M5 49H75M10 48Q10 26 16 15Q21 28 22 48M23 41Q24 17 29 8Q34 17 34 32M45 32Q46 17 51 8Q56 17 57 41M58 48Q59 27 64 15Q70 26 70 48M22 48L40 24L58 48M33 48Q40 29 47 48M40 25V5M36 10H44M16 22V38M29 18V32M51 18V32M64 22V38M11 53H67`,`M3 34L17 13L29 28L44 7L62 23L68 14L77 30M12 21L17 19L22 23M37 17L42 14L46 18L49 12M10 46H71M15 45V39L23 33L33 39V45M35 45V35L44 29L52 35V45M54 45V24L59 17L65 24V45M57 27H62M10 51H26M31 54H57M62 51H69`,`M5 50H75M10 48V24H19V48M61 48V24H70V48M10 24Q14 12 19 24M61 24Q65 12 70 24M20 42V16H60V42M27 16Q28 7 40 6Q53 7 53 16M40 6V2M27 49V37Q28 27 40 23Q53 28 53 37V49M22 20H58M14 29V37M66 29V37M14 54H65`];function ie(e){return`<svg class="visit-stamp" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="42" stroke-width="1" stroke-dasharray="2 2"/>
    <path d="${re[e]}" transform="translate(14 13) scale(.9)"/>
    <text x="50" y="76" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" letter-spacing="1">2027</text>
  </svg>`}var R=4,ae=(e,t,n)=>Math.min(n,Math.max(t,e));function oe({panel:e,row:t,icons:n}){e(`Карта путешествий`,`
    <div class="atlas" role="group" aria-label="Города из книг">
      <div class="chart"><div class="sea"></div>
        <svg class="itinerary" viewBox="0 0 1584 608" preserveAspectRatio="none" aria-hidden="true"></svg>
        ${te.map(({name:e,x:t,y:n},r)=>`<button class="pin" data-city="${r}" tabindex="-1" aria-label="${e}" title="${e}" style="left:${100*t}%;top:${100*n}%"><i></i><span>${e}</span></button>`).join(``)}
      </div>
      ${ne}
      <button class="world" aria-label="Приблизить город"><i data-lucide="zoom-in"></i><span>Ближе</span></button>
    </div>
    <div class="pills places" aria-label="Выберите город">${te.map(({name:e},t)=>`<button data-city="${t}">${e}</button>`).join(``)}</div>
    <div class="destination" aria-live="polite"></div>`,`journey`);let r=document.querySelector(`.journey`),i=r.querySelector(`.chart`),a=r.querySelector(`.world`),o=a.querySelector(`span`),s=r.querySelector(`.destination`),c=!1,l=0,u={scale:1,left:0,top:0};function d(e,t,n){let a={...u},o=performance.now();cancelAnimationFrame(l);let s=i.querySelector(`path`);function c(d){if(!r.open||!i.isConnected)return;let f=_.matches?1:ae((d-o)/800,0,1),p=f*f*f*(10+f*(6*f-15));u.scale=a.scale+(e-a.scale)*p,u.left=a.left+(t-a.left)*p,u.top=a.top+(n-a.top)*p;let m=1/u.scale;i.style.transform=`translate(`+100*u.left+`%,`+100*u.top+`%) scale(`+u.scale+`)`,i.style.setProperty(`--inverse`,m),s&&(s.setAttribute(`stroke-width`,1.55*m),s.setAttribute(`stroke-dasharray`,3.5*m+` `+4.5*m)),f<1&&(l=requestAnimationFrame(c))}c(e===a.scale&&t===a.left&&n===a.top?o+800:o)}function f(){let{x:e,y:t}=te[R],n=c?R>=3&&R<=6?5.15:2.65:1;d(n,ae(.5-n*e,1-n,0),ae(.51-n*t,1-n,0)),i.classList.toggle(`near`,c),o.textContent=c?`Вся карта`:`Ближе`,a.setAttribute(`aria-label`,c?`Показать всю карту`:`Приблизить город`),a.querySelector(`svg`).outerHTML=`<i data-lucide="`+(c?`zoom-out`:`zoom-in`)+`"></i>`}function p(e,a=!1){let o=te[R];R=e;let l=te[e];a||(c=!0),r.querySelectorAll(`[data-city]`).forEach(e=>e.setAttribute(`aria-pressed`,+e.dataset.city===R));let u=i.querySelector(`.itinerary`),d=a?te[(R+te.length-1)%te.length]:o,p=d.x*1584,m=l.x*1584,h=d.y*608,v=l.y*608,y=Math.min(200,Math.abs(m-p)*.38+Math.abs(h-v)*.13);d!==l&&(u.innerHTML=`<path d="M${p} ${h}Q${(p+m)/2} ${Math.min(h,v)-y} ${m} ${v}" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 5" vector-effect="non-scaling-stroke" fill="none"/>`),s.innerHTML=`<div class="city-card">${ie(e)}<div><h3>${l.name}<small>${l.country}</small></h3><p>${l.copy}</p></div></div>
      <div class="city-books">${l.list.map(e=>t(g[e])).join(``)}</div>`,f(),n(),_.matches||s.animate([{opacity:0,transform:`translateY(9px)`},{opacity:1,transform:`none`}],{duration:440,easing:`cubic-bezier(.22,.67,.23,1)`})}r.querySelectorAll(`[data-city]`).forEach(e=>e.onclick=()=>p(+e.dataset.city)),a.onclick=()=>{c=!c,f(),n()},p(R,!0)}var se=[{name:`Сирень`,wall:`#eddff3`,light:`#fff5e1`,ink:`#412041`,line:`#704569`,foil:`#ac6731`,leaf:`#6b8291`,bloom:`#a65778`},{name:`Полночь`,wall:`#261b36`,light:`#463355`,ink:`#fff1cd`,line:`#f6cd92`,foil:`#ffca7a`,leaf:`#9da7b9`,bloom:`#edb2a0`},{name:`Сад`,wall:`#d0e7d8`,light:`#fff5d9`,ink:`#173f38`,line:`#426955`,foil:`#b56a21`,leaf:`#246459`,bloom:`#cd663c`}],z={display:`Cormorant Garamond`,ui:`Manrope Variable`,hand:`Bad Script`},ce=new Map;function le(e,t){let n=t?`full`+e.id:`mini`+e.id;return ce.has(n)||ce.set(n,(async()=>{let n=new Image;n.src=t?e.cover:e.mini;try{await n.decode()}catch{n.src=e.mini,await n.decode()}return n})()),ce.get(n)}async function ue(e,t,n,r,i=``,a=0){let o=e.ticket=(e.ticket||0)+1,s=e.parentNode.querySelector(`[data-export]`),c=t===`passport`,l=t===`card`,u=se[a]||se[0];s.disabled=!0;let d=c?1800:1080,f=c?1200:1920,p=d/2,[m]=await Promise.all([c?[]:Promise.all(n.map(e=>le(e,l||n.length<7))),...Object.values(z).map(e=>document.fonts.load((e===z.hand?`400`:`600`)+` 45px "`+e+`"`,`Январь shelfcare 2027`).catch(()=>{}))]);if(o!==e.ticket||!e.isConnected)return;let h=!e.dataset.drawn;e.dataset.drawn=`1`,(e.width!==d||e.height!==f)&&(e.width=d,e.height=f);let v=e.getContext(`2d`);v.textAlign=`center`,v.textBaseline=`middle`,v.imageSmoothingQuality=`high`;let{ink:y,line:b,foil:x,leaf:S,bloom:C,wall:w,light:T}=u;function E(e,t=z.display,n=``){v.font=n+` `+(t===z.hand?400:600)+` `+e+`px "`+t+`"`}function D(e,t,n,r=z.display,i=y,a=d-160,o=p,s=``){E(n,r,s);let c=v.measureText(e).width;c>a&&E(Math.floor(n*a/c),r,s),v.fillStyle=i,v.fillText(e,o,t)}function O(e,t,n=2,r=!1){let i=new Path2D(e);r?(v.fillStyle=t,v.fill(i)):(v.strokeStyle=t,v.lineWidth=n,v.stroke(i))}function k(e,t,n,r,i=0){v.beginPath(),v.arc(e,t,n,0,Math.PI*2),i?(v.lineWidth=i,v.strokeStyle=r,v.stroke()):(v.fillStyle=r,v.fill())}function A(e,t,n,r,i,a=n){v.save(),v.translate(e,t),v.scale(n,a),v.rotate(r),i(),v.restore()}function j(e,t,n,r=x){A(e,t,n/18,0,()=>O(`M0-18Q2-2 14 0Q2 1 0 18Q-2 2-14 0Q-2-2 0-18`,r,1,!0))}function M(e,t,n,r=!1,i=0){A(e,t,r?-n:n,i,()=>{O(`M2 36Q76 69 129 23Q156 0 224 11M51 46Q87 18 90-24M105 40Q138 64 169 50M170 10L184-14`,S,3);for(let[e,t,n]of[[11,39,3.6],[39,42,4.1],[66,45,2.8],[85,40,.6],[77,17,-1],[94,45,1.6],[111,37,-1.1],[133,48,1],[146,50,-.5],[147,14,-1.2],[173,11,.7],[194,10,-.4],[217,10,.5]])A(e,t,1,n,()=>{O(`M0 0Q2-20 38-15Q30 8 0 0`,S,1,!0),O(`M1 0Q18-10 29-12`,T,1.4)});for(let[e,t,n]of[[70,24,.79],[116,19,1],[184,41,.78],[178,-13,.6]])A(e,t,n,.1*e,()=>{for(let e=0;e<5;e++)A(0,0,1,e*2*Math.PI/5,()=>O(`M0 0C-26-18-4-32 0-24C11-30 18-10 0 0Z`,C,0,!0));k(0,0,6,x),k(1,1,2,T)});j(25,10,12),j(217,53,10),k(56,2,4,x),k(154,69,3,x)},n)}function N(e,t,n,r,i,a=z.display,o=y,s=p){let c=[],l=String(e).trim().split(/\s+/);if(!e.trim())return;do{E(n,a),c=[];let e=``;for(let t of l){e&&v.measureText(e+` `+t).width>r&&(c.push(e),e=``);for(let n of t)e&&v.measureText(e+n).width>r&&(c.push(e),e=``),e+=n;e+=` `}if(e.trim()&&c.push(e.trim()),c.length<=i||n<=10)break;n-=2}while(n>0);let u=n*(a===z.hand?1.45:1.08);c.forEach((e,i)=>D(e.trim(),t+(i-(c.length-1)/2)*u,n,a,o,r,s))}function P(e){O(`M86 `+e+`H`+(p-44)+` M`+(p+44)+` `+e+`H`+(d-86),b+`99`,2),j(p,e,18)}function F(e,t,n,r,i=5){let a=r*e.naturalWidth/e.naturalHeight,o=t-a/2;v.save(),v.shadowColor=`#24132c68`,v.shadowBlur=i*4,v.shadowOffsetY=i*2,v.shadowOffsetX=i,v.fillStyle=`#694753`,v.fillRect(o+i,n+i,a,r),v.restore(),v.fillStyle=`#f2e1c0`,v.fillRect(o+.5*i,n+.5*i,a,r),v.drawImage(e,o,n,a,r);let s=v.createLinearGradient(o,n,o+a*.14,n);for(let[e,t]of[[0,`#230c2144`],[.12,`#fff8ef24`],[.29,`#160f2b38`],[.45,`#fff9ee3d`],[1,`#ffffff00`]])s.addColorStop(e,t);v.fillStyle=s,v.fillRect(o,n,a*.14,r)}let I=v.createRadialGradient(d*.33,f*.22,d*.03,p,f*.65,f);I.addColorStop(0,T),I.addColorStop(.8,w),I.addColorStop(1,w),v.fillStyle=I,v.fillRect(0,0,d,f),v.strokeStyle=b,v.lineWidth=2.5;for(let e of[32,44])v.beginPath(),v.roundRect(e,e,d-2*e,f-2*e,12),v.stroke();for(let e of[44,d-44])for(let t of[44,f-44])k(e,t,17,w),j(e,t,19);if(D(`shelfcare`,c?100:125,c?65:80,z.display,y),M(p-(c?636:391),c?84:115,c?.88:.84),M(p+(c?636:391),c?84:115,c?.88:.84,!0),c)D(`Читательский паспорт  ·  2027`,191,67),P(248),g.forEach((e,t)=>{let r=n.includes(e),i=r?[C,S,b,x][t%4]:b;A(212+t%6*275,382+Math.floor(t/6)*221,1,r?Math.sin(t*81+2)*.11:0,()=>{v.globalAlpha=r?1:.57,k(0,0,99,i,r?3:2),v.setLineDash([3,4]),k(0,0,91,i,1.7),v.setLineDash([]),D(e.month.toUpperCase(),-58,17,z.ui,i,120,0),r?(O(`M-27-19Q-17-21 0-12Q17-21 27-19V10Q12 8 0 16Q-12 8-27 10ZM0-12V16`,i,3),j(0,-31,10,i),j(42,-7,6,i),j(-42,-7,6,i)):D(String(t+1).padStart(2,`0`),-12,46,z.display,i,108,0),N(e.title,44,19,145,2,z.display,i,0)})});else if(l){D(n[0].month.toUpperCase()+`    ✦    2027`,231,29,z.ui,b);let e=n[0],t=!!i.trim(),a=t?782:847,o=v.createLinearGradient(0,280,0,1170);o.addColorStop(0,C+`38`),o.addColorStop(1,S+`00`),v.fillStyle=o,v.beginPath(),v.roundRect(160,287,760,910,[380,380,18,18]),v.fill();for(let[e,t,n]of[[139,454,24],[202,503,12],[907,858,20],[945,922,12],[118,931,10],[897,356,12]])j(e,t,n);F(m[0],p,325,a,9);let s=325+a+145;if(N(e.title,s,88,920,2),D(e.author,s+137,44,z.display,b,900,p,`italic`),r)for(let e=0;e<5;e++){let t=e<r;A(p+(e-2)*69,s+232,1,0,()=>{O(Array.from({length:10},(e,t)=>{let n=t*Math.PI/5-Math.PI/2,r=t%2?12:26;return(t?`L`:`M`)+Math.cos(n)*r+` `+Math.sin(n)*r}).join(``)+`Z`,x,2,t)})}t?N(i,s+(r?401:339),42,850,4,z.hand,y):r||M(p-130,s+275,1.05,!1,-.06),P(1791),D(`@shelfcare.by`,1837,24,z.ui,b)}else{D(`Мой книжный 2027`,270,96),D(`Прочитано  ·  `+n.length+` из 24`,379,39,z.ui,b);let e={};for(let t of n)e[t.genre]=(e[t.genre]||0)+1;let t=Object.keys(e).sort((t,n)=>e[n]-e[t]),i=n.filter(e=>r[e.id]).sort((e,t)=>r[t.id]-r[e.id]),a=Math.max(1,Math.ceil(m.length/6)),o=Math.min(6,m.length||1),s=Math.min(o===1?769:573,855/(o*.69),810/a),c=855-a*s/2;m.length||(M(275,718,2.1),D(`Первая книга ещё впереди`,949,62,z.display,b,840,p,`italic`));for(let e=0;e<a&&m.length;e++){let t=Math.min(6,m.length-e*6),n=c+s*(e+1)-18,r=s*.69*t+60,i=v.createLinearGradient(0,n-7,0,n+13);i.addColorStop(0,`#735046`),i.addColorStop(.36,`#e7c396`),i.addColorStop(1,`#955b4e`),v.fillStyle=i,v.fillRect(p-r/2,n-5,r,17);for(let r=0;r<t;r++)F(m[e*6+r],p+(r-(t-1)/2)*s*.69,n-s*.87,s*.87,3)}P(1301),D(`Любимые авторы`,1390,39,z.ui,b),N(i.slice(0,3).map(e=>e.author).join(` · `)||`Пока нет оценок`,1484,54,865,2),D(`Чаще всего читаю`,1618,39,z.ui,b),N(t.slice(0,3).join(` · `)||`Впереди целый год`,1711,54,865,2),P(1827)}s.disabled=!1,h&&!_.matches&&e.animate([{opacity:.35,transform:`translateY(12px) rotate(-1deg)`},{opacity:1,transform:`none`}],{duration:420,easing:`ease-out`})}var de=[[`Белый олеандр`,`Первая встреча с кинопросмотром фильма. Читали и смотрели «Белый олеандр»`,`0:30`],[`Скорбь Сатаны`,`Уютная осенняя встреча по книге «Скорбь Сатаны»`,`0:15`],[`Новый год · 2026`,`Новогодний корпоратив 2026 ❄️`,`0:29`],[`Два года вместе`,`День рождения клуба. Нам уже 2 года!`,`0:20`],[`Шоколад`,`Встречали лето 2026 с книгой Джоан Харрис «Шоколад» на волшебном по атмосфере пикнике 🧺`,`0:29`],[`Тайная история`,`Встреча по книге Донны Тартт «Тайная история»`,`0:18`],[`Новый год · 2027`,`Новогодний корпоратив 2027 🥂`,`0:22`]],fe=e=>`./video/`+e+`.webp`,pe=e=>String(e+1).padStart(2,`0`),me=0;function he(e){e(`cinema`,`<div class="cinema-top">
      <button data-popup="about"><i data-lucide="arrow-left"></i> О клубе</button>
      <h2>Видеозал</h2>
      <button data-popup="album"><i data-lucide="camera"></i> Фотоальбом</button>
    </div>
    <section class="screening">
      <div class="projection">
        <div class="projection-wash"></div>
        <video playsinline preload="none" aria-describedby="film-caption"></video>
        <button data-project aria-label="Воспроизвести"><i data-lucide="play"></i></button>
        <p role="status" hidden>Не удалось загрузить видео. <button data-retry>Повторить</button></p>
      </div>
      <div class="cinema-info">
        <div class="reel-info" aria-live="polite">
          <div class="film-id"><span></span> &nbsp;✦&nbsp; SHELF CARE</div>
          <h3></h3><p id="film-caption"></p>
        </div>
        <div class="cinema-control">
          <button aria-label="Предыдущее видео" data-film-step="-1"><i data-lucide="arrow-left"></i></button>
          <div class="film-dots">${de.map((e,t)=>`<i data-dot="${t}"></i>`).join(``)}</div>
          <button aria-label="Следующее видео" data-film-step="1"><i data-lucide="arrow-right"></i></button>
        </div>
        <div class="film-track" role="group" aria-label="Все видео">
          ${de.map(([e,,t],n)=>`<button data-film="${n}" aria-label="${e}, ${t}"><img src="${fe(n+1)}" alt=""><span>${t}</span></button>`).join(``)}
        </div>
      </div>
    </section>`);let t=document.querySelector(`dialog.cinema`),n=e=>t.querySelector(e),r=n(`.projection`),i=n(`video`),a=n(`[data-project]`),o=n(`.projection p`),s=n(`.film-track`),c=null,l=!1;function u(){i.pause(),i.hasAttribute(`src`)&&(i.removeAttribute(`src`),i.load()),c&&URL.revokeObjectURL(c),c=null}function d(e,t=!1){me=(e+de.length)%de.length;let[r,c,l]=de[me];u(),a.hidden=!1,o.hidden=!0,i.controls=!1,i.poster=fe(me+1),n(`.projection-wash`).style.backgroundImage=`url("`+i.poster+`")`,i.setAttribute(`aria-label`,r),a.setAttribute(`aria-label`,`Смотреть «`+r+`»`),n(`.film-id span`).textContent=pe(me)+` / 07　·　`+l,n(`.reel-info h3`).textContent=r,n(`#film-caption`).textContent=c;for(let e of s.children)e.setAttribute(`aria-pressed`,+e.dataset.film===me);for(let e of n(`.film-dots`).children)e.classList.toggle(`lit`,+e.dataset.dot===me);let d=s.children[me];s.scrollTo({left:d.offsetLeft+d.offsetWidth/2-s.clientWidth/2,behavior:_.matches||t?`instant`:`smooth`}),!_.matches&&!t&&(n(`.reel-info`).animate([{opacity:0,transform:`translateY(9px)`},{opacity:1,transform:`none`}],{duration:380}),i.animate([{opacity:.15,transform:`scale(.98)`},{opacity:1,transform:`none`}],{duration:400}))}async function f(){let e=me+1,t=document.querySelector(`#club-film-`+e);if(!i.hasAttribute(`src`)){if(t){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(t.textContent):Uint8Array.from(atob(t.textContent),e=>e.charCodeAt(0));c=URL.createObjectURL(new Blob([e],{type:`video/mp4`}))}i.src=c||`./video/`+e+`.mp4`}o.hidden=!0,i.controls=!0,a.hidden=!0,i.muted=l;try{await i.play()}catch(e){if(e.name===`AbortError`)return;i.error||(i.controls=!1,a.hidden=!1)}}i.onvolumechange=()=>l=i.muted,i.onerror=()=>{i.hasAttribute(`src`)&&(a.hidden=!0,o.hidden=!1)},i.onended=()=>{i.controls=!1,a.hidden=!1},a.onclick=f,n(`[data-retry]`).onclick=()=>{u(),f()};for(let e of s.children)e.onclick=()=>{me===+e.dataset.film?i.paused?f():i.pause():d(+e.dataset.film)};for(let e of t.querySelectorAll(`[data-film-step]`))e.onclick=()=>d(me+ +e.dataset.filmStep);let p;r.ontouchstart=e=>{p=e.touches.length===1&&i.paused&&e.target!==i?e.touches[0]:null},r.ontouchend=e=>{if(!p)return;let t=p.clientX-e.changedTouches[0].clientX,n=p.clientY-e.changedTouches[0].clientY;Math.abs(t)>Math.max(42,Math.abs(n)*1.3)&&(d(me+Math.sign(t)),e.cancelable&&e.preventDefault()),p=null};let m=()=>{g.disconnect(),t.removeEventListener(`close`,m),t.removeEventListener(`keydown`,h),u()},h=e=>{e.target===i||e.altKey||e.ctrlKey||e.metaKey||[`ArrowLeft`,`ArrowRight`].includes(e.key)&&(e.preventDefault(),d(me+(e.key===`ArrowRight`?1:-1)))},g=new MutationObserver(()=>{r.isConnected||m()});g.observe(t,{childList:!0}),t.addEventListener(`close`,m),t.addEventListener(`keydown`,h),d(me,!0)}var ge=[[`Между страницами старой книги лежит билет на полночный поезд. Что сделаешь?`,`Проверю дату и найду маршрут`,`Придумаю историю его владельца`,`Поищу того, кто потерял билет`,`Поеду на вокзал. Вдруг ещё успею?`],[`В купе завязался спор о финале романа. Как ты в него вступишь?`,`Открою книгу на спорном месте`,`Поспорю со всеми сразу. Из интереса!`,`Спрошу, что думает самый тихий попутчик`,`Предложу всем сочинить свой финал`],[`Один из попутчиков просит спрятать запечатанное письмо. Твой ход?`,`Сначала выясню, от кого мы его прячем`,`Придумаю легенду на случай вопросов`,`Сохраню тайну, раз уж мне доверились`,`Помогу доставить письмо лично`],[`Поезд задержали до рассвета. Чем займёшься на пустой станции?`,`Выясню, почему часы показывают разное время`,`Запишу самые смешные фразы за ночь`,`Раздобуду чай на всех`,`Отправлюсь на прогулку по городу`],[`На перроне тебя ждёт посылка. Что хочется найти внутри?`,`Ключ и шифр к нему`,`Дневник с пустой первой страницей`,`Письмо, которое давно жду`,`Карту острова, которого нет в атласе`],[`Утро. Можно изменить одну строчку этой истории. Какую главу выберешь?`,`Ту, где пропустили важную улику`,`Ту, где пришлось промолчать`,`Ту, где кто-то остался в одиночестве`,`Последнюю. Пусть путешествие продолжится!`]],_e=[[`f`,`BBADCB`,`Элизабет Беннет`,`Гордость и предубеждение`,`Джейн Остен`,`Ты остро шутишь и сразу слышишь фальшь. Как и Элизабет, ты любишь долгие прогулки, споры и людей, которые умеют тебя удивить. Даже если для этого придётся пересмотреть первое впечатление.`],[`f`,`ACCDCB`,`Джейн Эйр`,`Джейн Эйр`,`Шарлотта Бронте`,`Ты умеешь хранить чужие тайны и говорить вслух о том, что важно для тебя. Джейн тоже ценит близость, в которой хватает места для собственного мнения.`],[`f`,`BDBBBB`,`Джо Марч`,`Маленькие женщины`,`Луиза Мэй Олкотт`,`У тебя из одной случайной реплики может получиться целая глава. Джо тоже записывала семейные истории и придумывала для сестёр спектакли. Главное, чтобы перо оставалось в твоих руках.`],[`f`,`DDADDD`,`Алиса`,`Алиса в Стране чудес`,`Льюис Кэрролл`,`Если на карте пустое место, тебе захочется заглянуть именно туда. По пути ты задашь столько вопросов, что здешним обитателям придётся задуматься, кто вообще придумал их странные правила.`],[`f`,`AAACAC`,`Гермиона Грейнджер`,`Гарри Поттер и философский камень`,`Джоан Роулинг`,`У тебя есть план, запасной план и закладка на нужной странице. Гермиона тоже знает, как приятно отыскать ответ раньше всех. А ещё приятнее, когда он выручает друзей.`],[`f`,`CCDCDC`,`Китнисс Эвердин`,`Голодные игры`,`Сьюзен Коллинз`,`Ты замечаешь, кому сейчас труднее всего, и быстро решаешь, чем помочь. У Китнисс это началось с одного шага вперёд ради сестры. Близкие знают, что на тебя можно положиться.`],[`f`,`ABAAAB`,`Лисбет Саландер`,`Девушка с татуировкой дракона`,`Стиг Ларссон`,`Ты любишь проверять чужие версии и замечаешь, когда в рассказе что-то не сходится. Лисбет тоже предпочитает сама выбирать, кому довериться и за кого вступиться.`],[`f`,`BBBBBC`,`Бриджит Джонс`,`Дневник Бриджит Джонс`,`Хелен Филдинг`,`Для тебя даже неловкая пауза может стать отличной историей за ужином с друзьями. У Бриджит есть такой же талант смеяться над собой и идти на новую встречу с надеждой.`],[`m`,`AAAAAA`,`Шерлок Холмс`,`Этюд в багровых тонах`,`Артур Конан Дойл`,`Остальные уже обсуждают виновника, а ты ещё раз проверяешь время на билете. Как и Холмсу, тебе особенно нравится момент, когда одна крошечная деталь объясняет всю историю.`],[`m`,`CACACC`,`Мистер Дарси`,`Гордость и предубеждение`,`Джейн Остен`,`Ты долго присматриваешься к людям и бережно хранишь их секреты. Дарси тоже проще тихо решить чужую проблему, чем встать посреди комнаты и рассказать всем о своих чувствах.`],[`m`,`DBDDBD`,`Д’Артаньян`,`Три мушкетёра`,`Александр Дюма`,`Тебе легко ввязаться в спор и ещё легче превратить вчерашних соперников в друзей. Стоит кому-то позвать на помощь, как ты уже у двери. Д’Артаньян оценил бы такую компанию.`],[`m`,`DCCDCC`,`Маленький принц`,`Маленький принц`,`Антуан де Сент-Экзюпери`,`Тебе интересно, о чём молчит случайный попутчик. Ты умеешь задавать простые вопросы, после которых люди вдруг рассказывают самое важное. И даже в дальнем пути помнишь о тех, кто ждёт дома.`],[`m`,`DCDCDC`,`Гарри Поттер`,`Гарри Поттер и философский камень`,`Джоан Роулинг`,`Тебе трудно усидеть на месте, когда другу грозит опасность. Гарри тоже готов свернуть с привычной дороги ради своих. А по пути вы наверняка раскроете пару тайн.`],[`m`,`CDACDD`,`Бильбо Бэггинс`,`Хоббит, или Туда и обратно`,`Джон Р. Р. Толкин`,`Ты умеешь устроить уют даже в зале ожидания. А потом вдруг решаешь отправиться за край знакомой карты. Бильбо тоже пришлось узнать, сколько в нём от искателя приключений.`],[`m`,`ADBBAA`,`Марк Уотни`,`Марсианин`,`Энди Вейер`,`В непонятной ситуации ты считаешь, что осталось под рукой, придумываешь выход и успеваешь пошутить. С таким подходом Марку удалось даже вырастить картошку на Марсе.`],[`m`,`CACCAA`,`Уве`,`Вторая жизнь Уве`,`Фредрик Бакман`,`Ты первым делом замечаешь, что часы спешат, дверь заедает, а соседу нужна помощь. Уве тоже выражает заботу делом. Иногда ему для этого хватает отвёртки и пары свободных минут.`]];function ve(e,t){let n=[4,2,16,1,8,32],r,i=-1;for(let a of _e){if(t!==`all`&&t!==a[0])continue;let o=0;e.forEach((e,t)=>{let r=`ABCD`.indexOf(a[1][t]);r===e?o+=64+n[t]:r<2==e<2&&(o+=n[t]/64)}),o>i&&(i=o,r=a)}return r}var B=[[`all`,`Все`],[`f`,`Героини`],[`m`,`Герои`]],ye=e=>`6 вопросов · `+(e===`all`?`16 персонажей`:e===`f`?`8 героинь`:`8 героев`),be=e=>String(e).padStart(2,`0`),xe=`<svg class="cq-engraving" viewBox="0 0 280 264" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="140" cy="133" r="110" stroke-dasharray="1 6" opacity=".55"/>
  <path d="M35 170a110 110 0 0 1 209-73M47 192a110 110 0 0 0 186 0" opacity=".42"/>
  <path d="M140 16v15M132.5 23.5h15M49 65l4 4M225 65l5-5M140 228v17M131 237h18"/>
  <g fill="currentColor" stroke="none" class="cq-glints">
    <path d="M84 77q1 13 10 14-9 1-10 14-1-13-10-14 9-1 10-14M208 112q1 10 7 11-6 1-7 11-1-10-7-11 6-1 7-11M118 44q1 8 6 9-5 1-6 9-1-8-6-9 5-1 6-9"/>
    <circle cx="104" cy="108" r="2"/><circle cx="200" cy="81" r="2"/><circle cx="153" cy="49" r="1.5"/><circle cx="67" cy="131" r="1.5"/>
  </g>
  <g class="cq-pages">
    <path d="M140 210c-17-13-52-15-100-7l10-45c30-4 65-5 90 12 25-17 60-16 90-12l10 45c-48-8-83-6-100 7Z" fill="#351e57"/>
    <path d="M140 207c-17-14-47-16-94-9l8-44c28-5 60-4 86 16 26-20 58-21 86-16l8 44c-47-7-77-5-94 9Z"/>
    <path d="M140 203c-22-15-49-17-88-10l7-47c31-3 57 4 81 22 24-18 50-25 81-22l7 47c-39-7-66-5-88 10Z" fill="#422460"/>
    <path d="M140 203v-35M140 194c-22-22-48-31-72-30m72 24c21-25 51-31 70-32M68 173q39 1 62 21m26-5q25-21 57-21M173 186q14-7 39-9" opacity=".67"/>
    <path d="M140 167q-36-28-66-31l-4 18q39 6 70 43 22-36 68-50l-4-14q-30 5-64 34Z" fill="#4a2d6c"/>
  </g>
  <g class="cq-quill">
    <path d="M128 167c12-21 4-36 18-53l4 4c-1-28 23-35 37-61 5 15 6 31-1 41l-8 3 7 2q-5 12-21 18l9 1c-8 11-27 10-45 45Z" fill="#472769"/>
    <path d="M119 188q12-40 46-80 13-15 19-39m-21 41 11-5m-27 24 1-7m7-3 2-13"/>
  </g>
</svg>`;function V(e,t){let n=`all`,r=-1,i=[],a=(e,t)=>`<div class="cq-cover" aria-hidden="true"><span>${e}</span>${xe}<i>${t}</i></div>`;function o(){let t=r===-1,s=r===ge.length,c=t?`<button data-popup="about"><i data-lucide="arrow-left"></i>О клубе</button>`:`<button data-character-back><i data-lucide="arrow-left"></i>Назад</button>`,l,u;if(t)l=a(`Shelf Care`,`Литературный тест`),u=`<div class="cq-label">${ye(n)}</div>
        <h2>Какой ты <em>книжный персонаж?</em></h2>
        <p>Ночной поезд, шесть решений. Узнай, кто из книжных героев поступил бы так же, как ты.</p>
        <div class="cq-pool" role="group" aria-label="Кого включить в результаты">${B.map(([e,t])=>`<button data-cast="${e}" aria-pressed="${n===e}">${t}</button>`).join(``)}</div>
        <button class="primary" data-character-start>Начать тест <i data-lucide="arrow-right"></i></button>`;else if(s){let[,,e,t,r,o]=ve(i,n);l=a(`Shelf Care`,`Эпилог`),u=`<div class="cq-label">Твой книжный персонаж</div>
        <h2 data-character-result>${e}</h2>
        <div class="cq-source">«${t}»<br><small>${r}</small></div>
        <p>${o}</p>
        <button class="primary" data-character-restart><i data-lucide="refresh-cw"></i>Пройти ещё раз</button>`}else{let[e,...t]=ge[r];l=a(`Shelf Care`,`Глава `+[`I`,`II`,`III`,`IV`,`V`,`VI`][r]),u=`<div class="cq-progress"><span>Вопрос ${be(r+1)} из ${be(ge.length)}</span>
        <div aria-hidden="true">${ge.map((e,t)=>`<i class="${t<=r?`cq-active`:``}"></i>`).join(``)}</div></div>
        <h2>${e}</h2>
        <div class="cq-options">${t.map((e,t)=>`<button data-answer="${t}" aria-pressed="${i[r]===t}"><span aria-hidden="true">${`АБВГ`[t]}</span>${e}</button>`).join(``)}</div>`}e(`panel character`,`${l}<section class="cq-sheet" data-scene="${t?`intro`:s?`result`:`step`}">
      <div class="cq-nav">${c}</div><div class="cq-copy">${u}</div></section>`);let d=document.querySelector(`dialog .cq-sheet`),f=d.querySelector(`h2`);f.tabIndex=-1,f.focus({preventScroll:!0}),d.onclick=e=>{let t=e.target.closest(`button`);if(!t||!d.contains(t))return;let a=t.dataset;if(`cast`in a)n=a.cast,d.querySelectorAll(`[data-cast]`).forEach(e=>e.setAttribute(`aria-pressed`,e===t)),d.querySelector(`.cq-label`).textContent=ye(n);else{if(`characterBack`in a)r--;else if(`characterRestart`in a)r=-1,i.length=0;else if(`characterStart`in a)r=0;else if(`answer`in a)i[r]=Number(a.answer),r++;else return;o()}}}o()}var Se=new URL(`logo-DxoMsz4v.svg`,import.meta.url).href,H=[[[[`11:23`,`Всем доброе утро!
Присоединяюсь ко всем тёплым словам выше, очень классный вечер. Пусть у нас будет больше таких встреч, где мы друг друга вдохновляем и много смеемся 😸 Я очень рада, что вы мой первый книжный клуб, и это уже такая высокая планка 🔥`],[`22:43`,`Всем спасибо за встречу! Было очень интересно и классно 😍`],[`00:18`,`Было просто замечательно 😻😻😻`]],[[`23:50`,`Даа, было очень весело) Я пришла очень уставшая, ожидая отдохнуть душой. Абсолютно точно достигла этой цели и даже силы появились)`],[`23:25`,`Спасибо за встречу, сегодня было особенно классно и интересно, рада, что книга всем отозвалась ❤️`],[`11:12`,`Встреча как всегда 100/10, Юля и Саша спасибо большое за такую тщательную подготовку и внимание к деталям. Когда люди горят своим делом всегда получается крутой результат. Всем спасибо за компанию. P.s. безумно приятно было получить подарок, спасибо 🫶🏻`]]],[[[`11:26`,`Девочки всем спасибо за вчерашний вечер, с вами отпускаешь все заботы 🫶❤️`],[`14:21`,`Юля, хотела написать — отдельное спасибо за вчерашнюю встречу 💜 было очень интересно и время так пролетело быстро! Интерактив с рассказами — это вообще 🔝🔝🔝🔝
Было видно, что ты очень подготовилась и старалась !!! Это всегда приятно 💞💞💞`],[`01:11`,`Было очень приятно со всеми познакомиться и провести с вами этот вечер) 🫶`]],[[`21:49`,`Девочки, спасибо за очередную порцию прекрасного настроения. Каждая встреча как глоток свежего воздуха ❤️. Юля, большое спасибо, что добавляешь в встречи такие интересные интерактивы 🫶🏻.`],[`10:48`,`Девочки, благодарю за прекрасный вечер. Все как всегда невероятно красиво, продумано и трогательно. Самым лучшим решением года было вступить в книжный клуб, самой большой удачей года было вступить в самый душевный книжный клуб ❤️`],[`00:18`,`спасибо большое`]]],[[[`08:40`,`Книга отличная, мне очень понравилась, однозначно в топе лучших, что читала в этом году 🔥`],[`12:20`,`Всем спасибо за вчерашний вечер! Честно, 0 ожиданий было, что от книги, что от встречи, но было на самом деле очень интересно всех послушать, кто как через себя пропускает подобные тексты и какие выводы делает) было весело и атмосферно 😌 надеюсь, сегодняшнее обсуждение пройдёт на такой же весёлой ноте 😉`],[`00:45`,`Еще я)
Юля, спасибо еще раз 🩷`]],[[`23:20`,`Глубокая и творческая подготовка плюс душевное и свободное проведение — я впечатлён! 🙏`],[`23:58`,`Ребята, благодарю за сегодняшнюю встречу, была рада всех видеть и очень интересно было послушать и про жизнь Набокова, и мнения о книге 🥰 вы классные))`],[`01:22`,`Встреча получилась и правда очень насыщенной, погружающей в тему, спасибо большое за то, что вы так вкладываетесь и стараетесь сделать каждую встречу по-настоящему интересной и полезной.`]]],[[[`00:45`,`Спасибо за встречу 💥
Было очень интересно, волнительно и живенько! Мне очень приятно, что многим запала номинация!
Вы — супер 🙌
Ваше мнения 🔥`],[`23:48`,`Встреча была огонь 🔥
Я честно говоря не ожидала, что столько будет положительных отзывов 🔥
Для меня это, наверно, вдвойне приятно, что это моя номинация 🫶 всем спасибо 🙏
Было очень-очень круто 🙌
Впечатление 10 из 10 😋`],[`23:34`,`Встреча просто кайф ❤️‍🔥❤️‍🔥❤️‍🔥 крутая книга и обсуждение. Посмеялись, поиграли, море положительных эмоций 🤩🫠`]],[[`01:01`,`Дарья, спасибо большое за номинацию! Это огромный опыт чтения рассказов 🔥 но и произведение в самое сердце 💓 люблю книжный клуб за такой опыт 🔥🔥🔥💞💞`],[null,`Юля!! Не знаю, как словам выразить все эмоции))) но спасибо за этот красивый, уютный, душевный, вайбовый вечер!! Я каждый раз думаю, ну куда уже лучше и атмосфернее, ты каждый раз умудряешься удивить!!! СПАСИБО 💖 🫂`],[`00:37`,`да спасибо большое, мне очень понравилась сегодняшняя встреча! Была рада всех сегодня видеть, и познакомиться)`]]],[[[`13:12`,`Тоже хочу поблагодарить каждого за этот прекрасный вечер!!✨
Была такая уютная, теплая и живая атмосфера. Чувствуется, сколько внимания, заботы и души вложено в организацию. Огромное спасибо тебе, Юля, а также всем, кто помогал в создании этого праздника 💓
Я рада быть частью этого прекрасного сообщества и уверена, что впереди всех нас ждет еще много памятных моментов и ярких встреч`],[`10:58`,`Спасибо за еще один прекрасный вечер. Это было очень красиво, насыщенно, душевно💔. Юлечка, сколько же тепла и души ты вкладываешь в наш клуб. Так приятно быть его частью. С днём рождения, ни в коем случае не останавливайся, вдохновения тебе и еще много много красивых встреч, спасибо 🥰.`]],[[`00:52`,`спасибо вам за то, что нам есть, что праздновать) я хоть с вами совсем недавно, но уже чувствую, что это надолго 💞`],[`12:49`,`Спасибо большое за организацию такого прекрасного мероприятия и остальным за чудеснейшую компанию! Это было красиво, сочно и весело. Как человек, который сомневался, ответственно заявляю: программа мероприятия была крайне насыщенной и интересной, я в восторге! Очень рада, что пришла. Это был волшебно ✨❤️`],[`22:52`,`Да! Спасибо большое за встречу 🤍 было очень приятно провести этот вечер в вашей компании!! С некоторыми не успела попрощаться 🥲 но скоро встретимся 😁😁`]]]],U=`<svg class="voice-glass" viewBox="0 0 240 255" aria-hidden="true" fill="none">
  <defs>
    <radialGradient id="voice-crystal" cx=".39" cy=".41" r=".59">
      <stop stop-color="#fc6641" stop-opacity=".03"/><stop offset=".77" stop-color="#e0a785" stop-opacity=".13"/>
      <stop offset=".95" stop-color="#ffe7c6" stop-opacity=".57"/><stop offset="1" stop-color="#ffeabc" stop-opacity=".12"/>
    </radialGradient>
    <linearGradient id="voice-gold">
      <stop stop-color="#8f6044"/><stop offset=".35" stop-color="#ffeed4"/><stop offset=".7" stop-color="#c8894e"/><stop offset="1" stop-color="#ffecca"/>
    </linearGradient>
    <path id="voice-spark" d="M0-17Q1-1 12 0Q1 1 0 17Q-1 1-12 0Q-1-1 0-17Z" fill="#fff8e7"/>
    <path id="voice-ridge" d="M111 56Q-4 136 114 234M116 56Q61 143 118 234" stroke="#ffe5cf" stroke-width="1.4" opacity=".59"/>
    <path id="voice-chain" d="M33 128Q117 234 207 128" stroke="#ffdfa8" stroke-width="1.6" stroke-linecap="round" stroke-dasharray=".1 5"/>
  </defs>
  <path d="M120 0V29" stroke="url(#voice-gold)" stroke-width="2"/>
  <circle cx="120" cy="38" r="10" stroke="url(#voice-gold)" stroke-width="2.2"/>
  <circle cx="120" cy="145" r="89" fill="url(#voice-crystal)" stroke="#ffedce" stroke-opacity=".7"/>
  <path d="M101 61L103 44H137L139 61L130 57L125 61L120 57L115 61L108 57Z" fill="url(#voice-gold)"/>
  <path d="M107 46V56 M112 46V56 M117 46V56 M122 46V56 M127 46V56 M132 46V56" stroke="#4d2b2c" opacity=".55"/>
  <use href="#voice-ridge"/><use href="#voice-ridge" transform="translate(240) scale(-1 1)"/>
  <use href="#voice-chain"/><use href="#voice-chain" y="-7"/>
  <path d="M48 118Q56 88 96 74M147 216Q163 214 172 204" stroke="#fff8eb" opacity=".74" stroke-width="6" stroke-linecap="round"/>
  <use href="#voice-spark" x="69" y="88"/><use href="#voice-spark" x="152" y="174"/><use href="#voice-spark" x="211" y="126"/>
</svg>`;function Ce(e,t){let n=0,r=(e,t)=>`<button data-voice-step="${e}" aria-label="${t}" class="icon"><i data-lucide="arrow-${e<0?`left`:`right`}"></i></button>`;e(`panel voices`,`
    <div class="voice-sky" aria-hidden="true">${U}</div>
    <div class="voice-top">
      <button data-popup="about" aria-label="О клубе"><i data-lucide="arrow-left"></i><span>О клубе</span></button>
      <h2>Отзывы <em>о встречах</em></h2>
    </div>
    <div class="voice-wall" tabindex="0" role="region" aria-label="Сообщения участников"></div>
    <div class="voice-bottom">
      <img alt="Shelf Care" src="${Se}">
      <div class="voice-pager">
        ${r(-1,`Предыдущие отзывы`)}
        <span aria-live="polite" aria-atomic="true"></span>
        ${r(1,`Следующие отзывы`)}
      </div>
      <button data-popup="write"><i data-lucide="pen-line"></i>Оставить отзыв</button>
    </div>`);let i=document.querySelector(`.voices .voice-wall`),a=i.closest(`dialog`),o=a.querySelector(`.voice-pager`);function s(){i.classList.toggle(`voice-above`,i.scrollTop>4),i.classList.toggle(`voice-below`,i.scrollHeight-i.clientHeight-i.scrollTop>4)}let c=new ResizeObserver(s);i.addEventListener(`scroll`,s,{passive:!0});function l(e){i.style.removeProperty(`translate`),n=(n+e+H.length)%H.length;let t=document.createElement(`div`);t.className=`voice-group`,t.style.setProperty(`--voice-from`,Math.sign(e)*6+`px`),H[n].forEach((e,n)=>{let r=document.createElement(`div`);r.className=`voice-thread`,e.forEach(([e,t],i)=>{let a=document.createElement(`blockquote`);if(a.className=`voice-note`,a.textContent=t,a.style.setProperty(`--voice-index`,i*2+n),e){let t=document.createElement(`time`);t.dateTime=t.textContent=e,a.append(t)}r.append(a)}),t.append(r)}),c.disconnect(),i.replaceChildren(t),c.observe(i),c.observe(t),i.scrollTop=0,s(),o.querySelector(`span`).textContent=`${n+1} / ${H.length}`}l(0),o.querySelectorAll(`button`).forEach(e=>e.onclick=()=>l(Number(e.dataset.voiceStep))),w(i,l);for(let e of a.children)e.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||![`ArrowRight`,`ArrowLeft`].includes(e.key)||(e.preventDefault(),l(e.key===`ArrowRight`?1:-1))})}var we=`shelfcare.topcard.2026`,Te=`Cormorant Garamond`,Ee=`Manrope Variable`,De=`Bad Script`,Oe=(e,t)=>typeof e==`string`?e.slice(0,t):``,ke={theme:0,name:``,note:``};try{let e=JSON.parse(localStorage.getItem(we)||`{}`);ke={theme:[0,1,2].includes(e.theme)?e.theme:0,name:Oe(e.name,40),note:Oe(e.note,110)}}catch{}async function Ae(e,t,n){await Promise.all([document.fonts.load(`600 64px "`+Te+`"`,`Мой книжный год`),document.fonts.load(`600 30px "`+Ee+`"`,`Любимые книги`),document.fonts.load(`400 40px "`+De+`"`,`Истории остаются с нами`)]),await document.fonts.ready;let{wall:r,light:i,ink:a,line:o,foil:s,leaf:c,bloom:l}=se[n.theme];e.width=1080,e.height=1920;let u=e.getContext(`2d`);if(!u)throw Error(`Не удалось создать открытку. Попробуйте открыть её ещё раз.`);u.textAlign=`center`,u.textBaseline=`middle`;let d=(e,t=Te,n=``)=>{u.font=n+` `+(t===De?400:600)+` `+e+`px "`+t+`"`};function f(e,t,n,r,i=Te,o=a){d(r,i),u.fillStyle=o,u.fillText(e,t,n)}function p(e,t,n,r,i,o,s=Te,c=a){let l=[];for(;o>=18;--o){d(o,s),l=[];let t=``;for(let n of e.trim().split(/\s+/))t&&u.measureText(t+` `+n).width>r?(l.push(t),t=n):t+=(t?` `:``)+n;if(t&&l.push(t),l.length<=i&&l.every(e=>u.measureText(e).width<=r))break}let p=o*(s===De?1.48:1.06);l.forEach((e,r)=>f(e,t,n+(r-(l.length-1)/2)*p,o,s,c))}function m(e,t,n=2,r=!1){let i=new Path2D(e);r?(u.fillStyle=t,u.fill(i)):(u.strokeStyle=t,u.lineWidth=n,u.stroke(i))}function h(e,t,n,r=s){u.save(),u.translate(e,t),u.scale(n/18,n/18),m(`M0-18Q2-2 14 0Q2 1 0 18Q-2 2-14 0Q-2-2 0-18`,r,1,!0),u.restore()}function g(e,t,n=!1){u.save(),u.translate(e,t),u.scale(n?-1:1,1),m(`M0 52Q95 36 171-21Q194-36 230-38`,c,2.5);for(let[e,t,n]of[[18,48,-.3],[47,38,.3],[78,23,-.3],[106,8,.3],[139,-10,-.2],[170,-23,.2],[203,-34,-.2]])u.save(),u.translate(e,t),u.rotate(n),m(`M0 0Q9-29 38-23Q28-3 0 0`,c,1,!0),m(`M0 0L30-19`,i,1),u.restore();for(let[e,t]of[[74,44],[143,19],[195,-4]]){u.save(),u.translate(e,t);for(let e=0;e<5;e++)u.rotate(Math.PI*2/5),m(`M0 0C-23-6-17-29 0-22C17-29 23-6 0 0`,l,1,!0);u.beginPath(),u.arc(0,0,5,0,Math.PI*2),u.fillStyle=s,u.fill(),u.restore()}u.restore()}let _=u.createLinearGradient(0,0,1080,1920);_.addColorStop(0,i),_.addColorStop(.5,r),_.addColorStop(1,i),u.fillStyle=_,u.fillRect(0,0,1080,1920),u.strokeStyle=o,u.lineWidth=2;for(let e of[30,43])u.beginPath(),u.roundRect(e,e,1080-e*2,1920-e*2,8),u.stroke();for(let e of[43,1037])for(let t of[43,1877])u.beginPath(),u.arc(e,t,13,0,Math.PI*2),u.fillStyle=r,u.fill(),h(e,t,16);g(96,182),g(984,182,!0),f(`S H E L F  C A R E`,540,122,30,Ee,o),f(`2026`,540,225,124,Te,s),f(`Мой книжный`,540,353,83),f(`топ-3`,540,433,85),m(`M94 509H487M593 509H986`,o+`99`,2),h(540,509,20),t.forEach((e,t)=>{let n=555+t*300;u.save(),u.globalAlpha=.12,u.fillStyle=c,u.beginPath(),u.roundRect(91,n,898,268,16),u.fill(),u.restore(),m(`M224 `+(n+41)+`V`+(n+226),o+`70`,1.5),f(String(t+1).padStart(2,`0`),157,n+133,74,Te,s),p(e.title,598,n+105,650,3,63),p(e.author,598,n+233,650,2,30,Ee,o),t<2&&h(540,n+284,10)}),m(`M94 1486H487M593 1486H986`,o+`99`,2),h(540,1486,20),n.note.trim()?p(n.note.trim(),540,1606,830,3,43,De):(f(`Истории, которые остаются`,540,1595,44,De,o),g(425,1658)),n.name.trim()&&p(n.name.trim(),540,1750,820,2,38,De),f(`@shelfcare.by`,540,1834,25,Ee,o),e.dataset.drawn=`1`}function je({popup:e,icons:t,books:n,back:r}){if(n.length!==3)return;let i=n.map(e=>({...e}));e(`panel top-card`,`
    <button class="top-card-back"><i data-lucide="arrow-left"></i> Мой топ-3 за 2026</button>
    <h2>Открытка <em>года</em></h2>
    <div class="top-card-layout">
      <div class="top-card-tools">
        <p class="top-card-intro">Три книги, которые остались с вами.</p>
        <ol class="top-card-books"></ol>
        <label>Ваше имя <span>по желанию</span><input data-top-name maxlength="40" autocomplete="name" placeholder="Имя или ник"></label>
        <label>Пара слов о годе <span>по желанию</span><textarea data-top-note maxlength="110" rows="3" placeholder="Мои самые любимые истории…"></textarea></label>
        <div class="top-card-palette" role="group" aria-label="Оформление открытки">${se.map((e,t)=>`<button data-top-theme="${t}" aria-pressed="${ke.theme===t}"><i style="--a:${e.wall};--b:${e.bloom};--c:${e.leaf}"></i>${e.name}</button>`).join(``)}</div>
        <button class="primary top-card-download" data-top-download disabled><i data-lucide="download"></i><span>Скачать PNG</span></button>
        <p class="top-card-status" role="status" aria-live="polite">Готовим открытку…</p>
        <button class="top-card-retry" hidden>Повторить</button>
      </div>
      <div class="top-card-preview" aria-busy="true"><canvas width="1080" height="1920" role="img"></canvas></div>
    </div>`);let a=document.querySelector(`dialog.top-card`),o=e=>a.querySelector(e),s=o(`canvas`),c=o(`[data-top-download]`),l=o(`.top-card-status`),u=o(`.top-card-retry`),d=o(`.top-card-preview`),f=o(`[data-top-name]`),p=o(`[data-top-note]`);f.value=ke.name,p.value=ke.note;for(let e of i){let t=document.createElement(`li`),n=document.createElement(`strong`),r=document.createElement(`span`);n.textContent=e.title,r.textContent=e.author,t.append(n,r),o(`.top-card-books`).append(t)}let m=0,h=null,g=!1,_=!1,v=()=>a.isConnected&&a.classList.contains(`top-card`)&&a.contains(s);function y(){try{localStorage.setItem(we,JSON.stringify(ke))}catch{}}async function b(){let e=++m;_=!1,c.disabled=!0,u.hidden=!0,d.setAttribute(`aria-busy`,`true`),l.textContent=`Готовим открытку…`;let t={...ke};s.setAttribute(`aria-label`,`Мой топ-3 2026: `+i.map((e,t)=>t+1+`. `+e.title+` — `+e.author).join(`; `)+(t.name?` · `+t.name:``)+(t.note?` · `+t.note:``));try{let n=document.createElement(`canvas`);if(await Ae(n,i,t),e!==m||!v())return;s.getContext(`2d`).drawImage(n,0,0),s.dataset.drawn=`1`,_=!0,c.disabled=g,l.textContent=`1080 × 1920 · PNG`,d.setAttribute(`aria-busy`,`false`)}catch(t){if(e!==m||!v())return;l.textContent=t.message||`Не удалось подготовить открытку. Нажмите «Повторить».`,u.hidden=!1,d.setAttribute(`aria-busy`,`false`)}}function x(){m++,_=!1,c.disabled=!0,u.hidden=!0,d.setAttribute(`aria-busy`,`true`),y(),clearTimeout(h),l.textContent=`Обновляем открытку…`,h=setTimeout(b,120)}f.oninput=()=>{ke.name=f.value,x()},p.oninput=()=>{ke.note=p.value,x()};for(let e of a.querySelectorAll(`[data-top-theme]`))e.onclick=()=>{ke.theme=+e.dataset.topTheme;for(let t of a.querySelectorAll(`[data-top-theme]`))t.setAttribute(`aria-pressed`,t===e);y(),clearTimeout(h),b()};o(`.top-card-back`).onclick=()=>{clearTimeout(h),m++,r()},u.onclick=()=>b(),c.onclick=async()=>{if(!_||g)return;g=!0,c.disabled=!0,l.textContent=`Сохраняем PNG…`;let e;try{let t=await new Promise((e,t)=>{try{s.toBlob(n=>n?e(n):t(Error(`Не удалось сохранить PNG. Попробуйте ещё раз.`)),`image/png`)}catch(e){t(e)}});if(!v())return;e=URL.createObjectURL(t);let n=document.createElement(`a`);n.href=e,n.download=`Shelfcare-top3-2026.png`,document.body.append(n),n.click(),n.remove(),l.textContent=`PNG готов · 1080 × 1920`}catch(e){v()&&(l.textContent=e.message||`Не удалось сохранить PNG. Попробуйте ещё раз.`)}finally{g=!1,v()&&(c.disabled=!_),e&&setTimeout(()=>URL.revokeObjectURL(e),2e3)}},t?.(),b()}var Me=[[[`Тринадцатая сказка`,`Диана Сеттерфилд`],[`Коллекционер`,`Джон Фаулз`]],[[`Джейн Эйр`,`Шарлотта Бронте`,{title:`Грозовой перевал`,note:`В кино с 14 февраля`}]],[[`Странная Салли Даймонд`,`Лиз Ньюджент`],[`Что-то не так с Гэлвинами`,`Роберт Колкер`]],[[`Книжный вор`,`Маркус Зусак`,!0],[`Мартин Иден`,`Джек Лондон`]],[[`Голос монстра`,`Патрик Несс`],[`Франкенштейн, или Современный Прометей`,`Мэри Шелли`,`optional`]],[[`Женщина французского лейтенанта`,`Джон Фаулз`],[`Шоколад`,`Джоанн Харрис`,`optional`]],[[`Оливия Киттеридж`,`Элизабет Страут`],[`Лолита`,`Владимир Набоков`,!0]],[[`Аэропорт`,`Артур Хейли`],[`Прислуга`,`Кэтрин Стокетт`,`optional`]],[[`Тайная история`,`Донна Тартт`],[`Демиан`,`Герман Гессе`]],[[`Полиция`,`Ю Несбё`],[`Один из нас лжёт`,`Карен М. Макманус`]],[[`Замок из стекла`,`Джаннетт Уоллс`,`Стеклянный замок`],[`Зулейха открывает глаза`,`Гузель Яхина`]],[[`Мечтают ли андроиды об электроовцах?`,`Филип Дик`]]],Ne=Object.fromEntries(Me.flatMap((e,t)=>e.map((e,n)=>[t*2+n,e]))),Pe=`shelfcare.top.2026`,Fe=Me.flat().length,Ie=e=>typeof e==`object`?`Кинопросмотр «${e.title}» · ${e.note}`:e===`optional`?`Кинопросмотр по желанию`:typeof e==`string`?`Кинопросмотр «${e}»`:`Кинопросмотр`,Le=()=>`<button class="top-card-open" data-top-card disabled><i data-lucide="download"></i> Сохранить мой топ-3</button>`,Re=[],ze=!0;try{let e=JSON.parse(localStorage.getItem(Pe)||`[]`);Array.isArray(e)&&(Re=[...new Set(e.filter(e=>Number.isInteger(e)&&Ne[e]))].slice(0,3))}catch{ze=!1}function Be(){return[0,1,2].map(e=>{let t=Ne[Re[e]];return`<div class="year-choice"><i>${e+1}</i>${t?`<span>${t[0]}</span>${e?`<button data-rise="${e}" aria-label="Поднять «${t[0]}» на одно место">↑</button>`:``}<button data-drop="${e}" aria-label="Убрать «${t[0]}»">×</button>`:`<span class="pick-prompt">Выберите книгу</span>`}</div>`}).join(``)}function Ve(e,t,n,r){e.dataset.topRoot=``;function i(){for(let e of document.querySelectorAll(`[data-top-root]`)){e.querySelector(`.best-choices`).innerHTML=Be();for(let t of e.querySelectorAll(`[data-pick]`)){let e=Re.indexOf(+t.dataset.pick);t.setAttribute(`aria-pressed`,e>=0),t.querySelector(`b`).textContent=e<0?`+`:e+1,t.disabled=e<0&&Re.length===3}e.querySelector(`[data-top-status]`).textContent=Re.length===3?`Тройка выбрана! Нажмите ×, чтобы заменить книгу.`:ze?`Ваш выбор сохраняется в этом браузере.`:`Выбор сохранится до перезагрузки страницы.`;let t=e.querySelector(`[data-top-card]`);t.disabled=Re.length!==3,t.title=Re.length===3?`Создать открытку с выбранными книгами`:`Сначала выберите три книги`}}e.addEventListener(`click`,a=>{let o=a.target.closest(`button`);if(!o)return;if(o.hasAttribute(`data-top-card`)){Re.length===3&&je({popup:t,icons:n,books:Re.map(e=>({id:e,title:Ne[e][0],author:Ne[e][1]})),back:r});return}let{pick:s,rise:c,drop:l}=o.dataset;if(s!==void 0||c!==void 0||l!==void 0){s!==void 0&&(Re.includes(+s)?Re=Re.filter(e=>e!==+s):Re.length<3&&Re.push(+s)),l!==void 0&&Re.splice(+l,1),c!==void 0&&Re.splice(c-1,0,Re.splice(+c,1)[0]);try{localStorage.setItem(Pe,JSON.stringify(Re))}catch{ze=!1}i(),(l!==void 0||c!==void 0)&&e.querySelector(`[data-drop]`)?.focus({preventScroll:!0})}}),i()}function He(){return`<div class="archive-program">
    <div class="archive-opening"><div><p class="archive-eyebrow">SHELF CARE · НАШ КНИЖНЫЙ ГОД</p><h1>Прочитано <em>вместе</em><span>2026</span></h1><p class="archive-intro">Двенадцать месяцев, любимые истории и разговоры после последней страницы. Вспомните программу и соберите свою тройку книг года.</p></div><span class="archive-seal" aria-label="${Fe} книги, 12 месяцев"><b>${Fe}</b>книги<span>12 месяцев</span></span></div>
    <div class="archive-months" role="group" aria-label="Месяцы программы 2026">${p.map((e,t)=>`<button data-archive-month="${t}">${e}</button>`).join(``)}</div>
    <div class="archive-layout"><div class="archive-month-list">${Me.map((e,t)=>`<section class="archive-month" id="archive-month-${t}" style="--archive-month:${t}"><h2><small>${String(t+1).padStart(2,`0`)}</small>${p[t]}</h2><div>${e.map(([e,n,r],i)=>`<article class="archive-book"><span class="archive-book-mark" aria-hidden="true">${String(Me.slice(0,t).flat().length+i+1).padStart(2,`0`)}</span><div><h3>${e}</h3><p>${n}</p>${r?`<small class="archive-film"><i data-lucide="film"></i>${Ie(r)}</small>`:``}</div><button data-pick="${t*2+i}" aria-pressed="false" aria-label="В мой топ-3: ${e}" title="Добавить в мой топ-3"><b>+</b><span>в топ-3</span></button></article>`).join(``)}</div></section>`).join(``)}</div>
    <aside class="archive-ranking"><div class="best-three"><div class="best-year">✦ &nbsp; SHELF CARE · 2026 &nbsp; ✦</div><h2>Мой <em>топ-3</em></h2><div class="best-choices" aria-live="polite"></div><small role="status" data-top-status></small>${Le()}</div><p>Нажмите «+» у любимых книг. Стрелка поднимет книгу на место выше.</p><button class="archive-next" data-program-year="2027">Что читаем в 2027 <i data-lucide="arrow-up-right"></i></button></aside></div>
    <div class="archive-ending"><span>У каждой книги — своя история встречи.</span><button data-popup="album">Вспомнить наши встречи <i data-lucide="arrow-up-right"></i></button></div>
  </div>`}function Ue(e,t){let n=document.querySelector(`.archive-program`);Ve(n,e,t,()=>document.querySelector(`dialog`).close());for(let e of n.querySelectorAll(`[data-archive-month]`))e.onclick=()=>{let t=n.querySelector(`#archive-month-`+e.dataset.archiveMonth);for(let e of n.querySelectorAll(`[aria-current]`))e.removeAttribute(`aria-current`);e.setAttribute(`aria-current`,`true`),t.setAttribute(`aria-current`,`true`),t.scrollIntoView({behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`,block:`start`})}}function We(e,t){e(`panel year-list`,`
    <button data-view="archive2026" class="year-back"><i data-lucide="arrow-left"></i> Программа 2026</button>
    <div class="year-layout">
      <div class="best-three">
        <div class="best-year">✦ &nbsp; SHELF CARE · 2026 &nbsp; ✦</div>
        <h2>Мой <em>топ-3</em></h2>
        <div class="best-choices" aria-live="polite"></div>
        <small role="status" data-top-status></small>
        ${Le()}
      </div>
      <div class="year-options" tabindex="0" role="region" aria-label="Книги 2026 года">
        ${Me.map((e,t)=>`<section><h3>${p[t]}</h3>${e.map(([e,n,r],i)=>`<button data-pick="${t*2+i}" aria-pressed="false"><span>${e}<small>${n}${r?`　·　`+Ie(r):``}</small></span><b>+</b></button>`).join(``)}</section>`).join(``)}
      </div>
    </div>`),Ve(document.querySelector(`.year-layout`),e,t,()=>We(e,t))}var Ge=[{name:`Александра`,slug:`alexandra`,age:`26 лет`,birthday:`27.08.2000`,zodiac:`Дева`,handle:`alexa._jackson`,instagram:`https://www.instagram.com/alexa._jackson/`,films:[`«Дракула» (2025)`,`«Один день»`,`«Гарри Поттер»`],books:[`«Унесённые ветром»`,`«Граф Монте-Кристо»`,`«Дом Кёко»`],interests:[`Книги`,`Путешествия`,`Творчество`,`Корейский язык`,`Йога`],quote:`Книжный клуб для меня — место, куда хочется возвращаться, творить и общаться с нашими членами клуба, даже если книга не очень.`,story:[`Отвечаю за визуальную магию нашего клуба: веду Инстаграм, оформляю всё печатное и внедряю новые идеи. Могу загореться и реализовать задумку буквально за три часа до встречи, потому что обожаю сам процесс творчества.`,`Правда, при этом внутри меня живёт Дева до мозга костей. Мой внутренний перфекционист следит, чтобы всё было выверено до пикселя, а если появляется задача — я не успокоюсь, пока не найду для неё решение. Так что любые шероховатости у нас долго не живут.`,`В моём плотном графике всегда есть святые два часа на чтение в день. Ведь мы собираемся не просто ради сюжета, а чтобы проживать книгу вместе и смотреть на неё с другой стороны в нашем клубе!`]},{name:`Юлия`,slug:`yulia`,age:`25 лет`,birthday:``,zodiac:`Овен`,handle:`_pashulik`,instagram:`https://www.instagram.com/_pashulik/`,films:[`«Один день»`,`«Виноваты звёзды»`,`«Форсаж»`],books:[`«Один день»`,`«Поющие в терновнике»`,`«Крёстный отец»`],interests:[`Книги`,`Парфюмерия`,`Спорт`,`Итальянская кухня`,`Иностранные языки`],quote:`Книжный клуб для меня стал тем маяком, к которому я возвращаюсь всякий раз, когда хочу убедиться, что сделала в этой жизни что-то хорошее.`,story:[`Мы с ребятами создали не просто команду любителей книг, но настоящее комьюнити, где мы знаем друг о друге намного больше, чем просто предпочтения в литературе.`,`Люблю вас to the moon and back 🌙`]}],Ke=e=>`./creators/`+e.slug+`.webp`;function qe(){return`<button class="meet-creators" data-popup="creators"><span class="meet-creators-portraits" aria-hidden="true">${Ge.map(e=>`<img src="${Ke(e)}" alt="">`).join(``)}</span><span><small>Лица нашего клуба</small><b>Александра и Юлия</b><span>Познакомиться с создательницами</span></span><i data-lucide="arrow-up-right"></i></button>`}function Je(e,t){let n=0;e(`panel creators`,`
    <div class="creators-top"><button data-popup="about"><i data-lucide="arrow-left"></i>О клубе</button><span>SHELF CARE · ЛИЦА КЛУБА</span></div>
    <div class="creators-heading"><h2>Созда<em>тели</em></h2><span aria-hidden="true">✦</span></div>
    <div class="creators-tabs" role="tablist" aria-label="Создатели клуба">
      ${Ge.map((e,t)=>`<button type="button" role="tab" id="creator-tab-${t}" aria-controls="creator-story" aria-selected="${t===0}" tabindex="${t===0?0:-1}" data-creator="${t}"><img src="${Ke(e)}" alt=""><span>${e.name}</span><small aria-hidden="true">0${t+1}</small></button>`).join(``)}
    </div>
    <div class="creator-page" id="creator-story" role="tabpanel" aria-labelledby="creator-tab-0" tabindex="0"></div>`);let r=document.querySelector(`dialog.creators`),i=r.querySelector(`.creator-page`),a=[...r.querySelectorAll(`[data-creator]`)];function o(e,r=!1){n=e;let o=Ge[n];for(let e of a){let t=Number(e.dataset.creator)===n;e.setAttribute(`aria-selected`,t),e.tabIndex=t?0:-1}i.setAttribute(`aria-labelledby`,`creator-tab-`+n),i.innerHTML=`
      <aside class="creator-portrait">
        <figure><img src="${Ke(o)}" alt="${o.name}, создательница Shelf Care"><figcaption><span>SHELF CARE</span><i>0${n+1} / 02</i></figcaption></figure>
        <div class="creator-identity"><small>Создательница клуба</small><h3>${o.name}</h3><p class="creator-sign">${o.age} <span>✦</span> ${o.zodiac}${o.birthday?`<small>${o.birthday}</small>`:``}</p><a href="${o.instagram}" target="_blank" rel="noopener noreferrer"><i data-lucide="instagram"></i>@${o.handle}<i data-lucide="arrow-up-right"></i></a></div>
      </aside>
      <section class="creator-letter" aria-label="О себе">
        <div class="creator-running"><span>От первого лица</span><i aria-hidden="true">✦</i></div>
        <blockquote>${o.quote}</blockquote>
        <div class="creator-copy">${o.story.map(e=>`<p>${e}</p>`).join(``)}</div>
        <dl class="creator-favourites"><div><dt><i data-lucide="film"></i>Любимые фильмы</dt><dd>${o.films.join(` · `)}</dd></div><div><dt><i data-lucide="book-open"></i>Любимые книги</dt><dd>${o.books.join(` · `)}</dd></div></dl>
        <div class="creator-interests"><h4>За пределами страниц</h4><ul>${o.interests.map(e=>`<li>${e}</li>`).join(``)}</ul></div>
      </section>`,i.scrollTop=0,t(),r&&a[n].focus({preventScroll:!0})}a.forEach((e,t)=>{e.onclick=()=>o(t),e.onkeydown=e=>{let t;if(e.key===`ArrowRight`)t=(n+1)%a.length;else if(e.key===`ArrowLeft`)t=(n+a.length-1)%a.length;else if(e.key===`Home`)t=0;else if(e.key===`End`)t=a.length-1;else return;e.preventDefault(),o(t,!0)}}),o(0)}var Ye=e=>document.querySelector(e),Xe=`shelfcare.reader.2027`,Ze={status:{},ratings:{},night:!1},Qe=!0;try{Object.assign(Ze,JSON.parse(localStorage.getItem(Xe)||`{}`))}catch{Qe=!1}var $e=()=>{try{localStorage.setItem(Xe,JSON.stringify(Ze))}catch{Qe=!1}},et=[`Хочу прочитать`,`Читаю`,`Прочитано`],tt=[`Вечерняя прогулка · Тайные имена · Неожиданная дружба`,`Оборотень · Вынужденный союз · Колкий юмор`,`Индия · Журналистка · Семейная тайна`,`Барселона · Скрипка · Письмо`,`Сицилия · Семейные узы · Цена услуги`,`Пекарня · Ночные смены · Тяжёлая просьба`,`Шахта · Голод · Стачка`,`Станция · Живой океан · Возвращение`,`Два окна · Чикаго · Двадцать лет вместе`,`Космос · Миллионер · Предсказание`,`Запертая комната · Дневник · Утопия`,`Статистика · Город · Слепые зоны`,`Мифы · Богини · Ирония`,`Цюрих · Физика · Партнёрство`,`Альпы · Опера · Путь за океан`,`Материнство · Вера · Власть`,`Калифорния · Братья · Выбор`,`Остров · Затмение · Допрос`,`Средневековье · Колокола · Площадь`,`Север · Хоккей · Молчание`,`Попутчики · Мозаика · Соседи`,`Сцена · Аплодисменты · Роли`,`Две сестры · Оккупация · Подполье`,`Каста · Шекспир · Запрет на грусть`],nt=[`Как меняется маршрут Карла после потери работы?`,`Почему Шелена меняет отношение к своим спутникам?`,`Как финал меняет ваш взгляд на выбор Смиты?`,`Что в итоге связывает скрипку и вину Адриа?`,`Почему в последней сцене перед Кей закрывается дверь?`,`Как последняя тайна Йозефа меняет смысл просьбы?`,`Что обещают ростки в финале после провала стачки?`,`Почему Кельвин остаётся после исчезновения Хари?`,`Какие иллюзии Джек и Элизабет сохраняют в финале?`,`Как открытие цели земной истории меняет смысл путешествия?`,`Что означает движение героини по кругу в конце рассказа?`,`Какой вывод последней главы вы бы оспорили?`,`Чей миф после пересказа вы бы закончили иначе?`,`Как меняется цена партнёрства после развода?`,`Как Энца меняется после потери Чиро?`,`Удаётся ли Люси в финале отпустить сына?`,`Как вы понимаете последнее слово Адама?`,`Почему Долорес рассказывает о смерти Джо именно сейчас?`,`Что говорит о Квазимодо последняя сцена в склепе?`,`Что меняет для города исход дела Кевина?`,`Какой финал рассказа хотелось бы переписать?`,`Кому посвящён последний триумф Джулии?`,`Кого вы ожидали увидеть на встрече в Париже в финале?`,`Мог ли Джон избежать трагедии у маяка?`],rt=[[`Хочу тепла`,[0,14,20]],[`Хочу загадку`,[3,5,17]],[`В другой мир`,[1,7,9,23]],[`О людях`,[2,4,6,8,15,16,18,19,21,22]],[`Другой взгляд`,[10,11,12,13]]],it=(e,t,n)=>`<button class="entry" data-popup="${e}"><i data-lucide="${t}"></i>${n}<i data-lucide="chevron-right"></i></button>`,at=`<button class="backlink" data-popup="reader">← Моя полка</button>`,ot=0,st=-1,ct=0,lt=rt.map(()=>[]),ut=new Map;function dt(){let e=lt[ot];if(!e.length){e.push(...rt[ot][1]);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[n],e[t]]=[e[t],e[n]]}e.at(-1)===st&&e.unshift(e.pop())}return st=e.pop(),g[st]}var ft=e=>`<div class="reader-actions"><select aria-label="Статус чтения" data-status="${e.id}"><option value="">На мою полку</option>${et.map((t,n)=>`<option value="${n+1}" ${Ze.status[e.id]===n+1?`selected`:``}>${t}</option>`).join(``)}</select><button data-popup="card">Открытка ↗</button></div>`,pt=e=>`<h4>Обсудим в клубе</h4><p>${e.question}</p><details class="spoiler"><summary>Вопрос со спойлером</summary>${nt[e.id]}</details>`;function mt(e){let t=()=>document.body.classList.toggle(`night`,!!Ze.night);t(),document.addEventListener(`change`,e=>{e.target.matches(`[data-status]`)&&(Ze.status[+e.target.dataset.status]=+e.target.value,$e()),e.target.matches(`#which`)&&(Ye(`#note`).value=ut.get(+e.target.value)??``,ht())}),document.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let i=r.dataset;if(`night`in i){let e=document.body.dataset.view===`summer`;e&&document.querySelector(`header .brand`).click(),Ze.night=e||!Ze.night,$e(),E(r,t)}if(`mood`in i&&(ot=+i.mood,e(`blind`)),`star`in i){let e=+Ye(`#which`).value;Ze.ratings[e]=Ze.ratings[e]===+i.star?0:+i.star,$e(),ht()}if(`export`in i){let e=document.createElement(`a`);e.href=Ye(`.poster`).toDataURL(`image/png`),e.download=`Shelfcare-`+i.export+`-2027.png`,e.click()}})}function ht(){let e=g[+Ye(`#which`).value],t=Ze.ratings[e.id]||0;document.querySelectorAll(`[data-star]`).forEach(e=>e.setAttribute(`aria-pressed`,+e.dataset.star<=t)),ue(Ye(`.poster`),`card`,[e],t,Ye(`#note`).value,ct)}function gt(e,{popup:t,row:n,link:r,selected:i,icons:a}){let o=g.filter(e=>Ze.status[e.id]===3),s=(e,n,r=``)=>t(`panel club `+r,`${e?at:``}<h2>${e||`Моя полка`}</h2>${n}`);if(e===`about`)t(`panel club about`,`
    <section class="meet-head">
      <div class="meet-eyebrow"><span></span> SHELF CARE <b>✦</b> BOOK CLUB <span></span></div>
      <h2>О <em>клубе</em></h2>
      <p>Каждый месяц читаем две книги и собираемся за одним столом. Можно принести любимую цитату, поспорить о финале или просто послушать.</p>
    </section>
    <div class="meet-archive" role="group" aria-label="Как проходят встречи">
      <button class="gather-photos" data-popup="album" aria-label="Фотоальбом встреч, 44 фотографии">
        <span class="prints" aria-hidden="true">
          <span><img src="${D(11)}" alt=""></span>
          <span><img src="${D(41)}" alt=""></span>
          <span><img src="${D(40)}" alt=""><i>наши встречи</i></span>
        </span>
        <span class="visit">Фотоальбом <i data-lucide="arrow-up-right"></i></span>
        <small>44 фотографии</small>
      </button>
      <button class="meet-film" data-popup="cinema" aria-label="Видеозал встреч, 7 видео">
        <span class="reel-card" aria-hidden="true"><span class="reel-print">${[4,7,5].map(e=>`<img alt="" src="${fe(e)}">`).join(``)}</span><span class="circle-play"><i data-lucide="play"></i></span></span>
        <span class="visit">Видеозал <i data-lucide="arrow-up-right"></i></span>
        <small>7 коротких фильмов</small>
      </button>
    </div>
    ${qe()}
    <div class="club-doors">${it(`reviews`,`message-circle`,`Отзывы о встречах`)}${it(`character`,`sparkles`,`Какой ты книжный персонаж?`)}${it(`seasonBooks`,`trophy`,`Мой топ-3 за 2026 год`)}${it(`blind`,`stars`,`Свидание вслепую`)}${it(`map`,`map-pin`,`Карта путешествий`)}${it(`write`,`pen-line`,`Оставить отзыв`)}</div>
    <div class="meet-footer"><div><b>Хотите к нам?</b><small>Встречи и запись в Instagram</small></div>${r}</div>
    <small class="meet-credit">Сайт <span>✦</span> frame-studio-hub</small>`);else if(e===`reviews`)Ce(t,a);else if(e===`creators`)Je(t,a);else if(e===`write`)d(t);else if(e===`character`)V(t,a);else if(e===`seasonBooks`)We(t,a);else if(e===`cinema`)he(t);else if(e===`album`)P(t);else if(e===`reader`)ee({popup:t,state:Ze,labels:et,persistent:Qe,save:$e,icons:a});else if(e===`blind`){let e=dt();f(t,e,rt,ot,tt[e.id])}else if(e===`map`)oe({panel:s,row:n,icons:a});else if([`passport`,`recap`,`card`].includes(e)){let t=e===`card`,n=e===`passport`,r=t?`Открытка для сторис`:n?`Читательский паспорт`:`Итоги года`;s(r,`<div class="studio"><div class="studio-tools">${t?`<label for="which">Книга</label><select id="which" aria-label="Выберите книгу">${g.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${e.title}</option>`).join(``)}</select>
    <div class="stars" role="group" aria-label="Оценка книги">${[1,2,3,4,5].map(e=>`<button data-star="${e}" aria-label="Оценка ${e}">★</button>`).join(``)}</div>
    <textarea rows="4" maxlength="110" id="note" placeholder="Пара слов о книге…" aria-label="Впечатления"></textarea>`:`<p>Прочитано <strong>${o.length} из 24</strong></p><p>${n?`Каждая прочитанная книга оставляет свой штамп.`:`Поставьте оценки в открытках, чтобы выбрать любимых авторов.`}</p>${o.length?``:`<button class="backlink" data-popup="search">Отметить первую книгу ↗</button>`}`}
    <div role="group" class="palette" aria-label="Оформление">${se.map((e,t)=>`<button data-paper="${t}" aria-pressed="${ct===t}"><i style="--a:${e.wall};--b:${e.bloom};--c:${e.leaf}"></i>${e.name}</button>`).join(``)}</div>
    <button class="primary" data-export="${e}" disabled>Скачать PNG <i data-lucide="download"></i></button></div>
    <canvas class="poster" role="img" aria-label="${r}"></canvas></div>`,`design `+e);let a=()=>t?ht():ue(Ye(`.poster`),e,o,Ze.ratings,``,ct);t&&(Ye(`#note`).value=ut.get(i)??``,Ye(`#note`).oninput=e=>{ut.set(+Ye(`#which`).value,e.target.value),ht()});let c=document.querySelectorAll(`[data-paper]`);c.forEach(e=>e.onclick=()=>{ct=+e.dataset.paper,c.forEach(t=>t.setAttribute(`aria-pressed`,t===e)),a()}),a()}else return!1;return!0}var _t=(e,t,n,r)=>`<g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
  <path fill="#9673be" d="M0 0Q-3-18 33-16C26-9 17 5 0 0Z"/>
  <path d="M0 0Q9-8 24-12" stroke="#f4e7f9" stroke-width="1.1"/>
</g>`,vt=(e,t,n)=>`<g transform="translate(${e} ${t}) scale(${n})">
  ${[0,72,144,216,288].map(e=>`<path transform="rotate(${e})" d="M0 1C-16-10-1-17 2-14Q11-12 0 1" fill="#765298"/>`).join(``)}
  <circle r="3.6" fill="#f1bd70"/>
</g>`,yt=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})">
  <path class="spark" style="animation-delay:-${e%5}s" fill="${r}" d="M0-17C1-4 3-2 12 0C3 2 1 4 0 17C-1 4-3 2-12 0C-3-2-1-4 0-17Z"/>
</g>`;function bt(e){return`<svg class="spray ${e}" aria-hidden="true" viewBox="0 0 260 118" fill="none">
  <g class="twig">
    <path stroke="#785298" stroke-width="1.6" stroke-linecap="round" d="M14 88C86 107 107 27 199 54M65 87Q99 78 125 90T168 88M96 69Q116 55 118 23M128 83Q142 85 155 75M63 88Q75 79 77 67"/>
    ${[[14,88,212,.74],[32,91,179,.72],[43,91,253,.83],[63,87,156,.87],[91,72,277,.8],[106,58,340,.62],[115,40,255,.71],[116,33,340,.72],[128,54,20,.78],[153,50,248,.83],[165,49,55,.85],[177,50,337,.72],[199,54,31,.77],[98,84,66,.83],[124,90,154,.64],[153,93,119,.65],[165,89,8,.73]].map(e=>_t(...e)).join(``)}
    ${vt(118,21,.83)}${vt(77,64,.56)}${vt(158,74,.56)}
    <g fill="#ce8842"><circle cx="138" cy="21" r="2.5"/><circle cx="204" cy="72" r="2.3"/><circle cx="54" cy="62" r="2"/><circle cx="80" cy="100" r="1.8"/></g>
  </g>
  ${yt(37,46,.75,`#cc9342`)}${yt(55,29,.37,`#9869c3`)}${yt(203,21,.5,`#8561aa`)}${yt(239,68,.97,`#c48735`)}${yt(220,85,.38,`#80549f`)}
  </svg>`}function xt(e){e.insertAdjacentHTML(`beforebegin`,bt(`left`)+bt(`right`)),e.querySelector(`em`).insertAdjacentHTML(`beforeend`,`<svg aria-hidden="true" class="swash" viewBox="0 0 200 18" fill="none">
    <path d="M3 12Q85-3 197 6Q113 1 40 15" stroke="#c08641" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/>
  </svg>`)}function St(e){let t=(e,t,n)=>`<g transform="translate(${e} ${t}) scale(${n})">
    <path fill="url(#haze)" d="M-20 98Q20 68 51 73Q75 18 145 43Q209-34 285 26Q333 11 359 57Q419 45 446 87Q519 76 573 116V230H-20Z"/>
    <path stroke="#fffdf1" opacity=".78" stroke-width="2" d="M-20 98Q20 68 51 73Q75 18 145 43Q209-34 285 26Q333 11 359 57Q419 45 446 87"/>
    <path stroke="#af7eae" opacity=".26" d="M28 114Q70 85 95 97Q119 55 196 83M225 42Q271 32 309 68M360 89Q396 69 431 112"/>
  </g>`,n=(e,t,n,r)=>`<g transform="translate(${e} ${t}) rotate(${r}) scale(${n})">
    <path fill="#74548e" d="M0 0Q-6-11-27-13Q-9-13 1-6Q10-17 29-14Q13-11 5-2L1 1L-3 8L-2 2L-9 6Z"/>
  </g>`;e.insertAdjacentHTML(`afterbegin`,`<div class="morning" aria-hidden="true">
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none">
      <defs><linearGradient id="haze" x2="0" y2="1"><stop stop-color="#fff8ea"/><stop offset=".8" stop-color="#f4c5d7" stop-opacity=".1"/></linearGradient></defs>
      <g class="clouds">${t(-163,0,1.13)}${t(126,63,.83)}${t(859,51,.98)}${t(1102,-6,1.24)}</g>
      <g class="swifts">${n(323,35,.66,-9)}${n(374,21,.44,9)}${n(1103,28,.56,12)}${n(1157,45,.39,-4)}${n(1068,49,.34,-9)}</g>
    </svg>
    ${Array.from({length:18},(e,t)=>`<i style="left:${2+t*53%96}%;top:${7+t*17%36}%;animation-delay:-${t*1.37}s"></i>`).join(``)}
  </div>`)}var Ct=new URL(`night-out-1-C_9TTcCH.webp`,import.meta.url).href,wt=new URL(`night-out-1-thumb-ClrfYFVk.webp`,import.meta.url).href,Tt=new URL(`night-out-2-CLYmip8D.webp`,import.meta.url).href,Et=new URL(`night-out-2-thumb-BiUpjl8y.webp`,import.meta.url).href,Dt=new URL(`night-out-3-DVM6pecP.webp`,import.meta.url).href,Ot=new URL(`night-out-3-thumb-DW2uOYdy.webp`,import.meta.url).href,kt=new URL(`rainbow-picnic-1-Cw6DTaVp.webp`,import.meta.url).href,At=new URL(`rainbow-picnic-1-thumb-Bw--v_wk.webp`,import.meta.url).href,jt=new URL(`rainbow-picnic-2-C6lUfYsv.webp`,import.meta.url).href,Mt=new URL(`rainbow-picnic-2-thumb-D-yBPaIU.webp`,import.meta.url).href,Nt=new URL(`rainbow-picnic-3-BaX66w2P.webp`,import.meta.url).href,Pt=new URL(`rainbow-picnic-3-thumb-D-sXuKGC.webp`,import.meta.url).href,Ft=new URL(`country-weekend-1-BoH2154c.webp`,import.meta.url).href,It=new URL(`country-weekend-1-thumb-CgqNyG5l.webp`,import.meta.url).href,Lt=new URL(`country-weekend-2-bAW7PCmf.webp`,import.meta.url).href,Rt=new URL(`country-weekend-2-thumb-DWb_3NrK.webp`,import.meta.url).href,zt=new URL(`country-weekend-3-B7qzFOp5.webp`,import.meta.url).href,Bt=new URL(`country-weekend-3-thumb-Cyg98nPw.webp`,import.meta.url).href,Vt=new URL(`inspiring-women-1-Dg37tTQr.webp`,import.meta.url).href,Ht=new URL(`inspiring-women-1-thumb-CMyW7bGT.webp`,import.meta.url).href,Ut=new URL(`inspiring-women-2-DVnwG2m7.webp`,import.meta.url).href,Wt=new URL(`inspiring-women-2-thumb-CBZAJe8L.webp`,import.meta.url).href,Gt=new URL(`inspiring-women-3-SpA189Lr.webp`,import.meta.url).href,Kt=new URL(`inspiring-women-3-thumb-Cei0fFwx.webp`,import.meta.url).href,qt=new URL(`night-out-background-BAbzoT0k.webp`,import.meta.url).href,Jt={"night-out":[{src:Ct,thumb:wt,alt:`Вечерний снимок компании у зеркала`},{src:Tt,thumb:Et,alt:`Подруги за столом у вечерней набережной`},{src:Dt,thumb:Ot,alt:`Бокалы и вечерний наряд`}],"rainbow-picnic":[{src:kt,thumb:At,alt:`Пикник в пастельных цветах и мыльные пузыри`},{src:jt,thumb:Mt,alt:`Коллаж летних образов для пикника`},{src:Nt,thumb:Pt,alt:`Пикник на светлом пледе под деревом`}],"country-weekend":[{src:Ft,thumb:It,alt:`Вечер в горячей купели у загородного дома`},{src:Lt,thumb:Rt,alt:`Танцы на террасе вечером`},{src:zt,thumb:Bt,alt:`Уютное утро загородной поездки`}],"inspiring-women":[{src:Vt,thumb:Ht,alt:`Чёрно-белый двойной портрет`},{src:Ut,thumb:Wt,alt:`Чёрно-белый портрет женщины`},{src:Gt,thumb:Kt,alt:`Женщина с обезьянкой на плече`}]},Yt=[{id:`night-out`,month:5,title:`Night out`,tag:`Вечер в красивой компании`,mark:`✧`,galleries:Jt[`night-out`]||[],paragraphs:[`Вино или игристое, сплетни, звон бокалов, красивая локация и соответствующий дресс-код 💎`,`Никаких гарантий о том, где, во сколько и почему закончится этот вечер.`]},{id:`rainbow-picnic`,month:6,title:`Girls rainbow picnic 🧺`,tag:`Больше красок, больше лета`,mark:`❋`,galleries:Jt[`rainbow-picnic`]||[],paragraphs:[`Летом нужно создавать яркие, приятные и теплые воспоминания! Встреча в стиле «rainbow picnic» нацелена на создание красоты и радости, которые нужно брать от лета.`,`Пастельные и яркие наряды, главное правило - никакого черного, серого и красного цветов. Встреча будет создана для хорошего настроения и интересных разговоров о книгах и не только.`]},{id:`country-weekend`,month:6,title:`Совместное путешествие или отдых в загородном доме`,tag:`Weekend за городом`,mark:`☀`,galleries:Jt[`country-weekend`]||[],paragraphs:[`Оставляем все заботы в городе, пакуем маленький чемодан и настраиваемся на weekend, полностью оторванный от привычных будней.`,`Купель, ночные танцы, караоке, вспышки фотокамер и безумное множество фотографий, которые не захочется удалять из галереи.`,`Ждите анонс 💕`]},{id:`inspiring-women`,month:7,title:`Встреча-лекция и обсуждение «Женщина, которой я восхищаюсь»`,tag:`Истории, которые вдохновляют`,mark:`✦`,galleries:Jt[`inspiring-women`]||[],paragraphs:[`Это будет уникальная возможность поделиться своими мыслями и историями о женщинах, которые вдохновляют нас, будь то известные личности, литературные героини или близкие люди.`,`Выберите книгу или статью, которая отражает ваше восхищение женщиной, и подготовьте краткий рассказ о ней.`,`Будем рады слышать ваши истории и находить вдохновение в историях и впечатлениях друг друга.`]}],Xt=[`Июнь`,`Июль`,`Август`],Zt=[`пн`,`вт`,`ср`,`чт`,`пт`,`сб`,`вс`],Qt=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),$t=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${e<0?`M14 5l-7 7 7 7`:`M10 5l7 7-7 7`}"/></svg>`,en=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/></svg>`,tn=e=>e.galleries.filter(e=>e&&typeof e.src==`string`&&e.src.trim());function nn(e){let t=(new Date(Date.UTC(2027,e,1)).getUTCDay()+6)%7,n=new Date(Date.UTC(2027,e+1,0)).getUTCDate();return`<span class="summer-calendar" aria-hidden="true">${Zt.map(e=>`<span class="summer-weekday">${e}</span>`).join(``)}${Array.from({length:t},()=>`<span></span>`).join(``)}${Array.from({length:n},(e,t)=>`<span>${t+1}</span>`).join(``)}</span>`}function rn(e){let t=tn(e),n=e.id===`night-out`&&!!qt;return`<article class="summer-event${n?` summer-event-night`:``}" data-summer-event="${Qt(e.id)}"${n?` style="--summer-night-image:url('${Qt(qt)}')"`:``}>
    <div class="summer-event-seal" aria-hidden="true">${e.mark}</div>
    <div class="summer-event-copy">
      <div class="summer-event-body"><div class="summer-event-story"><span class="summer-event-tag">${Qt(e.tag)}</span>
        <h4>${Qt(e.title)}</h4>
        ${e.paragraphs.map(e=>`<p>${Qt(e)}</p>`).join(``)}
      </div>${n?`<div class="summer-night-visual" aria-hidden="true"><img src="${Qt(qt)}" alt="" loading="lazy" decoding="async"></div>`:``}</div>
      ${t.length?`<div class="summer-event-photos" role="group" aria-label="Настроение встречи">${t.map((t,n)=>`<button type="button" class="summer-event-photo" data-summer-gallery="${Qt(e.id)}" data-summer-gallery-index="${n}" aria-label="Увеличить: ${Qt(t.alt||e.title+` — фотография `+(n+1))}"><span class="summer-event-photo-frame"><img src="${Qt(t.thumb||t.src)}" alt="" loading="lazy" decoding="async"></span><span class="summer-event-photo-footer"><span>${String(n+1).padStart(2,`0`)}</span><span>Увеличить <span aria-hidden="true">↗</span></span></span></button>`).join(``)}</div><button type="button" class="summer-event-gallery" data-summer-gallery="${Qt(e.id)}">${en}<span>Настроение встречи</span><span class="summer-photo-count">${t.length}</span>${$t(1)}</button>`:``}
    </div>
  </article>`}function an(e){return`<div class="summer-event-panel-nav"><span>${Xt[e-5]} · 2027</span><button type="button" data-summer-months-return>К месяцам <span aria-hidden="true">↑</span></button></div>`+Yt.filter(t=>t.month===e).map(rn).join(``)}function on(e){return`<section class="summer-events" aria-labelledby="summer-events-heading">
    <div class="summer-events-heading"><div><span class="summer-events-eyebrow">Встречаемся этим летом</span><h3 id="summer-events-heading">Планы <em>вне страниц</em></h3></div><span class="summer-events-year" aria-hidden="true">2027<br>summer club</span></div>
    <p class="summer-events-lead">Книги нас познакомили. Лето даст ещё больше поводов встретиться.</p>
    <div class="summer-months" role="tablist" aria-label="Летние встречи 2027">${Xt.map((e,t)=>{let n=Yt.filter(e=>e.month===t+5).map(e=>e.title);return`<button type="button" class="summer-month" role="tab" id="summer-event-tab-${t+5}" aria-selected="${t===0}" aria-controls="summer-event-panel" tabindex="${t===0?0:-1}" data-summer-month="${t+5}">
        <span class="summer-month-top"><span class="summer-month-name">${e}</span><span class="summer-month-year">2027</span></span>
        ${nn(t+5)}
        <span class="summer-month-bottom"><span>${n.length===1?`Одна встреча`:`Две встречи`}</span><span class="summer-month-open">Смотреть ${$t(1)}</span></span>
        <span class="summer-event-sr">${Qt(n.join(`; `))}</span>
      </button>`}).join(``)}</div>
    <div class="summer-month-panel" id="summer-event-panel" role="tabpanel" aria-labelledby="summer-event-tab-5" tabindex="0">${an(5)}</div>
    <div class="summer-events-footnote"><span aria-hidden="true">✧</span><p>Точные даты появятся позже. Следите за анонсами в <a href="${Qt(e)}" target="_blank" rel="noopener noreferrer">Instagram</a> и ТГ клуба.</p></div>
  </section>`}function sn(e=document.querySelector(`.summer-events`)){if(!e)return;let t=[...e.querySelectorAll(`[data-summer-month]`)],n=e.querySelector(`.summer-month-panel`),r=e=>e.scrollIntoView({block:`start`,behavior:matchMedia(`(prefers-reduced-motion:reduce)`).matches?`instant`:`smooth`});function i(e,r=!1){for(let n of t){let t=n===e;n.setAttribute(`aria-selected`,String(t)),n.tabIndex=t?0:-1}n.setAttribute(`aria-labelledby`,e.id),n.innerHTML=an(Number(e.dataset.summerMonth)),r&&e.focus({preventScroll:!0})}for(let e of t)e.onclick=t=>{i(e),t.detail>0&&matchMedia(`(max-width:760px)`).matches&&r(n)},e.onkeydown=n=>{if(![`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(n.key))return;n.preventDefault(),n.stopPropagation();let r=n.key===`Home`?0:n.key===`End`?t.length-1:(t.indexOf(e)+(n.key===`ArrowRight`?1:t.length-1))%t.length;i(t[r],!0)};e.onclick=n=>{if(n.target.closest(`[data-summer-months-return]`)){r(e.querySelector(`.summer-months`)),t.find(e=>e.getAttribute(`aria-selected`)===`true`)?.focus({preventScroll:!0});return}let i=n.target.closest(`[data-summer-gallery]`);if(!i)return;let a=Yt.find(e=>e.id===i.dataset.summerGallery);a&&cn(a,{index:Number(i.dataset.summerGalleryIndex||0),trigger:i,root:e})}}function cn(e,{index:t=0,trigger:n,root:r=document.querySelector(`.summer-events`)}={}){let i=tn(e);if(!i.length||!r)return null;let a=document.createElement(`dialog`);a.className=`summer-gallery-viewer`,a.setAttribute(`aria-label`,`Настроение встречи: `+e.title),a.innerHTML=`<div class="summer-gallery-top"><div><span class="summer-gallery-kicker">Лето 2027 · Настроение встречи</span><h2>${Qt(e.title)}</h2></div><button class="summer-gallery-close" aria-label="Закрыть фотографии"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
    <figure class="summer-gallery-stage"><img draggable="false" alt=""><figcaption></figcaption><p class="summer-gallery-error" hidden>Фотография не загрузилась. <button type="button">Повторить</button></p><button class="summer-gallery-prev" aria-label="Предыдущая фотография">${$t(-1)}</button><button class="summer-gallery-next" aria-label="Следующая фотография">${$t(1)}</button></figure>
    <div class="summer-gallery-bottom"><p class="summer-gallery-counter" role="status" aria-live="polite"></p><div class="summer-gallery-thumbs" role="group" aria-label="Выбрать фотографию">${i.map((e,t)=>`<button type="button" data-summer-photo="${t}" aria-label="Фотография ${t+1}" aria-pressed="false"><img src="${Qt(e.thumb||e.src)}" alt="" loading="lazy"></button>`).join(``)}</div></div>`,r.append(a);let o=a.querySelector(`.summer-gallery-stage>img`),s=a.querySelector(`.summer-gallery-error`),c=[...a.querySelectorAll(`[data-summer-photo]`)],l=0,u=null;function d(t){l=(t+i.length)%i.length;let n=i[l];o.alt=n.alt||e.title+` — фотография `+(l+1),o.hidden=!1,s.hidden=!0,o.src=n.src,a.querySelector(`figcaption`).textContent=n.caption||``,a.querySelector(`.summer-gallery-counter`).textContent=l+1+` / `+i.length,c.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===l))),c[l].scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`instant`})}o.onerror=()=>{o.hidden=!0,s.hidden=!1},s.querySelector(`button`).onclick=()=>{o.src=``,d(l)};for(let e of c)e.onclick=()=>d(Number(e.dataset.summerPhoto));a.querySelector(`.summer-gallery-prev`).onclick=()=>d(l-1),a.querySelector(`.summer-gallery-next`).onclick=()=>d(l+1);for(let e of a.querySelectorAll(`.summer-gallery-prev,.summer-gallery-next`))e.hidden=i.length<2;a.querySelector(`.summer-gallery-close`).onclick=()=>a.close(),a.addEventListener(`close`,()=>{a.remove(),n?.isConnected&&n.focus({preventScroll:!0})},{once:!0}),a.onclick=e=>{e.target===a&&a.close()},a.onkeydown=e=>{e.altKey||e.ctrlKey||e.metaKey||[`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)&&(e.preventDefault(),e.stopPropagation(),d(e.key===`Home`?0:e.key===`End`?i.length-1:l+(e.key===`ArrowRight`?1:-1)))};let f=a.querySelector(`.summer-gallery-stage`);return f.onpointerdown=e=>{e.pointerType===`mouse`||e.target.closest(`button`)||(u={x:e.clientX,y:e.clientY,id:e.pointerId},f.setPointerCapture(e.pointerId))},f.onpointerup=e=>{if(!u||u.id!==e.pointerId)return;let t=e.clientX-u.x,n=e.clientY-u.y;u=null,Math.abs(t)>45&&Math.abs(t)>Math.abs(n)*1.3&&d(l+(t<0?1:-1))},f.onpointercancel=()=>{u=null},a.showModal(),d(Number.isInteger(t)?t:0),a}var ln=(e,t,n,r,i)=>`
  <g transform="translate(${e} ${t}) scale(${n})">
    <g class="regatta" style="--delay:${i}s">
      <g class="sailboat">
        <path fill="#674061" d="M-48 -13Q0 -10 48 -16L32 -1H-34Z"/>
        <path fill="#ed7056" d="M-46 -12Q1 -9 46 -15L43 -12Q4 -5 -43 -9Z"/>
        <path stroke="#68345a" stroke-width="2.5" d="M-2 -105V-11"/>
        <path fill="${r}" d="M-2 -105l-21 4 21 6zM3 -86Q33 -62 43 -21L4 -19Q11 -46 3 -86Z"/>
        <path fill="#fffbdf" d="M-6 -90L-7 -19L-41 -18Q-41 -49 -6 -90Z"/>
        <path fill="#fff5d7" d="M9 -74Q29 -55 38 -31L33 -31Q25 -56 9 -74Z"/>
        <path fill="#ffe8c0" d="M-6 -90L-7 -19H-14Q-18 -56 -6 -90"/>
      </g>
      <g fill="none" stroke="#fff9dc" stroke-width="2.3" stroke-linecap="round" opacity=".77">
        <path d="M-29 3h48m6 0h17M-8 8h32m-53 6h39m-28 6H-4"/>
      </g>
    </g>
  </g>`;function un(){let e=Array.from({length:20},(e,t)=>{let n=330+t*313%940,r=311+t*37%96;return`<path class="glint" style="--delay:-${(t*.63).toFixed(2)}s" transform="translate(${n} ${r}) scale(${.52+t%4*.18})" fill="#fffce5" d="M0 -9Q1 -1 10 0Q1 1 0 9Q-1 1 -10 0Q-1 -1 0 -9Z"/>`}).join(``);return`<div class="coastline" aria-hidden="true">
    <svg class="bay" viewBox="0 0 1600 430" preserveAspectRatio="none">
      ${ln(522,356,.95,`#ed7251`,-3)}
      ${ln(1107,339,.69,`#a75475`,-12)}
      ${ln(973,386,.42,`#ffb22c`,-6)}
      ${e}
      <g class="gulls" stroke="#574362" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M397 72q12 -3 19 3q2 -8 13 -13M415 90q8 -1 13 5q3 -7 10 -8M415 46q10 -4 19 3q4 -8 13 -13"/>
      </g>
    </svg>
    <div class="parasol"></div>
  </div><div class="lemons" aria-hidden="true"></div>`}var dn=`<section class="summer-intro" aria-labelledby="summer-heading">
  ${un()}
  <div class="postcard">
    <div class="season">Лето <svg aria-hidden="true" viewBox="-28 -28 56 56" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <circle r="10.4" fill="#ffc443" stroke-width="1.7"/>
      ${Array.from({length:16},(e,t)=>`<path transform="rotate(${t*22.5})" d="M0 -15v-${t%2?4:10}"/>`).join(``)}
    </svg> 2027</div>
    <h2 id="summer-heading">Hot Girls <em>Summer<svg aria-hidden="true" viewBox="0 0 340 26" preserveAspectRatio="none"><path d="M5 20Q145 -9 333 11Q258 6 206 18" pathLength="1"/></svg></em></h2>
    <p>Три месяца. Шесть книг о женщинах.</p>
  </div>
</section>`,fn=[`<path d="M-6 11Q-15 7 -15 -2Q-17 -8 -11 -8Q-10 -14 -4 -12Q0 -18 4 -12Q10 -14 11 -8Q17 -8 15 -2Q15 7 6 11Q0 8 -6 11Z" fill="#ffc6ae"/><path d="M-11 -8Q-10 0 -4 9M-4 -12L-2 9M4 -12L2 9M11 -8Q10 0 4 9M-6 11l-2 3q8 2 16 0l-2 -3"/>`,`<path d="M-7 -7Q-13 -11 -15 -7Q-18 -3 -12 0Q-20 3 -15 8Q-12 12 -7 7Q-11 14 -5 16Q0 17 0 11Q2 18 7 15Q11 13 7 7Q14 12 16 6Q18 2 11 0Q19 -2 15 -8Q13 -12 7 -7Q12 -13 6 -16Q0 -17 0 -11Q-2 -18 -7 -15Q-11 -13 -7 -7Z" fill="#fff5ca"/><circle r="5" fill="#ffa82f"/>`,`<path d="M-12 11Q-5 13 2 9Q12 6 13 -3Q16 -16 6 -12Q-4 -17 -9 -7Q-14 0 -12 11Z" fill="#ffdc62"/><path d="M-13 13Q-9 -4 7 -8M-5 -3L-5 -10M0 -6L7 -3M-9 3L2 3M-9 4L-10 -3"/>`];function pn(e){return`<svg aria-hidden="true" viewBox="0 0 88 42" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
      <path d="M1 24Q13 19 35 21L50 22" stroke-width="1.2"/>
      <circle fill="currentColor" stroke="none" cx="45" cy="16" r="1.8"/>
      <g transform="translate(67 21) rotate(-18)" stroke-width="1.55">${fn[e]}</g></svg>`}function mn(e,t){return`<button class="row summer-book" data-book="${e.id}" style="--order:${e.id-10}">
    <span class="jacket"><img src="${e.cover}" alt="" data-mini="${e.id}" draggable="false"></span>
    <span class="description"><strong>${e.title}</strong>${e.author}</span>
    <i data-lucide="${t.has(e.id)?`bookmark`:`arrow-up-right`}"></i>
  </button>`}function hn(e,t,n,r){return dn+`<div class="summer-plan">${[5,6,7].map((r,i)=>{let a=pn(i);return`<section class="pair" id="month-${r}" aria-labelledby="summer-title-${r}">
      <h3 id="summer-title-${r}">${a}${t[r]}${a}</h3>
      ${e.slice(r*2,r*2+2).map(e=>mn(e,n)).join(``)}
    </section>`}).join(``)}</div>`+on(r)}function gn(){sn();let e=matchMedia(`(prefers-reduced-motion: no-preference) and (hover: hover)`),t=document.querySelector(`.summer-intro`);if(t){t.onpointermove=n=>{if(!e.matches||n.pointerType!==`mouse`)return;let r=t.getBoundingClientRect();t.style.setProperty(`--pan`,((n.clientX-r.x)/r.width-.5).toFixed(3))},t.onpointerleave=()=>t.style.removeProperty(`--pan`);for(let t of document.querySelectorAll(`.summer-book`)){let n=t.querySelector(`.jacket`);t.onpointermove=r=>{if(!e.matches||r.pointerType!==`mouse`)return;let i=t.getBoundingClientRect(),a=(r.clientX-i.x)/i.width-.5,o=(r.clientY-i.y)/i.height-.4;n.style.setProperty(`--yaw`,(a*23).toFixed(1)+`deg`),n.style.setProperty(`--pitch`,(-o*14).toFixed(1)+`deg`),n.style.setProperty(`--shine`,(-a*64).toFixed(1)+`%`)},t.onpointerleave=()=>n.removeAttribute(`style`)}}}var _n={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},vn=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=vn(e);r.appendChild(t)}),r},yn=(e,t={})=>vn([`svg`,{..._n,...t},e]),bn=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},xn=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Sn=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Cn=e=>{let t=Sn(e);return t.charAt(0).toUpperCase()+t.slice(1)},wn=e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Tn=e=>typeof e==`string`?e:!e||!e.class?``:e.class&&typeof e.class==`string`?e.class.split(` `):e.class&&Array.isArray(e.class)?e.class:``,En=(e,{nameAttr:t,icons:n,attrs:r})=>{let i=e.getAttribute(t);if(i==null)return;let a=n[Cn(i)];if(!a)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let o=wn(e),s=bn(o)?{}:{"aria-hidden":`true`},c={..._n,"data-lucide":i,...s,...r,...o},l=Tn(o),u=Tn(r),d=xn(`lucide`,`lucide-${i}`,...l,...u);d&&Object.assign(c,{class:d});let f=yn(a,c);return e.parentNode?.replaceChild(f,e)},Dn=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],On=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],kn=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],An=[[`path`,{d:`M12 7v14`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`}]],jn=[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`}]],Mn=[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`}],[`circle`,{cx:`12`,cy:`13`,r:`3`}]],Nn=[[`path`,{d:`M3 3v16a2 2 0 0 0 2 2h16`}],[`path`,{d:`M18 17V9`}],[`path`,{d:`M13 17V5`}],[`path`,{d:`M8 17v-3`}]],Pn=[[`path`,{d:`M20 6 9 17l-5-5`}]],Fn=[[`path`,{d:`m9 18 6-6-6-6`}]],In=[[`path`,{d:`m12.296 3.464 3.02 3.956`}],[`path`,{d:`M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z`}],[`path`,{d:`M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}],[`path`,{d:`m6.18 5.276 3.1 3.899`}]],Ln=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],Rn=[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`}],[`path`,{d:`m2 2 20 20`}]],zn=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M7 3v18`}],[`path`,{d:`M3 7.5h4`}],[`path`,{d:`M3 12h18`}],[`path`,{d:`M3 16.5h4`}],[`path`,{d:`M17 3v18`}],[`path`,{d:`M17 7.5h4`}],[`path`,{d:`M17 16.5h4`}]],Bn=[[`path`,{d:`M12 3v18`}],[`path`,{d:`M3 12h18`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}]],Vn=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}]],Hn=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]],Un=[[`rect`,{width:`20`,height:`20`,x:`2`,y:`2`,rx:`5`,ry:`5`}],[`path`,{d:`M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`}],[`line`,{x1:`17.5`,x2:`17.51`,y1:`6.5`,y2:`6.5`}]],Wn=[[`rect`,{width:`8`,height:`18`,x:`3`,y:`3`,rx:`1`}],[`path`,{d:`M7 3v18`}],[`path`,{d:`M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z`}]],Gn=[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],Kn=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],qn=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],Jn=[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`}]],Yn=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],Xn=[[`path`,{d:`M13 21h8`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}]],Zn=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],Qn=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],$n=[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`}],[`path`,{d:`M8 16H3v5`}]],er=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],tr=[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],nr=[[`path`,{d:`M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13`}],[`path`,{d:`M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z`}],[`path`,{d:`M5 22h14`}]],rr=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],ir=[[`path`,{d:`M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978`}],[`path`,{d:`M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978`}],[`path`,{d:`M18 9h1.5a1 1 0 0 0 0-5H18`}],[`path`,{d:`M4 22h16`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`}],[`path`,{d:`M6 9H4.5a1 1 0 0 1 0-5H6`}]],ar=[[`path`,{d:`M18 21a8 8 0 0 0-16 0`}],[`circle`,{cx:`10`,cy:`8`,r:`5`}],[`path`,{d:`M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3`}]],or=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],sr=[[`circle`,{cx:`11`,cy:`11`,r:`8`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`}],[`line`,{x1:`11`,x2:`11`,y1:`8`,y2:`14`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`}]],cr=[[`circle`,{cx:`11`,cy:`11`,r:`8`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`}]],lr=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>En(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>lr({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>En(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},ur=1e3,dr=1001,fr=1002,pr=1003,mr=1004,hr=1005,gr=1006,_r=1007,vr=1008,yr=1009,br=1010,xr=1011,Sr=1012,Cr=1013,wr=1014,Tr=1015,Er=1016,Dr=1017,Or=1018,kr=1020,Ar=35902,jr=35899,Mr=1021,Nr=1022,Pr=1023,Fr=1026,Ir=1027,Lr=1028,Rr=1029,zr=1030,Br=1031,Vr=1033,Hr=33776,Ur=33777,Wr=33778,Gr=33779,Kr=35840,qr=35841,Jr=35842,Yr=35843,Xr=36196,Zr=37492,Qr=37496,$r=37488,ei=37489,ti=37490,ni=37491,ri=37808,ii=37809,ai=37810,oi=37811,si=37812,ci=37813,li=37814,ui=37815,di=37816,fi=37817,pi=37818,mi=37819,hi=37820,gi=37821,_i=36492,vi=36494,yi=36495,bi=36283,xi=36284,Si=36285,Ci=36286,wi=2300,Ti=2301,Ei=2302,Di=2303,Oi=2400,ki=2401,Ai=2402,ji=3200,Mi=`srgb`,Ni=`srgb-linear`,Pi=`linear`,Fi=`srgb`,Ii=7680,Li=35044,Ri=2e3;function zi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Bi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Hi(){let e=Vi(`canvas`);return e.style.display=`block`,e}var Ui={};function Wi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Gi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ki(...e){let t=e.join(` `);t in Ui||(Ui[t]=!0,W(...e))}function qi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ji={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Xi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Zi=Math.PI/180,Qi=180/Math.PI;function $i(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Xi[e&255]+Xi[e>>8&255]+Xi[e>>16&255]+Xi[e>>24&255]+`-`+Xi[t&255]+Xi[t>>8&255]+`-`+Xi[t>>16&15|64]+Xi[t>>24&255]+`-`+Xi[n&63|128]+Xi[n>>8&255]+`-`+Xi[n>>16&255]+Xi[n>>24&255]+Xi[r&255]+Xi[r>>8&255]+Xi[r>>16&255]+Xi[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function ea(e,t){return(e%t+t)%t}function ta(e,t,n){return(1-n)*e+n*t}function na(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ra(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ia(e,t){if(t.constructor===Float32Array)return e;let n=ra(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function aa(e,t){if(t.constructor===Float32Array)return e;let n=ra(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var oa=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(la.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(la.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ca=new q,la=new sa,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ki(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ua.makeScale(e,t)),this}rotate(e){return Ki(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return Ki(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ua=new J,da=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fa=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pa(){let e={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ma(e.r),e.g=ma(e.g),e.b=ma(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ha(e.r),e.g=ha(e.g),e.b=ha(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Pi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ni]:{primaries:t,whitePoint:r,transfer:Pi,toXYZ:da,fromXYZ:fa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:r,transfer:Fi,toXYZ:da,fromXYZ:fa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),e}var Y=pa();function ma(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ha(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ga,_a=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=Vi(`canvas`)),ga.width=e.width,ga.height=e.height;let t=ga.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Vi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ma(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ma(t[e]/255)*255):t[e]=ma(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},va=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ba(r[t].image)):e.push(ba(r[t]))}else e=ba(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ba(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_a.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var xa=0,Sa=new q,Ca=class e extends Yi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=dr,i=dr,a=gr,o=vr,s=Pr,c=yr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=$i(),this.name=``,this.source=new ya(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new oa(0,0),this.repeat=new oa(1,1),this.center=new oa(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ca.DEFAULT_IMAGE=null,Ca.DEFAULT_MAPPING=300,Ca.DEFAULT_ANISOTROPY=1;var wa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wa(0,0,e,t),this.scissorTest=!1,this.viewport=new wa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ca({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ea=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends Ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Oa=class extends Ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ka=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Aa.setFromMatrixColumn(e,0).length(),i=1/Aa.setFromMatrixColumn(e,1).length(),a=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ma,e,Na)}lookAt(e,t,n){let r=this.elements;return Ia.subVectors(e,t),Ia.lengthSq()===0&&(Ia.z=1),Ia.normalize(),Pa.crossVectors(n,Ia),Pa.lengthSq()===0&&(Math.abs(n.z)===1?Ia.x+=1e-4:Ia.z+=1e-4,Ia.normalize(),Pa.crossVectors(n,Ia)),Pa.normalize(),Fa.crossVectors(Ia,Pa),r[0]=Pa.x,r[4]=Fa.x,r[8]=Ia.x,r[1]=Pa.y,r[5]=Fa.y,r[9]=Ia.y,r[2]=Pa.z,r[6]=Fa.z,r[10]=Ia.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Aa.set(r[0],r[1],r[2]).length(),o=Aa.set(r[4],r[5],r[6]).length(),s=Aa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ja.copy(this);let c=1/a,l=1/o,u=1/s;return ja.elements[0]*=c,ja.elements[1]*=c,ja.elements[2]*=c,ja.elements[4]*=l,ja.elements[5]*=l,ja.elements[6]*=l,ja.elements[8]*=u,ja.elements[9]*=u,ja.elements[10]*=u,t.setFromRotationMatrix(ja),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ri,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ri,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Aa=new q,ja=new ka,Ma=new q(0,0,0),Na=new q(1,1,1),Pa=new q,Fa=new q,Ia=new q,La=new ka,Ra=new sa,za=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return La.makeRotationFromQuaternion(e),this.setFromRotationMatrix(La,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ra.setFromEuler(this),this.setFromQuaternion(Ra,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};za.DEFAULT_ORDER=`XYZ`;var Ba=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Va=0,Ha=new q,Ua=new sa,Wa=new ka,Ga=new q,Ka=new q,qa=new q,Ja=new sa,Ya=new q(1,0,0),Xa=new q(0,1,0),Za=new q(0,0,1),Qa={type:`added`},$a={type:`removed`},eo={type:`childadded`,child:null},to={type:`childremoved`,child:null},no=class e extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=$i(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new za,r=new sa,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ka},normalMatrix:{value:new J}}),this.matrix=new ka,this.matrixWorld=new ka,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(Ya,e)}rotateY(e){return this.rotateOnAxis(Xa,e)}rotateZ(e){return this.rotateOnAxis(Za,e)}translateOnAxis(e,t){return Ha.copy(e).applyQuaternion(this.quaternion),this.position.add(Ha.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ya,e)}translateY(e){return this.translateOnAxis(Xa,e)}translateZ(e){return this.translateOnAxis(Za,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wa.lookAt(Ka,Ga,this.up):Wa.lookAt(Ga,Ka,this.up),this.quaternion.setFromRotationMatrix(Wa),r&&(Wa.extractRotation(r.matrixWorld),Ua.setFromRotationMatrix(Wa),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qa),eo.child=e,this.dispatchEvent(eo),eo.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($a),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qa),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,qa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Ja,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};no.DEFAULT_UP=new q(0,1,0),no.DEFAULT_MATRIX_AUTO_UPDATE=!0,no.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ro=class extends no{constructor(){super(),this.isGroup=!0,this.type=`Group`}},io={type:`move`},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ro,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ro,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ro,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(io)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ro;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},so={h:0,s:0,l:0},co={h:0,s:0,l:0};function lo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var uo=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Y.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Y.workingColorSpace){if(e=ea(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lo(i,r,e+1/3),this.g=lo(i,r,e),this.b=lo(i,r,e-1/3)}return Y.colorSpaceToWorking(this,r),this}setStyle(e,t=Mi){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){let n=oo[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Y.workingToColorSpace(fo.copy(this),e),Math.round(K(fo.r*255,0,255))*65536+Math.round(K(fo.g*255,0,255))*256+Math.round(K(fo.b*255,0,255))}getHexString(e=Mi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y.workingColorSpace){Y.workingToColorSpace(fo.copy(this),t);let n=fo.r,r=fo.g,i=fo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Y.workingColorSpace){return Y.workingToColorSpace(fo.copy(this),t),e.r=fo.r,e.g=fo.g,e.b=fo.b,e}getStyle(e=Mi){Y.workingToColorSpace(fo.copy(this),e);let t=fo.r,n=fo.g,r=fo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(so),this.setHSL(so.h+e,so.s+t,so.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(so),e.getHSL(co);let n=ta(so.h,co.h,t),r=ta(so.s,co.s,t),i=ta(so.l,co.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fo=new uo;uo.NAMES=oo;var po=class extends no{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new za,this.environmentIntensity=1,this.environmentRotation=new za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mo=new q,ho=new q,go=new q,_o=new q,vo=new q,yo=new q,bo=new q,xo=new q,So=new q,Co=new q,wo=new wa,To=new wa,Eo=new wa,Do=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mo.subVectors(e,t),r.cross(mo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mo.subVectors(r,t),ho.subVectors(n,t),go.subVectors(e,t);let a=mo.dot(mo),o=mo.dot(ho),s=mo.dot(go),c=ho.dot(ho),l=ho.dot(go),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_o)!==null&&_o.x>=0&&_o.y>=0&&_o.x+_o.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_o)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_o.x),s.addScaledVector(a,_o.y),s.addScaledVector(o,_o.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wo,i.x),a.addScaledVector(To,i.y),a.addScaledVector(Eo,i.z),a}static isFrontFacing(e,t,n,r){return mo.subVectors(n,t),ho.subVectors(e,t),mo.cross(ho).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mo.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),mo.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vo.subVectors(r,n),yo.subVectors(i,n),xo.subVectors(e,n);let s=vo.dot(xo),c=yo.dot(xo);if(s<=0&&c<=0)return t.copy(n);So.subVectors(e,r);let l=vo.dot(So),u=yo.dot(So);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vo,a);Co.subVectors(e,i);let f=vo.dot(Co),p=yo.dot(Co);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vo,a).addScaledVector(yo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oo=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ao.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ao.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ao.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ao):Ao.fromBufferAttribute(r,t),Ao.applyMatrix4(e.matrixWorld),this.expandByPoint(Ao);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ao),Ao.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),zo.subVectors(this.max,Ro),Mo.subVectors(e.a,Ro),No.subVectors(e.b,Ro),Po.subVectors(e.c,Ro),Fo.subVectors(No,Mo),Io.subVectors(Po,No),Lo.subVectors(Mo,Po);let t=[0,-Fo.z,Fo.y,0,-Io.z,Io.y,0,-Lo.z,Lo.y,Fo.z,0,-Fo.x,Io.z,0,-Io.x,Lo.z,0,-Lo.x,-Fo.y,Fo.x,0,-Io.y,Io.x,0,-Lo.y,Lo.x,0];return!Ho(t,Mo,No,Po,zo)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,Mo,No,Po,zo))?!1:(Bo.crossVectors(Fo,Io),t=[Bo.x,Bo.y,Bo.z],Ho(t,Mo,No,Po,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ao).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ao).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ko[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ko[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ko[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ko[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ko[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ko[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ko[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ko[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ko)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ko=[new q,new q,new q,new q,new q,new q,new q,new q],Ao=new q,jo=new Oo,Mo=new q,No=new q,Po=new q,Fo=new q,Io=new q,Lo=new q,Ro=new q,zo=new q,Bo=new q,Vo=new q;function Ho(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Vo.fromArray(e,a);let o=i.x*Math.abs(Vo.x)+i.y*Math.abs(Vo.y)+i.z*Math.abs(Vo.z),s=t.dot(Vo),c=n.dot(Vo),l=r.dot(Vo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Uo=new q,Wo=new oa,Go=0,Ko=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Li,this.updateRanges=[],this.gpuType=Tr,this.version=0,this._normalizationScale=e===void 0?void 0:ra(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXYZ(t,Uo.x,Uo.y,Uo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix4(e),this.setXYZ(t,Uo.x,Uo.y,Uo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyNormalMatrix(e),this.setXYZ(t,Uo.x,Uo.y,Uo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.transformDirection(e),this.setXYZ(t,Uo.x,Uo.y,Uo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ia(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?aa(e,this.array):Math.round(e*t)}},qo=class extends Ko{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Jo=class extends Ko{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Yo=class extends Ko{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xo=new Oo,Zo=new q,Qo=new q,$o=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Xo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Zo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Qo)),this.expandByPoint(Zo.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},es=0,ts=new ka,ns=new no,rs=new q,is=new Oo,as=new Oo,os=new q,ss=class e extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=$i(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(zi(e)?Jo:qo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ts.makeRotationFromQuaternion(e),this.applyMatrix4(ts),this}rotateX(e){return ts.makeRotationX(e),this.applyMatrix4(ts),this}rotateY(e){return ts.makeRotationY(e),this.applyMatrix4(ts),this}rotateZ(e){return ts.makeRotationZ(e),this.applyMatrix4(ts),this}translate(e,t,n){return ts.makeTranslation(e,t,n),this.applyMatrix4(ts),this}scale(e,t,n){return ts.makeScale(e,t,n),this.applyMatrix4(ts),this}lookAt(e){return ns.lookAt(e),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Yo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];is.setFromBufferAttribute(n),this.morphTargetsRelative?(os.addVectors(this.boundingBox.min,is.min),this.boundingBox.expandByPoint(os),os.addVectors(this.boundingBox.max,is.max),this.boundingBox.expandByPoint(os)):(this.boundingBox.expandByPoint(is.min),this.boundingBox.expandByPoint(is.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(is.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];as.setFromBufferAttribute(n),this.morphTargetsRelative?(os.addVectors(is.min,as.min),is.expandByPoint(os),os.addVectors(is.max,as.max),is.expandByPoint(os)):(is.expandByPoint(as.min),is.expandByPoint(as.max))}is.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)os.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(os));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)os.fromBufferAttribute(a,t),o&&(rs.fromBufferAttribute(e,t),os.add(rs)),r=Math.max(r,n.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ko(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new oa,p=new oa,m=new oa,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ko(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)os.fromBufferAttribute(e,t),os.normalize(),e.setXYZ(t,os.x,os.y,os.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ko(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cs=new q,ls=new q,us=new J,ds=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cs.subVectors(n,t).cross(ls.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||us.getNormalMatrix(e),r=this.coplanarPoint(cs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fs=0,ps=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fs++}),this.uuid=$i(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new uo(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new uo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ds().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new oa().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oa().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ms=new q,hs=new q,gs=new q,_s=new q,vs=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hs.copy(e).add(t).multiplyScalar(.5),gs.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(hs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gs),o=_s.dot(this.direction),s=-_s.dot(gs),c=_s.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hs).addScaledVector(gs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),r=ms.dot(ms)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,R=re*ne-ie*te,ae=L*ie-ee*re,oe=te*ee-ne*L;if(r){if(R<0||ae<0||oe<0)return null}else if((R<0||ae<0||oe<0)&&(R>0||ae>0||oe>0))return null;let se=R+ae+oe;if(se===0)return null;let z=I*(R*D+ae*A+oe*N);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new uo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bs=new ka,xs=new vs,Ss=new $o,Cs=new q,ws=new q,Ts=new q,Es=new q,Ds=new q,Os=new q,ks=new q,As=new q,js=class extends no{constructor(e=new ss,t=new ys){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Os.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ds.fromBufferAttribute(s,e),a?Os.addScaledVector(Ds,r):Os.addScaledVector(Ds.sub(t),r))}t.add(Os)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),xs.copy(e.ray).recast(e.near),Ss.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ss,Cs)===null||xs.origin.distanceToSquared(Cs)>(e.far-e.near)**2)||(bs.copy(i).invert(),xs.copy(e.ray).applyMatrix4(bs),(n.boundingBox===null||xs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ns(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ns(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ns(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ns(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ms(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;As.copy(s),As.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(As);return l<n.near||l>n.far?null:{distance:l,point:As.clone(),object:e}}function Ns(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ws),e.getVertexPosition(c,Ts),e.getVertexPosition(l,Es);let u=Ms(e,t,n,r,ws,Ts,Es,ks);if(u){let e=new q;Do.getBarycoord(ks,ws,Ts,Es,e),i&&(u.uv=Do.getInterpolatedAttribute(i,s,c,l,e,new oa)),a&&(u.uv1=Do.getInterpolatedAttribute(a,s,c,l,e,new oa)),o&&(u.normal=Do.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Do.getNormal(ws,Ts,Es,t.normal),u.face=t,u.barycoord=e}return u}var Ps=class extends Ca{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pr,l=pr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fs=new $o,Is=new oa(.5,.5),Ls=new q,Rs=class{constructor(e=new ds,t=new ds,n=new ds,r=new ds,i=new ds,a=new ds){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476+Is.distanceTo(e.center),Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ls.x=r.normal.x>0?e.max.x:e.min.x,Ls.y=r.normal.y>0?e.max.y:e.min.y,Ls.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zs=new ka,Bs=class e{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];zs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Rs),n[e].setFromProjectionMatrix(zs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Rs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Vs=class extends Ca{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Ca{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Us=class extends Ca{constructor(e,t,n=wr,r,i,a,o=pr,s=pr,c,l=Fr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Us{constructor(e,t=wr,n=301,r,i,a=pr,o=pr,s,c=Fr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Ca{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ks=class e extends ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Yo(c,3)),this.setAttribute(`normal`,new Yo(l,3)),this.setAttribute(`uv`,new Yo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qs=class e extends ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Yo(p,3)),this.setAttribute(`normal`,new Yo(m,3)),this.setAttribute(`uv`,new Yo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Js(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Xs(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Xs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ys(e){let t={};for(let n=0;n<e.length;n++){let r=Js(e[n]);for(let e in r)t[e]=r[e]}return t}function Xs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Zs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Qs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Y.workingColorSpace}var $s={clone:Js,merge:Ys},ec=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nc=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ec,this.fragmentShader=tc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Zs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new uo().setHex(r.value);break;case`v2`:this.uniforms[n].value=new oa().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ka().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends nc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ic=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ji,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lc=class extends cc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oi,endingEnd:Oi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ki:i=e,o=2*t-n;break;case Ai:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ki:a=e,s=2*n-t;break;case Ai:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uc=class extends cc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dc=class extends cc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends cc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hc(n,t,g,y,r);i[p]=pc(x,o,_,b,m)}return i}};function pc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mc(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mc(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sc(e.settings)&&(n.settings={inTangents:oc(e.settings.inTangents,Array),outTangents:oc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wi:t=this.InterpolantFactoryMethodDiscrete;break;case Ti:t=this.InterpolantFactoryMethodLinear;break;case Ei:t=this.InterpolantFactoryMethodSmooth;break;case Di:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wi;case this.InterpolantFactoryMethodLinear:return Ti;case this.InterpolantFactoryMethodSmooth:return Ei;case this.InterpolantFactoryMethodBezier:return Di}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sc(this.settings)&&(_c(this.settings.inTangents,e),_c(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sc(this.settings)&&(vc(this.settings.inTangents,e),vc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Bi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ei,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _c(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gc.prototype.ValueTypeName=``,gc.prototype.TimeBufferType=Float32Array,gc.prototype.ValueBufferType=Float32Array,gc.prototype.DefaultInterpolation=Ti;var yc=class extends gc{constructor(e,t,n){super(e,t,n)}};yc.prototype.ValueTypeName=`bool`,yc.prototype.ValueBufferType=Array,yc.prototype.DefaultInterpolation=wi,yc.prototype.InterpolantFactoryMethodLinear=void 0,yc.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends gc{constructor(e,t,n,r){super(e,t,n,r)}};bc.prototype.ValueTypeName=`color`;var xc=class extends gc{constructor(e,t,n,r){super(e,t,n,r)}};xc.prototype.ValueTypeName=`number`;var Sc=class extends cc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sa.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cc=class extends gc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Cc.prototype.ValueTypeName=`quaternion`,Cc.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends gc{constructor(e,t,n){super(e,t,n)}};wc.prototype.ValueTypeName=`string`,wc.prototype.ValueBufferType=Array,wc.prototype.DefaultInterpolation=wi,wc.prototype.InterpolantFactoryMethodLinear=void 0,wc.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends gc{constructor(e,t,n,r){super(e,t,n,r)}};Tc.prototype.ValueTypeName=`vector`;var Ec=new q,Dc=new sa,Oc=new q,kc=class extends no{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ka,this.projectionMatrix=new ka,this.projectionMatrixInverse=new ka,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Dc,Oc),Oc.x===1&&Oc.y===1&&Oc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Dc,Oc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ec,Dc,Oc),Oc.x===1&&Oc.y===1&&Oc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Dc,Oc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ac=new q,jc=new oa,Mc=new oa,Nc=class extends kc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ac.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ac.x,Ac.y).multiplyScalar(-e/Ac.z),Ac.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ac.x,Ac.y).multiplyScalar(-e/Ac.z)}getViewSize(e,t){return this.getViewBounds(e,jc,Mc),t.subVectors(Mc,jc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pc=class extends kc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fc=-90,Ic=1,Lc=class extends no{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nc(Fc,Ic,e,t);r.layers=this.layers,this.add(r);let i=new Nc(Fc,Ic,e,t);i.layers=this.layers,this.add(i);let a=new Nc(Fc,Ic,e,t);a.layers=this.layers,this.add(a);let o=new Nc(Fc,Ic,e,t);o.layers=this.layers,this.add(o);let s=new Nc(Fc,Ic,e,t);s.layers=this.layers,this.add(s);let c=new Nc(Fc,Ic,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rc=class extends Nc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zc=`\\[\\]\\.:\\/`,Bc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Vc=`[^\\[\\]\\.:\\/]`,Hc=`[^`+zc.replace(`\\.`,``)+`]`,Uc=`((?:WC+[\\/:])*)`.replace(`WC`,Vc),Wc=`(WCOD+)?`.replace(`WCOD`,Hc),Gc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Vc),Kc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Vc),qc=RegExp(`^`+Uc+Wc+Gc+Kc+`$`),Jc=[`material`,`materials`,`bones`,`map`],Yc=class{constructor(e,t,n){let r=n||Xc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Bc,``)}static parseTrackName(e){let t=qc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Jc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xc.Composite=Yc,Xc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xc.prototype.GetterByBindingType=[Xc.prototype._getValue_direct,Xc.prototype._getValue_array,Xc.prototype._getValue_arrayElement,Xc.prototype._getValue_toArray],Xc.prototype.SetterByBindingTypeAndVersioning=[[Xc.prototype._setValue_direct,Xc.prototype._setValue_direct_setNeedsUpdate,Xc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_array,Xc.prototype._setValue_array_setNeedsUpdate,Xc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_arrayElement,Xc.prototype._setValue_arrayElement_setNeedsUpdate,Xc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_fromArray,Xc.prototype._setValue_fromArray_setNeedsUpdate,Xc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Zc(e,t,n,r){let i=Qc(r);switch(n){case Mr:return e*t;case Lr:case Rr:return e*t/i.components*i.byteLength;case zr:case Br:return e*t*2/i.components*i.byteLength;case Nr:return e*t*3/i.components*i.byteLength;case Pr:case Vr:return e*t*4/i.components*i.byteLength;case Hr:case Ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Gr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qr:case Yr:return Math.max(e,16)*Math.max(t,8)/4;case Kr:case Jr:return Math.max(e,8)*Math.max(t,8)/2;case Xr:case Zr:case $r:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ti:case ni:case ri:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ii:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ai:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case si:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ci:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case li:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ui:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case di:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _i:case vi:case yi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bi:case xi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Si:case Ci:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qc(e){switch(e){case yr:case br:return{byteLength:1,components:1};case Sr:case xr:case Er:return{byteLength:2,components:1};case Dr:case Or:return{byteLength:2,components:4};case wr:case Cr:case Tr:return{byteLength:4,components:1};case Ar:case jr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function $c(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function el(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new oa(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new uo(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},center:{value:new oa(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},tl={basic:{uniforms:Ys([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Ys([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new uo(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Ys([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new uo(0)},specular:{value:new uo(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Ys([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new uo(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Ys([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new uo(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Ys([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Ys([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Ys([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Ys([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Ys([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Ys([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Ys([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Ys([Z.lights,Z.fog,{color:{value:new uo(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};tl.physical={uniforms:Ys([tl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new oa(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new uo(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new oa},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new uo(0)},specularColor:{value:new uo(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new oa},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var nl={r:0,b:0,g:0},rl=new ka,il=new J;il.set(-1,0,0,0,1,0,0,0,1);function al(e,t,n,r,i,a){let o=new uo(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new js(new Ks(1,1,1),new nc({name:`BackgroundCubeMaterial`,uniforms:Js(tl.backgroundCube.uniforms),vertexShader:tl.backgroundCube.vertexShader,fragmentShader:tl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(il),l.material.toneMapped=Y.getTransfer(i.colorSpace)!==Fi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new js(new qs(2,2),new nc({name:`BackgroundMaterial`,uniforms:Js(tl.background.uniforms),vertexShader:tl.background.vertexShader,fragmentShader:tl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Y.getTransfer(i.colorSpace)!==Fi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(nl,Qs(e)),n.buffers.color.setClear(nl.r,nl.g,nl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ol(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function sl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ll(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ds,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ul=class extends Ea{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ks(5,5,5),i=new nc({name:`CubemapFromEquirect`,uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new js(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gr),new Lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dl=256,fl=3,pl=20,ml=256,hl=16,gl=3,_l=new q,vl=new uo,yl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lc(1,10,null),this._boxMesh=new js(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_l}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vl));let h=new Lc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dl,na(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bl(e,!1,!1),n=Math.log2(e)-fl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sl(),this._integrationMaterial=Cl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ml*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bl(e,t,n){return new ul(e,{minFilter:vr,generateMipmaps:t,type:Er,colorSpace:Ni,depthBuffer:n})}function xl(e,t,n){return new nc({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sl(){return xl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ml}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cl(){return xl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wl(){return xl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tl(){return xl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function El(){return xl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ul(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new yl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new yl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ol(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ki(`WebGLRenderer: `+e+` extension not supported.`),t}}}function kl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Jo:qo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Al(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function jl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ml(e,t,n){let r=new WeakMap,i=new wa;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Da(h,p,m,u);g.type=Tr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new oa(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Nl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Pl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fl(e,t,n,r,i,a){let o=new Ea(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ss;u.setAttribute(`position`,new Yo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Yo([0,2,0,0,2,0],2));let d=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new js(u,d),p=new Pc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ea(t,n,{type:Er,depthBuffer:!1,stencilBuffer:!1}),c=new Ea(t,n,{type:Er,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Us(t,n),a===!0&&(l.format=Ir,l.type=kr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Y.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Pl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Il=new Ca,Ll=new Us(1,1),Rl=new Ws(1),zl=new Da,Bl=new Oa,Vl=new Vs,Hl=[],Ul=[],Wl=new Float32Array(16),Gl=new Float32Array(9),Kl=new Float32Array(4);function ql(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hl[i];if(a===void 0&&(a=new Float32Array(i),Hl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Jl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Yl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xl(e,t){let n=Ul[t];n===void 0&&(n=new Int32Array(t),Ul[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2fv(this.addr,t),Yl(n,t)}}function $l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jl(n,t))return;e.uniform3fv(this.addr,t),Yl(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4fv(this.addr,t),Yl(n,t)}}function tu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Kl.set(r),e.uniformMatrix2fv(this.addr,!1,Kl),Yl(n,r)}}function nu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Gl.set(r),e.uniformMatrix3fv(this.addr,!1,Gl),Yl(n,r)}}function ru(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Wl.set(r),e.uniformMatrix4fv(this.addr,!1,Wl),Yl(n,r)}}function iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2iv(this.addr,t),Yl(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jl(n,t))return;e.uniform3iv(this.addr,t),Yl(n,t)}}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4iv(this.addr,t),Yl(n,t)}}function cu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2uiv(this.addr,t),Yl(n,t)}}function uu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jl(n,t))return;e.uniform3uiv(this.addr,t),Yl(n,t)}}function du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4uiv(this.addr,t),Yl(n,t)}}function fu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fu(Ll):Il,n.setTexture2D(t||a,i)}function mu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bl,i)}function hu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fu(Rl):Vl,n.setTextureCube(t||a,i)}function gu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zl,i)}function _u(e){switch(e){case 5126:return Zl;case 35664:return Ql;case 35665:return $l;case 35666:return eu;case 35674:return tu;case 35675:return nu;case 35676:return ru;case 5124:case 35670:return iu;case 35667:case 35671:return au;case 35668:case 35672:return ou;case 35669:case 35673:return su;case 5125:return cu;case 36294:return lu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return mu;case 35680:case 36300:case 36308:case 36293:return hu;case 36289:case 36303:case 36311:case 36292:return gu}}function vu(e,t){e.uniform1fv(this.addr,t)}function yu(e,t){let n=ql(t,this.size,2);e.uniform2fv(this.addr,n)}function bu(e,t){let n=ql(t,this.size,3);e.uniform3fv(this.addr,n)}function xu(e,t){let n=ql(t,this.size,4);e.uniform4fv(this.addr,n)}function Su(e,t){let n=ql(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cu(e,t){let n=ql(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wu(e,t){let n=ql(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tu(e,t){e.uniform1iv(this.addr,t)}function Eu(e,t){e.uniform2iv(this.addr,t)}function Du(e,t){e.uniform3iv(this.addr,t)}function Ou(e,t){e.uniform4iv(this.addr,t)}function ku(e,t){e.uniform1uiv(this.addr,t)}function Au(e,t){e.uniform2uiv(this.addr,t)}function ju(e,t){e.uniform3uiv(this.addr,t)}function Mu(e,t){e.uniform4uiv(this.addr,t)}function Nu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fu(Ll):Il;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bl,a[e])}function Fu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fu(Rl):Vl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Iu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zl,a[e])}function Lu(e){switch(e){case 5126:return vu;case 35664:return yu;case 35665:return bu;case 35666:return xu;case 35674:return Su;case 35675:return Cu;case 35676:return wu;case 5124:case 35670:return Tu;case 35667:case 35671:return Eu;case 35668:case 35672:return Du;case 35669:case 35673:return Ou;case 5125:return ku;case 36294:return Au;case 36295:return ju;case 36296:return Mu;case 35678:case 36198:case 36298:case 36306:case 35682:return Nu;case 35679:case 36299:case 36307:return Pu;case 35680:case 36300:case 36308:case 36293:return Fu;case 36289:case 36303:case 36311:case 36292:return Iu}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_u(t.type)}},zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lu(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Hu(e,t){e.seq.push(t),e.map[t.id]=t}function Uu(e,t,n){let r=e.name,i=r.length;for(Vu.lastIndex=0;;){let a=Vu.exec(r),o=Vu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hu(n,l===void 0?new Ru(s,e,t):new zu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bu(s),Hu(n,e)),n=e}}}var Wu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Uu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ku=37297,qu=0;function Ju(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yu=new J;function Xu(e){Y._getMatrix(Yu,Y.workingColorSpace,e);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(Y.getTransfer(e)){case Pi:return[t,`LinearTransferOETF`];case Fi:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ju(e.getShaderSource(t),r)}return i}function Qu(e,t){let n=Xu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $u={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ed(e,t){let n=$u[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var td=new q;function nd(){return Y.getLuminanceCoefficients(td),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${td.x.toFixed(4)}, ${td.y.toFixed(4)}, ${td.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function rd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(od).join(`
`)}function id(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ad(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function od(e){return e!==``}function sd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ld=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(e){return e.replace(ld,dd)}function dd(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ud(n)}var fd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(e){return e.replace(fd,md)}function md(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _d(e){return gd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vd={302:`ENVMAP_MODE_REFRACTION`};function yd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bd[e.combine]||`ENVMAP_BLENDING_NONE`}function Sd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_d(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yd(n),d=xd(n),f=rd(n),p=id(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(od).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(od).join(`
`),g.length>0&&(g+=`
`)):(h=[hd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(od).join(`
`),g=[hd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:ed(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,Qu(`linearToOutputTexel`,n.outputColorSpace),nd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(od).join(`
`)),o=ud(o),o=sd(o,n),o=cd(o,n),s=ud(s),s=sd(s,n),s=cd(s,n),o=pd(o),s=pd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gu(i,i.VERTEX_SHADER,v),x=Gu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zu(i,b,`vertex`),n=Zu(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Wu(i,m),w=ad(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ku)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cd=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=Cd++,this.code=e,this.usedTimes=0}};function Ed(e){return e===1030||e===37490||e===36285}function Dd(e,t,n,r,i,a){let o=new Ba,s=new wd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=tl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,R=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,z=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=z&&!!i.clearcoatMap,ge=z&&!!i.clearcoatNormalMap,_e=z&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,B=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,V=!!i.specularMap,Se=!!i.specularColorMap,H=!!i.specularIntensityMap,U=pe&&!!i.transmissionMap,Ce=pe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Ae.length-1:null,envMapSize:L?Ae[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:R,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&Ed(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:me,clearcoat:z,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:B,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:V,specularColorMap:Se,specularIntensityMap:H,transmission:pe,transmissionMap:U,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:V&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:H&&p(i.specularIntensityMap.channel),transmissionMapUv:U&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Te),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&Y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=tl[t];n=$s.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Sd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Od(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function kd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ad(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||kd),r.length>1&&r.sort(t||Ad),i.length>1&&i.sort(t||Ad)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Md(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new jd,e.set(t,[i])):n>=r.length?(i=new jd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new uo};break;case`SpotLight`:n={position:new q,direction:new q,color:new uo,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new uo,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new uo,groundColor:new uo};break;case`RectAreaLight`:n={color:new uo,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Pd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oa};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oa,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fd=0;function Id(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ld(e){let t=new Nd,n=Pd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new ka,o=new ka;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Id);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Rd(e){let t=new Ld(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Rd(e),t.set(n,[a])):r>=i.length?(a=new Rd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hd=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ud=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Wd=new ka,Gd=new q,Kd=new q;function qd(e,t,n){let r=new Rs,i=new oa,a=new oa,o=new wa,s=new ic,c=new ac,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new nc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oa},radius:{value:4}},vertexShader:Bd,fragmentShader:Vd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ss;m.setAttribute(`position`,new Ko(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new js(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ea(i.x,i.y,{format:zr,type:Er,minFilter:gr,magFilter:gr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Us(i.x,i.y,Tr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Fr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr}else l.isPointLight?(d.map=new ul(i.x),d.map.depthTexture=new Ws(i.x,wr)):(d.map=new Ea(i.x,i.y),d.map.depthTexture=new Us(i.x,i.y,wr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Fr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=gr,d.map.depthTexture.magFilter=gr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gd.setFromMatrixPosition(l.matrixWorld),e.position.copy(Gd),Kd.copy(e.position),Kd.add(Hd[t]),e.up.copy(Ud[t]),e.lookAt(Kd),e.updateMatrixWorld(),n.makeTranslation(-Gd.x,-Gd.y,-Gd.z),Wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Wd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ea(i.x,i.y,{format:zr,type:Er}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Jd(e,t){function n(){let t=!1,n=new wa,r=null,i=new wa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ji[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new uo(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new wa().fromArray(ee),re=new wa().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),ae(e.CULL_FACE),de(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function z(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function _e(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function B(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function ye(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function V(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function U(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(t){return d[t]===void 0?e.getParameter(t):d[t]}function Oe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ke(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function Ae(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Me(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new uo(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:se,drawBuffers:z,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:B,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Te,texImage3D:Ee,pixelStorei:Oe,getParameter:De,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:Ce,texStorage3D:we,texSubImage2D:V,texSubImage3D:Se,compressedTexSubImage2D:H,compressedTexSubImage3D:U,scissor:ke,viewport:Ae,reset:Ne}}function Yd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oa,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Vi(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Pi:Y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ee={[ur]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[fr]:e.MIRRORED_REPEAT},te={[pr]:e.NEAREST,[mr]:e.NEAREST_MIPMAP_NEAREST,[hr]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[vr]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=he(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ir,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ae(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Zc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Zc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ge(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);re(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ir,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=z,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Xd(e,t){function n(n,r=``){let i,a=Y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nc({vertexShader:Zd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new js(new qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Yi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new $d,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new oa,C=null,w=null,T=new Nc;T.viewport=new wa;let E=new Nc;E.viewport=new wa;let D=[T,E],O=new Rc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ao,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ao,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ao,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ir:Fr,a=_.stencil?kr:wr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ea(d.textureWidth,d.textureHeight,{format:Pr,type:yr,depthTexture:new Us(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ea(f.framebufferWidth,f.framebufferHeight,{format:Pr,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Qi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Nc,o.layers.enable(n),o.viewport=new wa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Gs,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ee=new $c;ee.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},tf=new ka,nf=new J;nf.set(-1,0,0,0,1,0,0,0,1);function rf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Qs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function af(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var of=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sf=null;function cf(){return sf===null&&(sf=new Ps(of,16,16,zr,Er),sf.name=`DFG_LUT`,sf.minFilter=gr,sf.magFilter=gr,sf.wrapS=dr,sf.wrapT=dr,sf.generateMipmaps=!1,sf.needsUpdate=!0),sf}var lf=class{constructor(e={}){let{canvas:t=Hi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Vr,Br,Rr]),g=new Set([yr,wr,Sr,kr,Dr,Or]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Mi;let j=0,M=0,N=null,P=-1,F=null,I=new wa,L=new wa,ee=null,te=new uo(0),ne=0,re=t.width,ie=t.height,R=1,ae=null,oe=null,se=new wa(0,0,re,ie),z=new wa(0,0,re,ie),ce=!1,le=new Rs,ue=new Bs,de=!1,fe=!1,pe=new ka,me=new q,he=new wa,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return N===null?R:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,xe,V,Se,H,U,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,He,!1),t.addEventListener(`webglcontextrestored`,Ue,!1),t.addEventListener(`webglcontextcreationerror`,We,!1),B===null){let t=`webgl2`;if(B=ye(t,e),B===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Be()}catch(e){throw t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),G(`WebGLRenderer: `+e.message),e}function Be(){be=new Ol(B),be.init(),Le=new Xd(B,be),xe=new cl(B,be,e,Le),V=new Jd(B,be),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),Se=new jl(B),H=new Od,U=new Yd(B,be,V,H,xe,Le,Se),Ce=new Dl(T),we=new el(B),Re=new ol(B,we),Te=new kl(B,we,Se,Re),Ee=new Nl(B,Te,we,Re,Se),Pe=new Ml(B,xe,U),je=new ll(H),De=new Dd(T,Ce,be,xe,Re,je),Oe=new rf(T,H),ke=new Md,Ae=new zd(be),Ne=new al(T,Ce,V,Ee,p,s),Me=new qd(T,Ee,xe),ze=new af(B,Se,xe,V),Fe=new sl(B,be,Se),Ie=new Al(B,be,Se),Se.programs=De.programs,T.capabilities=xe,T.extensions=be,T.properties=H,T.renderLists=ke,T.shadowMap=Me,T.state=V,T.info=Se}m!==1009&&(w=new Fl(m,t.width,t.height,o,r,i));let Ve=new ef(T,B);this.xr=Ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&(R=e,this.setSize(re,ie,!1))},this.getSize=function(e){return e.set(re,ie)},this.setSize=function(e,n,r=!0){Ve.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,ie=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*R,ie*R).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,ie=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(I.copy(se).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),V.scissor(L.copy(z).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){V.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ne.getClearColor(),r=Ne.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),Ne.dispose(),ke.dispose(),Ae.dispose(),U.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),Re.dispose(),ze.dispose(),De.dispose(),Ve.dispose(),Ve.removeEventListener(`sessionstart`,Ze),Ve.removeEventListener(`sessionend`,Qe),$e.stop()};function He(e){e.preventDefault(),Wi(`WebGLRenderer: Context Lost.`),E=!0}function Ue(){Wi(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=Me.enabled,n=Me.autoUpdate,r=Me.needsUpdate,i=Me.type;Be(),Se.autoReset=e,Me.enabled=t,Me.autoUpdate=n,Me.needsUpdate=r,Me.type=i}function We(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ge(e){let t=e.target;t.removeEventListener(`dispose`,Ge),Ke(t)}function Ke(e){qe(e),H.remove(e)}function qe(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){De.releaseProgram(e)}),e.isShaderMaterial&&De.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ut(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Te.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Re.setup(i,r,s,n,c);let h,g=Fe;if(c!==null&&(h=we.get(c),g=Ie,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Je(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ot(e,t,r),e.side=0,e.needsUpdate=!0,ot(e,t,r),e.side=2):ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ae.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,de=je.init(this.clippingPlanes,fe),de===!0&&je.setGlobalState(this.clippingPlanes,t),D!==null&&Me.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Je(o,n,t,e),r.add(o)}else Je(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ye=null;function Xe(e){Ye&&Ye(e)}function Ze(){$e.stop()}function Qe(){$e.start()}let $e=new $c;$e.setAnimationLoop(Xe),typeof self<`u`&&$e.setContext(self),this.setAnimationLoop=function(e){Ye=e,Ve.setAnimationLoop(e),e===null?$e.stop():$e.start()},Ve.addEventListener(`sessionstart`,Ze),Ve.addEventListener(`sessionend`,Qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ve.enabled===!0&&Ve.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(t),t=Ve.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ae.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(pe,Ri,t.reversedDepth),fe=this.localClippingEnabled,de=je.init(this.clippingPlanes,fe),b=ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ve.enabled===!0&&Ve.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&et(e,t,-1/0,T.sortObjects)}et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),_e=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,_e&&Ne.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),de===!0&&je.beginShadows();let i=x.state.shadowsArray;if(Me.render(i,e,t),de===!0&&je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nt(n,r,e,i[t]);_e&&Ne.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tt(b,e,n,n.viewport)}}else r.length>0&&nt(n,r,e,t),_e&&Ne.render(e),tt(b,e,t)}N!==null&&M===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Re.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),de===!0&&je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)et(i[e],t,n,r)}function tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&je.setGlobalState(T.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&rt(i,t,n),a.length>0&&rt(a,t,n),o.length>0&&rt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function nt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ea(1,1,{generateMipmaps:!0,type:e?Er:yr,minFilter:vr,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),ne=T.getClearAlpha(),ne<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&Ne.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&je.setGlobalState(T.clippingPlanes,r),rt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,it(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&it(o,t,n,s,l,c)}}function it(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function at(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ot(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=De.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=De.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ge),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lt(e,s),d}else s.uniforms=De.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=De.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=je.uniform),lt(e,s),r.needsLights=ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=at(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function st(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ut(e,t,n,r,i){t.isScene!==!0&&(t=ge),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==F)){let t=e===F&&r.id===P;je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==je.numPlanes||v.numIntersection!==je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===at(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?st(r,t,i,s,h):ot(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Pe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=cf()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&dt(j,k),a&&r.fog===!0&&Oe.refreshFogUniforms(j,a),Oe.refreshMaterialUniforms(j,r,R,ie,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Wu.upload(B,ct(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wu.upload(B,ct(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ze.update(n,w),ze.bind(n,w)}}return w}function dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,V.viewport(I),V.scissor(L),V.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(se).multiplyScalar(R).floor(),L.copy(z).multiplyScalar(R).floor(),ee=ce;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(L),V.setScissorTest(ee),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function pt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=pt(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Le.convert(c),Le.convert(l),a)}finally{let e=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Le.convert(l),Le.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qi(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Le.convert(t.format),_=Le.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Y._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y._getUnpackColorSpace()}},uf=new q;function df(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;uf.copy(t),uf[r]=0,uf.normalize();let l=.5*o/(o+s),u=1-uf.angleTo(e)/c;return Math.sign(uf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ff=class e extends Ks{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=df(m,c,`z`,`y`,i,n),f[a+1]=1-df(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-df(m,c,`z`,`y`,i,n),f[a+1]=1-df(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-df(m,c,`x`,`z`,i,e),f[a+1]=df(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-df(m,c,`x`,`z`,i,e),f[a+1]=1-df(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-df(m,c,`x`,`y`,i,e),f[a+1]=1-df(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=df(m,c,`x`,`y`,i,e),f[a+1]=1-df(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},pf=[[`ebd8b8`,`402e49`,342,55],[`51326e`,`ffdeb0`,351,68],[`df9279`,`401d32`,317,55],[`99ada4`,`202f35`,365,78],[`332237`,`f5ce8e`,342,67],[`d3b4e1`,`472551`,331,62],[`42635c`,`ffe4ac`,359,70],[`e9d8b9`,`393450`,313,54],[`8564ad`,`fff1d4`,345,76],[`e5ae60`,`321e33`,322,55],[`edd27b`,`3d2c45`,311,49],[`5c9aa0`,`fcf2da`,352,67],[`d97594`,`411838`,335,58],[`a6b5a1`,`2a3530`,319,59],[`50367c`,`f7d492`,359,76],[`f0c4ac`,`542543`,329,62],[`423361`,`f7e1b7`,358,77],[`ad5565`,`ffedc7`,318,57],[`e9d4b2`,`492c43`,355,75],[`5c7c75`,`fff0c9`,340,61],[`9274bc`,`fff2d9`,312,55],[`edbfa8`,`552842`,331,52],[`392559`,`ffe0ab`,362,72],[`af99cf`,`35184d`,323,61]],mf=e=>(e%24+24)%24,hf=e=>mf(e+12)-12,gf=(e,t,n)=>Math.min(n,Math.max(t,e));function _f(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`)),r}function vf(e,t,n){let r=e.createLinearGradient(0,0,t,0);for(let[e,t]of n)r.addColorStop(e,t);e.fillStyle=r,e.fillRect(0,0,t,e.canvas.height)}var yf=[`M-12-8q7-2 12 4 5-6 12-4V9Q5 7 0 12Q-6 7-12 9ZM0-4v16M-9-4l5 2m-5 2 5 2m8-4 5-2M4 2l5-2M0-14v5M-3-11h6`,`M-10-11l7 4h6l7-4-1 11-6 9-3 3-3-3-6-9ZM-9-9l6 9 1 5M9-9 3 0 2 5M-3 8h6M-8 0l4 2M8 0 4 2M0-13v4`,`M-7-5Q-8-14 0-11Q8-14 7-5C16-2 9 8 0 12C-9 8-16-2-7-5ZM0-10v22M0 5Q-10-4-7-5M0 5Q10-4 7-5M-10 9l-2 2m22-2 2 2`,`M-5 8Q-14 4-9-1Q-5-3-6-8Q-4-11-1-8Q0-4 6-4Q10-2 7 2Q2 2 2 7Q1 13-5 8ZM-6 6 9-10M7-11l4 4m-6-2 4 4M-7 3l4 4M10 12V-2`,`M-12-7l7 6L0-11 5-1 12-7 9 6H-9ZM-9 9H9M0-4l2 4-2 3-2-3ZM-7 0l1 3M7 0 6 3`,`M0 11V3Q-9 0-8-8Q0-12 8-8Q9 0 0 3ZM-6-7Q0-6 2 1M-2 0 5-7M-1 8Q-11 3-11-1Q-1 1-1 8ZM1 10Q11 5 11 1Q1 3 1 10Z`,`M0-12V12M0-4Q-5-8 0-12Q5-8 0-4ZM0 3Q-8-1-8-6Q0-4 0 3ZM0 3Q8-1 8-6Q0-4 0 3ZM0 10Q-9 7-9 2Q0 4 0 10ZM0 10Q9 7 9 2Q0 4 0 10Z`,`M-13 0Q0-16 13 0Q0 16-13 0ZM-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M-1 0h2M0-10v-3M0 10v3M-7-7l-2-3m16 3 2-3M-7 7l-2 3m16-3 2 3`,`M-12 2l6-5 6 6 6-6 6 5M-12 7l6-5 6 6 6-6 6 5M-6-5a6 6 0 0 1 12 0M-3-6a3 3 0 0 1 6 0`,`M-7 0a7 7 0 1 1 14 0a7 7 0 1 1-14 0M-7 1C-29 18 28-1 7-3M-11-9h6m-3-3v6M8 7v5m-2-2h5`,`M0-9Q-6-15-8-8Q-15-6-9 0Q-15 6-8 8Q-6 15 0 9Q6 15 8 8Q15 6 9 0Q15-6 8-8Q6-15 0-9ZM0-6 6 0 0 6-6 0ZM-7 0H7M0-7V7`,`M-10 7V-4a10 7 0 0 1 20 0V7M-6 10V-4a6 4 0 0 1 12 0V10M-2 12V-3a2 2 0 0 1 4 0V12`,`M-12-5 0-12 12-5ZM-12 11h24M-10 8h20M-9-2V6M-6-2V6M-2-2V6M2-2V6M6-2V6M9-2V6`,`M-12 0a12 4 0 1 0 24 0a12 4 0 1 0-24 0M-6-10a4 12-30 1 0 12 20a4 12-30 1 0-12-20M6-10a4 12 30 1 0-12 20a4 12 30 1 0 12-20M-1 0h2`,`M-10-7Q-5-14 0-4Q5-14 10-7Q12 0 0 0Q-12 0-10-7ZM0 1Q-7 2-7 12L0 6 7 12Q7 2 0 1ZM0 0V-3`,`M-11-4Q-11-11-4-8Q0-15 4-8Q11-11 11-4Q12 4 0 12Q-12 4-11-4ZM-5-2Q-4-6 0-2Q4-6 5-2Q6 1 0 6Q-6 1-5-2Z`,`M-9 3A9 9 0 1 1 9 3M-12 4h24M-6 4A6 6 0 1 1 6 4M-9 8H9M-4 11H4M-11-8l3 2M11-8 8-6M0-13v2`,`M-9 0a9 9 0 1 0 18 0A9 9 0 1 0-9 0M0-9A10 10 0 0 0 0 9M0-13v2M0 11v2M-13 0h2M11 0h2M-10-10l2 2m16 16 2 2M-10 10l2-2m16-16 2-2`,`M-10 10V-11H-4V-6H4V-11H10V10ZM-10 4H10M-7-8v4M7-8v4M-3 10Q-3 1 0 7Q3 1 3 10M-3 0A3 3 0 1 1 3 0A3 3 0 1 1-3 0`,`M0-12L-8 0H-5L-11 8H11L5 0H8ZM0 12V-5M-4 3 0 6 4 3M-4-2 0 1 4-2M-10-7h-3m1-2v4M10-7h3m-1-2v4`,`M-6-10H6C1-4 11-3 8 5L4 11H-4L-8 5C-11-3-1-4-6-10ZM-6-2H6M-7 6H7M-7 0l3 4 4-4 4 4 3-4M-4-7h8`,`M-10-9Q0-4 10-9Q12 7 0 11Q-12 7-10-9ZM-7-2Q-5-4-2-1L-7-2ZM7-2Q5-4 2-1L7-2ZM-4 3Q0 8 4 3Z`,`M-12 10l7-9Q-4-5 1-5Q6-12 9-5L12-3 9-2Q7 8-2 6ZM-5 2Q0 3 3-2M-2 6l3 4M2 6l3 4M-4 10H9M6-5h.5M-10-9h6m-3-3v6`,`M-11-11C-11 0 11 0 11 11M11-11C11 0-11 0-11 11M-8-10H8M-5-6H5M-5 6H5M-8 10H8M-11 0h4M7 0h4`].map(e=>new Path2D(e)),bf=[`panel`,`classic`,`floral`,`label`,`classic`,`floral`,`label`,`modern`,`modern`,`panel`,`double`,`label`,`double`,`classic`,`floral`,`floral`,`panel`,`modern`,`double`,`classic`,`floral`,`label`,`panel`,`modern`],xf={10:[`Жёлтые обои.`,`Женландия`],12:[`Плохие девчонки`,`Древней Греции`],18:[`Собор Парижской`,`Богоматери`]};function Sf(e,t,n,r,i){return _f(t*3,n*3,a=>{let o=bf[e.id],s=t/2,c=parseInt(i.slice(1,3),16)>186,l=c?`#fbd99c`:`#754634`,u=o===`panel`||o===`double`;a.scale(3,3),a.fillStyle=r,a.fillRect(0,0,t,n),a.lineJoin=a.lineCap=`round`,a.textAlign=`center`,a.textBaseline=`middle`;function d(e){let n=a.createLinearGradient(0,e-4,0,e+5);for(let[e,t]of[[0,`#210a2400`],[.28,`#25122755`],[.4,`#fff7cb66`],[.52,`#fff1ca25`],[.8,`#34192866`],[1,`#280e2400`]])n.addColorStop(e,t);a.fillStyle=n,a.fillRect(0,e-4,t,9),a.fillStyle=l,a.fillRect(0,e-.45,t,.9)}function f(e,t){a.save(),a.translate(s,e),a.scale(1,t),a.strokeStyle=l,a.fillStyle=l;for(let e=0;e<2;e++){a.beginPath(),a.moveTo(-s+5,0),a.bezierCurveTo(-s+6,8,-8,5,0,11),a.stroke();for(let e=0;e<3;e++)a.beginPath(),a.ellipse(-7-e*5,6-e*1.2,1.3,3.4,-.88,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(-8-e*5,10.5-e*.8,1.4,3.2,.73,0,Math.PI*2),a.fill();a.scale(-1,1)}a.beginPath(),a.moveTo(0,7),a.lineTo(-2.5,12),a.lineTo(0,17),a.lineTo(2.5,12),a.fill(),a.restore()}function p(t,n,r=l){a.save(),a.translate(s,t),a.scale(n/14,n/14),a.lineWidth=1.4,a.strokeStyle=r,a.stroke(yf[e.id]),a.restore()}function m(e,t,n,r,i=`serif`,o=0){a.font={sans:`720 ${n}px "Manrope Variable"`,serif:`600 ${n}px "Cormorant Garamond"`,italic:`italic 600 ${n}px "Cormorant Garamond"`,display:`500 ${n}px "Playfair Display"`}[i],a.letterSpacing=o+`px`,a.fillText(e,0,t,r)}let h=t*.115;if(a.strokeStyle=l,a.lineWidth=.9,u){a.strokeRect(h,9,t-2*h,n-18);for(let e of[9,n-9])for(let n of[h,t-h])a.save(),a.translate(n,e),a.scale(n>s?-1:1,e>15?-1:1),a.beginPath(),a.arc(0,0,7,0,Math.PI/2),a.stroke(),a.restore();o===`panel`&&(a.lineWidth=.55,a.strokeRect(h+3,12,t-2*h-6,n-24))}o===`floral`&&(f(9,1),f(n-9,-1)),(o===`classic`||u||o===`floral`)&&(d(u?6:9),d(n-(u?6:9))),o===`classic`&&(d(55),d(n-55),a.strokeStyle=l,a.lineWidth=.7,a.strokeRect(h,60,t-2*h,n-120)),o===`modern`&&(a.fillStyle=i,a.fillRect(0,0,t,5),a.fillRect(0,n-5,t,5),a.fillRect(h,n-52,t-2*h,1.8)),o===`label`&&(a.fillStyle=i,a.fillRect(0,0,t,64),a.fillRect(0,n-57,t,57),a.fillStyle=r,a.fillRect(0,58,t,1),a.fillRect(0,n-52,t,1),d(6),d(n-6));let g=o===`label`?r:l,_=o===`floral`?48:o===`classic`?32:o===`modern`?29:36;a.shadowColor=c?`#150713cc`:`#fff2c880`,a.shadowOffsetY=1.4,a.shadowBlur=.8,p(_,Math.min(18,s*.59),g),a.save(),a.translate(s,n/2),a.rotate(Math.PI/2),a.fillStyle=i;let v=e.title,y=e.author.split(` `).at(-1);if(o===`double`){let r=xf[e.id];m(r[0],-t*.172,Math.min(27,t*.392),n-109,`serif`),m(r[1],t*.172,Math.min(27,t*.392),n-109,`serif`)}else if(o===`modern`)m(v.toUpperCase(),0,Math.min(t*.44,25),n-113,`sans`,.75);else{let r=n-(o===`classic`?135:o===`panel`?116:145);m(e.author.toUpperCase(),-t*.19,Math.min(t*.22,12.4),r,`sans`,1.25);let i=o===`floral`?`italic`:o===`classic`||o===`panel`?`serif`:`display`;m(v,t*.13,Math.min(t*.48,i===`display`?25:31),r,i)}if(a.restore(),a.fillStyle=a.strokeStyle=g,o===`modern`||o===`double`)a.save(),a.translate(s,n-31),m(y.toUpperCase(),0,11,t-14,`sans`,.4),a.restore();else{let e=n-(o===`floral`?44:o===`label`?29:34);a.save(),a.translate(s,e),a.lineWidth=1.05,a.beginPath(),a.ellipse(0,0,10.2,12.1,0,0,Math.PI*2),a.stroke(),m(`S`,.2,21,15,`italic`),a.restore()}a.shadowColor=`transparent`;let b=a.createLinearGradient(0,0,t,n);for(let[e,t]of[[0,`#ffffff52`],[.035,`#ffecca08`],[.29,`#fff7db0d`],[.7,`#1d102000`],[.952,`#18091b15`],[1,`#18061967`]])b.addColorStop(e,t);a.fillStyle=b,a.fillRect(0,0,t,n),vf(a,t,[[0,`#19081ec9`],[.03,`#2011253d`],[.06,`#fff5ce70`],[.095,`#fffcea3b`],[.27,`#fff6e215`],[.53,`#210c2102`],[.77,`#210b251e`],[.93,`#14072268`],[.97,`#ffdcd33b`],[1,`#120d25d8`]]);let x=a.getImageData(0,0,t*3,n*3),S=44+e.id;for(let e=0;e<x.data.length;e+=4){S=Math.imul(1664525,S)+0x3c6ef35f>>>0;let n=e/4,r=n/(t*3)|0,i=((S>>>24)/255-.5)*21+(n%5==0?5:0)+(r%4==0?-5:0);for(let t=0;t<3;t++)x.data[e+t]+=i}a.putImageData(x,0,0)})}function Cf(e,t){let{naturalWidth:n,naturalHeight:r}=e;return _f(n,r,i=>{i.fillStyle=t,i.fillRect(0,0,n,r),e.complete&&e.naturalWidth&&i.drawImage(e,0,0,n,r),vf(i,n,[[0,`#160b1b88`],[.009,`#fffaeb55`],[.024,`#452e4319`],[.036,`#180e244d`],[.044,`#1a0e263b`],[.051,`#fffbe96b`],[.067,`#faf4e609`],[.87,`#ffffff00`],[.985,`#37213507`],[.995,`#290f233f`],[1,`#170e3588`]]);let a=i.createLinearGradient(0,0,0,r);for(let[e,t]of[[0,`#452c385c`],[.003,`#fff5d689`],[.012,`#ffffff13`],[.86,`#20132e00`],[.995,`#25102c16`],[1,`#18071994`]])a.addColorStop(e,t);i.fillStyle=a,i.fillRect(0,0,n,r)})}function wf(e){let t=new Hs(e);return t.colorSpace=Mi,t.anisotropy=4,t}var Tf=_f(128,256,e=>{e.fillStyle=`#fff1d6`,e.fillRect(0,0,128,256);for(let t=0;t<256;t++)e.fillStyle=`rgba(90,48,26,`+(.09+.07*Math.sin(t*19)+.08*Math.sin(t*7))+`)`,e.fillRect(0,t,128,1);vf(e,128,[[0,`#331a2588`],[.04,`#331a2500`],[.7,`#331a2504`],[1,`#331a2548`]])}),Ef=_f(256,64,e=>{e.scale(4,1);let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#200d22e8`),t.addColorStop(.52,`#2a1126a0`),t.addColorStop(.82,`#41163331`),t.addColorStop(1,`#431d3a00`),e.fillStyle=t,e.fillRect(0,0,64,64)}),Df=_f(256,512,e=>{e.shadowColor=`#2d112e`,e.shadowBlur=23,e.shadowOffsetX=288,e.fillRect(-250,30,180,448)});function Of(e,t){let n=new qs(e,t,18,1),r=n.attributes.position;for(let t=0;t<r.count;t++){let n=r.getX(t),i=n*2/e;r.setXYZ(t,4.4*i*i,r.getY(t),n)}return n.computeVertexNormals(),n}function kf(e,t){return new nc({uniforms:{art:{value:e},turn:{value:0},isSpine:{value:t}},vertexShader:`
      varying vec2 st;
      varying vec3 n;
      void main(){
        st=uv;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D art;
      uniform float turn;
      uniform bool isSpine;
      varying vec2 st;
      varying vec3 n;
      void main(){
        vec3 ink=texture2D(art,st,-.20).rgb;
        vec3 normal=normalize(n);
        float facing=max(0.,normal.z);
        float gain=.66+.34*facing;
        float shine;
        if(isSpine) {
          float rim=normal.x+.155;
          shine=.029*exp(-57.*rim*rim)*(.55+st.y*.45);
        }else{
          float band=st.x+.31*st.y-2.24*turn+.72;
          shine=sin(3.141593*turn)*(.045*exp(-32.*band*band)+.014*exp(-1450.*band*band));
        }
        gl_FragColor=vec4(ink*gain+vec3(1.,.94,.79)*shine,1.);
        #include <colorspace_fragment>
      }`})}function Af(e,t,n){let r=new lf({canvas:e,context:t,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(devicePixelRatio,2));let i=new po,a=new Pc(-1,1,1,-1,.1,4e3);a.position.z=1600;let o=wf(Ef),s=wf(Df),c=new ys({map:wf(Tf)}),l=new qs(1,1),u=e=>new js(l,new ys({map:e,transparent:!0,depthWrite:!1}));for(let e of n){let{w:t,h:n,t:r,bg:a}=e,l=new ys({color:a}),d=new ro,f=(e,t,n,r,i)=>{let a=new js(e,t);return a.position.set(n,r,i),d.add(a),a},p=f(new Ks(t-12,n-7,r-6),c,1,0,0),m=new ff(t-3.8,n,3.9,2,1.6),h=f(m,l,1.9,0,-r/2+1.95),g=kf(e.faceMap,!1),_=f(m,[l,l,l,l,g,l],1.9,0,r/2-1.95),v=kf(e.spineMap,!0);f(Of(r,n),v,-t/2,0,0);let y=u(o),b=u(s);i.add(y,d,b),e.update=()=>{e.faceMap.image=e.face,e.faceMap.needsUpdate=!0},Object.assign(e,{body:d,shadow:y,wall:b,front:_,rear:h,block:p,boardWidth:t,faceMaterial:g,spineMaterial:v})}return{resize(e,t){a.left=-e/2,a.right=e/2,a.bottom=0,a.top=t,a.updateProjectionMatrix(),r.setSize(e,t,!1)},render(){for(let e of n){let{x:t,y:n,scale:r,angle:i,h:a,p:o,width:s,body:c,shadow:l,wall:u,visible:d}=e;c.visible=l.visible=u.visible=d,d&&(e.front.visible=e.rear.visible=e.block.visible=o>.001,e.faceMaterial.uniforms.turn.value=e.spineMaterial.uniforms.turn.value=o,c.position.set(t,n+a*r*.5,o*320),c.rotation.set(o*.056,i,0,`XYZ`),c.scale.set(r*e.w/e.boardWidth,r,r),l.position.set(t+2+o*6,25,-400),l.scale.set(s*1.58,15+o*29,1),l.material.opacity=1-.32*o,u.position.set(t+6+o*3,n+a*r*.5-3,-600),u.scale.set(s*1.41+11,a*r*1.14,1),u.material.opacity=.36+.07*o)}r.render(i,a)}}}function jf(e,t){let n=e.getContext(`2d`),r=Math.min(devicePixelRatio,2);return{resize(t,i){e.width=t*r,e.height=i*r,n.setTransform(r,0,0,r,e.width/2,0),n.imageSmoothingQuality=`high`},render(){let i=e.height/r;n.clearRect(-e.width,0,2*e.width,i);let a=t.filter(e=>e.visible).sort((e,t)=>e.p-t.p);for(let{width:e,x:t,y:r,h:o,scale:s,p:c}of a){let a=e*1.41+11,l=o*s*1.14;n.globalAlpha=.36+.07*c,n.drawImage(Df,t+6+c*3-a/2,i-r-o*s*.5+3-l/2,a,l);let u=15+c*29;n.globalAlpha=1-.32*c,n.drawImage(Ef,t+2+c*6-e*.79,i-25-u/2,e*1.58,u)}n.globalAlpha=1;for(let e of a){let t=e.x-e.width/2,r=e.t*e.scale*Math.sin(e.angle),a=e.h*e.scale,o=i-a-e.y,s=e.width-r;if(n.drawImage(e.binding,t,o,r,a),s<=.2)continue;n.fillStyle=`rgba(35,12,24,`+e.p*.19+`)`,n.fillRect(t,o,r,a),n.save(),n.translate(t+r,o),n.scale(s,a),n.drawImage(e.face,0,0,1,1);let c=2.24*e.p-1.03,l=n.createLinearGradient(c-.25,0,c+.25,-.155);l.addColorStop(0,`#fff9da00`),l.addColorStop(.5,`#fff9da39`),l.addColorStop(1,`#fff9da00`),n.globalAlpha=Math.sin(e.p*Math.PI),n.fillStyle=l,n.fillRect(0,0,1,1),n.restore()}}}}async function Mf(e,{change:t,open:n,saved:r}){let i=document.createElement(`canvas`),a=g.map(e=>{let t=new Image;return t.src=e.mini,t}),o=new Map;await Promise.all(a.map(e=>e.decode())),await Promise.allSettled([document.fonts.load(`italic 600 26px "Cormorant Garamond"`,`Книга S`),document.fonts.load(`600 26px "Cormorant Garamond"`,`Книга`),document.fonts.load(`500 20px "Playfair Display"`,`Книга`),document.fonts.load(`600 12px "Manrope Variable"`,`Книга`)]);let s=g.map((e,t)=>{let[n,r,i,o]=pf[t],s=`#`+n,c=a[t];return{id:t,h:i,t:o,bg:s,p:+(t===0),get w(){return 3.8+i*(c.naturalHeight?c.naturalWidth/c.naturalHeight:.64)},binding:Sf(e,o,i,s,`#`+r),face:Cf(c,s)}});e.append(i),matchMedia(`(prefers-reduced-motion: reduce)`).matches||i.animate([{opacity:0},{opacity:1}],{duration:350,easing:`ease-out`});let c=new Map;function l(t){for(let[e,t]of c)r.has(e.id)&&e.visible||(t.remove(),c.delete(e));if(r.size)for(let n of t){if(!n.visible||!r.has(n.id))continue;let t=c.get(n);t||(t=document.createElement(`span`),t.className=`shelf-tab`,t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`<i class="silk"></i>`,e.append(t),c.set(n,t));let i=b/2+n.x+n.width*.34*n.p,a=x-n.y-n.h*n.scale-2,o=Math.min(1.15,Math.max(.5,n.scale));t.style.transform=`translate3d(${i}px,${a}px,0) scale(${o})`}}let u=i.getContext(`webgl2`,{antialias:!0,alpha:!0});if(u)for(let e of s)e.faceMap=wf(e.face),e.spineMap=wf(e.binding);let d=s.map(e=>({...e,p:0})),f=[...s,...d],p=u?Af(i,u,f):jf(i,f),m=matchMedia(`(prefers-reduced-motion: reduce)`),h=null,_=null,v=!1,y={value:0,speed:0},b,x,S,C=0,w=0,T=0,E,D,O=0,k=0,A,j=0,M=!1,N={value:0,speed:0},P={value:0,speed:0,target:0};for(let e of f)e.motion={value:e.p,speed:0};let F=()=>{if(!e.clientWidth||b===e.clientWidth&&x===e.clientHeight)return;let t=!b;b=e.clientWidth,x=e.clientHeight,S=Math.min((x-52)/411,b<650?b/388:1.3),P.target=0,A=void 0,p.resize(b,x),L(performance.now(),t)},I=()=>{w||=requestAnimationFrame(e=>{w=0,L(e)})};function L(e,t=!1){if(!b)return;let n=T?gf(e-T,1,55)/1e3:.016;T=e;let r=!1;t&&h===null&&(h=m.matches?0:e),(m.matches||E||_)&&(h=0);let i=h?e-h:1e3;i<900?r=!0:h=0;function a(e,i,a=E?.moved?32:12.8){let o=e.value-i;if(t||m.matches||Math.abs(o)<25e-5&&Math.abs(e.speed)<.005)return e.speed=0,e.value=i;r=!0;let s=Math.exp(-a*n),c=(e.speed+a*o)*n;return e.speed=(e.speed-a*c)*s,e.value=i+(o+c)*s}(t||m.matches||E?.moved)&&(_=null);let o=_,c=o?Math.max(0,e-o.start):0,u=(e,t)=>{let n=gf((c-e)/t,0,1);return n*n*n*(10+n*(6*n-15))};o&&(r=!0,c>=o.arrive+700&&(_=null));function g(e,t,r,i){let a=t+(r-t)*i;return e.speed=(a-e.value)/n,e.value=a}function x(){let e=o.arrive+205,t=u(o.delay,e),r=Math.min(1,c/295),i=o.velocity*.295*r*(1-r)**3,a=o.from+(o.to-o.from)*t+i;return N.speed=gf((a-N.value)/n,-32,32),N.value=a}let w=v?1-Math.abs(j):0,D=gf(o?g(y,o.both,1,u(0,600)):a(y,w),0,1),O=C+w*.5+j,k=o?x():a(N,N.value+hf(O-N.value)),A=S+(Math.min(S,b/622)-S)*D,M=o?g(P,o.offset,0,u(0,o.arrive+190)):a(P,P.target);for(let e of f){let t=e===s[e.id]?e.id===C?1-Math.abs(j):e.id===mf(C+1)?w+Math.max(0,j):e.id===mf(C-1)?Math.max(0,-j):0:0,n=0;if(o){let r=o.to<o.from?C+1:C;n=t?u(o.arrive+(r===e.id?0:88),610):u(e.id%2*34,455)}let r=gf(o?g(e.motion,e===s[e.id]?o.starts[e.id]:0,t,n):a(e.motion,t),0,1),c=gf((i-65)/675,0,1),l=e.p=h?r*(.18+.82*c*c*(3-2*c)):r,d=l*l*(3-2*l);e.angle=Math.PI/2-(.58*l+.42*d)*(1.34+D*.065),e.scale=A*(1+l*(402/e.h-1)),e.y=26+13*l+A*(8+7*D)*Math.sin(Math.PI*l),e.width=e.scale*(e.t*Math.sin(e.angle)+e.w*Math.cos(e.angle)),e.slot=e.width+A*(2.7+12*l)}let F=Math.floor(k),L=k-F,ee=s[mf(F)];ee.x=M-L*(ee.slot+s[mf(F+1)].slot)/2;for(let e of[-1,1]){let t=ee;for(let n=1;n<=(e===1?12:11);n++){let r=s[mf(F+e*n)];r.x=t.x+e*(t.slot+r.slot)/2,t=r}}for(let e of[-1,1]){let t=e===1?12:11,n=s[mf(F+e*t)];for(let r=t+1;r<=t+12;r++){let t=d[mf(F+e*r)];t.x=n.x+e*(n.slot+t.slot)/2,n=t}}for(let e of f){if(e.visible=Math.abs(e.x)<b/2+e.width/2+10,e.visible&&o&&!e.p){let t=e.x/b*70*Math.sign(o.to-o.from),n=gf((c-o.arrive-60-t)/490,0,1);e.y+=Math.sin(n*Math.PI)**2*3.2*A*Math.exp(-Math.abs(e.x)/Math.max(1,b*.34))}if(e.visible&&h){let t=gf((i-190*Math.min(1,Math.abs(e.x)/(b*.5)))/650,0,1);e.y+=Math.min(15,10*A)*(1-e.p)*(1-t)**2*Math.cos(5*t)}}l(f),p.render(),r?I():T=0}function ee(e,t=!1){if(re(e,t),!(t&&v&&C===e)){if(h&&(e!==C||t))for(let e of s)e.motion.value=e.p,e.motion.speed=0;if((e!==C||t)&&(h=0),_=null,t&&!m.matches&&b){let t=N.value,n=hf(e+.5-t);_={from:t,to:t+n,start:performance.now(),both:y.value,offset:P.value,starts:s.map(e=>e.p),velocity:gf(N.speed,-16,16),delay:Math.abs(N.speed)>1?0:36,arrive:125+Math.min(Math.abs(n)*48,510)}}v=t,clearTimeout(D),P.target=0,C=e,j=0,A=void 0,I()}}function te(e,n=!1){let r=P.target;ee(mf(C+e)),n||(P.target=r),t(C,!1)}F(),new ResizeObserver(F).observe(e);let ne;function re(e,t=!1){clearTimeout(ne),ie(e,!0),t&&ie(mf(e+1),!0);let n=navigator.connection;n?.saveData||/2g/.test(n?.effectiveType)||(ne=setTimeout(()=>{ie(mf(e+(t?2:1)),!1),ie(mf(e-1),!1)},450))}async function ie(e,t){let n=o.get(e);if(n){t&&!n.complete&&(n.fetchPriority=`high`);return}let r=new Image,i=s[e];o.set(e,r),r.fetchPriority=t?`high`:`low`,r.src=g[e].cover;try{await r.decode(),d[e].face=i.face=Cf(r,i.bg),i.faceMap?.dispose(),i.update?.(),(i.p||d[e].p)&&I()}catch{o.delete(e)}}function R(e){let t=i.getBoundingClientRect(),n=e.clientX-t.left-b/2,r=t.bottom-e.clientY;return f.find(e=>e.visible&&Math.abs(e.x-n)<=e.width/2+2&&r>=e.y-3&&r<=e.y+e.h*e.scale)}let ae=-1/0,oe=-1/0,se=0,z=0;e.addEventListener(`wheel`,t=>{if(t.ctrlKey||e.clientHeight<170||(t.preventDefault(),clearTimeout(D),E))return;let n=performance.now(),r=(Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.deltaY)*(t.deltaMode===1?16:t.deltaMode===2?x:1);if(!r)return;let i=Math.sign(r);(n-ae>155||i!==se)&&(k=0,oe=-1/0,z=0),se=i,ae=n,z=Math.max(Math.abs(r),z*.97),k+=r,O=n+550;let a=n-oe>290&&Math.abs(r)>=z*.72&&Math.abs(k)>=110;(oe===-1/0&&Math.abs(k)>=28||a)&&(te(i),oe=n,k=0)},{passive:!1}),e.onpointerdown=t=>{t.button===0&&t.isPrimary&&!E&&(clearTimeout(D),e.setPointerCapture(t.pointerId),E={pointer:t.pointerId,x:t.clientX,y:t.clientY,id:R(t)?.id,moved:!1})},e.onpointermove=n=>{if(E){if(n.pointerId!==E.pointer)return;let e=n.clientX-E.x;(Math.abs(e)>7||Math.abs(n.clientY-E.y)>9)&&(E.moved=!0),E.moved&&(i.style.cursor=`grabbing`,j=-.91*Math.tanh(e/Math.max(122,S*195)),I());return}if(n.pointerType!==`mouse`||n.buttons)return;let r=R(n),a=r?.id;i.style.cursor=a===void 0?`grab`:`pointer`,clearTimeout(D),v||document.querySelector(`dialog[open]`)||(M?a===C&&r.p>.72&&Math.abs(n.clientX-A)>20&&(M=!1,A=n.clientX):performance.now()<O||A!==void 0&&Math.abs(n.clientX-A)<15||a!==void 0&&a!==C&&(D=setTimeout(()=>{if(document.querySelector(`dialog[open]`)||!e.offsetWidth)return;let i=S*143;A=n.clientX,N.value=a,N.speed=P.speed=0,P.value=r.x,P.target=gf(r.x,-b/2+i,b/2-i),re(a),C=a,t(a,!1),I()},185)))},e.onpointerleave=()=>{clearTimeout(D),A=void 0,M=!1},e.onpointercancel=e.onlostpointercapture=e=>{E?.pointer===e.pointerId&&(E=null,j=0,i.style.cursor=`grab`,I())},e.onpointerup=e=>{if(E?.pointer!==e.pointerId)return;let{x:r,y:a,id:o,moved:s}=E;E=null,j=0,I();let c=r-e.clientX,l=a-e.clientY;i.style.cursor=`grab`,s||Math.hypot(c,l)>8?(Math.abs(c)>=24&&Math.abs(c)>Math.abs(l)&&te(Math.sign(c),!0),M=e.pointerType===`mouse`):o!==void 0&&(e.pointerType===`touch`&&o!==C&&!(v&&o===C+1)?t(o):n(o)),A=e.clientX,O=performance.now()+600};function ce(t){let n=s[t];if(!n.visible||!e.clientWidth)return;let r=i.getBoundingClientRect(),a=n.h*n.scale,o=n.scale*n.t*Math.sin(n.angle);return{left:r.left+b/2+n.x-n.width/2+o/2,top:r.bottom-n.y-a,width:n.width-o/2,height:a}}return i.addEventListener(`webglcontextrestored`,()=>I()),{select:ee,bounds:ce,refresh:I}}var Nf=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),Pf=(e,t,n,r,i)=>`<g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">${i}</g>`,Ff=(e,t,n=``)=>`<path fill="${e}" d="${t}" ${n}/>`,If=(e,t,n=1)=>Ff(`none`,t,`stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`),Lf=(e,t,n,r)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}"/>`,Rf=Ff(`#c68136`,`M0-14Q2 0 10 0Q0 1 0 14Q-1 0-10 0Q-2-1 0-14`),zf=Pf(38,37,5,.75,Rf)+Pf(63,18,0,.36,Rf)+Pf(221,76,0,.9,Rf)+Pf(187,95,2,.44,Rf)+Lf(195,22,2.4,`#c98940`)+Lf(9,64,2.2,`#ca893c`)+Lf(157,98,2,`#b37336`),Bf=If(`#7a534f`,`M12 87C90 103 96 30 206 48 M71 78Q103 73 114 29 M79 74Q118 83 143 63 M100 60Q92 38 72 39 M143 47Q170 35 168 17 M130 49Q163 80 200 71`,2),Vf=(e,t,n=`#fff8d3`)=>Ff(e,`M0 0Q0-11 15-15Q31-19 39-12Q33 6 0 0`)+Ff(t,`M0 0Q10-12 39-12Q26 4 0 0`)+If(n,`M0 0Q15-9 30-11 M12-6L14-11M18-8L24-5`,.9);function Hf(e,t,n=5){return Nf(n,t=>Pf(0,0,t*360/n,1,Ff(e[t%2],`M0 0C-26-17-6-31 0-24C12-31 17-13 0 0Z`)+If(`#fff6d7`,`M-2-4L-6-16M0-2L3-15`,1)))+Lf(0,0,6,t)+Nf(8,e=>Pf(0,0,e*45,1,Lf(0,4,1,`#fff1c9`)))}var Uf=(e,t)=>[[1,1,7],[-8,-10,6],[6,-14,6.5]].map(([n,r,i])=>Lf(n,r,i,e)+Lf(n-1,r-1,i*.74,t)+Lf(n-2,r-3,1.5,`#ffe5bc`)+Lf(n+3,r+1,1,`#602339`)).join(``),Wf=If(`#385768`,`M0 0Q31-7 50-1`,2)+Nf(11,e=>Pf(e*4,-Math.min(e,11-e)*.65,(e-4)*1.4,1-.003*e*e,If(e%2?`#527888`:`#375770`,`M0 0l11-12M1 0l11 10`,2.1)+If(`#7896a1`,`M1 0l15-8M2 0l14 6`,1.3))),Gf=Ff(`#d9872f`,`M-16 18C-26-5-11-25 3-23Q30-20 15 14Q8 24-1 25Q-6 32-10 24Z`)+Ff(`#f7bb42`,`M-16 19C-25-4-10-24 3-23Q27-14 11 14Q-1 27-16 19Z`)+Ff(`#ffe182`,`M-13 3Q-11-17 6-17Q-6-9-5 8Q-12 15-13 3`)+Nf(8,e=>Lf(2+e*3%9,-3+e*5%18,1.2,`#e19737`))+If(`#37715a`,`M-1-22Q-6-29 1-34M-4-21L-1-23L4-21`,2),Kf=Ff(`#c05938`,`M0 8L-18 10L-16 4L-30-7L-23-8L-26-19L-13-13L-13-26L-6-19L0-38L7-19L16-27L13-12L27-19L24-8L31-8L15 5L19 12L1 8Z`)+Ff(`#e89035`,`M0 8L-18 10L-16 4L-30-7L-23-8L-26-19L-13-13L-13-26L-6-19L0-38Z`)+If(`#ffe3a3`,`M0 13L0-29M0 5L-20-12M0 4L19-11M0-3L9-17M-9-15L0-3M-7-2L-15-2M5 0L13-2`,1.25),qf=[[11,87,-138,.76],[26,88,171,.72],[44,87,-117,.83],[56,83,167,.68],[69,79,-103,.83],[80,73,74,.69],[85,70,30,.77],[96,48,-74,.58],[107,49,-35,.65],[122,51,8,.89],[140,48,53,.62],[153,41,-57,.72],[166,44,32,.88],[181,45,-19,.88],[198,47,31,.78],[178,73,35,.68],[154,66,113,.64]];function Jf(e){let t=Vf(...[[`#2e5663`,`#688998`],[`#447567`,`#76a37e`],[`#245953`,`#469174`],[`#93534b`,`#cf7850`]][e]),n=Bf+qf.map(([n,r,i,a],o)=>Pf(n,r,i,a,e===0&&o%3?Wf:t)).join(``);if(e===0){n+=Pf(105,55,-71,.84,Wf)+Pf(168,48,-44,.68,Wf)+Pf(59,86,10,.82,Wf),n+=Pf(66,79,19,.88,Uf(`#9a2f48`,`#d85d60`))+Pf(126,60,0,1.08,Uf(`#853149`,`#cb4d51`))+Pf(177,45,53,.8,Uf(`#99394c`,`#e56752`));let e=Nf(6,e=>Pf(0,0,e*60,1,If(`#7f8bb3`,`M0 0V-17M-4-12L0-8L4-12`,1.8)));n+=Pf(75,28,8,.7,e)+Pf(206,83,12,.62,e)}else if(e===1){let e=Hf([`#cc5686`,`#e784a2`],`#923461`);n+=Pf(72,74,19,.6,e)+Pf(103,43,-19,.48,e)+Pf(133,63,-5,.83,e)+Pf(165,27,26,.66,e)+Pf(197,52,-12,.43,e)}else if(e===2){let e=Hf([`#fff7d3`,`#fffef2`],`#cf692f`);n+=Pf(80,75,41,.9,Gf)+Pf(158,63,19,1.02,Gf)+Pf(114,43,13,.56,e)+Pf(192,43,7,.5,e),n+=Pf(69,50,0,.42,e)+Pf(128,83,0,.42,e)}else n+=Pf(57,87,-63,.61,Kf)+Pf(107,59,-24,1.04,Kf)+Pf(172,53,33,.89,Kf)+Pf(142,69,148,.64,Kf)+Pf(66,75,24,.77,Uf(`#813340`,`#ad4554`))+Pf(200,57,70,.64,Uf(`#803b4a`,`#a64458`));return`<g id="season-sprig-${e}">${n}${zf}</g>`}var Yf=[`winter`,`spring`,`summer`,`autumn`];function Xf(){let e=document.querySelector(`.intro`);e.insertAdjacentHTML(`afterbegin`,`<svg class="plates" aria-hidden="true" width="0" height="0"><defs>${Nf(4,Jf)}</defs></svg>`);for(let t of[`left`,`right`]){let n=e.querySelector(`.spray.`+t);n.innerHTML=Nf(4,e=>`<g class="motif ${Yf[e]}"><use href="#season-sprig-${e}"/></g>`)}let t=document.querySelector(`main`);t.insertAdjacentHTML(`afterbegin`,`<div aria-hidden="true" class="wash">${Yf.map(e=>`<div class="${e}"></div>`).join(``)}</div>`),document.querySelector(`.stage`).insertAdjacentHTML(`afterbegin`,`<div class="falling" aria-hidden="true">
    ${Nf(26,e=>`<i style="--x:${(e*47+1)%101}%;--size:${e*3%7+4}px;--period:${5+e%5*.63}s;--delay:-${(e*3.41).toFixed(2)}s"></i>`)}
    </div>`);let n=-1;return e=>{if(n===e)return;n=e;let r=Math.floor((e+1)%12/3);document.body.dataset.season=Yf[r],t.style.setProperty(`--sun-shift`,((e+1)%3-1)*2.25+`vw`),t.style.setProperty(`--moon-offset`,[-1,-.72,-.53,-.71,1,.68,.45,.63,1,.81,-.54,-.7][e]*100+`%`)}}var Zf={version:1,books:{6:{file:`6.json`,title:`Жерминаль`,author:`Эмиль Золя`,characters:1096240,sha256:`e9e8d6bc6e39acd4ae7e96ffcbf94c67b0880ceadf7ac7b29af7a3a247a5969f`},10:{file:`10.json`,title:`Жёлтые обои. Женландия`,author:`Шарлотта Перкинс Гилман`,characters:365733,sha256:`d751430f5646064146053fbf6f0e9281dd82715165380132ab29e386a3a9fb15`},18:{file:`18.json`,title:`Собор Парижской Богоматери`,author:`Виктор Гюго`,characters:961479,sha256:`44ce33e797962b2f5ed3d98e1b80f2c8830ba3149017eaa8303a52e4a990086e`}}},Qf=new Map;function $f(e){return Object.hasOwn(Zf.books,String(e))}async function ep(e){if(!$f(e))return null;if(Qf.has(e))return Qf.get(e);let t=(async()=>{let t=Zf.books[String(e)],n;if(!n){let e=await fetch(`./texts/`+encodeURIComponent(t.file));if(!e.ok)throw Error(`Не удалось загрузить полный текст. Попробуйте ещё раз.`);n=await e.json()}if(!n||typeof n.content!=`string`||!n.content.trim()||typeof n.id!=`string`||!n.id.startsWith(`text-`))throw Error(`Не удалось прочитать текст книги. Повторите загрузку.`);if(t.characters!==n.content.length||n.characters!==t.characters)throw Error(`Текст загрузился не полностью. Попробуйте ещё раз.`);if(n.id!==`text-`+t.sha256||n.source?.sha256!==t.sha256||n.title!==t.title||n.author!==t.author)throw Error(`Издание не совпадает с выбранной книгой. Обновите страницу и повторите загрузку.`);if(!Array.isArray(n.chapters)||!n.chapters.length||n.chapters.some((e,n,r)=>!e||typeof e.title!=`string`||!Number.isInteger(e.offset)||e.offset<0||e.offset>=t.characters||(n===0?e.offset!==0:e.offset<=r[n-1].offset)))throw Error(`Не удалось загрузить оглавление книги. Попробуйте ещё раз.`);return{...n,bundled:!0,name:`Полный текст`}})();Qf.set(e,t);try{return await t}catch(t){throw Qf.delete(e),t}}var tp=new Map,np=e=>`shelfcare.bookroom.2027.`+e,rp=e=>`<i data-lucide="${e}"></i>`,ip=`shelfcare.reader.appearance.2027`,ap={book:`Georgia,'Times New Roman',serif`,classic:`'Times New Roman',serif`,sans:`'Manrope Variable',system-ui,sans-serif`};function op(e){let t={theme:`sepia`,font:`book`,leading:1.65,size:e};try{let e=JSON.parse(localStorage.getItem(ip)||`{}`);[`light`,`sepia`,`dark`].includes(e.theme)&&(t.theme=e.theme),Object.hasOwn(ap,e.font)&&(t.font=e.font),[1.45,1.65,1.9].includes(e.leading)&&(t.leading=e.leading),Number.isInteger(e.size)&&e.size>=16&&e.size<=32&&(t.size=e.size)}catch{}return t}function sp(e){if(tp.has(e))return tp.get(e);let t={note:``,size:20,documents:{},local:!0};try{let n=JSON.parse(localStorage.getItem(np(e))||`{}`);typeof n.note==`string`&&(t.note=n.note),n.size>=16&&n.size<=32&&(t.size=Number(n.size)),n.documents&&typeof n.documents==`object`&&(t.documents=n.documents)}catch{t.local=!1}return tp.set(e,t),t}function cp(e){let t=[],n=0;for(;e.length-n>1450;){let r=e.lastIndexOf(`
`,n+1400);r<n+750&&(r=e.lastIndexOf(` `,n+1400)),r<n+750&&(r=n+1400,/[\uDC00-\uDFFF]/.test(e[r])&&r--),t.push(e.slice(n,r).trim()),n=r}return t.push(e.slice(n).trim()),t}function lp(e,t,n,r=[],i=-1){let a=document.createDocumentFragment(),o=(e,t,n)=>{let a=0;for(let o of r){let r=Math.max(0,o.start-n),s=Math.min(t.length,o.end-n);if(s<=r)continue;e.append(t.slice(a,r));let c=document.createElement(`mark`);c.textContent=t.slice(r,s),c.dataset.roomHit=o.index,c.className=o.index===i?`room-hit-current`:`room-hit`,e.append(c),a=s}e.append(t.slice(a))},s=0;for(let e of t.matchAll(/[\p{L}\p{M}\d]+(?:[-'’][\p{L}\p{M}\d]+)*/gu)){let r=document.createElement(`span`);r.dataset.word=String(e.index),o(r,e[0],e.index),r.className=n.includes(e.index)?`room-marked`:``,o(a,t.slice(s,e.index),s),a.append(r),s=e.index+e[0].length}o(a,t.slice(s),s),e.replaceChildren(a)}var up={карл:`Карл Кольхофф — главный герой «Службы доставки книг». Он разносит книги читателям.`,литературное:`Связанное с литературой. Здесь речь об имени, заимствованном у книжного героя.`,маршруте:`Маршрут — заранее выбранный путь или порядок остановок.`,читателям:`Читатель — тот, кто читает книги, журналы или другие тексты.`,оборотень:`Персонаж преданий, который может менять облик и превращаться в зверя.`,скрипки:`Скрипка — струнный инструмент, на котором играют смычком.`,память:`Способность сохранять и вспоминать пережитое.`,стачки:`Стачка — совместное прекращение работы в знак протеста.`,забастовка:`Временное прекращение работы в поддержку общих требований.`,станцию:`Станция — здесь обитаемый исследовательский комплекс в космосе.`,мифами:`Миф — старинное повествование о богах, героях или возникновении мира.`,трагедией:`Трагедия — здесь тяжёлое событие с непоправимыми последствиями.`,просителей:`Проситель — человек, который обращается к кому-либо за помощью или услугой.`,сторонится:`Сторониться — намеренно избегать встреч или общения с кем-либо.`,шахтёрский:`Связанный с работой шахтёров, добывающих полезные ископаемые под землёй.`,экипаж:`Группа людей, которая вместе управляет кораблём или обслуживает станцию.`,девяностых:`Здесь речь о девяностых годах XX века.`,пророчества:`Пророчество — предсказание будущего.`,дневник:`Личные записи о событиях, мыслях и переживаниях, обычно по дням.`,повседневные:`Обычные, повторяющиеся изо дня в день.`,амбиции:`Стремление добиться признания и достичь значительных целей.`,альпах:`Альпы — горная система в Европе. Действие романа начинается в Италии.`,увлечением:`Увлечение — сильный интерес к человеку, делу или идее.`,поколении:`Поколение — здесь люди одной ступени родства в семье.`,затмения:`Солнечное затмение происходит, когда Луна закрывает для наблюдателя Солнце целиком или частично.`,колоколен:`Колокольня — башня, на которой размещены колокола.`,архидьякон:`Архидьякон — старший диакон, церковный служитель.`,юниорской:`Юниорская команда объединяет спортсменов младшей возрастной группы.`,попутчики:`Люди, которые едут по одному маршруту вместе.`,врасплох:`Застать врасплох — неожиданно поставить кого-то в положение, к которому он не готов.`,оккупированной:`Оккупированная территория находится под контролем войск другого государства.`,цивилизации:`Здесь так названо общество со своими правилами, знаниями и технологиями.`};function dp(e){return`<div class="room-actions">
    <button data-room-open>${rp(`book-open`)}Читать</button>
    <a href="${e.store}" target="_blank" rel="noopener noreferrer" aria-label="Найти книгу «${e.title}» на Wildberries">Wildberries ${rp(`arrow-up-right`)}</a>
  </div>`}function fp(e,{popup:t}){let n=document.querySelector(`dialog .recto [data-room-open]`);n&&(n.onclick=()=>pp(e,t))}function pp(e,t){let n=sp(e.id);t(`bookroom`,`
    <div class="room-inner">
      <div class="room-bar">
        <button data-room-back aria-label="К карточке книги" data-book="${e.id}">${rp(`arrow-left`)}<span>К книге</span></button>
        <div class="room-tabs" role="group" aria-label="Раздел">
          <button data-room-tab="read" aria-pressed="true">Чтение</button>
          <button data-room-tab="notes" aria-pressed="false">Заметки</button>
        </div>
      </div>
      <div class="room-title">
        <div class="room-by">${e.author}</div>
        <h2>${e.title}</h2>
        <div class="room-ornament" aria-hidden="true">✧</div>
      </div>
      <div class="room-running" aria-hidden="true">${e.title}</div>
      <div class="room-read">
        <div class="room-tools">
          <div class="room-controls" role="group" aria-label="Инструменты чтения">
            <button data-room-panel="search" aria-expanded="false" aria-controls="room-search-panel">${rp(`search`)}Поиск</button>
            <button data-room-panel="view" aria-expanded="false" aria-controls="room-view-panel">${rp(`sun`)}Вид</button>
            <button data-room-fullscreen aria-pressed="false">${rp(`zoom-in`)}<span>На весь экран</span></button>
            <button data-room-pin aria-label="Заложить страницу">${rp(`bookmark`)}</button>
          </div>
        </div>
        <div class="room-panel room-search" id="room-search-panel" hidden>
          <div class="room-panel-heading"><label for="room-search">По всей книге</label><button data-room-panel-close="search" aria-label="Закрыть поиск">${rp(`x`)}</button></div>
          <form class="room-search-form" role="search">
            <input id="room-search" type="search" data-room-search autocomplete="off" placeholder="Слово или фраза" aria-label="Найти в книге">
            <button type="submit">Найти</button>
          </form>
          <div class="room-search-nav">
            <span data-room-search-count role="status" aria-live="polite">Введите слово или фразу</span>
            <button data-room-search-step="-1" aria-label="Предыдущее совпадение" disabled>${rp(`arrow-left`)}</button>
            <button data-room-search-step="1" aria-label="Следующее совпадение" disabled>${rp(`arrow-right`)}</button>
            <button data-room-search-clear aria-label="Очистить поиск">Сбросить</button>
          </div>
        </div>
        <div class="room-panel room-view" id="room-view-panel" hidden>
          <div class="room-panel-heading"><span>Оформление чтения</span><button data-room-panel-close="view" aria-label="Закрыть настройки">${rp(`x`)}</button></div>
          <div class="room-themes" role="group" aria-label="Цвет страницы">
            <button data-room-theme="light" aria-pressed="false">Светлая</button>
            <button data-room-theme="sepia" aria-pressed="false">Сепия</button>
            <button data-room-theme="dark" aria-pressed="false">Тёмная</button>
          </div>
          <div class="room-view-options">
            <label>Гарнитура<select data-room-font><option value="book">Книжная</option><option value="classic">Классическая</option><option value="sans">Без засечек</option></select></label>
            <label>Интервал<select data-room-leading><option value="1.45">Компактный</option><option value="1.65">Обычный</option><option value="1.9">Свободный</option></select></label>
            <div class="room-size"><span>Размер</span><div><button data-room-size="-2" aria-label="Уменьшить шрифт">А−</button><output data-room-size-value></output><button data-room-size="2" aria-label="Увеличить шрифт">А+</button></div></div>
          </div>
          <small data-room-view-status role="status">Настройки сохраняются для всех книг</small>
        </div>
        <label class="room-outline" hidden>Содержание <select data-room-chapter aria-label="Перейти к главе"></select></label>
        <div class="room-viewport" tabindex="0" aria-label="Текст для чтения">
          <p class="room-text"></p>
          <div class="room-empty" role="status"><b>Открываем книгу…</b><p>Загружается полный текст.</p></div>
        </div>
        <div class="room-lookup" hidden>
          <div class="room-excerpt"></div>
          <div class="room-dictionary"></div>
          <div class="room-selection">
            <button data-room-mark>${rp(`pen-line`)}<span>Выделить</span></button>
            <button data-room-quote>В заметки</button>
            <a data-room-define target="_blank" rel="noopener noreferrer">Словарь ${rp(`arrow-up-right`)}</a>
            <button data-room-dismiss aria-label="Снять выбор">${rp(`x`)}</button>
          </div>
        </div>
        <div class="room-tip">Нажмите на слово или выделите фразу</div>
        <div class="room-steps" hidden>
          <button data-room-step="-1" aria-label="Предыдущая страница">${rp(`arrow-left`)}</button>
          <form class="room-page-form" novalidate><label>Стр. <input type="number" min="1" step="1" inputmode="numeric" data-room-page aria-label="Перейти к странице"></label><span>/ <span data-room-total></span></span></form>
          <span data-room-counter class="room-sr" aria-live="polite"></span>
          <button data-room-step="1" aria-label="Следующая страница">${rp(`arrow-right`)}</button>
        </div>
        <div class="room-progress" hidden><progress max="100" value="0" aria-label="Прогресс чтения"></progress><span data-room-progress></span></div>
        <span class="room-format room-sr"></span>
        <div class="room-links">
          <button data-room-edge="first" hidden>В начало</button>
          <button data-room-edge="last" hidden>В конец</button>
          <button data-room-jump hidden></button>
          <button data-room-retry hidden>Повторить загрузку</button>
        </div>
      </div>
      <div class="room-notes" hidden>
        <label for="room-note">На полях</label>
        <textarea id="room-note" data-room-note rows="7" placeholder="Мысли, цитаты, вопросы для встречи…"></textarea>
        <div class="room-notebar"><small role="status" data-room-status></small><button data-room-download>${rp(`download`)}Скачать TXT</button></div>
      </div>
      <div class="room-source" hidden></div>
      <div class="room-error" role="status" hidden></div>
    </div>`);let r=document.querySelector(`.room-inner`),i=e=>r.querySelector(e),a=e=>[...r.querySelectorAll(e)],o=i(`.room-text`),s=i(`.room-viewport`),c=i(`[data-room-note]`),l=r.closest(`dialog`),u=op(n.size),d={id:`missing`,content:``,name:``},f,p,m,h,g=[],_=``,v=``,y=[],b=-1,x,S=``,C=null,w=null,T=e=>{i(`.room-error`).textContent=e,i(`.room-error`).hidden=!e},E=()=>{i(`[data-room-status]`).textContent=n.local?`Сохранено в этом браузере`:`Хранится до закрытия страницы`,i(`[data-room-download]`).disabled=!c.value.trim()},D=()=>{try{localStorage.setItem(np(e.id),JSON.stringify({note:n.note,size:n.size,documents:n.documents})),n.local=!0}catch{n.local=!1}n.local||T(`Браузер не сохранил изменения. Скачайте заметки до закрытия страницы.`),E()};c.value=n.note,E(),c.oninput=()=>{n.note=c.value,D()},i(`[data-room-download]`).onclick=()=>{let t=document.createElement(`a`);t.download=e.title+` — заметки.txt`,t.href=URL.createObjectURL(new Blob([e.title+`
`+e.author+`

`+c.value],{type:`text/plain;charset=utf-8`})),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3)};function O(e){for(let t of a(`[data-room-tab]`))t.setAttribute(`aria-pressed`,t.dataset.roomTab===e);i(`.room-read`).hidden=e!==`read`,i(`.room-notes`).hidden=e!==`notes`,e===`notes`&&(k(null),c.focus())}for(let e of a(`[data-room-tab]`))e.onclick=()=>O(e.dataset.roomTab);function k(e,t=!1){for(let t of a(`[data-room-panel]`)){let n=t.dataset.roomPanel===e;t.setAttribute(`aria-expanded`,String(n)),i(`#`+t.getAttribute(`aria-controls`)).hidden=!n}e===`search`&&t&&i(`[data-room-search]`).focus()}for(let e of a(`[data-room-panel]`))e.onclick=()=>{k(e.getAttribute(`aria-expanded`)===`true`?null:e.dataset.roomPanel,!0)};for(let e of a(`[data-room-panel-close]`))e.onclick=()=>{k(null),i(`[data-room-panel="`+e.dataset.roomPanelClose+`"]`).focus()};i(`[data-room-fullscreen]`).onclick=()=>{let e=l.classList.toggle(`room-focused`),t=i(`[data-room-fullscreen]`);t.setAttribute(`aria-pressed`,String(e)),t.setAttribute(`aria-label`,e?`Вернуть обычный вид`:`На весь экран`),t.querySelector(`span`).textContent=e?`Свернуть`:`На весь экран`};function A(e=!1){n.size=u.size,l.dataset.roomTheme=u.theme,o.style.fontFamily=ap[u.font],o.style.lineHeight=u.leading,re();for(let e of a(`[data-room-theme]`))e.setAttribute(`aria-pressed`,String(e.dataset.roomTheme===u.theme));if(i(`[data-room-font]`).value=u.font,i(`[data-room-leading]`).value=String(u.leading),i(`[data-room-size-value]`).textContent=u.size+` px`,e)try{localStorage.setItem(ip,JSON.stringify(u)),i(`[data-room-view-status]`).textContent=`Настройки сохраняются для всех книг`}catch{i(`[data-room-view-status]`).textContent=`Настройки доступны до закрытия страницы`}}for(let e of a(`[data-room-theme]`))e.onclick=()=>{u.theme=e.dataset.roomTheme,A(!0)};i(`[data-room-font]`).onchange=e=>{Object.hasOwn(ap,e.target.value)&&(u.font=e.target.value),A(!0)},i(`[data-room-leading]`).onchange=e=>{let t=Number(e.target.value);[1.45,1.65,1.9].includes(t)&&(u.leading=t),A(!0)};function j(e){let t=m[e],n=t+p[e].length,r=0,i=y.length;for(;r<i;){let e=r+i>>>1;y[e].end<=t?r=e+1:i=e}let a=[];for(let e=r;e<y.length&&y[e].start<n;e++)a.push({start:y[e].start-t,end:y[e].end-t,index:e});return a}function M(){lp(o,p[h.page],h.marks[h.page]||[],j(h.page),b)}function N(e){let t=0,n=m.length;for(;t<n;){let r=t+n>>>1;m[r]<=e?t=r+1:n=r}return Math.max(0,t-1)}function P(){i(`[data-room-search-count]`).textContent=v?y.length?b+1+` из `+y.length:`Ничего не найдено`:`Введите слово или фразу`;for(let e of a(`[data-room-search-step]`))e.disabled=y.length<1}function F(e){if(!y.length)return;b=(e+y.length)%y.length,ie(N(y[b].start),!1);let t=o.querySelector(`[data-room-hit="`+b+`"]`);t&&(s.scrollTop=Math.max(0,t.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-24)),P()}function I(e=!1){clearTimeout(x);let t=i(`[data-room-search]`).value.trim();if(t===v){e&&F(b+1);return}v=t,y=[],b=-1,L();let n=t.toLowerCase();if(n&&f!==d){let e=0,t;for(;(t=S.indexOf(n,e))!==-1;){let r=C?C[t]:t,i=w?w[t+n.length-1]:t+n.length;(!y.length||r>=y.at(-1).end)&&y.push({start:r,end:i}),e=t+n.length}}y.length?F(0):(M(),P())}i(`.room-search-form`).onsubmit=e=>{e.preventDefault(),I(!0)},i(`[data-room-search]`).oninput=()=>{clearTimeout(x),x=setTimeout(()=>{r.isConnected&&I()},180)};for(let e of a(`[data-room-search-step]`))e.onclick=()=>{I(),F(b+Number(e.dataset.roomSearchStep))};i(`[data-room-search-clear]`).onclick=()=>{i(`[data-room-search]`).value=``,I(),i(`[data-room-search]`).focus()};function L(){for(let e of g)e.classList.remove(`room-chosen`);g=[],_=``,i(`.room-lookup`).hidden=!0,i(`.room-tip`).hidden=f===d;let e=window.getSelection();e&&o.contains(e.anchorNode)&&e.removeAllRanges()}function ee(e){if(!e.length)return L();L(),g=e;for(let t of e)t.classList.add(`room-chosen`);let t=e[0],n=e.at(-1);_=p[h.page].slice(+t.dataset.word,+n.dataset.word+n.textContent.length);let r=e.length===1,a=t.textContent.toLowerCase();i(`.room-excerpt`).textContent=_,i(`.room-dictionary`).textContent=r&&Object.hasOwn(up,a)&&![`карл`,`девяностых`,`альпах`].includes(a)?up[a]:``,i(`[data-room-define]`).hidden=!r,r&&(i(`[data-room-define]`).href=`https://gramota.ru/poisk?query=`+encodeURIComponent(a)+`&mode=slovari`),i(`[data-room-mark] span`).textContent=e.every(e=>e.classList.contains(`room-marked`))?`Снять цвет`:`Выделить`,i(`.room-tip`).hidden=!0,i(`.room-lookup`).hidden=!1,t.offsetHeight&&t.getBoundingClientRect().top>=s.getBoundingClientRect().bottom-10&&t.scrollIntoView({block:`center`})}o.onclick=e=>{if(!window.getSelection()?.isCollapsed)return;let t=e.target.closest(`[data-word]`);t?ee([t]):L()};function te(){if(!r.isConnected)return;let e=window.getSelection();if(!e||e.isCollapsed||!o.contains(e.anchorNode)||!o.contains(e.focusNode))return;let t=e.getRangeAt(0);ee(a(`[data-word]`).filter(e=>t.intersectsNode(e)))}o.onpointerup=()=>{let e=window.getSelection();e&&!e.isCollapsed&&setTimeout(te,0)},o.ontouchend=()=>setTimeout(te,100),s.onkeyup=te,i(`[data-room-dismiss]`).onclick=L,i(`[data-room-mark]`).onclick=()=>{let e=new Set(h.marks[h.page]||[]),t=g.every(t=>e.has(+t.dataset.word));for(let n of g)t?e.delete(+n.dataset.word):e.add(+n.dataset.word),n.classList.toggle(`room-marked`,!t);h.marks[h.page]=[...e],L(),D()},i(`[data-room-quote]`).onclick=()=>{let e=`стр. `+(h.page+1);c.value+=(c.value?`

`:``)+`«`+_+`» (`+e+`)
`,c.oninput(),L(),O(`notes`),c.selectionStart=c.selectionEnd=c.value.length,c.scrollTop=c.scrollHeight};function ne(){let e=i(`[data-room-pin]`),t=i(`[data-room-jump]`),n=h.pin===h.page;e.setAttribute(`aria-pressed`,n),e.title=n?`Снять закладку`:`Заложить страницу`,e.setAttribute(`aria-label`,e.title),t.hidden=h.pin==null||n,t.textContent=`К закладке · `+(h.pin+1)}function re(){o.style.fontSize=n.size+`px`;for(let e of a(`[data-room-size]`)){let t=n.size+Number(e.dataset.roomSize);e.disabled=t<16||t>32}}for(let e of a(`[data-room-size]`))e.onclick=()=>{u.size=Math.max(16,Math.min(32,u.size+Number(e.dataset.roomSize))),A(!0),D()};i(`[data-room-pin]`).onclick=()=>{h.pin=h.pin===h.page?null:h.page,ne(),D()};function ie(e,t=!0){if(!Number.isInteger(e)||e<0||e>=p.length)return;L();let n=e-h.page;h.page=e,M(),s.scrollTop=0,ne(),i(`.room-steps`).hidden=f===d,i(`[data-room-page]`).max=p.length,i(`[data-room-page]`).value=e+1,i(`[data-room-page]`).setAttribute(`aria-invalid`,`false`),i(`[data-room-total]`).textContent=p.length,i(`[data-room-counter]`).textContent=e+1+` / `+p.length;let r=Math.round((e+1)/p.length*100);i(`.room-progress`).hidden=f===d,i(`.room-progress progress`).value=r,i(`[data-room-progress]`).textContent=r+`%`,i(`[data-room-step="-1"]`).disabled=e===0,i(`[data-room-step="1"]`).disabled=e===p.length-1,i(`[data-room-edge="first"]`).disabled=e===0,i(`[data-room-edge="last"]`).disabled=e===p.length-1;let a=f.chapters||[],c=0;a.forEach((t,n)=>{t.offset<=m[e]&&(c=n)}),i(`[data-room-chapter]`).value=String(c),t&&!matchMedia(`(prefers-reduced-motion:reduce)`).matches&&o.animate([{opacity:.2,transform:`perspective(900px) rotateY(`+Math.sign(n)*12+`deg)`},{opacity:1,transform:`none`}],{duration:340,easing:`ease-out`}),n&&D()}function R(e){f=e,p=cp(f.content);let t=0;if(m=p.map(e=>{let n=f.content.indexOf(e,t);return t=n+e.length,n}),h=n.documents[f.id]??={page:0,pin:null,marks:{}},(!Number.isInteger(h.page)||h.page<0)&&(h.page=0),h.marks&&typeof h.marks==`object`||(h.marks={}),S=f.content.toLowerCase(),C=w=null,S.length!==f.content.length){C=[],w=[];let e=0;for(let t of f.content){for(let n=0;n<t.toLowerCase().length;n++)C.push(e),w.push(e+t.length);e+=t.length}}i(`.room-format`).textContent=f.name,i(`.room-format`).title=i(`.room-format`).textContent,i(`.room-empty`).hidden=f!==d,o.hidden=f===d,i(`.room-tip`).hidden=f===d,i(`[data-room-pin]`).disabled=f===d,i(`[data-room-panel="search"]`).disabled=f===d,i(`[data-room-search]`).disabled=f===d;for(let e of a(`[data-room-edge]`))e.hidden=p.length<2;let r=(f.chapters||[]).filter(e=>typeof e.title==`string`&&Number.isInteger(e.offset)&&e.offset>=0&&e.offset<f.content.length);f.chapters=r,i(`.room-outline`).hidden=r.length<2,i(`[data-room-chapter]`).replaceChildren(...r.map((e,t)=>{let n=document.createElement(`option`);return n.value=t,n.textContent=e.title,n})),A(),ie(Math.min(p.length-1,h.page),!1),v&&(v=``,I())}for(let e of a(`[data-room-step]`))e.onclick=()=>ie(h.page+Number(e.dataset.roomStep));i(`[data-room-jump]`).onclick=()=>ie(h.pin);function ae(){let e=i(`[data-room-page]`),t=Number(e.value);!e.value||!Number.isInteger(t)?e.setAttribute(`aria-invalid`,`true`):ie(Math.max(0,Math.min(p.length-1,t-1)),!1)}i(`.room-page-form`).onsubmit=e=>{e.preventDefault(),ae()},i(`[data-room-page]`).onchange=ae;for(let e of a(`[data-room-edge]`))e.onclick=()=>ie(e.dataset.roomEdge===`first`?0:p.length-1);i(`[data-room-chapter]`).onchange=e=>{let t=f.chapters[Number(e.target.value)];if(!t)return;let n=0;m.forEach((e,r)=>{e<=t.offset&&(n=r)}),ie(n);let r=t.offset-m[n],i=[...o.querySelectorAll(`[data-word]`)].find(e=>Number(e.dataset.word)>=r);i&&(s.scrollTop=Math.max(0,s.scrollTop+i.getBoundingClientRect().top-s.getBoundingClientRect().top-8)),e.target.value=String(f.chapters.indexOf(t))},r.onkeydown=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`f`&&!i(`.room-read`).hidden&&f!==d?(e.preventDefault(),k(`search`,!0)):e.target.matches(`textarea,input,select,[contenteditable="true"]`)||e.metaKey||e.ctrlKey||e.shiftKey||i(`.room-read`).hidden||(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),ie(h.page+(e.key===`ArrowRight`?1:-1)))};function oe(e){let t=i(`.room-source`);if(t.replaceChildren(),t.hidden=!e.edition,!e.edition)return;let n=e.edition,r=document.createElement(`span`);r.textContent=n.label,t.append(r);let a=document.createElement(`details`),o=document.createElement(`summary`);if(o.textContent=`Издание и источник`,a.append(o),n.attribution){let e=document.createElement(`p`);e.textContent=n.attribution,a.append(e)}if(n.url&&/^https:\/\//.test(n.url)){let e=document.createElement(`a`);e.href=n.url,e.target=`_blank`,e.rel=`noopener noreferrer`,e.textContent=`Источник текста ↗`,a.append(e)}if(n.licenseUrl&&/^https:\/\//.test(n.licenseUrl)){let e=document.createElement(`a`);e.href=n.licenseUrl,e.target=`_blank`,e.rel=`noopener noreferrer`,e.textContent=`Лицензия`,a.append(e)}t.append(a)}async function se(){i(`[data-room-retry]`).hidden=!0,i(`.room-empty b`).textContent=$f(e.id)?`Открываем книгу…`:`Полный текст не опубликован`,i(`.room-empty p`).textContent=$f(e.id)?`Загружается полная книга от первой до последней главы.`:`У этой книги пока доступна карточка и личные заметки.`,T(``);try{let t=await ep(e.id);if(!r.isConnected||!t)return;R(t),oe(t)}catch(e){if(!r.isConnected)return;i(`.room-empty b`).textContent=`Не удалось открыть книгу`,i(`.room-empty p`).textContent=`Проверьте соединение и повторите загрузку.`,i(`[data-room-retry]`).hidden=!1,T(e.message)}}i(`[data-room-retry]`).onclick=se,R(d),se()}var mp=``.replace(/\/$/,``),hp=`shelfcare.community.voter`,gp=`shelfcare.community.votes.2027`,_p=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,vp,yp={},bp=!0;try{vp=localStorage.getItem(hp);let e=JSON.parse(localStorage.getItem(gp)||`{}`);e&&typeof e==`object`&&!Array.isArray(e)&&(yp=e)}catch{bp=!1}if(!_p.test(vp||``)){vp=crypto.randomUUID();try{localStorage.setItem(hp,vp)}catch{bp=!1}}var xp=e=>Number.isFinite(e)&&e>=.5&&e<=10&&Number.isInteger(e*2),Sp=e=>new Intl.NumberFormat(`ru`,{maximumFractionDigits:2}).format(e);function Cp(e){return e&&Number.isInteger(e.count)&&e.count>=0&&(e.count===0?e.average===null:Number.isFinite(e.average)&&e.average>=.5&&e.average<=10)}function wp(e,t){t===null?delete yp[e]:yp[e]=t;try{localStorage.setItem(gp,JSON.stringify(yp))}catch{bp=!1}}async function Tp(e,t={}){let n=await fetch(mp+e,{...t,credentials:`omit`,cache:`no-store`,signal:AbortSignal.timeout(12e3)});if(!n.ok)throw Error(`Сервис оценок временно недоступен. Попробуйте ещё раз.`);try{return await n.json()}catch{throw Error(`Не удалось прочитать общий рейтинг. Попробуйте ещё раз.`)}}var Ep=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.94 5.96 6.58.96-4.76 4.64 1.12 6.56L12 17.52l-5.88 3.1 1.12-6.56-4.76-4.64 6.58-.96Z"/></svg>`;function Dp(e){return`<section class="community-rating" data-community-book="${e.id}" aria-label="Общий рейтинг книги">
    <div class="community-heading"><h3>Оценка клуба</h3><p><strong data-community-average>—</strong><span> / 10</span></p></div>
    <p class="community-count" data-community-count>${mp?`Загружаем оценки…`:`Голосование ещё не открыто.`}</p>
    <div class="community-voting" ${mp?``:`hidden`}>
      <p class="community-label">Ваша оценка <output data-community-value>—</output></p>
      <div class="community-stars" data-community-stars role="slider" tabindex="0" aria-label="Ваша оценка для общего рейтинга" aria-valuemin="0.5" aria-valuemax="10" aria-valuenow="0.5" aria-valuetext="Оценка не выбрана" aria-disabled="true">${Array.from({length:10},(e,t)=>`<span style="--star-fill:0%" data-community-star="${t}">${Ep}<i>${Ep}</i></span>`).join(``)}</div>
      <p class="community-hint">От 0,5 до 10 · можно выбрать половину звезды</p>
      <div class="community-buttons"><button data-community-save disabled>Поставить оценку</button><button data-community-remove hidden>Убрать мой голос</button><button data-community-retry hidden>Повторить загрузку</button></div>
      <p class="community-feedback" data-community-feedback role="status" aria-live="polite"></p>
      <p class="community-note">Один голос из этого браузера. Его можно изменить.${bp?``:` После закрытия вкладки изменить голос получится только при сохранении данных браузером.`}</p>
    </div>
  </section>`}function Op(e){if(!e||!mp)return;let t=Number(e.dataset.communityBook),n=t=>e.querySelector(t),r=n(`[data-community-stars]`),i=n(`[data-community-save]`),a=n(`[data-community-remove]`),o=n(`[data-community-retry]`),s=n(`[data-community-feedback]`),c=xp(yp[t])?yp[t]:null,l=c,u=!1,d=!1,f=()=>e.isConnected;function p(){let t=l||0;for(let n of e.querySelectorAll(`[data-community-star]`))n.style.setProperty(`--star-fill`,Math.max(0,Math.min(1,t-Number(n.dataset.communityStar)))*100+`%`);n(`[data-community-value]`).textContent=l===null?`—`:Sp(l)+` / 10`,r.setAttribute(`aria-valuenow`,l||.5),r.setAttribute(`aria-valuetext`,l===null?`Оценка не выбрана`:Sp(l)+` из 10`),r.setAttribute(`aria-disabled`,String(!u||d)),i.disabled=!u||d||l===null||l===c,i.textContent=d?`Сохраняем…`:c===null?`Поставить оценку`:l===c?`Оценка учтена`:`Изменить оценку`,a.hidden=c===null,a.disabled=!u||d,e.setAttribute(`aria-busy`,String(d))}function m(e){if(!Cp(e)||e.bookId!==t)throw Error(`Не удалось прочитать общий рейтинг. Повторите загрузку.`);n(`[data-community-average]`).textContent=e.average===null?`—`:Sp(e.average);let r=new Intl.PluralRules(`ru`).select(e.count);n(`[data-community-count]`).textContent=e.count?e.count+` `+{one:`оценка`,few:`оценки`,many:`оценок`,other:`оценки`}[r]+` читателей`:`Пока нет оценок. Будьте первым читателем.`}async function h(){u=!1,o.hidden=!0,s.textContent=``,p();try{let e=await Tp(`/v1/ratings/`+t);if(!f())return;m(e),u=!0}catch(e){if(!f())return;n(`[data-community-count]`).textContent=`Не удалось загрузить оценки.`,s.textContent=e.message,o.hidden=!1}f()&&p()}function g(e){u&&!d&&(l=Math.max(.5,Math.min(10,Math.round(e*2)/2)),s.textContent=``,p())}r.addEventListener(`pointerdown`,e=>e.stopPropagation()),r.onclick=e=>{let t=r.getBoundingClientRect();g(Math.ceil(Math.max(0,(e.clientX-t.left)/t.width)*20)/2),r.focus({preventScroll:!0})},r.onkeydown=e=>{let t={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5,PageUp:1,PageDown:-1}[e.key];(t||e.key===`Home`||e.key===`End`)&&(e.preventDefault(),e.stopPropagation(),g(e.key===`Home`?.5:e.key===`End`?10:(l??.5)+t))};async function _(e){if(!(!u||d||e!==null&&!xp(e))){d=!0,s.textContent=``,p();try{let n=await Tp(`/v1/ratings/`+t,{method:e===null?`DELETE`:`PUT`,headers:{"Content-Type":`application/json`},body:JSON.stringify({voterId:vp,...e===null?{}:{rating:e}})});if(!Cp(n)||n.bookId!==t||n.rating!==e)throw Error(`Не удалось подтвердить оценку. Повторите попытку.`);wp(t,e),c=e,l=e,f()&&(m(n),s.textContent=e===null?`Ваш голос удалён.`:`Ваша оценка учтена в общем рейтинге.`)}catch(e){f()&&(s.textContent=e.message)}finally{d=!1,f()&&p()}}}i.onclick=()=>_(l),a.onclick=()=>_(null),o.onclick=h,h()}var Q=e=>document.querySelector(e),kp=()=>lr({icons:{Play:Zn,Film:zn,Trophy:ir,Sparkles:tr,Sun:rr,Download:Ln,Grid2x2:Bn,Plus:Qn,Check:Pn,ZoomIn:sr,ZoomOut:cr,EyeOff:Rn,PenLine:Xn,RefreshCw:$n,Bookmark:jn,ArrowLeft:Dn,ArrowRight:On,ArrowUpRight:kn,Menu:qn,Search:er,LibraryBig:Wn,List:Gn,X:or,Instagram:Un,UsersRound:ar,Clapperboard:In,Moon:Yn,Camera:Mn,BookOpen:An,Stars:tr,MapPin:Kn,MessageCircle:Jn,ChevronRight:Fn,Heart:Vn,Stamp:nr,Image:Hn,ChartColumn:Nn},attrs:{"stroke-width":1.75}}),$=Q(`dialog`);xt(Q(`h1`)),St(Q(`.stage`));var Ap=Xf(),jp=Q(`.join`).href,Mp=Q(`.modes`),Np=new Set;try{Np=new Set(JSON.parse(localStorage.getItem(`shelfcare-2027`)||`[]`))}catch{}var Pp=0,Fp=`shelf`,Ip,Lp=!1,Rp=null,zp=!1,Bp=e=>(e%24+24)%24,Vp=e=>String(e).padStart(2,`0`);Q(`.months`).innerHTML=p.map((e,t)=>`<button data-month="${t}">${e}</button>`).join(``);var Hp=Q(`.months`),Up=document.createElement(`i`);Up.className=`month-marker`,Up.setAttribute(`aria-hidden`,`true`),Hp.append(Up);function Wp(){let e=Hp.querySelector(`[aria-pressed=true]`);e&&e.offsetWidth&&(Up.style.width=e.offsetWidth+`px`,Up.style.height=e.offsetHeight+`px`,Up.style.transform=`translateX(`+e.offsetLeft+`px)`)}function Gp(e=!1){let t=Hp.querySelector(`[aria-pressed=true]`);t?.offsetWidth&&(Wp(),Hp.scrollTo({left:t.offsetLeft-Hp.clientWidth/2+t.offsetWidth/2,behavior:e&&!_.matches?`smooth`:`instant`}))}new ResizeObserver(()=>Gp()).observe(Hp),document.fonts.ready.then(()=>{Gp(),requestAnimationFrame(()=>Hp.classList.add(`measured`))});function Kp(e,t=!0,n=!1){let r=Pp,i=Lp;Pp=Bp(e),Lp=n;let a=g[Pp];if(Q(`.caption strong`).textContent=a.title,Q(`.caption > span`).textContent=a.author,Q(`.caption`).classList.toggle(`dual`,n),n&&(Q(`.caption strong`).innerHTML=`<span>`+a.title+`</span><i aria-hidden="true">✧</i><span>`+g[Pp+1].title+`</span>`,Q(`.caption > span`).textContent=`Открыть обе книги`),Q(`.counter b`).textContent=Vp(Pp+1)+(n?`–`+Vp(Pp+2):``),Q(`.counter i`).style.width=`${100*(Pp+(n?2:1))/24}%`,!n||_.matches||i&&r===Pp||Q(`.caption strong`).querySelectorAll(`span`).forEach((e,t)=>e.animate([{opacity:0,transform:`translateY(9px)`},{opacity:1,transform:`none`}],{duration:475,delay:85+t*105,fill:`backwards`,easing:`cubic-bezier(.2,.68,.16,1)`})),(r!==Pp||i!==n)&&Fp===`shelf`){let e=Bp(Pp-r)<=12?1:-1;n||b(Q(`.caption strong`),e*15,4,340),b(Q(`.caption > span`),e*9,3,400),b(Q(`.counter b`),0,-5,270)}let o=Math.floor(Pp/2);Ap(o),document.querySelectorAll(`[data-month]`).forEach((e,t)=>e.setAttribute(`aria-pressed`,t===o)),Gp(!0),Fp===`list`&&Jp(o),t&&Ip?.select(Pp,n)}function qp(e){return`<button class="row" data-book="${e.id}"><img src="${e.cover}" data-mini="${e.id}" alt=""><span><strong>${e.title}</strong>${e.author}</span><i data-lucide="${Np.has(e.id)?`bookmark`:`arrow-up-right`}"></i></button>`}function Jp(e){let t=Q(`#month-`+e);if(!t)return;Q(`.catalog [aria-current]`)?.removeAttribute(`aria-current`),t.setAttribute(`aria-current`,`true`);let n=Q(`.list-jump`);n&&(n.value=e)}function Yp(e,t){let n=Q(`#month-`+e);if(!n)return;let r=t&&!_.matches?`smooth`:`instant`;!e&&innerHeight>540?window.scrollTo({top:0,behavior:r}):n.scrollIntoView({behavior:r,block:`start`})}function Xp(){if(Fp===`archive2026`){Q(`.catalog`).innerHTML=He(),Ue($p,kp),kp();return}let e=Fp===`summer`;Q(`.catalog`).innerHTML=e?hn(g,p,Np,jp):`<div class="list-tools"><label><i data-lucide="book-open"></i><select class="list-jump" aria-label="Перейти к месяцу">${p.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}</select></label></div>`+p.map((e,t)=>`<section id="month-${t}" class="pair" style="--month:${t}"><h3><small>${Vp(t+1)}</small>${e}</h3>${g.slice(t*2,t*2+2).map(qp).join(``)}</section>`).join(``),e||(Q(`.list-tools`).append(Mp),Q(`.list-jump`).onchange=e=>am(+e.target.value)),kp(),e&&gn()}function Zp(e){$.close(),Rp=null;let t=Fp;Fp=e,document.body.dataset.view=Fp,Q(`.shelf`).hidden=Fp!==`shelf`,Q(`.intro`).hidden=Fp===`summer`||Fp===`archive2026`,Q(`.catalog`).hidden=Fp===`shelf`,Q(`.controlbar`).append(Mp),Fp!==`shelf`&&Xp(),document.querySelectorAll(`button[data-view]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.view===Fp||!!e.closest(`nav`)&&Fp===`list`&&e.dataset.view===`shelf`)),document.querySelectorAll(`[data-program-year]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.programYear===(Fp===`archive2026`?`2026`:`2027`))),Q(`.program-years`).setAttribute(`aria-label`,`Год программы: `+(Fp===`archive2026`?`2026`:`2027`)),window.scrollTo(0,0),Fp!==`archive2026`&&Kp(Pp,!0,Lp),Fp===`list`&&Yp(Math.floor(Pp/2),!1),Fp===`shelf`&&t!==`shelf`&&b(Q(`.stage`),0,8,470)}var Qp=`<button class="icon close" aria-label="Закрыть" data-close><i data-lucide="x"></i></button>`;function $p(e,t){let n=$.open?$.className:``;e!==`spread`&&(Rp=null),$.getAnimations().filter(e=>e.effect.target===$).forEach(e=>e.cancel()),$.className=e,$.innerHTML=Qp+t,$.querySelector(`h2`).id=`dialog-title`,$.setAttribute(`aria-labelledby`,`dialog-title`),kp(),$.open?$.querySelector(`.close`).focus({preventScroll:!0}):$.showModal(),$.scrollTop=0,e.startsWith(`panel`)&&e!==n&&b($,0,14,300)}var em=g.slice(10,16),tm=g;function nm(e){let t=tm.findIndex(e=>e.id===Rp);rm(tm[(t+e+tm.length)%tm.length].id,e)}function rm(e,t=0,n){let r=g[e],i=n?.getBoundingClientRect()??(!$.open&&Fp===`shelf`?Ip?.bounds(e):null),a=t?$.querySelector(t>0?`.recto`:`.verso`):null;t||(tm=Fp===`summer`&&!$.open?em:g,zp=Lp&&($.open?$.classList.contains(`edition`):Fp===`shelf`)&&Math.floor(e/2)===Math.floor(Pp/2)),Rp=e,zp&&Math.floor(e/2)===Math.floor(Pp/2)||(zp=!1,Kp(e));let o=e===0?`<div class="film"><i data-lucide="clapperboard"></i>Кинопросмотр • Фильм выбирает клуб</div>`:``;$p(`spread`,`<article>
    <section class="verso"><div class="running">shelfcare &nbsp; / &nbsp; ${r.month} 2027</div><button class="inspect-jacket" data-inspect aria-label="Увеличить обложку"><img width="${r.width}" height="${r.height}" src="${r.cover}" data-mini="${r.id}" alt="Обложка книги «${r.title}»"><i data-lucide="zoom-in"></i></button><div class="genre">${r.genre}</div></section>
    <section class="recto"><button class="icon save" aria-label="В закладки" title="В закладки" aria-pressed="${Np.has(e)}"><i data-lucide="bookmark"></i></button>
    <p class="author">${r.author}</p><h2>${r.title}</h2><p>${r.summary}</p>${o}${ft(r)}${Dp(r)}${pt(r)}
    ${dp(r)}
    <footer class="pages"><button class="icon" data-turn="-1" aria-label="Предыдущая книга"><i data-lucide="arrow-left"></i></button>
    <span>${Vp(tm.indexOf(r)+1)} / ${Vp(tm.length)}</span>
    <button class="icon" data-turn="1" aria-label="Следующая книга"><i data-lucide="arrow-right"></i></button></footer></section>
    </article>`),fp(r,{popup:$p,icons:kp}),Op($.querySelector(`[data-community-book]`));let s=$.querySelector(`[data-inspect]`),c=s.querySelector(`img`);c.style.setProperty(`--ratio`,r.width/r.height),c.complete||(c.style.backgroundImage=`url("`+r.mini+`")`),s.onclick=()=>{let e=s.querySelector(`img`).getBoundingClientRect();if($.querySelector(`.cover-view`))return;let t=document.createElement(`button`);t.className=`cover-view`,t.setAttribute(`aria-label`,`Свернуть обложку`);let n=s.querySelector(`img`).cloneNode();t.append(n);let r=document.createElement(`span`);r.innerHTML=`<i data-lucide="x"></i>`,t.append(r),$.append(t),$.classList.add(`inspecting`),$.querySelector(`article`).inert=!0,$.querySelector(`.close`).inert=!0,kp(),t.focus({preventScroll:!0});let i=n.getBoundingClientRect(),a=`translate3d(${e.x+e.width/2-i.x-i.width/2}px,${e.y+e.height/2-i.y-i.height/2}px,0) scale(${e.height/Math.max(1,i.height)})`;!_.matches&&i.height&&n.animate([{transform:a},{transform:`none`}],{duration:475,easing:`cubic-bezier(.22,.72,.21,1)`});let o=!1;t.onclick=async()=>{if(!o){if(o=!0,!_.matches){let e=t.animate([{opacity:1},{opacity:0}],{duration:235,easing:`ease-in`});n.animate([{transform:getComputedStyle(n).transform},{transform:a}],{duration:235,easing:`ease-in`}),await e.finished.catch(()=>{})}t.isConnected&&(t.remove(),$.classList.remove(`inspecting`),$.querySelector(`article`).inert=!1,$.querySelector(`.close`).inert=!1,s.focus({preventScroll:!0}))}}},S($,i,t,a),w($.querySelector(`article`),nm);let l=$.querySelector(`details`);l.addEventListener(`toggle`,()=>{l.open&&l.isConnected&&l.scrollIntoView({block:`nearest`,behavior:_.matches?`instant`:`smooth`})}),t&&$.querySelector(`[data-turn="${t}"]`).focus({preventScroll:!0});let u=Q(`.save`);function d(){u.setAttribute(`aria-pressed`,Np.has(e)),u.title=Np.has(e)?`Убрать из закладок`:`В закладки`,u.setAttribute(`aria-label`,u.title),Q(`[data-popup="saved"]`).classList.toggle(`marked`,Np.size>0)}d(),u.onclick=()=>{Np.has(e)?Np.delete(e):Np.add(e);try{localStorage.setItem(`shelfcare-2027`,JSON.stringify([...Np]))}catch{}if(d(),Ip?.refresh(),_.matches||u.querySelector(`svg`).animate([{transform:`scale(1)`},{transform:`scale(1.22) rotate(-8deg)`},{transform:`none`}],{duration:360}),Fp!==`shelf`){let t=Q(`.catalog [data-book="${e}"] svg`);t&&(t.outerHTML=`<i data-lucide="${Np.has(e)?`bookmark`:`arrow-up-right`}"></i>`,kp())}}}function im(e){let t=`<a class="primary" href="${jp}" target="_blank" rel="noopener"><i data-lucide="instagram"></i> @shelfcare.by <i data-lucide="arrow-up-right"></i></a>`;if(gt(e,{popup:$p,row:qp,link:t,icons:kp,selected:$.open?Rp??Pp:Pp}))return;if(e===`menu`)return $p(`panel menu`,`<h2><img src="${Se}" alt="Shelf Care" class="menu-brand"></h2>
    <button data-view="shelf"><i data-lucide="library-big"></i>Программа 2027</button>
    <button data-view="archive2026"><i data-lucide="book-open"></i>Программа 2026</button>
    <button data-view="summer"><i data-lucide="sun"></i>Hot Girls Summer</button>
    <button data-popup="reader"><i data-lucide="bookmark"></i>Моя полка</button>
    <button data-popup="blind"><i data-lucide="stars"></i>Свидание вслепую</button>
    <button data-popup="about"><i data-lucide="users-round"></i>О клубе и встречах</button>
    <button data-popup="character"><i data-lucide="sparkles"></i>Какой ты книжный персонаж?</button>
    <button data-popup="reviews"><i data-lucide="message-circle"></i>Отзывы</button>
    <button data-night><i data-lucide="${document.body.classList.contains(`night`)&&Fp!==`summer`?`sun`:`moon`}"></i>${document.body.classList.contains(`night`)&&Fp!==`summer`?`Вернуть дневной свет`:`Режим «Вечер»`}</button>${t}`);if(e===`saved`)return $p(`panel bookmarks`,`<h2>Мои закладки</h2>${Np.size?g.filter(e=>Np.has(e.id)).map(qp).join(``):`<p>Пока здесь пусто. Откройте книгу и нажмите на значок закладки в её карточке.</p><button class="primary" data-view="shelf">К полке</button>`}`);$p(`panel lookup`,`<h2>Поиск книг</h2><div class="query"><i data-lucide="search"></i><input type="search" placeholder="Название или автор" aria-label="Название или автор"></div><div class="results"></div>`);let n=Q(`dialog input`),r=e=>e.toLowerCase().replaceAll(`ё`,`е`).replace(/[^а-яa-z0-9]+/gu,` `).trim();n.oninput=()=>{let e=r(n.value).split(` `);Q(`.results`).innerHTML=g.filter(t=>{let n=r(t.title+` `+t.author);return e.every(e=>n.includes(e))}).map(qp).join(``)||`<p>Ничего не нашлось. Попробуйте ввести часть названия или фамилию автора.</p>`,$.scrollTop=0,kp()},n.oninput(),n.focus()}function am(e){Lp&&e===Math.floor(Pp/2)&&Fp===`shelf`||(Kp(e*2,!0,!0),Fp===`list`&&Yp(e,!0))}document.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let{view:n,month:r,book:i,popup:a,close:o}=t.dataset;n&&Zp(n),t.dataset.programYear&&Zp(t.dataset.programYear===`2026`?`archive2026`:`shelf`),r!==void 0&&am(+r),i!==void 0&&rm(Number(i),0,t.querySelector(`img`)),t.dataset.turn&&nm(Number(t.dataset.turn)),a&&im(a),o!==void 0&&C($)}),$.addEventListener(`cancel`,e=>{e.preventDefault();let t=$.querySelector(`.contact:not([hidden]) [data-backfolio],.enlarge:not([hidden]) [data-backfolio]`);if($.classList.contains(`inspecting`))return $.querySelector(`.cover-view`).click();t?t.click():C($)}),$.addEventListener(`click`,e=>{if(e.target!==$)return;let t=$.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&C($)}),Q(`.prev`).onclick=()=>Kp(Pp-1),Q(`.next`).onclick=()=>Kp(Pp+1);function om(){if(!Q(`.caption`).classList.contains(`dual`))return rm(Pp);$p(`panel edition`,`<div class="edition-title">${bt(`left`)}<h2>${g[Pp].month} <em>2027</em></h2>${bt(`right`)}</div>
    <div class="month-books">${g.slice(Pp,Pp+2).map(e=>`<button class="row" data-book="${e.id}">
      <span class="month-jacket"><img src="${e.cover}" data-mini="${e.id}" alt="">${Np.has(e.id)?`<i class="silk" aria-hidden="true"></i>`:``}</span>
      <span class="month-text"><small>${e.genre}</small><strong>${e.title}</strong>${e.author}</span>
      <span class="open-volume">Открыть <i data-lucide="arrow-up-right"></i></span></button>`).join(``)}</div>`)}Q(`.caption`).onclick=om,document.addEventListener(`keydown`,e=>{if(!e.target.closest(`select,input,textarea,[contenteditable=true]`)&&!(e.altKey||e.ctrlKey||e.metaKey||$.open&&$.classList.contains(`closing`))&&!($.open&&$.classList.contains(`inspecting`))){if($.open&&$.classList.contains(`spread`)&&[`ArrowLeft`,`ArrowRight`].includes(e.key))e.preventDefault(),nm(e.key===`ArrowRight`?1:-1);else if(!$.open){if(e.target.matches(`[data-month]`)&&[`ArrowRight`,`ArrowLeft`,`Home`,`End`].includes(e.key)){e.preventDefault();let t=e.key===`End`?11:e.key===`Home`?0:(Number(e.target.dataset.month)+(e.key===`ArrowRight`?1:11))%12;am(t),Hp.querySelectorAll(`button`)[t].focus({preventScroll:!0})}else Fp===`shelf`&&(e.key===`ArrowRight`&&Kp(Pp+1),e.key===`ArrowLeft`&&Kp(Pp-1),e.key===`Enter`&&e.target===document.body&&om())}}}),Q(`[data-popup="saved"]`).classList.toggle(`marked`,Np.size>0),document.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.dataset.mini!==void 0&&(t.src=g[+t.dataset.mini].mini,delete t.dataset.mini)},!0),mt(im),kp(),Zp(`shelf`),Mf(Q(`.books`),{change:Kp,open:rm,saved:Np}).then(e=>{Ip=e,Kp(Pp,!0,Q(`.caption`).classList.contains(`dual`))});