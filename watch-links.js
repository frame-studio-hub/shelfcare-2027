const WATCH_PAGES={
  0:'https://www.justwatch.com/us/movie/der-buchspazierer-2024',
  4:'https://www.justwatch.com/us/movie/the-godfather-part-i',
  16:'https://www.justwatch.com/us/movie/east-of-eden',
  17:'https://www.justwatch.com/us/movie/dolores-claiborne',
  18:'https://www.justwatch.com/us/movie/disneys-34-the-hunchback-of-notre-dame',
  19:'https://www.justwatch.com/us/tv-show/beartown',
  21:'https://www.justwatch.com/us/movie/being-julia',
  23:'https://www.justwatch.com/us/tv-show/brave-new-world'
}

const SOLARIS_ADAPTATIONS=[
  {year:1972,country:'СССР',director:'Андрей Тарковский',url:'https://www.justwatch.com/us/movie/solyaris',description:'Классическая экранизация романа Станислава Лема.'},
  {year:2002,country:'США',director:'Стивен Содерберг',url:'https://www.justwatch.com/us/movie/solaris',description:'Научно-фантастическая драма по мотивам романа Станислава Лема.'}
]

function addSolarisAdaptations(section){
  if(section.dataset.solarisAdaptationsAdded==='true')return
  const panel=section.querySelector('[data-book-context-panel="films"]')
  const empty=panel?.querySelector('.book-context-empty')
  if(!panel||!empty)return
  const list=document.createElement('div')
  list.innerHTML=SOLARIS_ADAPTATIONS.map(film=>`<article class="book-context-film"><div class="book-context-film-meta"><span>Фильм · ${film.year}</span></div><h4>Солярис</h4><p class="book-context-original">Solaris</p><p class="book-context-credits">${film.country}<br>Режиссёр: ${film.director}</p><p>${film.description}</p><div class="book-context-sources"><a class="book-watch-link" data-watch-catalog="justwatch" href="${film.url}" target="_blank" rel="noopener noreferrer" aria-label="Проверить, где посмотреть фильм «Солярис», ${film.year} года">Где посмотреть ↗</a></div></article>`).join('')
  empty.replaceWith(...list.children)
  section.dataset.solarisAdaptationsAdded='true'
}

function addWatchLinks(section){
  if(!(section instanceof HTMLElement))return
  const id=section.dataset.bookContext
  if(id==='7')addSolarisAdaptations(section)
  const panel=section.querySelector('[data-book-context-panel="films"]')
  if(!panel)return
  const url=WATCH_PAGES[id]
  if(url){
    for(const film of panel.querySelectorAll('[data-book-adaptation]')){
      const sources=film.querySelector('.book-context-sources')
      if(!sources||sources.querySelector('[data-watch-catalog="justwatch"]'))continue
      const title=film.querySelector('h4')?.textContent?.trim()||'экранизацию'
      const link=document.createElement('a')
      link.className='book-watch-link'
      link.dataset.watchCatalog='justwatch'
      link.href=url
      link.target='_blank'
      link.rel='noopener noreferrer'
      link.textContent='Где посмотреть ↗'
      link.setAttribute('aria-label',`Проверить, где посмотреть: ${title}`)
      sources.append(link)
    }
  }
  if(!panel.querySelector('.book-watch-note')){
    const note=document.createElement('p')
    note.className='book-context-footnote book-watch-note'
    note.textContent='Ссылка открывает каталог JustWatch. Доступность зависит от страны и может меняться.'
    panel.append(note)
  }
}

function update(){
  document.querySelectorAll('[data-book-context]').forEach(addWatchLinks)
}

const observer=new MutationObserver(update)
observer.observe(document.documentElement,{childList:true,subtree:true})
update()
