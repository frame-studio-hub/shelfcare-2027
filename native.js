// The site API has a browser origin allowlist. The bundled iOS client uses URLSession.
;(() => {
  if (!AbortSignal.any)
    AbortSignal.any = (signals) => {
      const controller = new AbortController()
      for (const s of signals) {
        if (s.aborted) {
          controller.abort(s.reason)
          break
        }
        s.addEventListener('abort', () => controller.abort(s.reason), {
          once: true,
          signal: controller.signal,
        })
      }
      return controller.signal
    }
  const bridge = window.webkit?.messageHandlers?.club
  if (!bridge) return
  const original = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input, location.href)
    if (
      url.origin !== 'https://shelfcare-accounts-preview.slatinakim9.workers.dev' ||
      !url.pathname.startsWith('/v1/')
    )
      return original(input, init)
    const req = new Request(input, init)
    const body = req.body ? await req.text() : typeof init?.body === 'string' ? init.body : null
    if (req.signal.aborted) throw req.signal.reason
    const reply = await bridge.postMessage({
      url: url.href,
      method: req.method,
      headers: Object.fromEntries(req.headers),
      body,
    })
    if (req.signal.aborted) throw req.signal.reason
    const data = reply.data ? Uint8Array.from(atob(reply.data), (c) => c.charCodeAt(0)) : null
    return new Response(data, { status: reply.status, headers: reply.headers })
  }
  const downloadable = (a) => a?.hasAttribute('download') && /^(blob:|data:)/.test(a.href)
  const save = async (a) => {
    const file = await (await original(a.href)).blob()
    const reader = new FileReader()
    reader.onload = () =>
      window.webkit.messageHandlers.save.postMessage({
        name: a.download,
        data: reader.result.split(',')[1],
      })
    reader.readAsDataURL(file)
  }
  // Existing exports create detached anchors, so they never bubble to document.
  const click = HTMLAnchorElement.prototype.click
  HTMLAnchorElement.prototype.click = function () {
    if (downloadable(this)) return void save(this)
    return click.call(this)
  }
  document.addEventListener(
    'click',
    (e) => {
      const link = e.composedPath().find((a) => a instanceof HTMLAnchorElement)
      if (downloadable(link)) {
        e.preventDefault()
        save(link)
      }
    },
    true,
  )
})()
