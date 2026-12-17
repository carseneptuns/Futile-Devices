
import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef } from 'react'

import {
  drawPaper,
  drawStroke,
  LINE_HEIGHT,
  PAGE_HEIGHT,
  PAGE_WIDTH,
  TEXT_TOP,
} from '../utils/drawing.js'

const unit = (px) => `${(px / PAGE_WIDTH) * 100}cqw`
const MAX_TEXT = 4000

const TITLE_TOP = 43
const WRITING_TOP = TEXT_TOP + 34
const WRITING_HEIGHT = LINE_HEIGHT * 19
  
const BLUE = '#164F9C'
const CREAM = '#FFF9DC'

const editable = (value) => (value.endsWith('\n') ? `${value}\n` : value)

function sizeCanvas(canvas, width) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round((width * ratio * PAGE_HEIGHT) / PAGE_WIDTH)

  const ctx = canvas.getContext('2d')
  const scale = canvas.width / PAGE_WIDTH

  ctx.setTransform(scale, 0, 0, scale, 0, 0)

  return ctx
}

const Notebook = forwardRef(function Notebook(
  {
    title,
    onTitle,
    initialText,
    onText,
    onPageFull,
    strokes,
    onStroke,
    tool,
    color,
    size,
    background,
  },
  pageRef,
) {
  const paper = useRef(null)
  const ink = useRef(null)
  const text = useRef(null)
  const current = useRef(null)
  const lastText = useRef(initialText)
  const latest = useRef({ strokes, background })

  const drawing = tool !== 'write'

  const redraw = useCallback(() => {
    const width = ink.current?.parentElement.clientWidth

    if (!width) return

    drawPaper(sizeCanvas(paper.current, width), latest.current.background)

    const ctx = sizeCanvas(ink.current, width)

    latest.current.strokes.forEach((stroke) => drawStroke(ctx, stroke))

    if (current.current) {
      drawStroke(ctx, current.current)
    }
  }, [])

  useLayoutEffect(() => {
    latest.current = { strokes, background }
    redraw()
  }, [strokes, background, redraw])

  useEffect(() => {
    const observer = new ResizeObserver(redraw)

    if (ink.current?.parentElement) {
      observer.observe(ink.current.parentElement)
    }

    return () => observer.disconnect()
  }, [redraw])

  useLayoutEffect(() => {
    text.current.textContent = editable(initialText)
    lastText.current = initialText
  }, [initialText])

  const handleInput = () => {
    const node = text.current
    const value = node.innerText.replace(/\n$/, '')
    const overflows = node.scrollHeight > node.clientHeight + 2

    if (
      (overflows && value.length > lastText.current.length) ||
      value.length > MAX_TEXT
    ) {
      node.textContent = editable(lastText.current)

      const range = document.createRange()

      range.setStart(node.firstChild || node, lastText.current.length)
      range.collapse(true)

      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)

      onPageFull(true)
      return
    }

    lastText.current = value
    onPageFull(false)
    onText(value)
  }

  const point = (event) => {
    const box = ink.current.getBoundingClientRect()
    const scale = PAGE_WIDTH / box.width

    return [
      Math.round((event.clientX - box.left) * scale * 10) / 10,
      Math.round((event.clientY - box.top) * scale * 10) / 10,
    ]
  }

  const start = (event) => {
    if (!drawing || !event.isPrimary || event.button !== 0) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    current.current = {
      tool,
      color,
      size: tool === 'eraser' ? size * 3 : size,
      points: [point(event)],
    }

    redraw()
  }

  const move = (event) => {
    const stroke = current.current

    if (!stroke || !event.isPrimary) return

    const next = point(event)
    const previous = stroke.points.at(-1)

    if (Math.hypot(next[0] - previous[0], next[1] - previous[1]) < 1) {
      return
    }

    stroke.points.push(next)

    const ctx = ink.current.getContext('2d')

    drawStroke(ctx, {
      ...stroke,
      points: [previous, next],
    })
  }

  const end = () => {
    if (!current.current) return

    const stroke = {
      ...current.current,
      size: Math.min(current.current.size, 60),
    }

    current.current = null
    onStroke(stroke)
  }

  return (
    <div
      ref={pageRef}
      data-notebook
      style={{
        containerType: 'inline-size',
        position: 'relative',
        aspectRatio: `${PAGE_WIDTH} / ${PAGE_HEIGHT}`,
        color: BLUE,
        background: CREAM,
        overflow: 'hidden',
      }}
      className="select-none"
    >
      {/* PAPER BACKGROUND */}
      <canvas
        ref={paper}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />

      {/* TOP PAGE DETAILS */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: unit(18),
          left: unit(60),
          fontFamily: '"Courier Prime", monospace',
          fontSize: unit(9),
          letterSpacing: '0.16em',
          color: '#164F9C',
          opacity: 0.55,
        }}
      >
        FUTILE DEVICES / PERSONAL JOURNAL
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: unit(18),
          right: unit(24),
          fontFamily: '"Courier Prime", monospace',
          fontSize: unit(9),
          letterSpacing: '0.12em',
          color: '#164F9C',
          opacity: 0.55,
        }}
      >
        EST. 1983
      </div>

      {/* TITLE */}
      <input
        value={title}
        onChange={(event) => onTitle(event.target.value)}
        maxLength={120}
        placeholder="Title of this page"
        aria-label="Page title"
        style={{
            position: 'absolute',
            top: unit(TITLE_TOP),
            left: unit(60),
            width: unit(436),
            height: unit(36),
            fontSize: unit(20),
            lineHeight: unit(36),
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            background: 'transparent',
            border: 0,
            color: BLUE,
            padding: 0,
            outline: 'none',
            userSelect: 'text',
        }}
      />

      {/* WRITING AREA */}
      <div
        ref={text}
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Journal text"
        data-placeholder="Begin writing here..."
        spellCheck="true"
        data-lenis-prevent
        onInput={handleInput}
        className="empty:before:content-[attr(data-placeholder)]"
        style={{
            position: 'absolute',
            top: unit(WRITING_TOP),
            left: unit(60),
            width: unit(436),
            height: unit(WRITING_HEIGHT),
            fontSize: unit(17),
            lineHeight: unit(LINE_HEIGHT),
            fontFamily: '"Courier Prime", monospace',
            color: '#244D7D',
            whiteSpace: 'pre-wrap',
            overflowWrap: 'break-word',
            overflow: 'hidden',
            outline: 'none',
            userSelect: 'text',
          }}
      />

      {/* PAGE FOOTER */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: unit(24),
          bottom: unit(15),
          fontSize: unit(10),
          fontFamily: '"Courier Prime", monospace',
          letterSpacing: '0.04em',
          color: BLUE,
          opacity: 0.65,
        }}
      >
        Futile Devices · Summer 1983
      </div>

      {/* DRAWING LAYER */}
      <canvas
        ref={ink}
        data-ink
        aria-label="Drawing layer"
        role="img"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: drawing ? 'auto' : 'none',
          touchAction: drawing ? 'none' : 'auto',
          cursor: drawing ? 'crosshair' : 'text',
        }}
      />
    </div>
  )
})

export default Notebook
