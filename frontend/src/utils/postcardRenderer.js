
import { formatDate } from './format.js'

export const POSTCARD_WIDTH = 1800
export const POSTCARD_HEIGHT = 1200

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'
const CREAM = '#FFF9DC'

const TYPE = '"Courier Prime", "Courier New", monospace'
const SANS = '"Libre Franklin", Arial, sans-serif'
const SERIF = 'Georgia, "Times New Roman", serif'

export function loadPostcardFonts(text) {
  const sample = `Futile Devices Saluti dall'estate ${text}`

  return Promise.all(
    [
      `400 40px ${TYPE}`,
      `400 24px ${SANS}`,
      `500 40px ${SANS}`,
      `700 40px ${SANS}`,
      `italic 80px ${SERIF}`,
    ].map((font) => document.fonts.load(font, sample).catch(() => null)),
  )
}

function drawCover(ctx, image) {
  if (!image) {
    ctx.fillStyle = BLUE
    ctx.fillRect(0, 0, POSTCARD_WIDTH, POSTCARD_HEIGHT)
    return
  }

  const scale = Math.max(
    POSTCARD_WIDTH / image.naturalWidth,
    POSTCARD_HEIGHT / image.naturalHeight,
  )

  const width = image.naturalWidth * scale
  const height = image.naturalHeight * scale

  ctx.save()
  ctx.filter = 'saturate(0.88) contrast(0.98)'

  ctx.drawImage(
    image,
    (POSTCARD_WIDTH - width) / 2,
    (POSTCARD_HEIGHT - height) / 2,
    width,
    height,
  )

  ctx.restore()
}

function drawFallback(ctx) {
  ctx.fillStyle = BLUE
  ctx.fillRect(0, 0, POSTCARD_WIDTH, POSTCARD_HEIGHT)

  ctx.fillStyle = YELLOW
  ctx.font = `italic 100px ${SERIF}`
  ctx.fillText('A summer to remember.', 100, 600)
}

function drawGradients(ctx) {
  // Bottom gradient for readable typography.
  const bottom = ctx.createLinearGradient(
    0,
    430,
    0,
    POSTCARD_HEIGHT,
  )

  bottom.addColorStop(0, 'rgba(10, 25, 48, 0)')
  bottom.addColorStop(0.35, 'rgba(10, 25, 48, 0.30)')
  bottom.addColorStop(1, 'rgba(10, 25, 48, 0.88)')

  ctx.fillStyle = bottom
  ctx.fillRect(0, 0, POSTCARD_WIDTH, POSTCARD_HEIGHT)

  // Slightly darken the top for the small brand label.
  const top = ctx.createLinearGradient(0, 0, 0, 300)

  top.addColorStop(0, 'rgba(10, 25, 48, 0.45)')
  top.addColorStop(1, 'rgba(10, 25, 48, 0)')

  ctx.fillStyle = top
  ctx.fillRect(0, 0, POSTCARD_WIDTH, 300)
}

function wrap(ctx, text, maxWidth) {
  const lines = []

  for (const paragraph of text.split('\n')) {
    let line = ''

    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word

      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate
      } else {
        if (line) lines.push(line)

        line = ''

        for (const char of word) {
          if (
            ctx.measureText(line + char).width > maxWidth &&
            line
          ) {
            lines.push(line)
            line = ''
          }

          line += char
        }
      }
    }

    lines.push(line)
  }

  return lines
}

function fitStory(ctx, text, maxWidth, maxHeight) {
  for (let size = 34; size >= 18; size -= 2) {
    ctx.font = `400 ${size}px ${TYPE}`

    const lines = wrap(ctx, text, maxWidth)

    if (lines.length * size * 1.45 <= maxHeight) {
      return { size, lines }
    }
  }

  ctx.font = `400 18px ${TYPE}`

  return {
    size: 18,
    lines: wrap(ctx, text, maxWidth).slice(
      0,
      Math.floor(maxHeight / 26),
    ),
  }
}

function drawBrand(ctx) {
  ctx.save()

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'

  ctx.fillStyle = CREAM
  ctx.font = `700 27px ${SANS}`
  ctx.fillText('Futile Devices', 88, 105)

  ctx.fillStyle = YELLOW
  ctx.fillRect(88, 125, 42, 4)

  ctx.fillStyle = 'rgba(255,249,220,0.8)'
  ctx.font = `500 13px ${SANS}`
  ctx.letterSpacing = '4px'
  ctx.fillText('MEMORIES OF SUMMER', 88, 157)

  ctx.restore()
}

function drawStamp(ctx) {
  ctx.save()

  const x = POSTCARD_WIDTH - 225
  const y = 70

  ctx.translate(x + 65, y + 65)
  ctx.rotate(8 * Math.PI / 180)

  ctx.strokeStyle = YELLOW
  ctx.lineWidth = 2
  ctx.strokeRect(-65, -65, 130, 130)

  ctx.strokeStyle = 'rgba(243,230,77,0.5)'
  ctx.strokeRect(-57, -57, 114, 114)

  ctx.fillStyle = YELLOW
  ctx.textAlign = 'center'

  ctx.font = `700 33px ${SANS}`
  ctx.fillText('1983', 0, -4)

  ctx.font = `500 15px ${SANS}`
  ctx.fillText('ITALIA', 0, 25)

  ctx.restore()
}

function drawWatermark(ctx, side) {
  ctx.save()

  ctx.translate(
    side === 'left' ? 36 : POSTCARD_WIDTH - 36,
    POSTCARD_HEIGHT / 2,
  )

  ctx.rotate(-Math.PI / 2)

  ctx.fillStyle = 'rgba(255,249,220,0.65)'
  ctx.font = `500 15px ${SANS}`
  ctx.textAlign = 'center'

  ctx.fillText('FUTILE DEVICES · ESTATE 1983', 0, 0)

  ctx.restore()
}

function drawStory(ctx, story) {
  const text = story.trim()

  if (!text) return

  ctx.save()

  const { size, lines } = fitStory(
    ctx,
    text,
    850,
    120,
  )

  ctx.font = `400 ${size}px ${TYPE}`
  ctx.fillStyle = 'rgba(255,249,220,0.88)'
  ctx.textAlign = 'left'

  lines.forEach((line, index) => {
    ctx.fillText(line, 90, 925 + index * size * 1.45)
  })

  ctx.restore()
}

function drawSignature(ctx, creatorName, date) {
  ctx.save()

  const name = creatorName.trim() || 'Your name'

  ctx.textAlign = 'right'
  ctx.fillStyle = YELLOW

  let size = 39

  do {
    ctx.font = `italic ${size}px ${SERIF}`
    size -= 2
  } while (
    ctx.measureText(name).width > 650 &&
    size > 20
  )

  ctx.fillText(name, 1710, 1050)

  ctx.fillStyle = 'rgba(255,249,220,0.75)'
  ctx.font = `400 20px ${SANS}`
  ctx.fillText(formatDate(date), 1710, 1088)

  ctx.restore()
}

function drawTitle(ctx) {
  ctx.save()

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'

  ctx.fillStyle = CREAM
  ctx.font = `italic 106px ${SERIF}`
  ctx.fillText('Call Me By Your Name.', 90, 810)

  ctx.fillStyle = YELLOW
  ctx.fillRect(92, 845, 110, 5)

  ctx.restore()
}

function drawBottomDetails(ctx, card) {
  drawTitle(ctx)
  drawStory(ctx, card.story)

  ctx.save()

  ctx.fillStyle = 'rgba(255,249,220,0.7)'
  ctx.font = `500 16px ${SANS}`
  ctx.textAlign = 'left'
  ctx.fillText('A MEMORY FROM ITALY · SUMMER 1983', 90, 1100)

  ctx.restore()

  drawSignature(ctx, card.creatorName, card.date)
}

/** Main canvas renderer. */
export function drawPostcard(canvas, card) {
  canvas.width = POSTCARD_WIDTH
  canvas.height = POSTCARD_HEIGHT

  const ctx = canvas.getContext('2d')

  if (!ctx) return

  if (card.image) {
    drawCover(ctx, card.image)
  } else {
    drawFallback(ctx)
  }

  drawGradients(ctx)
  drawBrand(ctx)
  drawStamp(ctx)
  drawWatermark(ctx, card.watermarkSide)

  drawBottomDetails(ctx, card)
}
