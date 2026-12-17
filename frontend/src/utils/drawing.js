export const PAGE_WIDTH = 520
export const PAGE_HEIGHT = 740
export const LINE_HEIGHT = 30
export const TEXT_TOP = 62

export const emptyHistory = (strokes = []) => ({ past: [], present: strokes, future: [] })

export function historyReducer(history, action) {
  const { past, present, future } = history
  switch (action.type) {
    case 'add':
      return { past: [...past, present], present: [...present, action.stroke], future: [] }
    case 'clear':
      return present.length ? { past: [...past, present], present: [], future: [] } : history
    case 'undo':
      return past.length
        ? { past: past.slice(0, -1), present: past.at(-1), future: [present, ...future] }
        : history
    case 'redo':
      return future.length
        ? { past: [...past, present], present: future[0], future: future.slice(1) }
        : history
    case 'load':
      return emptyHistory(action.strokes)
    default:
      return history
  }
}

export function drawStroke(ctx, { tool, color, size, points }) {
  ctx.save()
  // The eraser removes ink from the drawing layer only; text and paper are separate.
  ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over'
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = size
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  const [first, ...rest] = points
  if (!rest.length) {
    ctx.arc(first[0], first[1], size / 2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.moveTo(first[0], first[1])
    rest.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.stroke()
  }
  ctx.restore()
}

export function drawPaper(ctx, style) {
  ctx.fillStyle = '#f3e3a6'
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT)
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 2600; i += 1) {
    ctx.fillStyle = random() > 0.45 ? 'rgba(130,98,40,0.09)' : 'rgba(255,250,225,0.5)'
    ctx.fillRect(random() * PAGE_WIDTH, random() * PAGE_HEIGHT, 1 + random() * 2, 1)
  }
  ctx.lineWidth = 1
  const line = (x1, y1, x2, y2, color) => {
    ctx.strokeStyle = color
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }
  if (style !== 'plain') {
    for (let y = TEXT_TOP + LINE_HEIGHT - 5.5; y < PAGE_HEIGHT - 40; y += LINE_HEIGHT) {
      line(0, y, PAGE_WIDTH, y, 'rgba(92,112,120,0.35)')
    }
  }
  if (style === 'grid') {
    for (let x = 26; x < PAGE_WIDTH; x += LINE_HEIGHT) line(x, 0, x, PAGE_HEIGHT, 'rgba(92,112,120,0.22)')
  }
  if (style === 'ruled') line(48, 0, 48, PAGE_HEIGHT, 'rgba(170,80,60,0.55)')
}
