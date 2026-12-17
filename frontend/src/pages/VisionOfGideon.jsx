
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Volume2, VolumeX, ArrowDown } from 'lucide-react'

const LAST_WORDS = 'I have loved you for the last time'

function SectionLabel({ children, light = false }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[9px] font-medium uppercase tracking-[0.25em] ${
        light ? 'text-[#FFF9DC]/55' : 'text-[#164F9C]/55'
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          light ? 'bg-[#F3E64D]' : 'bg-[#164F9C]'
        }`}
      />
      {children}
    </div>
  )
}

/* TYPEWRITER */
function Typewriter({ reducedMotion }) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (reducedMotion) {
      setText(LAST_WORDS)
      return
    }

    let index = 0

    const timer = setInterval(() => {
      index += 1
      setText(LAST_WORDS.slice(0, index))

      if (index >= LAST_WORDS.length) {
        clearInterval(timer)
      }
    }, 85)

    return () => clearInterval(timer)
  }, [reducedMotion])

  return (
    <span>
      {text}
      {!reducedMotion && (
        <span className="ml-1 inline-block h-[0.85em] w-px animate-pulse bg-[#F3E64D]" />
      )}
    </span>
  )
}

/* VIDEO WITH SOUND */
function FinalMemoryVideo() {
  const videoRef = useRef(null)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true

    const startVideo = async () => {
      try {
        await video.play()
      } catch (error) {
        console.error('Final memory autoplay failed:', error)
      }
    }

    startVideo()
  }, [])

  async function toggleSound() {
    const video = videoRef.current
    if (!video) return

    try {
      if (soundEnabled) {
        video.muted = true
        setSoundEnabled(false)
      } else {
        video.muted = false
        await video.play()
        setSoundEnabled(true)
      }
    } catch (error) {
      video.muted = true
      setSoundEnabled(false)
      console.error('Unable to enable sound:', error)
    }
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#164F9C]">
      {!videoError ? (
        <video
          ref={videoRef}
          src="/videos/vision-of-gideon/final-memory.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => {
            setVideoError(true)
            console.error('Unable to load final-memory.mp4')
          }}
          className="absolute inset-0 size-full object-cover"
          aria-label="The final memory"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#164F9C] px-6 text-center text-[#FFF9DC]">
          <VolumeX size={24} className="text-[#F3E64D]" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Video could not be loaded
          </p>
          <p className="text-xs text-[#FFF9DC]/60">
            Please check the video file path.
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#164F9C]/55 via-transparent to-[#164F9C]/10" />

      {!videoError && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute video' : 'Enable video sound'}
          title={soundEnabled ? 'Mute video' : 'Enable video sound'}
          className="absolute bottom-3 right-3 z-10 flex size-9 items-center justify-center rounded-full border border-[#F3E64D]/50 bg-[#164F9C]/85 text-[#FFF9DC] backdrop-blur-md transition hover:bg-[#0D3974] sm:bottom-5 sm:right-5 sm:size-10"
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      )}

      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 text-[#FFF9DC]/75 sm:bottom-5 sm:left-5">
        <Volume2 size={12} />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em]">
          A memory with its sound
        </span>
      </div>
    </div>
  )
}

/* SECOND VIDEO */
function SilentMemoryVideo() {
  return (
    <div className="relative aspect-video overflow-hidden bg-[#164F9C]">
      <video
        src="/videos/vision-of-gideon/after-goodbye.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A silent memory"
        className="size-full object-cover"
      />

      <div className="absolute bottom-4 right-4 flex items-center gap-2 text-[#FFF9DC]/75">
        <VolumeX size={12} />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em]">
          Silence, after everything
        </span>
      </div>
    </div>
  )
}

/* MAIN PAGE */
export default function VisionOfGideon() {
  const reducedMotion = useReducedMotion()

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: {
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        },
      }

  return (
    <main className="overflow-hidden bg-[#F5F0E6] text-[#164F9C]">

      {/* HERO */}
      <section className="relative flex min-h-[90svh] flex-col justify-between overflow-hidden bg-[#164F9C] px-5 pb-10 pt-24 text-[#FFF9DC] sm:px-8 sm:pb-14 lg:px-12">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-24 size-[550px] rounded-full border border-[#FFF9DC]/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-48 size-[350px] rounded-full border border-[#F3E64D]/20"
        />

        <div className="relative z-10 flex items-center justify-between">
          <SectionLabel light>AN EPILOGUE OF A SUMMER</SectionLabel>

          <span className="font-mono text-[9px] text-[#FFF9DC]/45">
            FD — 007
          </span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl py-20">

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mb-7 font-display text-lg italic text-[#F3E64D] sm:text-2xl"
          >
            Some stories never really end.
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-display text-[15vw] font-bold leading-[0.75] tracking-[-0.08em] sm:text-[13vw] lg:text-[12vw]"
          >
            Vision
            <br />
            <span className="font-normal italic text-[#F3E64D]">
              of Gideon.
            </span>
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 max-w-3xl"
          >
            <p className="min-h-[55px] font-display text-xl italic leading-relaxed text-[#F3E64D] sm:text-3xl md:text-4xl">
              <Typewriter reducedMotion={reducedMotion} />
            </p>

            <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FFF9DC]/75 sm:text-sm md:text-base">
              Is it a video? Is it a video?
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#FFF9DC]/20 pt-5">
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFF9DC]/50 sm:text-[9px]">
            A final thought on love and time.
          </span>

          <a
            href="#the-last-summer"
            className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.15em] text-[#F3E64D]"
          >
            Continue
            <ArrowDown size={14} />
          </a>
        </div>
      </section>

      {/* THE LAST SUMMER */}
      <section
        id="the-last-summer"
        className="bg-[#F5F0E6] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          {/* HEADING */}
          <motion.div {...reveal}>
            <div className="flex items-center justify-between">
              <SectionLabel>THE LAST SUMMER — 1983</SectionLabel>

              <span className="hidden font-mono text-[8px] tracking-[0.18em] text-[#164F9C]/40 sm:block">
                A MEMORY OF 1983
              </span>
            </div>

            <h2 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[0.92] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              Everything
              <br />
              <span className="font-normal italic text-[#164F9C]/65">
                That Remained.
              </span>
            </h2>
          </motion.div>

          {/* STORY AND VIDEO */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

            {/* STORY SUMMARY */}
            <motion.div {...reveal} className="relative">

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#164F9C]/55">
                A story that stays
              </span>

              <div className="mt-7 space-y-5 text-sm leading-[2] text-[#164F9C]/75 sm:text-[15px]">

                <p>
                  The summer of 1983 was over. Oliver had returned to
                  America, leaving behind the Italian countryside,
                  the quiet afternoons, and the boy who had once
                  become the center of his world.
                </p>

                <p>
                  Years passed. Elio grew older, but the memories
                  never quite grew distant. The places they had
                  visited, the conversations they had shared, and
                  the little moments that once seemed ordinary
                  remained somewhere inside him.
                </p>

                <p>
                  Then, one winter, Oliver called. He told Elio
                  that he was engaged to be married. The news
                  brought the past into the present once again,
                  reminding them both of a summer that could
                  never be repeated.
                </p>

                <p>
                  And when the call ended, Elio was left alone
                  with everything he could not say. In front
                  of the fireplace, he allowed himself to feel
                  the weight of a love that had changed him
                  forever.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-[#F3E64D] py-2 pl-5">
                <p className="font-display text-xl italic leading-relaxed text-[#164F9C] sm:text-2xl">
                  Some people leave our lives, but never really
                  leave our stories.
                </p>
              </div>

              <p className="mt-8 font-mono text-[8px] uppercase tracking-[0.2em] text-[#164F9C]/40">
                CALL ME BY YOUR NAME — THE END
              </p>
            </motion.div>

            {/* VIDEO */}
            <motion.div {...reveal} className="relative">
              <div className="border border-[#164F9C]/10 bg-[#164F9C]/[0.04] p-2 sm:p-3">
                <FinalMemoryVideo />
              </div>

              <div className="mt-5 flex items-start justify-between border-t border-[#164F9C]/20 pt-4">
                <div>
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#164F9C]">
                    THE FINAL MEMORY
                  </p>

                  <p className="mt-2 font-display text-lg italic text-[#164F9C]/60">
                    A summer that never really left.
                  </p>
                </div>

                <span className="font-mono text-[8px] tracking-[0.18em] text-[#164F9C]/45">
                  01 / 02
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* AFTER EVERYTHING */}
      <section className="bg-[#164F9C] px-5 py-24 text-[#FFF9DC] sm:px-8 sm:py-32 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <motion.div {...reveal} className="mb-14">
            <SectionLabel light>AFTER EVERYTHING</SectionLabel>

            <h2 className="mt-7 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              What We
              <br />
              <span className="font-normal italic text-[#F3E64D]">
                Couldn't Keep.
              </span>
            </h2>
          </motion.div>

          {/* SECOND VIDEO */}
          <motion.div {...reveal}>
            <SilentMemoryVideo />

            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#FFF9DC]/50">
                FILM FRAGMENT — 002
              </span>

              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#FFF9DC]/50">
                NO WORDS LEFT
              </span>
            </div>
          </motion.div>

          {/* CLOSING REFLECTION */}
          <motion.div
            {...reveal}
            className="mx-auto mt-28 max-w-5xl border-t border-[#FFF9DC]/20 pt-16 sm:mt-36 sm:pt-24"
          >
            {/* QUOTE */}
            <div className="mx-auto max-w-4xl text-center">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#F3E64D]">
                A thought before goodbye
              </span>

              <h3 className="mt-10 font-display text-3xl italic leading-[1.35] text-[#FFF9DC] sm:text-5xl md:text-6xl">
                “We had the stars, you and I.
                <br />
                <span className="text-[#F3E64D]">
                  And this is given once only.”
                </span>
              </h3>

              <div className="mx-auto mt-12 h-px w-16 bg-[#F3E64D]/70" />
            </div>

            {/* REFLECTION */}
            <div className="mx-auto mt-14 grid max-w-4xl gap-8 text-sm leading-[2.1] text-[#FFF9DC]/65 sm:grid-cols-2 sm:gap-12 sm:text-[15px]">
              <p>
                Perhaps growing up means learning that not every
                beautiful thing is meant to stay. Some people
                enter our lives only for a season, yet somehow
                manage to become a part of every season that follows.
              </p>

              <p>
                Elio could never return to that summer. He could
                never be the same boy who waited for Oliver,
                or relive those afternoons as if time had never
                moved forward.
              </p>

              <p className="sm:col-span-2 sm:mx-auto sm:max-w-2xl sm:text-center">
                But maybe that is what makes the memory so
                precious. It happened. It was real. And for
                a little while, they had each other.
              </p>
            </div>

            {/* FINAL LINE */}
            <div className="mt-20 text-center sm:mt-24">
              <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-[#FFF9DC]/35">
                What remains
              </span>

              <p className="mt-5 font-display text-2xl italic leading-relaxed text-[#F3E64D] sm:text-4xl">
                To remember is also a way of loving.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ENDING */}
      <section className="relative overflow-hidden bg-[#F3E64D] px-5 py-28 text-[#164F9C] sm:px-8 sm:py-36 lg:px-12">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 size-[400px] rounded-full border border-[#164F9C]/15"
        />

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            {...reveal}
            className="grid items-end gap-10 border-b border-[#164F9C]/25 pb-10 md:grid-cols-[1.5fr_0.5fr]"
          >

            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#164F9C]/65">
                THE FINAL FRAME
              </span>

              <h2 className="mt-7 font-display text-[19vw] font-bold leading-[0.72] tracking-[-0.09em] text-[#164F9C] sm:text-[17vw] lg:text-[15vw]">
                ENDING
                <span className="text-[#FFF9DC]">.</span>
              </h2>
            </div>

            <div className="md:pb-3 md:text-right">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#164F9C]/65">
                A FINAL CHAPTER
              </p>

              <h3 className="mt-5 font-display text-3xl italic text-[#164F9C] sm:text-4xl">
                Vision of Gideon.
              </h3>

              <p className="mt-5 max-w-xs text-xs leading-[1.9] text-[#164F9C]/65 md:ml-auto">
                For the memories that never learned how to
                say goodbye.
              </p>
            </div>
          </motion.div>

          <div className="mt-7 flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#164F9C]/55">
              Futile Devices — FD 007
            </span>

            <span className="font-display text-sm italic text-[#164F9C]">
              The end, perhaps.
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#164F9C] px-5 py-12 text-[#FFF9DC] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#F3E64D]">
              A collection of memories
            </span>

            <h2 className="mt-4 font-display text-3xl italic">
              Futile Devices.
            </h2>
          </div>

          <p className="max-w-xs font-mono text-[8px] uppercase leading-[2] tracking-[0.16em] text-[#FFF9DC]/45 sm:text-right">
            Made of love, memories,
            <br />
            and things we couldn't keep.
          </p>
        </div>
      </footer>

    </main>
  )
}
