
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

import CastCard from '../components/CastCard.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { getFeaturedCast } from '../services/archive.js'

export default function CastPreview() {
  const { data, error, loading, retry } = useFetch(getFeaturedCast)

  return (
    <section
      id="cast"
      aria-labelledby="cast-heading"
      className="relative overflow-hidden bg-[#F3E64D] px-6 py-28 text-[#164F9C] sm:px-10 md:py-40"
    >
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full border border-[#164F9C]/15" />
      <div className="pointer-events-none absolute -right-20 top-40 size-[22rem] rounded-full border border-[#164F9C]/10" />
      <div className="pointer-events-none absolute -left-40 bottom-20 size-[25rem] rounded-full border border-[#164F9C]/10" />

      <div className="relative mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-10 border-b border-[#164F9C]/30 pb-12 md:grid-cols-[1.3fr_0.7fr] md:items-end md:pb-16">

          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#164F9C]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em]">
                A summer in Italy · 1983
              </span>
            </div>

            <h2
              id="cast-heading"
              className="font-display text-6xl font-light italic leading-[0.9] tracking-tight sm:text-8xl md:text-[7rem]"
            >
              Those who
              <br />
              <span className="not-italic">made it summer.</span>
            </h2>
          </div>

          <div className="max-w-sm md:justify-self-end">
            <p className="font-serif text-xl italic leading-relaxed md:text-2xl">
              Some people become memories before we even realize they are
              happening.
            </p>
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.3em]">
              The cast of Call Me by Your Name
            </p>
          </div>
        </div>

        {/* Cast */}
        {loading && <Loading />}

        {error && <ErrorMessage error={error} onRetry={retry} />}

        {data && (
          <>
            <div className="mt-16 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-24">
              {data.map((member, index) => (
                <motion.div
                  key={member.slug}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    index === 1
                      ? 'lg:translate-y-20'
                      : index === 2
                        ? 'lg:translate-y-8'
                        : ''
                  }
                >
                  <CastCard member={member} index={index} />
                </motion.div>
              ))}
            </div>

            {/* Explore */}
            <div className="mt-28 border-t border-[#164F9C]/30 pt-16 text-center md:mt-40">
              <p className="mb-5 font-serif text-lg italic">
                And there are more stories to discover.
              </p>

              <Link
                to="/cast"
                className="group inline-flex items-center gap-8 border border-[#164F9C] px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-500 hover:bg-[#164F9C] hover:text-[#F3E64D]"
              >
                Discover everyone
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </div>
          </>
        )}

        {/* Footer */}
        <div className="mt-24 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.3em]">
          <span>Futile Devices</span>
          <span>Memories of Summer</span>
        </div>
      </div>
    </section>
  )
}
