import { useEffect, useRef, useState } from 'react'

/** Types `text` once the returned ref scrolls into view. */
export function useTypewriter(text, { speed = 38, instant = false } = {}) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setStarted(true),
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started || instant || count >= text.length) return undefined
    const timer = setTimeout(() => setCount((n) => n + 1), speed)
    return () => clearTimeout(timer)
  }, [started, instant, count, text, speed])

  const length = instant ? text.length : count
  return { ref, typed: text.slice(0, length), rest: text.slice(length), done: length >= text.length }
}
