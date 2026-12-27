import { icon, esc } from './ui.js'

const limit = 600 * 1024
export const labels = {
  image: 'Фото',
  video: 'Видео',
  voice: 'Голосовое',
  videoNote: 'Видеокружок',
  file: 'Документ',
}
export async function prepare(blob, kind) {
  if (kind === 'image') {
    const bitmap = await createImageBitmap(blob)
    const canvas = document.createElement('canvas'),
      scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height))
    canvas.width = bitmap.width * scale
    canvas.height = bitmap.height * scale
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    for (const quality of [0.84, 0.65, 0.43, 0.28]) {
      blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
      if (blob?.size <= limit) break
    }
  }
  if (!blob?.size) throw Error('Не удалось получить запись.')
  if (blob.size > limit) throw Error('Файл больше 600 КБ. Выберите меньший файл или сократите запись.')
  const mimeType = blob.type.split(';')[0]
  if (!['image/jpeg', 'audio/mp4', 'video/mp4', 'text/plain', 'application/pdf'].includes(mimeType))
    throw Error('Выберите фото, MP4, PDF или TXT.')
  const dataBase64 = await new Promise((ok, fail) => {
    const reader = new FileReader()
    reader.onload = () => ok(reader.result.split(',')[1])
    reader.onerror = () => fail(Error('Не удалось прочитать файл.'))
    reader.readAsDataURL(blob)
  })
  return { blob, wire: { kind, mimeType, dataBase64 } }
}
const attachmentTypes = {
  image: ['image/jpeg', 'image/png', 'image/webp'],
  voice: ['audio/mp4'],
  video: ['video/mp4'],
  videoNote: ['video/mp4'],
  file: ['application/pdf', 'text/plain'],
}
export function validateAttachment(blob, kind) {
  const allowed = Object.hasOwn(attachmentTypes, kind) && attachmentTypes[kind]
  if (!blob || !Number.isInteger(blob.size) || blob.size < 1 || blob.size > limit ||
      !allowed || !allowed.includes(String(blob.type).toLowerCase().split(';')[0]))
    throw Error('Неподдерживаемый тип или размер вложения.')
}
export function display(blob, kind, url) {
  if (!url.startsWith('blob:')) throw Error('Недопустимый адрес вложения.')
  if (kind === 'image') return `<img class="sentphoto" src="${url}" alt="Фото">`
  if (kind === 'voice') return `<audio controls preload="metadata" src="${url}"></audio>`
  if (kind === 'file')
    return `<a href="${url}" download="Shelfcare.${blob.type.includes('pdf') ? 'pdf' : 'txt'}">${icon('download', 16)} Скачать файл</a>`
  return `<video class="${kind === 'videoNote' ? 'round' : ''}" src="${url}" controls playsinline preload="metadata"></video>`
}
export async function capture(kind, area, onDone, onError, signal) {
  const video = kind === 'videoNote',
    mimeType = video ? 'video/mp4' : 'audio/mp4'
  if (!window.MediaRecorder?.isTypeSupported(mimeType) || !navigator.mediaDevices?.getUserMedia) {
    onError('Для записи нужен доступ к камере или микрофону и поддержка MP4. Можно выбрать готовый файл.')
    return
  }
  let stream,
    recorder,
    clock,
    cancelled = false
  const stop = () => {
    clearInterval(clock)
    stream?.getTracks().forEach((t) => t.stop())
    area.replaceChildren()
    area.hidden = true
  }
  function cancel() {
    cancelled = true
    if (recorder && recorder.state !== 'inactive') recorder.stop()
    stop()
  }
  signal.addEventListener('abort', cancel, { once: true })
  area.hidden = false
  area.innerHTML = '<span>Ждём разрешения…</span><button>Отмена</button>'
  area.querySelector('button').onclick = cancel
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: video ? { facingMode: 'user', width: 320, height: 320, frameRate: 15 } : false,
    })
    if (cancelled) {
      stop()
      return
    }
    const chunks = []
    recorder = new MediaRecorder(stream, {
      mimeType,
      audioBitsPerSecond: 48000,
      videoBitsPerSecond: 260000,
    })
    area.innerHTML =
      (video ? '<video playsinline muted autoplay class="round"></video>' : '') +
      `<button aria-label="Отменить запись">${icon('trash-2')}</button><time>0:00</time><button aria-label="Пауза">Ⅱ</button><button aria-label="Завершить запись">${icon('square')}</button>`
    if (video) {
      const view = area.querySelector('video')
      view.muted = true
      view.srcObject = stream
    }
    let secs = 0,
      bytes = 0
    const [discard, pause, end] = area.querySelectorAll('button')
    discard.onclick = cancel
    pause.onclick = () => {
      if (recorder.state === 'paused') {
        recorder.resume()
        pause.innerHTML = 'Ⅱ'
      } else {
        recorder.pause()
        pause.innerHTML = icon('play')
      }
    }
    end.onclick = () => {
      if (recorder.state !== 'inactive') recorder.stop()
    }
    recorder.ondataavailable = ({ data }) => {
      chunks.push(data)
      bytes += data.size
      if (bytes > limit * 0.84) end.click()
    }
    recorder.onstop = () => {
      stop()
      if (!cancelled) onDone(new Blob(chunks, { type: mimeType }), kind)
    }
    recorder.onerror = () => {
      cancel()
      onError('Запись прервалась. Попробуйте ещё раз.')
    }
    recorder.start(500)
    clock = setInterval(() => {
      if (recorder.state !== 'recording') return
      secs++
      area.querySelector('time').textContent =
        Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0')
      if (secs >= (video ? 11 : 65)) end.click()
    }, 1000)
  } catch {
    stop()
    if (!cancelled) onError('Нет доступа к записи. Проверьте разрешения камеры и микрофона.')
  }
}
