
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Img from './Img'

const BIO =
  'André Aciman is a writer and scholar whose work returns again and again to memory, desire and the pull of the past. Born in Alexandria, Egypt, he grew up in a Sephardic Jewish family that left Egypt in the 1960s, living for a time in Italy before settling in the United States. He studied at Lehman College and earned a doctorate in comparative literature at Harvard, and has taught at Princeton, Bard and NYU. He is a Distinguished Professor at the CUNY Graduate Center.'

const FACTS = [
  ['Born', 'January 2, 1951'],
  ['Birthplace', 'Alexandria, Egypt'],
  ['Occupation', 'Novelist, memoirist, professor'],
  ['Institution', 'CUNY Graduate Center'],
]

const WORKS = [
  ['1995', 'Out of Egypt', 'Memoir'],
  ['2000', 'False Papers', 'Essays'],
  ['2007', 'Call Me by Your Name', 'Novel'],
  ['2010', 'Eight White Nights', 'Novel'],
  ['2013', 'Harvard Square', 'Novel'],
  ['2017', 'Enigma Variations', 'Novel'],
  ['2019', 'Find Me', 'Novel'],
]

export default function AuthorSection() {
  const ref = useRef(null)
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
  })

  return (
    <section
      id="author"
      className="relative overflow-hidden bg-paper px-6 py-24 md:px-14 md:py-32"
    >
      <div
        ref={ref}
        className="mx-auto max-w-7xl"
      >

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="mb-16 border-b border-ink/20 pb-8"
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="label text-terracotta">
              THE MIND BEHIND THE STORY
            </p>

            <span className="label text-ink/40">
              FIG. 04 — THE AUTHOR
            </span>
          </div>

          <h2 className="font-display text-6xl font-light leading-none tracking-tight md:text-8xl lg:text-9xl">
            The <span className="italic text-terracotta">Writer.</span>
          </h2>

          <p className="mt-5 max-w-md font-serif text-lg text-ink/60">
            Behind every story, there is a mind that remembers,
            observes, and turns ordinary moments into something
            unforgettable.
          </p>
        </motion.div>


        {/* MAIN CONTENT */}
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">

          {/* LEFT: BIOGRAPHY */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <p className="label mb-5 text-terracotta">
              ABOUT THE AUTHOR
            </p>

            <h3 className="font-display text-4xl font-light leading-tight md:text-5xl">
              André Aciman
            </h3>

            <p className="mt-3 font-serif text-lg italic text-ink/50">
              Born 2 January 1951 · Alexandria, Egypt
            </p>

            <div className="my-9 h-px w-full bg-ink/15" />

            <p className="font-serif text-xl leading-relaxed text-ink/80 md:text-2xl">
              A writer of memory, exile and the long afterlife
              of desire.
            </p>

            <p className="mt-7 text-sm leading-8 text-ink/70 md:text-base">
              {BIO}
            </p>

            {/* QUOTE */}
            <div className="my-12 border-l-2 border-terracotta pl-6">
              <span className="font-display text-5xl italic text-terracotta/50">
                “
              </span>

              <p className="font-serif text-2xl italic leading-relaxed text-ink/80">
                The past is never really past.
              </p>

              <p className="label mt-4 text-ink/40">
                MEMORY & DESIRE
              </p>
            </div>

            {/* FACTS */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-ink/15 py-8">
              {FACTS.map(([label, value]) => (
                <div key={label}>
                  <p className="label mb-2 text-ink/40">
                    {label}
                  </p>

                  <p className="font-serif text-base text-ink/90">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>


          {/* RIGHT: PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.35 }}
            className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="relative mx-auto max-w-lg">

              {/* IMAGE */}
              <div className="relative overflow-hidden bg-ink/10">
                <Img
                  src="/media/author/andre-aciman.jpg"
                  alt="André Aciman"
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0"
                />

                <div className="pointer-events-none absolute inset-4 border border-white/50" />

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-7 pt-24">
                  <p className="label text-white/70">
                    PORTRAIT OF A WRITER
                  </p>

                  <p className="mt-2 font-display text-3xl italic text-white">
                    André Aciman
                  </p>
                </div>
              </div>

              {/* IMAGE CAPTION */}
              <div className="mt-5 flex items-center justify-between border-b border-ink/20 pb-4">
                <p className="label text-ink/50">
                  ALEXANDRIA — NEW YORK
                </p>

                <p className="label text-ink/50">
                  1951 — PRESENT
                </p>
              </div>

              {/* DECORATIVE NUMBER */}
              <div className="mt-8 flex items-end justify-between">
                <span className="font-display text-8xl font-light italic text-terracotta/30">
                  01
                </span>

                <p className="max-w-[150px] text-right font-serif text-sm italic leading-relaxed text-ink/50">
                  The author behind
                  Call Me by Your Name.
                </p>
              </div>

            </div>
          </motion.div>

        </div>


        {/* SELECTED WORKS */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-32"
        >
          <div className="mb-10 flex items-end justify-between border-b border-ink/20 pb-5">
            <div>
              <p className="label mb-3 text-terracotta">
                LITERARY ARCHIVE
              </p>

              <h3 className="font-display text-4xl font-light italic md:text-6xl">
                Selected Works
              </h3>
            </div>

            <span className="label text-ink/40">
              1995 — 2019
            </span>
          </div>

          <div className="border-t border-ink/15">
            {WORKS.map(([year, title, type], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-ink/15 py-5 transition-colors duration-300 hover:bg-terracotta/5 md:grid-cols-[6rem_1fr_auto]"
              >
                <span className="font-serif text-sm text-ink/40">
                  {year}
                </span>

                <span className="font-serif text-lg italic transition-colors duration-300 group-hover:text-terracotta md:text-2xl">
                  {title}
                </span>

                <span className="label text-ink/40">
                  {type}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
