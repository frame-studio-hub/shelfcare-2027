(() => {
  const categories = [
    {
      title: 'Книжные клубы и сообщества',
      films: [
        {
          title: 'Клуб любителей книг и пирогов из картофельных очистков', year: '2018',
          description: 'Послевоенная Англия, остров Гернси и тайный книжный клуб, родившийся во время оккупации. Письма о клубе приводят писательницу Джулиет на остров — к новым друзьям и любви.',
          trailer: 'vP9eDmX0ow0',
          trailerTitle: 'The Guernsey Literary and Potato Peel Pie Society — официальный трейлер Netflix'
        },
        {
          title: 'Книжный клуб', year: '2018',
          description: 'Четыре подруги выбирают для обсуждения «Пятьдесят оттенков серого» — и вместе с книгой неожиданно открывают новую главу собственной жизни.',
          trailer: 'LDxgPIsv6sY',
          trailerTitle: 'Book Club — официальный трейлер Paramount Pictures'
        }
      ]
    },
    {
      title: 'Писатели и творческий процесс',
      films: [
        {
          title: 'Основано на реальных событиях', year: '2017',
          description: 'После успеха романа писательница Дельфин переживает творческий и личный кризис. Таинственная поклонница всё сильнее вмешивается в её жизнь — и граница между правдой и вымыслом начинает таять.',
          trailer: 'EXimrqhuuxw',
          trailerTitle: 'Based on a True Story — трейлер фильма Романа Полански'
        },
        {
          title: 'Гений', year: '2016',
          description: 'История писателя Томаса Вулфа и редактора Макса Перкинса: как талантливый редактор помогает сырому, необъятному черновику стать большой книгой.',
          trailer: 'xZ_IsVxIPTc',
          trailerTitle: 'Genius — официальный трейлер RoadsideFlix'
        }
      ]
    },
    {
      title: 'Когда книги становятся магией',
      films: [
        {
          title: 'Чернильное сердце', year: '2008',
          description: 'Мо Фолхарт умеет оживлять героев, читая вслух. Вместе с дочерью Мэгги он отправляется в приключение, где книжный мир оказывается совсем рядом с настоящим.',
          trailer: '6wKm5vU6SSU',
          trailerTitle: 'Inkheart — оригинальный трейлер Warner Bros. Rewind'
        },
        {
          title: 'Воровка книг', year: '2013',
          description: 'В нацистской Германии книги становятся для Лизель убежищем, способом понять мир и сохранить человечность. История о том, как слова могут поддержать даже в самые тёмные времена.',
          trailer: 'rMVa2bMhro4',
          trailerTitle: 'The Book Thief — официальный трейлер 20th Century Studios'
        }
      ]
    },
    {
      title: 'Литературные тайны и расследования',
      films: [
        {
          title: 'Имя розы', year: '1986',
          description: 'В средневековом монастыре монах Уильям Баскервиль расследует загадочные смерти. След приводит к редкой книге, которую тщательно прячут от чужих глаз.',
          trailer: '7-yYJgpQ-CE',
          trailerTitle: 'The Name of the Rose — трейлер классического фильма'
        },
        {
          title: 'Девятые врата', year: '1999',
          description: 'Циничный специалист по редким изданиям Дин Корсо ищет подлинник трактата XVII века «Девять врат в царство призраков». Богатые библиотеки и загадки книгоиздания здесь почти такие же важные герои, как люди.',
          trailer: 'zTEWeZyV7zQ',
          trailerTitle: 'The Ninth Gate — официальный трейлер Lionsgate Movies'
        }
      ]
    },
    {
      title: 'Ещё несколько историй, начавшихся с книг',
      films: [
        {
          title: 'Чтец', year: '2008',
          description: 'Михаэль читает Ханне вслух — от Гомера до Чехова. Спустя годы эта близость возвращается к нему сложными вопросами о памяти, вине и ответственности.',
          trailer: 'Qc3HDorGzBc',
          trailerTitle: 'The Reader (2008) — трейлер с Кейт Уинслет'
        },
        {
          title: 'Полночь в Париже', year: '2011',
          description: 'Писатель Гил Пендер волшебным образом переносится в Париж 1920-х и встречает писателей и художников, которыми давно восхищался. Фильм о творчестве и соблазне идеализировать прошлое.',
          trailer: 'FAfR8omt-CY',
          trailerTitle: 'Midnight in Paris — официальный трейлер Sony Pictures Classics'
        },
        {
          title: 'Ноттинг Хилл', year: '1999',
          description: 'Владелец маленького книжного магазина случайно знакомится с кинозвездой. Тёплая романтическая история, которая начинается среди полок с путеводителями.',
          trailer: '4RI0QvaGoiI',
          trailerTitle: 'Notting Hill — трейлер фильма'
        },
        {
          title: 'Вам письмо', year: '1998',
          description: 'Владелица уютного книжного магазинчика и её деловой конкурент не знают, что уже стали близкими друзьями в анонимной переписке.',
          trailer: 'AKlhYZ-HqKs',
          trailerTitle: 'You\'ve Got Mail — трейлер Warner Bros. Rewind'
        }
      ]
    }
  ];

  function filmCard(film, index) {
    const trailer = film.trailer
      ? `<button class="film-trailer" type="button" data-film-trailer="${film.trailer}" data-film-title="${film.trailerTitle}" aria-expanded="false"><span aria-hidden="true">▶</span> Смотреть трейлер</button>`
      : `<a class="film-trailer film-trailer-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent(film.search)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> Найти трейлер <span aria-hidden="true">↗</span></a>`;
    return `<article class="film-entry" style="--film-order:${index}">
      <div class="film-entry-year">${film.year}</div>
      <div class="film-entry-copy"><h3>${film.title}</h3><p>${film.description}</p><div class="film-trailer-wrap">${trailer}</div></div>
    </article>`;
  }

  function render(popup) {
    const sections = categories.map((category, categoryIndex) => `
      <section class="film-category" aria-labelledby="film-category-${categoryIndex}">
        <h2 id="film-category-${categoryIndex}">${category.title}</h2>
        <div class="film-list">${category.films.map((film, index) => filmCard(film, index)).join('')}</div>
      </section>`).join('');

    popup('panel film-guide', `
      <div class="film-guide-top">
        <button class="film-guide-back" type="button" data-popup="about"><span aria-hidden="true">←</span> О клубе и встречах</button>
        <button class="close icon" type="button" data-film-guide-close aria-label="Закрыть подборку">×</button>
      </div>
      <header class="film-guide-hero">
        <img src="./assets/film-guide-cinema.webp" alt="Старый кинотеатр с афишами и светящейся вывеской CINEMA" width="1200" height="400">
        <div class="film-guide-hero-copy">
          <span class="film-guide-kicker">SHELF CARE · КИНОЗАЛ</span>
          <h2>Книги выходят <em>на экран</em></h2>
          <p>Фильмы для тех, кто любит истории не только читать, но и смотреть. Здесь литература — не фон, а настоящий герой.</p>
        </div>
      </header>
      <div class="film-guide-content">
        <div class="film-guide-note"><span aria-hidden="true">✦</span><p>Выбирай по настроению: книжное сообщество, тайна старого фолианта или история, где всё начинается с чтения вслух.</p></div>
        ${sections}
        <footer class="film-guide-footer"><span>Хорошие истории продолжаются.</span><span aria-hidden="true">✦</span></footer>
      </div>`);

    const dialog = document.querySelector('dialog');
    dialog?.querySelector('[data-film-guide-close]')?.addEventListener('click', () => dialog.close());
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-film-trailer]');
    if (!trigger) return;
    const wrap = trigger.closest('.film-trailer-wrap');
    const existing = wrap.querySelector('.film-trailer-player');
    if (existing) {
      existing.remove();
      trigger.setAttribute('aria-expanded', 'false');
      return;
    }
    const player = document.createElement('div');
    player.className = 'film-trailer-player';
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${trigger.dataset.filmTrailer}?autoplay=1&rel=0`;
    iframe.title = trigger.dataset.filmTitle || 'Трейлер фильма';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    player.append(iframe);
    trigger.setAttribute('aria-expanded', 'true');
    wrap.append(player);
  });

  window.ShelfcareFilmGuide = { render };
})();
