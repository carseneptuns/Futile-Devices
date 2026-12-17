import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import Film from '../components/Film.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { getCastMember } from '../services/archive.js'
import { formatDate } from '../utils/format.js'

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'

function SectionLabel({ number, children }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-display text-sm font-bold text-[#164F9C]/40">
        {number}
      </span>
      <span className="h-px w-8 bg-[#164F9C]/30" />
      <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/60">
        {children}
      </span>
    </div>
  )
}

export default function CastDetail() {
  const { slug } = useParams()
  const reduced = useReducedMotion()

  const {
    data: member,
    error,
    loading,
    retry,
  } = useFetch((o) => getCastMember(slug, o), slug)

  useDocumentTitle(member?.actor_name)

  if (loading) return <Loading className="min-h-svh" />

  if (error) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-8 bg-[#FFFBE5] px-5">
        <ErrorMessage
          error={error}
          onRetry={error.status === 404 ? undefined : retry}
        />

        <Link
          to="/cast"
          className="inline-flex items-center gap-2 bg-[#164F9C] px-6 py-3 text-sm font-semibold text-[#F3E64D] transition-colors hover:bg-[#103B76]"
        >
          <ArrowLeft className="size-4" />
          Cast directory
        </Link>
      </div>
    )
  }

  if (!member) return null

  return (
    <article className="overflow-hidden bg-[#FFFBE5]">
      {/* Hero film */}
      <header className="relative flex min-h-[85svh] items-end overflow-hidden bg-[#164F9C] text-[#FFFBE5]">
        <Film
          key={member.slug}
          src={member.video_url}
          poster={member.profile_image}
          label={`Film for ${member.actor_name}`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#102D50]/90 via-[#102D50]/25 to-black/10" />

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-28"
        >
          <Link
            to="/cast"
            className="mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-white/75 transition-colors hover:text-[#F3E64D]"
          >
            <ArrowLeft className="size-4" />
            Back to cast
          </Link>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#F3E64D]">
            A face from the summer · 1983
          </p>

          <h1 className="max-w-5xl font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-8xl lg:text-9xl">
            {member.actor_name}
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="h-px w-10 bg-[#F3E64D]" />
            <p className="font-display text-2xl italic text-white/90 sm:text-3xl">
              as {member.character_name}
            </p>
          </div>
        </motion.div>

        <span className="pointer-events-none absolute right-8 top-32 hidden font-display text-sm italic tracking-widest text-white/50 md:block">
          Futile Devices — Cast Archive
        </span>
      </header>

      {/* Actor introduction */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* Profile image */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 35, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-[#F3E64D]" />

            <figure className="relative bg-white p-3 pb-16 shadow-[0_20px_55px_rgba(22,79,156,0.16)] sm:p-5 sm:pb-20">
              <img
                src={member.profile_image}
                alt={`Portrait of ${member.actor_name}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />

              <figcaption className="absolute bottom-5 left-0 w-full text-center font-display text-xl italic text-[#164F9C]">
                {member.actor_name}
              </figcaption>
            </figure>

            <div className="absolute -bottom-7 -right-3 flex size-24 rotate-12 items-center justify-center rounded-full bg-[#F3E64D] text-center font-display text-sm font-bold leading-tight text-[#164F9C]">
              The
              <br />
              performer
            </div>
          </motion.div>

          {/* Actor biography */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel number="01">Behind the performance</SectionLabel>

            <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-[#164F9C] sm:text-7xl">
              The actor
              <span className="block font-normal italic">behind the face.</span>
            </h2>

            <p className="mt-8 text-sm font-medium text-[#164F9C]/60">
              {member.birth_date
                ? `Born ${formatDate(member.birth_date)}`
                : 'Birth date not confirmed'}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.9] text-[#164F9C]/80 sm:text-lg">
              {member.actor_biography}
            </p>

            {/* Social media */}
            <div className="mt-12 border-t border-[#164F9C]/20 pt-7">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/55">
                Find the actor
              </p>

              {member.social_media_links.length ? (
                <ul className="flex flex-wrap gap-3">
                  {member.social_media_links.map((link) => (
                    <li key={link.platform}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 border border-[#164F9C]/25 px-5 py-3 text-sm font-semibold text-[#164F9C] transition-all duration-300 hover:border-[#164F9C] hover:bg-[#164F9C] hover:text-[#F3E64D]"
                      >
                        {link.platform}
                        <ExternalLink
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#164F9C]/60">
                  No confirmed accounts.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Character section */}
      <section className="relative overflow-hidden bg-[#F3E64D] px-5 py-24 sm:px-8 sm:py-32">
        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-[#164F9C]/15" />
        <div className="pointer-events-none absolute -right-12 -top-8 h-56 w-56 rounded-full border border-[#164F9C]/15" />

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl"
        >
          <SectionLabel number="02">The role in the film</SectionLabel>

          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#164F9C]/60">
                Meet the character
              </p>

              <h2 className="mt-5 font-display text-6xl font-bold leading-[0.85] tracking-tight text-[#164F9C] sm:text-8xl">
                {member.character_name}
                <span className="mt-5 block text-2xl font-normal italic sm:text-3xl">
                  {member.character_role}
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-[1.9] text-[#164F9C]/80 sm:text-lg">
              {member.character_description}
            </p>
          </div>

          <div className="mt-16 flex items-center gap-5 border-t border-[#164F9C]/25 pt-7">
            <span className="font-display text-5xl italic text-[#164F9C]/30">
              “
            </span>

            <p className="font-display text-lg italic text-[#164F9C]/75 sm:text-xl">
              A character becomes unforgettable when their story stays with us.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Closing */}
      <section className="bg-[#164F9C] px-5 py-20 text-center sm:px-8 sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#F3E64D]">
          End of this chapter
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight text-[#FFFBE5] sm:text-6xl">
          Some faces become part of our memories.
        </h2>

        <Link
          to="/cast"
          className="group mt-10 inline-flex items-center gap-3 border border-[#F3E64D]/60 px-7 py-4 text-sm font-semibold text-[#F3E64D] transition-all duration-300 hover:bg-[#F3E64D] hover:text-[#164F9C]"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Explore the cast
        </Link>
      </section>
    </article>
  )
}
