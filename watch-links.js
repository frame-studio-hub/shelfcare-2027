const WATCH_PAGES={
  0:{url:'https://kinogo-films.vip/82771-sluzhba-dostavki-knig.html',label:'Смотреть экранизацию ↗'},
  4:{url:'https://kinogo-films.vip/40688-krestnyj-otec.html',label:'Смотреть экранизацию ↗'},
  16:{url:'https://kinogo-films.vip/91125-k-vostoku-ot-jedema.html',label:'Смотреть экранизацию ↗'},
  17:{url:'https://kinogo-films.vip/38984-dolores-kljejborn.html',label:'Смотреть экранизацию ↗'},
  18:'https://www.justwatch.com/us/movie/disneys-34-the-hunchback-of-notre-dame',
  19:'https://www.justwatch.com/us/tv-show/beartown',
  21:'https://www.justwatch.com/us/movie/being-julia',
  23:{url:'https://kinogo-films.vip/18381-divnyj-novyj-mir.html',label:'Смотреть экранизацию ↗'}
}

const SOLARIS_ADAPTATIONS=[
  {year:1968,country:'СССР',director:'Борис Ниренбург и Лидия Ишимбаева',description:'Двухсерийный телеспектакль по роману Станислава Лема.',links:[{label:'Серия 1 · Гостелерадиофонд ↗',url:'https://www.youtube.com/watch?v=JormFnrTpqo'},{label:'Серия 2 · Гостелерадиофонд ↗',url:'https://www.youtube.com/watch?v=4UkypmD_wc0'}]},
  {year:1972,country:'СССР',director:'Андрей Тарковский',description:'Классическая экранизация романа Станислава Лема.',links:[{label:'Смотреть экранизацию ↗',url:'https://kinogo-films.vip/28834-soljaris.html',catalog:'kinogo'}]},
  {year:2002,country:'США',director:'Стивен Содерберг',description:'Научно-фантастическая драма по мотивам романа Станислава Лема.',links:[{label:'Смотреть экранизацию ↗',url:'https://kinogo-films.vip/28834-soljaris.html',catalog:'kinogo'}]}
]

function addSolarisAdaptations(section){
  if(section.dataset.solarisAdaptationsAdded==='true')return
  const panel=section.querySelector('[data-book-context-panel="films"]')
  const empty=panel?.querySelector('.book-context-empty')
  if(!panel||!empty)return
  const list=document.createElement('div')
  list.innerHTML=SOLARIS_ADAPTATIONS.map(film=>`<article class="book-context-film" data-book-adaptation><div class="book-context-film-meta"><span>${film.year===1968?'Телеспектакль':'Фильм'} · ${film.year}</span></div><h4>Солярис</h4><p class="book-context-original">Solaris</p><p class="book-context-credits">${film.country}<br>Режиссёр: ${film.director}</p><p>${film.description}</p><div class="book-context-sources">${film.links.map(link=>`<a class="book-watch-link" ${link.catalog?`data-watch-catalog="${link.catalog}"`:''} href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`).join('')}</div></article>`).join('')
  empty.replaceWith(...list.children)
  section.dataset.solarisAdaptationsAdded='true'
}

function addWatchLinks(section){
  if(!(section instanceof HTMLElement))return
  const id=section.dataset.bookContext
  if(id==='7')addSolarisAdaptations(section)
  const panel=section.querySelector('[data-book-context-panel="films"]')
  if(!panel)return
  const watch=WATCH_PAGES[id]
  if(watch){
    const url=typeof watch==='string'?watch:watch.url
    const label=typeof watch==='string'?'Где посмотреть ↗':watch.label
    const catalog=typeof watch==='string'?'justwatch':'kinogo'
    for(const film of panel.querySelectorAll('[data-book-adaptation]')){
      const sources=film.querySelector('.book-context-sources')
      if(!sources||sources.querySelector(`[data-watch-catalog="${catalog}"]`))continue
      const title=film.querySelector('h4')?.textContent?.trim()||'экранизацию'
      const link=document.createElement('a')
      link.className='book-watch-link'
      link.dataset.watchCatalog=catalog
      link.href=url
      link.target='_blank'
      link.rel='noopener noreferrer'
      link.textContent=label
      link.setAttribute('aria-label',`Проверить, где посмотреть: ${title}`)
      sources.append(link)
    }
  }
  if(!panel.querySelector('.book-watch-note')){
    const note=document.createElement('p')
    note.className='book-context-footnote book-watch-note'
    note.textContent='Ссылки ведут в каталоги просмотра и официальный архив. Доступность фильмов на стримингах зависит от страны и может меняться.'
    panel.append(note)
  }
}

function update(){
  document.querySelectorAll('[data-book-context]').forEach(addWatchLinks)
}

const observer=new MutationObserver(update)
observer.observe(document.documentElement,{childList:true,subtree:true})
update()
