
import { useReducedMotion } from 'motion/react'
import { motion } from 'motion/react'

import { ErrorMessage, Loading } from '../components/States.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { useTypewriter } from '../hooks/useTypewriter.js'
import { getAuthor } from '../services/archive.js'
import { formatDate } from '../utils/format.js'

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'

function TypedLine({ text }) {
  const reduced = useReducedMotion()
  const { ref, typed, rest, done } = useTypewriter(text, {
    instant: reduced,
  })

  return (
    <p
      ref={ref}
      className="mt-8 max-w-xl font-display text-2xl leading-snug text-[#164F9C] sm:text-3xl"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        “{typed}
        {!done && (
          <span className="ml-1 inline-block h-7 border-r-2 border-[#164F9C] motion-safe:animate-pulse" />
        )}
        <span className="invisible">{rest}</span>”
      </span>
    </p>
  )
}

function Author({ author }) {
  const reduced = useReducedMotion()

  return (
    <div className="mx-auto max-w-7xl">
      {/* Section heading */}
      <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#164F9C]/30 pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#164F9C]/60">
            Behind the story · 01
          </p>

          <h2
            id="author-heading"
            className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-[#164F9C] sm:text-7xl"
          >
            The mind
            <br />
            <span className="italic font-normal">behind the words.</span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-[#164F9C]/70">
          Every beautiful story begins with someone who knows how to turn
          feelings into words.
        </p>
      </div>

      {/* Author profile */}
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Portrait */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 35, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md self-start"
        >
          <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-[#F3E64D]" />

          <figure className="relative rotate-[-1.5deg] bg-[#FFFBE5] p-3 pb-16 shadow-[0_20px_55px_rgba(15,48,90,0.18)] sm:p-5 sm:pb-20">
            <img
              src={author.photo}
              alt={`Portrait of ${author.name}`}
              width="900"
              height="1200"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />

            <figcaption className="absolute bottom-5 left-0 w-full text-center font-display text-xl italic text-[#164F9C]">
              A story begins with a memory.
            </figcaption>
          </figure>

          <div className="absolute -bottom-8 -right-3 flex h-24 w-24 rotate-12 items-center justify-center rounded-full border border-[#164F9C]/40 bg-[#F3E64D] text-center font-display text-sm font-bold leading-tight text-[#164F9C]">
            Words
            <br />
            & memories
          </div>

          <p className="mt-14 text-center text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/50">
            The author · {author.birth_place}
          </p>
        </motion.div>

        {/* Biography */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="pt-2"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/55">
            Introducing the author
          </p>

          <h3 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tight text-[#164F9C] sm:text-6xl">
            {author.name}
          </h3>

          <p className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-[#164F9C]/70">
            <span className="h-px w-8 bg-[#164F9C]/50" />
            Born {formatDate(author.birth_date)} in {author.birth_place}
          </p>

          <TypedLine text={author.epigraph} />

          <div className="mt-10 space-y-6 text-base leading-[1.9] text-[#164F9C]/80 sm:text-lg">
            <p>{author.biography}</p>
            <p>{author.literary_background}</p>
          </div>

          {/* Notable works */}
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/55">
                  His bibliography
                </p>
                <h4 className="mt-2 font-display text-3xl font-bold text-[#164F9C]">
                  Notable works
                </h4>
              </div>

              <span className="text-sm text-[#164F9C]/50">
                {String(author.works.length).padStart(2, '0')} works
              </span>
            </div>

            <ul className="border-t border-[#164F9C]/30">
              {author.works.map((work, index) => (
                <li
                  key={work.title}
                  className="group flex items-center gap-4 border-b border-[#164F9C]/25 py-5 transition-colors duration-300 hover:bg-[#F3E64D]/50 sm:gap-6"
                >
                  <span className="font-display text-sm text-[#164F9C]/45">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="w-12 shrink-0 text-sm font-medium text-[#164F9C]/60">
                    {work.year}
                  </span>

                  <cite className="min-w-0 grow font-display text-lg font-semibold not-italic text-[#164F9C] transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                    {work.title}
                  </cite>

                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-[#164F9C]/50 sm:text-xs">
                    {work.kind}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Closing statement */}
      <div className="relative mt-32 overflow-hidden bg-[#164F9C] px-6 py-16 text-center sm:px-12 sm:py-24">
        <span className="absolute -right-8 -top-20 font-display text-[15rem] leading-none text-white/[0.06]">
          “
        </span>

        <p className="relative text-xs font-bold uppercase tracking-[0.35em] text-[#F3E64D]/80">
          A final thought
        </p>

        <p className="relative mx-auto mt-6 max-w-3xl font-display text-3xl leading-tight text-[#FFFBE5] sm:text-5xl">
          Some stories stay with us long after the final page.
        </p>

        <div className="relative mx-auto mt-8 h-1 w-16 bg-[#F3E64D]" />

        <p className="relative mt-5 text-xs uppercase tracking-[0.3em] text-white/60">
          Futile Devices · Memories of Summer
        </p>
      </div>
    </div>
  )
}

export default function AuthorSection() {
  const { data, error, loading, retry } = useFetch(getAuthor)

  return (
    <section
      id="author"
      aria-labelledby="author-heading"
      className="overflow-hidden bg-[#FFFBE5] px-5 py-24 sm:px-8 sm:py-32"
    >
      {loading && <Loading />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {data && <Author author={data} />}
    </section>
  )
}
