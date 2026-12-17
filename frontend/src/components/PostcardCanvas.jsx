import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { drawPostcard, loadPostcardFonts } from '../utils/postcardRenderer.js'

const PostcardCanvas = forwardRef(function PostcardCanvas({ card, className = '' }, ref) {
  const canvas = useRef(null)
  const { image, story, creatorName, date, watermarkSide } = card

  useImperativeHandle(ref, () => canvas.current, [])

  useEffect(() => {
    let cancelled = false
    const values = { image, story, creatorName, date, watermarkSide }
    loadPostcardFonts(`${story} ${creatorName}`).then(() => {
      if (!cancelled) drawPostcard(canvas.current, values)
    })
    return () => {
      cancelled = true
    }
  }, [image, story, creatorName, date, watermarkSide])

  return (
    <canvas
      ref={canvas}
      width="1800"
      height="1200"
      role="img"
      aria-label={`Postcard from ${creatorName || 'you'}: ${story || 'no story yet'}`}
      className={`block h-auto w-full ${className}`}
    />
  )
})

export default PostcardCanvas
