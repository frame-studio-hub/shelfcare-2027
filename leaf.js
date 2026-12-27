import {reduced} from './ui.js'

// The text engine renders the adjacent page without changing selection or progress.
// Only a completed turn calls the original pagination function.
export function paperTurn(view, number, closeTools) {
  let drag, leaf, raf = 0, progress = 0
  const abort = new AbortController()
  const listen = (name,fn)=>view.addEventListener(name,fn,{signal:abort.signal})
  const allowed = dir => +number.value + dir >= 1 && +number.value + dir <= +number.max
  function clear() {
    cancelAnimationFrame(raf)
    leaf?.layer.remove()
    leaf = drag = null
    view.classList.remove('turning')
  }
  function begin(dir) {
    if (!allowed(dir) || !view.previewLeaf || reduced()) return false
    closeTools()
    const layer = document.createElement('div')
    layer.className = 'leaf-stack'
    layer.setAttribute('aria-hidden','true')
    layer.inert = true
    const r = view.getBoundingClientRect(), parent = view.parentNode.getBoundingClientRect()
    Object.assign(layer.style,{left:(r.left-parent.left)+'px',top:(r.top-parent.top)+'px',width:r.width+'px',height:r.height+'px'})
    function copy(preview) {
      const paper = view.cloneNode(false)
      paper.removeAttribute('id')
      paper.tabIndex = -1
      const text = view.querySelector('.room-text').cloneNode(!preview)
      if (preview) view.previewLeaf(dir,text)
      paper.append(text)
      paper.classList.add('paper-copy')
      paper.style.cssText += ';position:absolute!important;inset:0!important;overflow:hidden!important;height:100%!important;animation:none!important'
      text.style.setProperty('animation','none','important')
      return paper
    }
    const next = copy(true), front = copy(false)
    const shade = document.createElement('div'), fold = document.createElement('div')
    shade.className='leaf-shade'
    fold.className='leaf-fold'
    const back=copy(false)
    fold.append(back)
    layer.append(next,shade,front,fold)
    view.after(layer)
    front.scrollTop=back.scrollTop=view.scrollTop
    view.classList.add('turning')
    leaf = {dir,layer,front,back,shade,fold,width:r.width,height:r.height,page:number.value}
    paint(0)
    return true
  }
  function paint(t) {
    progress=t
    const {front,back,shade,fold,dir,width}=leaf
    const curl=Math.sin(t*Math.PI)
    const edge=dir===1?1-t:t
    const tilt=Math.min(.035*curl,t,1-t)*dir
    const upper=(edge+tilt)*100+'%',lower=(edge-tilt)*100+'%'
    front.style.clipPath=dir===1?'polygon(0 0,'+upper+' 0,'+lower+' 100%,0 100%)':'polygon('+upper+' 0,100% 0,100% 100%,'+lower+' 100%)'
    const x=edge*width, bend=Math.min(width*.245,104)*curl
    const angle=Math.atan(2*tilt*width/leaf.height)
    const at='translate3d('+x+'px,0,0) rotate('+angle+'rad) scaleX('+dir+')'
    shade.style.transform=at
    shade.style.opacity=curl*.38
    fold.style.transform=at+' translateX(-100%)'
    fold.style.width=bend+'px'
    fold.style.opacity=Math.min(1,curl*9)
    back.style.width=width+'px'
    back.style.maxWidth='none'
    back.style.transformOrigin='left center'
    back.style.transform='translateX('+(bend+dir*x)+'px) scaleX('+(-dir)+')'
  }
  function animate(target, done) {
    cancelAnimationFrame(raf)
    const start=performance.now(), from=progress
    const ms=150+270*Math.abs(target-from)
    const frame=now=>{
      if (!leaf || leaf.page!==number.value || !view.isConnected) return clear()
      const t=Math.min(1,Math.max(0,(now-start)/ms))
      paint(from+(target-from)*(1-Math.pow(1-t,2.4)))
      if(t<1) raf=requestAnimationFrame(frame)
      else {clear();done?.()}
    }
    raf=requestAnimationFrame(frame)
  }
  view.turnLeaf=(dir,commit)=>{
    if (reduced()) return false
    if(leaf) return true
    if(!begin(dir))return false
    animate(1,commit)
    return true
  }
  listen('pointerdown',e=>{
    if (!e.isPrimary || e.button || leaf || !window.getSelection()?.isCollapsed || e.target.closest('button,input,a,mark')) return
    if(e.pointerType==='mouse' && e.shiftKey)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}
  })
  listen('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    const dx=drag.x-e.clientX,dy=drag.y-e.clientY
    if (!drag.dir) {
      if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
      if(Math.abs(dx)<1.25*Math.abs(dy)||!window.getSelection()?.isCollapsed||!allowed(Math.sign(dx)))return clear()
      drag.dir=Math.sign(dx)
      view.setPointerCapture(e.pointerId)
      if(!reduced()&&!begin(drag.dir))return clear()
    }
    if(leaf)paint(Math.max(0,Math.min(1,dx*drag.dir/(leaf.width*.84))))
  })
  function end(e) {
    if(drag?.id!==e.pointerId || (e.type==='lostpointercapture' && e.target!==view))return
    const {x,t,dir}=drag
    drag=null
    if(!dir)return
    const dx=(x-e.clientX)*dir
    const commit=e.type==='pointerup' && (dx>view.clientWidth*.26 || (dx>28&&dx/Math.max(1,e.timeStamp-t)>.39))
    const turn=()=>view.commitLeaf(dir)
    if(leaf)animate(commit?1:0,commit?turn:null)
    else if(commit)turn()
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(type,end)
  window.addEventListener('resize',clear,{signal:abort.signal})
  return ()=>{clear();abort.abort();delete view.turnLeaf}
}
