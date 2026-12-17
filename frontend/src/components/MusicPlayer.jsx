
import { Heart, Play, Pause, Music2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import useSound from 'use-sound'

const SONG = '/audio/futile-devices.mp3'
const PLACEHOLDER = '/audio/placeholder-loop.wav'

function Player({ src, isPlaceholder }) {
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [liked, setLiked] = useState(false)
  const [failed, setFailed] = useState(false)

  const [play, { pause, sound, duration }] = useSound(src, {
    volume: 0.6,
    onplay: () => setPlaying(true),
    onpause: () => setPlaying(false),
    onend: () => {
      setPlaying(false)
      setPosition(0)
    },
    onloaderror: () => setFailed(true),
    onplayerror: () => setFailed(true),
  })

  const total = (duration || 0) / 1000

  useEffect(() => {
    if (!playing || !sound) return

    const timer = setInterval(() => {
      setPosition(Number(sound.seek()) || 0)
    }, 250)

    return () => clearInterval(timer)
  }, [playing, sound])

  useEffect(() => () => sound?.unload(), [sound])

  const seek = (value) => {
    setPosition(value)
    sound?.seek(value)
  }

  return (
    <>
      <style>{`
        .music-line {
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

        .music-line::-webkit-slider-thumb {
          appearance: none;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #F3E64D;
        }

        .music-line::-moz-range-thumb {
          width: 5px;
          height: 5px;
          border: none;
          border-radius: 50%;
          background: #F3E64D;
        }
      `}</style>

      <aside className="
        fixed bottom-3 right-3 z-50
        w-[230px] overflow-hidden
        rounded-full border border-white/10
        bg-[#164F9C] text-[#FFF9DC]
        shadow-[0_5px_20px_rgba(10,35,75,0.2)]
        sm:bottom-5 sm:right-5 sm:w-[255px]
      ">
        <div className="flex h-[46px] items-center gap-2.5 px-3">

          {/* MUSIC ICON */}
          <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F3E64D] text-[#164F9C]">
            <Music2 size={13} strokeWidth={1.8} />
          </div>

          {/* SONG INFO */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold leading-tight">
             Futile Devices
            </p>
            <p className="mt-0.5 truncate text-[8px] text-white/60">
              Sufjan Stevens
            </p>
          </div>

          {/* LIKE */}
          <button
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

          {/* PLAY / PAUSE */}
          <button
            onClick={() => playing ? pause() : play()}
            disabled={!sound || failed}
            aria-label={playing ? 'Pause' : 'Play'}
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

        {/* THIN PROGRESS */}
        <input
          type="range"
          min="0"
          max={total || 1}
          step="0.1"
          value={Math.min(position, total || 1)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Playback position"
          className="music-line"
          style={{
            '--progress': `${
              total ? (position / total) * 100 : 0
            }%`,
          }}
        />

        {failed && (
          <span className="sr-only">Audio unavailable</span>
        )}

        {isPlaceholder && (
          <span className="sr-only">Placeholder audio</span>
        )}
      </aside>
    </>
  )
}

export default function MusicPlayer() {
  const [source, setSource] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch(SONG, {
      method: 'HEAD',
      signal: controller.signal,
    })
      .then((r) =>
        r.ok && r.headers.get('content-type')?.startsWith('audio/')
      )
      .catch(() => false)
      .then((found) => {
        if (!controller.signal.aborted) {
          setSource(found ? SONG : PLACEHOLDER)
        }
      })

    return () => controller.abort()
  }, [])

  return source ? (
    <Player
      src={source}
      isPlaceholder={source === PLACEHOLDER}
    />
  ) : null
}
