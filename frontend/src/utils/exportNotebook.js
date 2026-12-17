
import {
  drawPaper,
  drawStroke,
  LINE_HEIGHT,
  PAGE_HEIGHT,
  PAGE_WIDTH,
  TEXT_TOP,
} from './drawing.js'

import { canvasToBlob } from './files.js'

const SCALE = 3
const TYPE = '"Courier Prime", "Courier New", monospace'

const TITLE_TOP = 43
const WRITING_TOP = TEXT_TOP + 34
const WRITING_HEIGHT = LINE_HEIGHT * 19

function layer() {
  const canvas = document.createElement('canvas')

  canvas.width = PAGE_WIDTH * SCALE
  canvas.height = PAGE_HEIGHT * SCALE

  const ctx = canvas.getContext('2d')
  ctx.scale(SCALE, SCALE)

  return { canvas, ctx }
}

/** Reads the actual line breaks created by the browser. */
function visualLines(node) {
  const lineHeight = parseFloat(getComputedStyle(node).lineHeight)
  const top = node.getBoundingClientRect().top

  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  const lines = []

  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    let offset = 0

    for (const char of text.data) {
      range.setStart(text, offset)
      offset += char.length
      range.setEnd(text, offset)

      const rect = range.getClientRects()[0]

      if (char === '\n' || !rect) continue

      const index = Math.max(
        0,
        Math.floor(
          (rect.top + rect.height / 2 - top) / lineHeight,
        ),
      )

      lines[index] = (lines[index] || '') + char
    }
  }

  return lines
}

/** Places text on the same baseline as the browser. */
function baseline(ctx, boxTop, boxHeight) {
  const {
    fontBoundingBoxAscent: up,
    fontBoundingBoxDescent: down,
  } = ctx.measureText('Hg')

  return boxTop + (boxHeight - (up + down)) / 2 + up
}

/** Composes paper, title, text, watermark and drawing into one PNG. */
export async function exportNotebook(
  page,
  { title, strokes, background },
) {
  await document.fonts.ready

  const textNode = page.querySelector('[role="textbox"]')
  const lines = visualLines(textNode)

  const { canvas, ctx } = layer()

  // PAPER
  drawPaper(ctx, background)

  // TITLE
  ctx.fillStyle = '#164F9C'
  ctx.font = `700 20px ${TYPE}`

  ctx.save()
  ctx.beginPath()
  ctx.rect(60, TITLE_TOP, 436, 40)
  ctx.clip()

  ctx.fillText(
    title,
    60,
    baseline(ctx, TITLE_TOP, 36),
  )

  ctx.restore()

  // JOURNAL TEXT
  ctx.fillStyle = '#244D7D'
  ctx.font = `400 17px ${TYPE}`

  lines.forEach((line, index) => {
    if (!line) return

    const y = WRITING_TOP + index * LINE_HEIGHT

    if (y > WRITING_TOP + WRITING_HEIGHT) return

    ctx.fillText(
      line,
      60,
      baseline(ctx, y, LINE_HEIGHT),
    )
  })

  // FOOTER
  ctx.fillStyle = '#164F9C'
  ctx.font = `400 10px ${TYPE}`
  ctx.textAlign = 'right'

  ctx.fillText(
    'Futile Devices · Summer 1983',
    PAGE_WIDTH - 24,
    PAGE_HEIGHT - 15,
  )

  // DRAWING LAYER
  const ink = layer()

  strokes.forEach((stroke) => {
    drawStroke(ink.ctx, stroke)
  })

  ctx.drawImage(
    ink.canvas,
    0,
    0,
    PAGE_WIDTH,
    PAGE_HEIGHT,
  )

  return canvasToBlob(canvas, 'image/png')
}
