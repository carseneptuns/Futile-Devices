
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ChevronDown, Volume2, VolumeX } from 'lucide-react'

// Hero video assets
const VIDEO_SRC = '/media/hero.mp4'
const POSTER_SRC = '/media/hero-poster.jpg'

const LINES = ['A summer', 'you keep', 'returning to.']

function Chars({ text }) {
  return (
    <>
      {text.split('').map((c, i) => (
        <span key={i} className="char" aria-hidden="true">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </>
  )
}

export default function Hero() {
  const root = useRef(null)
  const videoRef = useRef(null)

  const [videoOk, setVideoOk] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)

  // Force muted autoplay when the video is ready
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true

    const startVideo = async () => {
      try {
        await video.play()
      } catch (error) {
        console.warn('Hero autoplay was blocked:', error)
      }
    }

    if (video.readyState >= 2) {
      startVideo()
    } else {
      video.addEventListener('canplay', startVideo, { once: true })
    }

    return () => {
      video.removeEventListener('canplay', startVideo)
    }
  }, [])

  // Toggle video sound
  const toggleSound = async () => {
    const video = videoRef.current
    if (!video || !videoOk) return

    try {
      if (video.muted) {
        video.muted = false
        video.volume = 1
        await video.play()
        setSoundEnabled(true)
      } else {
        video.muted = true
        setSoundEnabled(false)
      }
    } catch (error) {
      video.muted = true
      setSoundEnabled(false)
      console.error('Unable to enable video sound:', error)
    }
  }

  useEffect(() => {
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('.char, .hero-fade', { opacity: 1 })
        return
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.4,
      })

      tl.fromTo(
        '.hero-veil',
        { opacity: 1 },
        { opacity: 0, duration: 2.2, ease: 'power2.inOut' }
      )
        .fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 1 },
          0.6
        )
        .fromTo(
          '.char',
          {
            opacity: 0,
            yPercent: 60,
            rotate: 3,
            filter: 'blur(10px)',
          },
          {
            opacity: 1,
            yPercent: 0,
            rotate: 0,
            filter: 'blur(0px)',
            duration: 1.6,
            stagger: { each: 0.045, from: 'start' },
          },
          1
        )
        .fromTo(
          '.hero-fade',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.2, stagger: 0.2 },
          '-=0.6'
        )

      // Slow cinematic push-in
      gsap.fromTo(
        '.hero-media',
        { scale: 1.12 },
        { scale: 1, duration: 14, ease: 'none' }
      )

      // Parallax on scroll
      gsap.to('.hero-copy', {
        yPercent: 22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-media', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={root}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      {/* Background video */}
      <div className="hero-media absolute inset-0">
        {videoOk ? (
          <video
            ref={videoRef}
            className="pointer-events-none h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            onError={() => {
              setVideoOk(false)
              setSoundEnabled(false)
            }}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(120% 90% at 70% 20%, #F0C3A0 0%, #E7A66B 28%, #B4573A 58%, #3B2A2A 100%)',
            }}
          />
        )}
      </div>

      {/* Video Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        disabled={!videoOk}
        aria-label={soundEnabled ? 'Mute video' : 'Enable video sound'}
        title={soundEnabled ? 'Mute sound' : 'Enable sound'}
        className="absolute right-6 top-8 z-30 flex items-center gap-2 rounded-full border border-paper/30 bg-ink/40 px-4 py-2.5 text-paper backdrop-blur-md transition-all duration-300 hover:border-peach hover:bg-ink/70 disabled:cursor-not-allowed disabled:opacity-40 md:right-14"
      >
        {soundEnabled ? (
          <Volume2 size={16} strokeWidth={1.5} />
        ) : (
          <VolumeX size={16} strokeWidth={1.5} />
        )}

        <span className="label text-[10px] tracking-[0.2em]">
          {soundEnabled ? 'SOUND ON' : 'SOUND OFF'}
        </span>
      </button>

      {/* Colour grade + vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/50" />
      <div className="absolute inset-0 bg-apricot/10 mix-blend-soft-light" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(20,12,8,0.65) 100%)',
        }}
      />

      {/* Letterbox bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[5svh] bg-ink" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[5svh] bg-ink" />

      {/* Fade-in from black */}
      <div className="hero-veil pointer-events-none absolute inset-0 bg-ink" />

      {/* Copy */}
      <div className="hero-copy relative z-10 flex h-full flex-col justify-end px-6 pb-[16svh] md:px-14">
        <p className="hero-eyebrow label mb-6 text-peach opacity-0">
          Inspired by Call Me by Your Name · Northern Italy, 1983
        </p>

        <h1
          className="font-display text-[13vw] font-light italic leading-[0.95] text-paper md:text-[8.5vw]"
          aria-label={LINES.join(' ')}
        >
          {LINES.map((line) => (
            <span
              key={line}
              className="block overflow-hidden pb-[0.08em]"
            >
              <Chars text={line} />
            </span>
          ))}
        </h1>

        <p className="hero-fade mt-8 max-w-md font-serif text-lg italic text-paper/80 opacity-0 md:text-xl">
          A cinematic, fan-made journey through light, orchards and afternoons that refuse to end.
        </p>
      </div>

      {/* Scroll cue */}
      <div className="hero-fade absolute bottom-[7svh] right-6 z-10 flex flex-col items-center gap-2 text-paper/70 opacity-0 md:right-14">
        <span className="label [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ChevronDown
          size={18}
          strokeWidth={1.25}
          className="animate-bounce"
        />
      </div>
    </section>
  )
}
