
import { useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'

import { gsap } from '../animations/gsap.js'
import Film from '../components/Film.jsx'

const TITLE = ['FUTILE', 'DEVICES']

export default function Hero() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      timeline
        .from('[data-letter]', {
          yPercent: 115,
          rotate: 5,
          duration: 1.3,
          stagger: 0.065,
        }, 0.3)
        .from('[data-after]', {
          autoAlpha: 0,
          y: 25,
          duration: 1,
          stagger: 0.2,
        }, '-=0.6')
        .from('[data-decoration]', {
          autoAlpha: 0,
          scale: 0.8,
          duration: 1,
        }, '-=0.7')

      gsap.to('[data-title]', {
        yPercent: -18,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => context.revert()
  }, [reduced])

  return (
    <section
      ref={root}
      id="home"
      className="relative h-svh min-h-[38rem] overflow-hidden bg-[#164F9C] text-[#FFFBE5]"
    >
      {/* Background film */}
      <Film
        src="/videos/hero.mp4"
        poster="/images/hero-poster.jpg"
        label="Summer landscape"
      />

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-[#102D50]/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#102D50]/35 via-transparent to-[#102D50]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#102D50]/35 to-transparent" />

      {/* Decorative details */}
      <div
        data-decoration
        className="pointer-events-none absolute right-8 top-32 hidden text-right sm:block"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/65">
          Northern Italy
        </p>
        <p className="mt-2 font-display text-sm italic text-[#F3E64D]">
          Summer, 1983
        </p>
      </div>

      <div
        data-decoration
        className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 md:block"
      >
        <div className="h-20 w-px bg-white/40" />
        <p className="mt-4 text-[9px] uppercase tracking-[0.35em] text-white/60 [writing-mode:vertical-rl]">
          A story of love and longing
        </p>
      </div>

      {/* Main title */}
      <div
        data-title
        className="relative flex h-full flex-col justify-end px-5 pb-36 sm:px-8 sm:pb-40"
      >
        <div className="mx-auto w-full max-w-7xl">
          <p
            data-after
            className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#F3E64D] sm:text-xs"
          >
            <span className="h-px w-8 bg-[#F3E64D]" />
            An ode to a summer that never ends
          </p>

          <h1
            className="font-display text-[clamp(4.5rem,15vw,13rem)] font-bold leading-[0.76] tracking-[-0.075em]"
            aria-label="Futile Devices"
          >
            {TITLE.map((word, wordIndex) => (
              <span
                key={word}
                aria-hidden="true"
                className="block overflow-hidden pb-[0.12em]"
              >
                {[...word].map((letter, i) => (
                  <span
                    key={i}
                    data-letter
                    className={`inline-block ${
                      wordIndex === 1
                        ? 'text-[#F3E64D]'
                        : 'text-[#FFFBE5]'
                    }`}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="mt-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <p
              data-after
              className="max-w-md font-display text-xl italic leading-relaxed text-white/85 sm:text-2xl"
            >
              The Beauty of
              <br />
              <span className="text-[#F3E64D]">
                Call Me by Your Name
              </span>
            </p>

            <p
              data-after
              className="max-w-[180px] text-xs leading-relaxed text-white/60 sm:text-right"
            >
              A cinematic archive dedicated to the film, its characters,
              and the memories it left behind.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        data-after
        to="/#introduction"
        className="group absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/75 transition-colors hover:text-[#F3E64D]"
      >
        <span>Discover the story</span>

        <span className="flex size-9 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:border-[#F3E64D] group-hover:bg-[#F3E64D] group-hover:text-[#164F9C]">
          <ArrowDown className="size-4 motion-safe:animate-bounce" />
        </span>
      </Link>

      {/* Bottom decoration */}
      <div className="pointer-events-none absolute bottom-10 right-8 hidden text-[9px] uppercase tracking-[0.3em] text-white/45 sm:block">
        Futile Devices · 01 / 04
      </div>
    </section>
  )
}
