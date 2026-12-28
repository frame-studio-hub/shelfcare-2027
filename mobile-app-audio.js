// Compatibility for the dormant older app-shell layout. Uses the same curated
// album UI and storage; does not expose the retired short-playlist surfaces.
const shell=document.querySelector('#app-shell')
if(shell){
  const target=shell.querySelector('.app-audio-books')
  const former=shell.querySelector('.app-audio-detail')
  if(former){former.hidden=true;former.replaceChildren()}
  import('./reading-audio.js').then(m=>{if(target)m.renderReadingShelf(target)}).catch(()=>{})
}
