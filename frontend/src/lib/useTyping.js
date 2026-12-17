import { useEffect, useState } from 'react'

// Reveals `text` one character at a time once `start` becomes true.
export function useTyping(text, { start = true, speed = 22 } = {}) {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start || reduce) return
    let i = 0
    const id = setInterval(() => {
      i += 1
      setCount(i)
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [start, text, speed, reduce])

  const shown = reduce ? text.length : count
  return { out: text.slice(0, shown), done: shown >= text.length }
}
