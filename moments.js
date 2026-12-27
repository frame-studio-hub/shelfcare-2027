export function moments(showToast) {
  const camera = document.querySelector('#app-camera-dialog')
  const plus = document.querySelector('#app-plus-dialog')
  const photoInput = document.querySelector('#app-photo-input')
  const preview = document.querySelector('.app-photo-preview')
  const photoEmpty = document.querySelector('.app-photo-empty')
  const sharePhoto = document.querySelector('[data-photo-share]')
  const savePhoto = document.querySelector('[data-photo-save]')
  const filters = {
    none: 'none',
    warm: 'sepia(.16) saturate(1.17) contrast(1.02)',
    paper: 'sepia(.3) saturate(.88) brightness(1.04)',
    ink: 'grayscale(.78) contrast(1.1)',
  }
  let selectedFilter = 'none'
  let photoUrl = ''
  let currentImage = null
  document
    .querySelectorAll('[data-camera-close]')
    .forEach((button) => button.addEventListener('click', () => camera.close()))
  camera.addEventListener('click', (event) => {
    if (event.target === camera) camera.close()
  })
  document
    .querySelectorAll('[data-plus-info]')
    .forEach((button) => button.addEventListener('click', () => plus.showModal()))
  document
    .querySelectorAll('[data-plus-close]')
    .forEach((button) => button.addEventListener('click', () => plus.close()))
  plus.addEventListener('click', (event) => {
    if (event.target === plus) plus.close()
  })

  photoInput.addEventListener('change', () => {
    const file = photoInput.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    photoUrl = URL.createObjectURL(file)
    preview.src = photoUrl
    preview.hidden = false
    photoEmpty.hidden = true
    currentImage = file
    preview.style.filter = filters[selectedFilter]
    sharePhoto.disabled = false
    savePhoto.disabled = false
  })

  document.querySelectorAll('.app-filter[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedFilter = button.dataset.filter
      document
        .querySelectorAll('.app-filter')
        .forEach((filter) => filter.classList.toggle('is-selected', filter === button))
      preview.style.filter = filters[selectedFilter]
    })
  })

  const filteredBlob = () =>
    new Promise((resolve, reject) => {
      if (!currentImage || !preview.naturalWidth) return reject(new Error('Сначала выбери фотографию.'))
      const canvas = document.createElement('canvas')
      const maxSide = 3000
      const scale = Math.min(1, maxSide / Math.max(preview.naturalWidth, preview.naturalHeight))
      canvas.width = Math.max(1, Math.round(preview.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(preview.naturalHeight * scale))
      const context = canvas.getContext('2d')
      if (!context) return reject(new Error('Не удалось обработать изображение.'))
      const canFilter = 'filter' in context
      if (canFilter) context.filter = filters[selectedFilter]
      context.drawImage(preview, 0, 0, canvas.width, canvas.height)
      if (!canFilter && selectedFilter !== 'none') {
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height),
          data = pixels.data
        for (let i = 0; i < data.length; i += 4) {
          const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
          if (selectedFilter === 'ink') {
            for (let j = 0; j < 3; j++) data[i + j] = 0.2 * data[i + j] + 0.9 * l - 12
          } else {
            const paper = selectedFilter === 'paper'
            data[i] = data[i] * (paper ? 0.72 : 0.9) + l * (paper ? 0.4 : 0.18)
            data[i + 1] = data[i + 1] * (paper ? 0.72 : 0.94) + l * (paper ? 0.32 : 0.08)
            data[i + 2] = data[i + 2] * (paper ? 0.72 : 0.91) + l * (paper ? 0.16 : 0.02)
          }
        }
        context.putImageData(pixels, 0, 0)
      }
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('Не удалось подготовить фото.'))),
        'image/jpeg',
        0.91,
      )
    })

  savePhoto.addEventListener('click', async () => {
    try {
      const blob = await filteredBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'shelfcare-moment.jpg'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
      showToast('Карточка готова к сохранению.')
    } catch (error) {
      showToast(error.message || 'Не удалось сохранить фото.')
    }
  })

  sharePhoto.addEventListener('click', async () => {
    try {
      const blob = await filteredBlob()
      const file = new File([blob], 'shelfcare-moment.jpg', { type: 'image/jpeg' })
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({
          title: 'Мой читательский момент · Shelfcare',
          text: 'Книжная пауза с Shelfcare',
          files: [file],
        })
      } else {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'shelfcare-moment.jpg'
        link.click()
        setTimeout(() => URL.revokeObjectURL(url), 1500)
        showToast('Фото скачано — теперь его можно прикрепить в чате.')
      }
    } catch (error) {
      if (error.name !== 'AbortError') showToast(error.message || 'Не удалось подготовить фото.')
    }
  })
}
