import { useEffect, useRef, useState } from 'react'

/**
 * Muted, looping background film.
 * Autoplay is requested immediately and retried when the video can play.
 * No visible playback controls are rendered.
 */
export default function Film({ src, poster, label }) {
  const video = useRef(null)
  const [failed, setFailed] = useState(!src)

  useEffect(() => {
    const el = video.current
    if (!el || failed) return

    // Muted autoplay is the most reliable autoplay mode in modern browsers.
    el.defaultMuted = true
    el.playsInline = true

    const startPlayback = () => {
      el.play().catch((error) => {
        // Some browser settings/extensions can still block autoplay.
        // Keep the poster visible; do not show a manual Play button.
        console.warn('Background video autoplay was blocked:', error)
      })
    }

    if (el.readyState >= 2) {
      startPlayback()
    } else {
      el.addEventListener('canplay', startPlayback, { once: true })
    }

    return () => {
      el.removeEventListener('canplay', startPlayback)
    }
  }, [src, failed])

  if (failed) {
    return (
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />
    )
  }

  return (
    <video
      ref={video}
      className="pointer-events-none absolute inset-0 size-full object-cover"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      aria-label={label}
      onError={() => setFailed(true)}
    />
  )
}
