import { useEffect, useState } from 'react'

// <img> with a warm gradient fallback, so a missing photo never leaves a broken icon.
export default function Img({ src, alt = '', className = '', ...rest }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])

  if (!src || bad) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-peach via-apricot to-terracotta ${className}`}
      />
    )
  }
  return <img src={src} alt={alt} className={className} onError={() => setBad(true)} {...rest} />
}
