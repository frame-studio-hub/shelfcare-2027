import paths from './glyphs.js'
export function icon(name, size = 22) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    paths[name] +
    '</svg>'
  )
}
export const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
export const button = (action, glyph, label, cl = 'ic') =>
  '<button class="' +
  cl +
  '" data-act="' +
  esc(action) +
  '" aria-label="' +
  esc(label) +
  '" title="' +
  esc(label) +
  '">' +
  icon(glyph) +
  '</button>'
export const pref = (key, fallback = null, store = localStorage) => {
  try {
    return JSON.parse(store.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}
export const set = (key, value, store = localStorage) => {
  try {
    store.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
export const session = () =>
  pref('shelfcare.account.session.v1') || pref('shelfcare.account.session.v1', null, sessionStorage)
export const personal = (name) => 'sc.mobile.' + (session()?.user?.id || 'guest') + '.' + name
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export function swipe(el, cb) {
  let start
  el.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true },
  )
  el.addEventListener('touchcancel', () => (start = null))
  el.addEventListener(
    'touchend',
    (e) => {
      if (!start) return
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY
      start = null
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) cb(Math.sign(dx), e.target)
    },
    { passive: true },
  )
}

// Isolate device-only reading data by active account. Preserve the legacy guest keys.
let readerIdentity
window.addEventListener('shelfcare:account', e => {
  const id = e.detail?.user?.id
  readerIdentity = typeof id === 'string' && id ? id : null
})
export function readerLocalKey(name, verifiedId = readerIdentity) {
  let id = verifiedId
  if (id === undefined) {
    const auth = session()
    // Before the core publishes its verified identity, use only a well-formed cached session.
    id = typeof auth?.token === 'string' && auth.token.length >= 32 && typeof auth?.user?.id === 'string' ? auth.user.id : null
  }
  return typeof id === 'string' && id ? name + '.account.' + encodeURIComponent(id) : name
}
