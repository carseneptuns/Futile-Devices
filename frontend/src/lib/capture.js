import html2canvas from 'html2canvas'

// Render a fixed-size element (inside a CSS-scaled stage) to a PNG data URL.
export async function captureElement(el, { width, height, scale = 2, onclone } = {}) {
  if (document.fonts?.ready) await document.fonts.ready
  const canvas = await html2canvas(el, {
    scale,
    width,
    height,
    windowWidth: width,
    windowHeight: height,
    useCORS: true,
    backgroundColor: null,
    logging: false,
    onclone: (doc, clone) => {
      clone.style.transform = 'none'
      clone.style.transformOrigin = '0 0'
      onclone?.(doc, clone)
    },
  })
  return canvas.toDataURL('image/png')
}

export function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function slugify(text, fallback = 'untitled') {
  return (
    String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || fallback
  )
}
