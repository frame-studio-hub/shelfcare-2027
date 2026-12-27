// Mobile home and shelf share the same first-party theme preference and
// transition. A deferred local commit preserves the OLD frame even if
// the core preference save synchronously refreshes the signed-in home.
export function createMobileThemeSwitch({host,root,read,write,render,sync,reducedMotion}) {
 let requested=null,version=0,activeWave=null,cleanupTimer=null
 function clearWave(){
  clearTimeout(cleanupTimer)
  if(activeWave){activeWave.animation?.cancel();activeWave.node.remove();activeWave=null}
  host.removeAttribute('theme-changing')
 }
 function playFallback(rect,night){
  // The CSS transition handles colours. A low-opacity, pointer-transparent
  // sweep gives WebKit without View Transition API the same origin cue.
  const wave=document.createElement('div')
  wave.className='mobile-theme-wave'
  wave.dataset.to=night?'dark':'light'
  wave.setAttribute('aria-hidden','true')
  const bounds=host.getBoundingClientRect()
  const x=Math.max(0,Math.min(bounds.width,rect.left+rect.width/2-bounds.left))
  const y=Math.max(0,Math.min(bounds.height,rect.top+rect.height/2-bounds.top))
  const radius=Math.hypot(Math.max(x,bounds.width-x),Math.max(y,bounds.height-y))+4
  root.append(wave)
  const item=activeWave={node:wave,animation:null}
  if(typeof wave.animate==='function'){
   item.animation=wave.animate([
    {clipPath:'circle(0px at '+x+'px '+y+'px)',opacity:.22},
    {clipPath:'circle('+radius+'px at '+x+'px '+y+'px)',opacity:0}
   ],{duration:420,easing:'cubic-bezier(.22,.68,.24,1)',fill:'both'})
   item.animation.finished.catch(()=>{}).finally(()=>{if(activeWave===item)clearWave()})
  }else wave.style.opacity='0'
  cleanupTimer=setTimeout(()=>{if(activeWave===item)clearWave()},460)
 }
 return function toggle(origin){
  const dark=!(requested??!!read()),id=++version
  requested=dark
  // The origin button can be replaced by renderHome during the core's
  // synchronous account status event. Retain only its on-screen geometry.
  const rect=origin?.getBoundingClientRect?.()||{x:innerWidth*.9,y:innerHeight*.12,left:innerWidth*.9,top:innerHeight*.12,width:1,height:1}
  const anchor={closest:()=>null,getBoundingClientRect:()=>rect}
  const fallback=()=>!reducedMotion()&&!host.hasAttribute('full')&&(typeof document.startViewTransition!=='function'||matchMedia('(max-width:700px)').matches||(/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg|OPR/.test(navigator.userAgent)))
  clearWave()
  if(fallback()){
   host.setAttribute('theme-changing','')
   // Establish the previous computed colours before applying the next theme.
   root.querySelector('.layout')?.getBoundingClientRect()
  }
  let applied=false
  const apply=()=>{
   if(id!==version||applied)return
   applied=true
   const changed=host.hasAttribute('dark')!==dark
   // The core writes the shared preference first, but the shadow UI commits
   // only here, inside the ViewTransition callback or its synchronous fallback.
   write(dark);requested=null;render()
   if(changed&&fallback())playFallback(rect,dark)
   else if(host.hasAttribute('theme-changing'))clearWave()
  }
  try{sync(anchor,dark,apply)}
  catch(error){apply()}
 }
}
