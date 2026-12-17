import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Img from './Img'

gsap.registerPlugin(ScrollTrigger)

const PASSAGES = [
  {
    kicker: 'Introduction',
    text: 'Call Me by Your Name began as a 2007 novel by André Aciman, and became a 2017 film directed by Luca Guadagnino, with a screenplay by James Ivory.',
  },
  {
    kicker: 'Lombardy, 1983',
    text: 'A villa among the fields. An orchard, a pool, a house full of books. Seventeen-year-old Elio fills the days with music and restlessness, until Oliver arrives for the summer.',
  },
  {
    kicker: 'A feeling, not a plot',
    text: 'It is a story about attention: the way a few weeks can rearrange a life, and the way memory keeps returning to the same warm afternoon.',
  },
]

// Film stills live in frontend/public/media/stills/still-N.jpg. Swap in licensed images.
const STILLS = [
  { src: '/media/stills/still-1.jpg', caption: 'The arrival' },
  { src: '/media/stills/still-2.jpg', caption: 'Afternoons' },
  { src: '/media/stills/still-3.jpg', caption: 'The orchard' },
  { src: '/media/stills/still-4.jpg', caption: 'By the water' },
  { src: '/media/stills/still-5.jpg', caption: 'Evenings' },
  { src: '/media/stills/still-6.jpg', caption: 'What remains' },
]

export default function Intro() {
  const root = useRef(null)
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=700%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const passages = gsap.utils.toArray('.intro-p')
      const photos = gsap.utils.toArray('.intro-photo')
      const caps = gsap.utils.toArray('.intro-cap')

      gsap.set(passages.slice(1), { autoAlpha: 0, y: 50, filter: 'blur(10px)' })
      gsap.set(photos, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 })
      gsap.set(caps, { autoAlpha: 0, y: 12 })

      // 1) text passages dissolve into each other
      let t = 0.8
      passages.forEach((el, i) => {
        if (i > 0) {
          tl.to(el, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.2 }, t)
          t += 1.2
        }
        t += 1.1 // hold
        tl.to(el, { autoAlpha: 0, y: -50, filter: 'blur(10px)', duration: 1.2 }, t)
        t += 1.0
      })

      // 2) the words give way to photographs
      photos.forEach((el, i) => {
        tl.to(el, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.5, ease: 'power2.inOut' }, t)
        if (i > 0) tl.to(caps[i - 1], { autoAlpha: 0, y: -10, duration: 0.5 }, t)
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.8 }, t + 0.8)
        t += 2.0
      })
      tl.to({}, { duration: 1 }, t) // hold on the last frame

      tl.fromTo('.intro-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    return () => ctx.revert()
  }, [reduce])

  /* Reduced motion: the same story, laid out statically */
  if (reduce) {
    return (
      <section id="introduction" className="bg-ink px-6 py-24 text-paper md:px-14">
        <div className="mx-auto max-w-3xl space-y-12">
          {PASSAGES.map((p) => (
            <div key={p.kicker}>
              <p className="label mb-3 text-apricot">{p.kicker}</p>
              <p className="font-display text-3xl font-light italic leading-snug">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STILLS.map((s) => (
            <figure key={s.src}>
              <Img src={s.src} alt={s.caption} className="aspect-[16/10] w-full object-cover" />
              <figcaption className="label mt-2 text-paper/60">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="introduction" ref={root} className="relative h-screen w-full overflow-hidden bg-ink text-paper">
      {/* Text layer */}
      <div className="absolute inset-0 flex items-center justify-center px-6 md:px-14">
        {PASSAGES.map((p, i) => (
          <div key={p.kicker} className="intro-p absolute max-w-4xl text-center" style={i ? { opacity: 0, visibility: 'hidden' } : undefined}>
            <p className="label mb-6 text-apricot">{p.kicker}</p>
            <p className="font-display text-[7vw] font-light italic leading-[1.15] md:text-[3.4vw]">{p.text}</p>
          </div>
        ))}
      </div>

      {/* Photo layer */}
      <div className="absolute inset-0">
        {STILLS.map((s) => (
          <div
            key={s.src}
            className="intro-photo absolute inset-0"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          >
            <Img src={s.src} alt={s.caption} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
            <div className="absolute inset-0 bg-apricot/10 mix-blend-soft-light" />
          </div>
        ))}
      </div>

      {/* Captions */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[12vh] z-10 px-6 md:px-14">
        {STILLS.map((s, i) => (
          <p key={s.caption} className="intro-cap absolute bottom-0 left-6 md:left-14" style={{ opacity: 0, visibility: 'hidden' }}>
            <span className="label block text-peach">
              {String(i + 1).padStart(2, '0')} / {String(STILLS.length).padStart(2, '0')}
            </span>
            <span className="font-display text-4xl font-light italic md:text-6xl">{s.caption}</span>
          </p>
        ))}
      </div>

      {/* Progress hairline */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-paper/10">
        <div className="intro-progress h-full origin-left bg-apricot" />
      </div>
    </section>
  )
}
