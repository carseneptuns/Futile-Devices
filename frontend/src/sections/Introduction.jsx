
import { useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsap.js'
import IntroductionMusicPlayer from './IntroductionMusicPlayer.jsx'

const PASSAGES = [
  'Northern Italy, 1983. A family keeps its summer the way it always has, with books left open, lunch under the trees and a guest in the spare room.',
  'Elio is seventeen. Oliver has come for six weeks to help the professor. Neither expects much of the other.',
  'What follows is mostly small things: a bicycle, a glass of apricot juice, a door left open. Later they are all that is left, and they are enough.',
]

const MEMORIES = [
  {
    src: '/images/memories/memory-1.jpeg',
    caption: 'The road into town',
    place: 'left-[2%] top-[29%] -rotate-6',
    size: 'small',
  },
  {
    src: '/images/memories/memory-2.jpeg',
    caption: 'The water, late',
    place: 'right-[2%] top-[28%] rotate-5',
    size: 'small',
  },
  {
    src: '/images/memories/memory-3.jpeg',
    caption: 'A table in the square',
    place: 'left-[5%] bottom-[6%] rotate-3',
    size: 'small',
  },
  {
    src: '/images/memories/memory-4.jpeg',
    caption: 'Past the orchard',
    place: 'right-[5%] bottom-[6%] -rotate-4',
    size: 'small',
  },
  {
    src: '/images/memories/memory-5.jpeg',
    caption: 'The last week of summer',
    place: 'inset-0 m-auto h-fit rotate-2',
    size: 'large',
  },
]

function Print({ memory, className = '' }) {
  const isLarge = memory.size === 'large'

  return (
    <figure
      className={`relative bg-[#F7F1DE] p-2.5 pb-5 shadow-[0_20px_55px_rgba(0,0,0,0.25)] md:p-3.5 md:pb-6 ${className}`}
    >
      <span
        className={`pointer-events-none absolute -top-2 left-1/2 z-10 h-5 -translate-x-1/2 rotate-[-3deg] bg-[#F3E9A0]/85 shadow-sm ${
          isLarge ? 'w-20 md:w-28' : 'w-14 md:w-20'
        }`}
      />

      <div className="flex w-full items-center justify-center overflow-hidden bg-[#E4DEC9]">
        <img
          src={memory.src}
          alt={memory.caption}
          width="1200"
          height="900"
          loading="lazy"
          className={`block h-auto w-full object-contain ${
            isLarge ? 'max-h-[47svh]' : 'max-h-[28svh]'
          }`}
        />
      </div>

      <figcaption
        className={`mt-3 text-center font-serif italic tracking-wide text-[#494438] ${
          isLarge ? 'text-sm md:text-base' : 'text-xs md:text-sm'
        }`}
      >
        {memory.caption}
      </figcaption>
    </figure>
  )
}

function Heading() {
  return (
    <div
      id="introduction-heading"
      className="absolute left-0 right-0 top-[6%] z-10 px-5 text-center md:top-[5%]"
    >
      <p className="mb-3 text-[9px] uppercase tracking-[0.45em] text-[#E8E044]/75 md:text-[10px]">
        A story of an endless summer
      </p>

      <h2 className="font-display text-4xl font-light italic leading-none text-[#E8E044] md:text-6xl lg:text-7xl">
        The feeling of summer.
      </h2>

      <div className="mx-auto mt-5 flex max-w-md items-center justify-center gap-4">
        <span className="h-px flex-1 bg-[#E8E044]/30" />
        <span className="text-[8px] uppercase tracking-[0.35em] text-[#E8E044]/65">
          Northern Italy · 1983
        </span>
        <span className="h-px flex-1 bg-[#E8E044]/30" />
      </div>
    </div>
  )
}

function StillIntroduction() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#104F9B] px-6 pb-24 pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <Heading />

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {PASSAGES.map((text, i) => (
            <div
              key={text}
              id={i === 0 ? 'introduction-music-trigger' : undefined}
            >
              <p className="mb-4 text-[9px] uppercase tracking-[0.3em] text-[#E8E044]/65">
                Chapter 0{i + 1}
              </p>

              <p className="font-serif text-xl leading-relaxed text-[#F5EFAE] md:text-2xl">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-3">
          {MEMORIES.map((memory) => (
            <Print key={memory.src} memory={memory} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MovingIntroduction() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const passages = gsap.utils.toArray('[data-passage]')
      const prints = gsap.utils.toArray('[data-print]')

      gsap.set(passages, {
        autoAlpha: 0,
        y: 35,
      })

      gsap.set(passages[0], {
        autoAlpha: 1,
        y: 0,
      })

      gsap.set(prints, {
        autoAlpha: 0,
        scale: 0.85,
        y: 60,
      })

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power2.out',
        },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      })

      const showPrint = (index, position) => {
        timeline.to(
          prints[index],
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
          },
          position
        )
      }

      const changePassage = (index, position) => {
        timeline.to(
          passages[index - 1],
          {
            autoAlpha: 0,
            y: -30,
            duration: 0.8,
          },
          position
        )

        timeline.to(
          passages[index],
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
          },
          position + 0.25
        )
      }

      showPrint(0, 0.3)
      showPrint(1, 1.3)

      changePassage(1, 2.2)
      showPrint(2, 2.7)

      changePassage(2, 4.1)
      showPrint(3, 4.7)

      timeline.to(
        passages[2],
        {
          autoAlpha: 0.12,
          filter: 'blur(5px)',
          duration: 1,
        },
        6
      )

      timeline.to(
        prints.slice(0, 4),
        {
          autoAlpha: 0.3,
          scale: 0.88,
          filter: 'sepia(0.6)',
          duration: 1,
        },
        6.2
      )

      showPrint(4, 6.3)

      timeline.to({}, { duration: 1 })
    }, root)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={root}
      id="introduction"
      aria-label="Introduction"
      className="relative h-[650vh] bg-[#104F9B]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[550px] rounded-full border border-[#E8E044]/10" />
        <div className="pointer-events-none absolute -bottom-60 -left-40 size-[500px] rounded-full border border-[#E8E044]/10" />

        <Heading />

        {/* Story */}
        <div className="absolute left-1/2 top-[54%] z-10 grid w-[min(86%,34rem)] -translate-x-1/2 -translate-y-1/2 place-items-center px-3">
          {PASSAGES.map((text, index) => (
            <div
              key={text}
              id={index === 0 ? 'introduction-music-trigger' : undefined}
              data-passage
              className="col-start-1 row-start-1 flex flex-col items-center text-center"
            >
              <span className="mb-6 text-[9px] uppercase tracking-[0.4em] text-[#E8E044]/70">
                Chapter 0{index + 1}
              </span>

              <p className="font-serif text-[clamp(1.15rem,2vw,1.8rem)] leading-[1.7] text-[#F5EFAE]">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Polaroids */}
        {MEMORIES.map((memory, index) => (
          <div
            key={memory.src}
            data-print
            className={`invisible absolute z-20 ${memory.place} ${
              memory.size === 'large'
                ? 'w-[min(78vw,39rem)] md:w-[min(45vw,42rem)]'
                : 'w-[min(42vw,18rem)] md:w-[min(26vw,22rem)]'
            }`}
          >
            <Print memory={memory} />
          </div>
        ))}

        {/* Footer */}
        <div className="absolute bottom-5 left-6 right-6 z-30 flex justify-between text-[8px] uppercase tracking-[0.3em] text-[#E8E044]/60 md:bottom-7 md:left-12 md:right-12">
          <span>Futile Devices</span>
          <span>Memories of Summer</span>
        </div>
      </div>
    </section>
  )
}

export default function Introduction() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <IntroductionMusicPlayer />

      {prefersReducedMotion
        ? <StillIntroduction />
        : <MovingIntroduction />
      }
    </>
  )
}
