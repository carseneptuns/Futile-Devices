
import { Heart, Play, Pause, Music2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function IntroductionMusicPlayer() {
  const audioRef = useRef(null)
  const userPausedRef = useRef(false)
  const hasInteractedRef = useRef(false)

  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [liked, setLiked] = useState(false)
  const [failed, setFailed] = useState(false)

  // Detect the first user interaction anywhere on the page
  useEffect(() => {
    const unlockAudio = () => {
      hasInteractedRef.current = true
      setHasInteracted(true)
    }

    window.addEventListener('pointerdown', unlockAudio, { once: true })
    window.addEventListener('keydown', unlockAudio, { once: true })
    window.addEventListener('wheel', unlockAudio, { once: true })
    window.addEventListener('touchstart', unlockAudio, { once: true })

    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
      window.removeEventListener('wheel', unlockAudio)
      window.removeEventListener('touchstart', unlockAudio)
    }
  }, [])

  // Audio progress
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration || 0)
    const handleError = () => setFailed(true)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('error', handleError)
    }
  }, [])

  // Detect Northern Italy passage
  useEffect(() => {
    const passage = document.getElementById('introduction-music-trigger')
    if (!passage) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    )

    observer.observe(passage)

    return () => observer.disconnect()
  }, [])

  // Automatically play when Northern Italy appears
  useEffect(() => {
    const audio = audioRef.current

    if (
      !audio ||
      !visible ||
      !hasInteracted ||
      userPausedRef.current ||
      !audio.paused ||
      failed
    ) {
      return
    }

    audio.play().catch((error) => {
      console.warn('Autoplay was blocked by the browser:', error)
    })
  }, [visible, hasInteracted, failed])

  // Manual play / pause
  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      userPausedRef.current = false

      try {
        await audio.play()
      } catch (error) {
        console.error('Unable to play audio:', error)
      }
    } else {
      userPausedRef.current = true
      audio.pause()
    }
  }

  // Seek audio
  const seek = (event) => {
    const audio = audioRef.current
    if (!audio || !duration) return

    audio.currentTime = Number(event.target.value)
    setCurrentTime(audio.currentTime)
  }

  const total = duration || 1

  return (
    <>
      <style>{`
        .introduction-music-line {
          appearance: none;
          -webkit-appearance: none;
          display: block;
          width: 100%;
          height: 2px;
          border-radius: 20px;
          outline: none;
          cursor: pointer;
          background: linear-gradient(
            to right,
            #F3E64D var(--progress),
            rgba(243,230,77,0.25) var(--progress)
          );
        }

        .introduction-music-line::-webkit-slider-thumb {
          appearance: none;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #F3E64D;
        }

        .introduction-music-line::-moz-range-thumb {
          width: 5px;
          height: 5px;
          border: none;
          border-radius: 50%;
          background: #F3E64D;
        }
      `}</style>

      <audio
        ref={audioRef}
        src="/audio/sorrow.mp3"
        preload="auto"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <aside
        className={`
          fixed bottom-3 right-3 z-50
          w-[230px] overflow-hidden
          rounded-full border border-white/10
          bg-[#164F9C] text-[#FFF9DC]
          shadow-[0_5px_20px_rgba(10,35,75,0.2)]
          transition-all duration-500
          sm:bottom-5 sm:right-5 sm:w-[255px]
          ${
            visible
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }
        `}
      >
        <div className="flex h-[46px] items-center gap-2.5 px-3">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F3E64D] text-[#164F9C]">
            <Music2 size={13} strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold leading-tight">
              Futile Devices
            </p>
            <p className="mt-0.5 truncate text-[8px] text-white/60">
              Sufjan Stevens
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLiked(!liked)}
            aria-label="Like song"
            className="shrink-0 text-[#F3E64D]/80 transition hover:scale-110"
          >
            <Heart
              size={13}
              fill={liked ? 'currentColor' : 'none'}
              strokeWidth={1.7}
            />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            disabled={failed}
            aria-label={playing ? 'Pause music' : 'Play music'}
            className="
              flex size-7 shrink-0 items-center justify-center
              rounded-full bg-[#F3E64D] text-[#164F9C]
              transition hover:scale-105 disabled:opacity-40
            "
          >
            {playing
              ? <Pause size={12} fill="currentColor" />
              : <Play size={12} fill="currentColor" className="ml-0.5" />
            }
          </button>
        </div>

        <input
          type="range"
          min="0"
          max={total}
          step="0.1"
          value={Math.min(currentTime, total)}
          onChange={seek}
          aria-label="Playback position"
          className="introduction-music-line"
          style={{
            '--progress': `${
              duration ? (currentTime / duration) * 100 : 0
            }%`,
          }}
        />

        {failed && (
          <span className="sr-only">Audio unavailable</span>
        )}
      </aside>
    </>
  )
}
