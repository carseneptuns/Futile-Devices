// Builds the La Foto keepsake on a canvas. The photo stays intact inside a print frame;
// type and ornaments sit around and just over its edge, never across the whole image.
const W = 1080
const H = 1350

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not load the photo.'))
    img.src = src
  })
}

function crosshair(g, x, y) {
  g.beginPath()
  g.moveTo(x - 14, y); g.lineTo(x + 14, y)
  g.moveTo(x, y - 14); g.lineTo(x, y + 14)
  g.stroke()
}

export async function composeLaFoto(imageUrl, { title, caption, dateText }) {
  await Promise.all([
    document.fonts.load('italic 300 120px "Cormorant Garamond"'),
    document.fonts.load('20px "Special Elite"'),
    document.fonts.load('16px "Jost"'),
  ])
  const img = await loadImage(imageUrl)

  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')

  // aged paper
  g.fillStyle = '#EFE3CB'
  g.fillRect(0, 0, W, H)
  for (let i = 0; i < 6000; i++) {
    g.fillStyle = `rgba(90,60,30,${Math.random() * 0.06})`
    g.fillRect(Math.random() * W, Math.random() * H, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5)
  }
  const edge = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.8)
  edge.addColorStop(0, 'rgba(120,80,40,0)')
  edge.addColorStop(1, 'rgba(120,80,40,0.22)')
  g.fillStyle = edge
  g.fillRect(0, 0, W, H)

  // photo in a white print border
  const fx = 90, fy = 90, fw = W - 180, fh = 980
  g.save()
  g.shadowColor = 'rgba(42,33,27,0.4)'
  g.shadowBlur = 40
  g.shadowOffsetY = 18
  g.fillStyle = '#FBF6EA'
  g.fillRect(fx - 16, fy - 16, fw + 32, fh + 32)
  g.restore()

  const s = Math.max(fw / img.width, fh / img.height)
  const sw = fw / s, sh = fh / s
  g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, fx, fy, fw, fh)

  // warm light leak from the top-left corner
  const leak = g.createLinearGradient(fx, fy, fx + fw * 0.7, fy + fh * 0.6)
  leak.addColorStop(0, 'rgba(231,166,107,0.35)')
  leak.addColorStop(1, 'rgba(231,166,107,0)')
  g.globalCompositeOperation = 'screen'
  g.fillStyle = leak
  g.fillRect(fx, fy, fw, fh)
  g.globalCompositeOperation = 'source-over'

  // sun rings in the corner
  g.strokeStyle = 'rgba(251,246,234,0.9)'
  g.lineWidth = 3
  g.beginPath(); g.arc(fx + fw - 120, fy + 120, 52, 0, Math.PI * 2); g.stroke()
  g.lineWidth = 1.5
  g.beginPath(); g.arc(fx + fw - 120, fy + 120, 72, 0, Math.PI * 2); g.stroke()

  // vertical frame number along the right edge of the photo
  g.save()
  g.translate(fx + fw + 52, fy + 20)
  g.rotate(Math.PI / 2)
  g.fillStyle = 'rgba(42,33,27,0.55)'
  g.font = '18px "Jost"'
  try { g.letterSpacing = '8px' } catch { /* older browsers */ }
  g.fillText('FUTILE DEVICES · LA FOTO · No. 36', 0, 0)
  g.restore()
  try { g.letterSpacing = '0px' } catch { /* noop */ }

  // title: fits the page width, rests across the photo's lower edge
  let size = 200
  const text = (title || 'La Foto').trim()
  do {
    g.font = `italic 300 ${size}px "Cormorant Garamond", serif`
    size -= 6
  } while (g.measureText(text).width > W - 200 && size > 60)
  g.fillStyle = '#B4573A'
  g.textBaseline = 'alphabetic'
  g.fillText(text, 100, fy + fh + 130)

  // caption and date
  g.fillStyle = '#2A211B'
  g.font = '26px "Special Elite"'
  const cap = (caption || '').trim()
  if (cap) g.fillText(cap.length > 54 ? `${cap.slice(0, 53)}…` : cap, 100, fy + fh + 190)

  g.fillStyle = '#6B6B3F'
  g.font = '20px "Jost"'
  g.textAlign = 'right'
  try { g.letterSpacing = '6px' } catch { /* noop */ }
  g.fillText((dateText || '').toUpperCase(), W - 100, fy + fh + 190)
  g.textAlign = 'left'
  try { g.letterSpacing = '0px' } catch { /* noop */ }

  // registration marks
  g.strokeStyle = 'rgba(42,33,27,0.45)'
  g.lineWidth = 1.5
  crosshair(g, 44, 44); crosshair(g, W - 44, 44); crosshair(g, 44, H - 44); crosshair(g, W - 44, H - 44)

  return c.toDataURL('image/jpeg', 0.92)
}
