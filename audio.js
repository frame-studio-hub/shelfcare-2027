import {icon,esc} from './ui.js'
import {renderReadingShelf} from './reading-audio.js'

// The only music gallery is the 24 curated albums. Previously imported files are
// retained in the separate audio storage manager. Public-domain audiobooks stay
// reachable from a separate, collapsed panel and the reading room.
export function audioShelf(page,{head}) {
  let books=[]
  function render(){
    page.innerHTML=head('Аудио')+'<section class="sc-reading-shelf"></section>'+
      '<details class="sc-audiobook-disclosure"><summary>Аудиокниги · LibriVox <small>3 книги · English</small></summary>'+
      [6,10,18].filter(id=>books[id]).map(id=>'<button class="row" data-act="listen:'+id+'" aria-label="Слушать аудиокнигу: '+esc(books[id].title)+'"><span>'+esc(books[id].title)+'</span>'+icon('arrow-up-right',16)+'</button>').join('')+
      '</details>'
    renderReadingShelf(page.querySelector('.sc-reading-shelf'))
  }
  return {open(){render();page.scrollTop=0},init(_legacy,catalog){books=catalog}}
}
