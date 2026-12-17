import { forwardRef, useLayoutEffect, useRef, useState } from 'react'

// Renders children at a fixed logical size (width x height) and scales the whole
// thing to fit its container. Keeps postcards / notebook pages pixel-identical
// on every screen, and gives html2canvas a stable element to capture.
const ScaledStage = forwardRef(function ScaledStage({ width, height, className = '', children }, ref) {
  const outer = useRef(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = outer.current
    const update = () => setScale(el.clientWidth / width)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div ref={outer} className={className} style={{ width: '100%', height: height * scale }}>
      <div
        ref={ref}
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}
      >
        {children}
      </div>
    </div>
  )
})

export default ScaledStage
