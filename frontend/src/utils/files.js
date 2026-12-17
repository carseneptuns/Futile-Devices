export const MAX_UPLOAD_BYTES = 7.5 * 1024 * 1024
export const ACCEPTED_IMAGES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const canvasToBlob = (canvas, type = 'image/png') =>
  new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('The image could not be created.'))),
      type,
      0.92,
    )
  })

export const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image()
    if (/^https?:/.test(src)) image.crossOrigin = 'use-credentials'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('That image could not be loaded.'))
    image.src = src
  })
