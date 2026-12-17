
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import MysteryMusicPlayer from '../components/MysteryMusicPlayer.jsx'
import {
  ArrowDown,
  Heart,
  Send,
  Sparkles,
} from 'lucide-react'

function SectionLabel({ children, light = false }) {
  return (
    <div
      className={`flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.25em] ${
        light ? 'text-[#FFF9DC]/50' : 'text-[#164F9C]/50'
      }`}
    >
      <span
        className={`size-2 rounded-full ${
          light ? 'bg-[#F3E64D]' : 'bg-[#164F9C]'
        }`}
      />
      {children}
    </div>
  )
}

/* MEMORY PAIR */
function MemoryPair({
  number,
  title,
  description,
  video,
  image,
  imageAlt,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="border-t border-[#FFF9DC]/20 pt-12"
    >
      <div className="mb-10 text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3E64D]">
          MEMORY {number}
        </span>

        <h3 className="mt-4 font-display text-4xl italic sm:text-5xl">
          {title}
        </h3>

        <p className="mx-auto mt-4 max-w-lg text-xs leading-[1.9] text-[#FFF9DC]/55">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <figure className="min-w-0">
          <div className="aspect-video overflow-hidden bg-[#FFF9DC]/10">
           <video
  className="size-full object-cover"
  src={video}
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  aria-label={`${title} video`}
/>
          </div>

          <figcaption className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-[#FFF9DC]/45">
            FILM FRAGMENT — {number}
          </figcaption>
        </figure>

        <figure className="min-w-0">
          <div className="aspect-video overflow-hidden bg-[#FFF9DC]/10">
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>

          <figcaption className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-[#FFF9DC]/45">
            PHOTOGRAPH — {number}
          </figcaption>
        </figure>
      </div>
    </motion.div>
  )
}

/* ALEXANDER & HEPHAESTION STORY */

function AlexanderStory() {
  const reduced = useReducedMotion()

  return (
    <section
      id="alexander-story"
      className="bg-[#164F9C] px-5 py-12 sm:px-8 sm:py-16"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto max-w-3xl overflow-hidden border border-[#c9bda2] bg-[#eee6d5] px-7 py-12 text-center text-[#494536] shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:px-12 sm:py-14 md:px-16"
      >
        {/* PAPER TEXTURE */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(#a99b7c 0.6px, transparent 0.6px)',
            backgroundSize: '9px 9px',
          }}
        />

        {/* INNER FRAME */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#a99b7c]/40 sm:inset-4"
        />

        <div className="relative z-10">
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[9px] tracking-[0.3em] text-[#8b8068]"
          >
            AN ANCIENT DEVOTION
          </motion.p>

          <div className="mx-auto my-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#a99b7c]" />
            <span className="size-1.5 rotate-45 border border-[#a99b7c]" />
            <span className="h-px w-8 bg-[#a99b7c]" />
          </div>

          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl"
          >
            A Love Beyond
            <br />
            <span className="italic text-[#897c61]">the Empire</span>
          </motion.h2>

          <p className="mt-4 font-mono text-[8px] tracking-[0.25em] text-[#9c9078]">
            356 BC — A STORY REMEMBERED
          </p>

          <div className="mx-auto my-8 h-px w-12 bg-[#a99b7c]/70" />

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mx-auto max-w-xl space-y-5 font-serif text-[14px] leading-[2] text-[#625d4e] sm:text-[15px]"
          >
            <p>
              History remembers Alexander as a man who conquered
              kingdoms. Yet behind the victories and the weight of
              a crown, there was someone who had walked beside him
              long before the world called him great.
            </p>

            <p>
              His name was Hephaestion. A companion through distant
              lands, a trusted confidant, and a presence woven into
              the most important chapters of Alexander's life.
            </p>

            <p>
              They shared more than the road to an empire. They
              shared years of ambition, loyalty, and a closeness
              that history has never quite been able to explain
              in a single word.
            </p>

            <p>
              And then, Hephaestion was gone. For a man who had
              stood before the world without fear, grief became
              something no victory could silence.
            </p>
          </motion.div>

          <motion.blockquote
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mx-auto mt-9 max-w-lg border-y border-[#a99b7c]/50 py-6 font-serif text-lg italic leading-relaxed text-[#897c61] sm:text-xl"
          >
            “He had conquered so much of the world,
            <br className="hidden sm:block" />
            yet could not keep the one person he lost.”
          </motion.blockquote>

          <p className="mt-7 font-mono text-[8px] leading-[1.9] tracking-[0.2em] text-[#8b8068]">
            SOME BONDS ARE NEVER BURIED BY TIME.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-2">
            <span className="size-1 rounded-full bg-[#a99b7c]" />
            <span className="size-1 rounded-full bg-[#a99b7c]" />
            <span className="size-1 rounded-full bg-[#a99b7c]" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}


/* LOVE LETTER */
function LoveLetter() {
  const [name, setName] = useState('')
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!message.trim() || loading) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'http://127.0.0.1:5000/api/love-letters',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'X-Futile-Client': '1',
          },
          body: JSON.stringify({
            sender_name: name.trim(),
            recipient_name: recipient.trim(),
            message: message.trim(),
          }),
        },
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error?.message ||
            'Failed to send your letter.',
        )
      }

      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function writeAnother() {
    setName('')
    setRecipient('')
    setMessage('')
    setSubmitted(false)
    setError('')
  }

  return (
    <section className="relative overflow-hidden bg-[#F3E64D] px-5 py-20 text-[#164F9C] sm:px-8 sm:py-28 lg:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 size-[420px] rounded-full border border-[#164F9C]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 size-[280px] rounded-full border border-[#164F9C]/10"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionLabel>THE LAST PAGE</SectionLabel>

          <h2 className="mt-8 max-w-lg font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
            Send Your
            <br />
            Eternal
            <br />
            <span className="font-normal italic">Love.</span>
          </h2>

          <p className="mt-8 max-w-sm text-sm leading-[1.9] text-[#164F9C]/70">
            For the ones we loved, the ones we lost, and the ones we never
            really learned how to forget.
          </p>

          <div className="mt-12 flex items-center gap-3">
            <Heart className="size-4 fill-[#164F9C]" />
            <span className="font-display text-lg italic">
              Some letters are meant to last forever.
            </span>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="letter-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleSubmit}
                className="border border-[#164F9C]/25 bg-[#FFF9DC]/50 p-6 sm:p-9"
              >
                <div className="mb-8 flex items-center justify-between border-b border-[#164F9C]/20 pb-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em]">
                    A letter into eternity
                  </span>
                  <Sparkles className="size-4" />
                </div>

                <label className="mb-2 block text-[9px] font-bold uppercase tracking-[0.18em]">
                  Your name{' '}
                  <span className="font-normal opacity-50">(optional)</span>
                </label>

                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Who are you?"
                  maxLength={60}
                  className="mb-7 w-full border-b border-[#164F9C]/25 bg-transparent py-3 font-display text-lg italic outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C]"
                />

                <label className="mb-2 block text-[9px] font-bold uppercase tracking-[0.18em]">
                  To someone
                </label>

                <input
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  placeholder="Who is this letter for?"
                  maxLength={100}
                  className="mb-7 w-full border-b border-[#164F9C]/25 bg-transparent py-3 font-display text-lg italic outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C]"
                />

                <label className="mb-2 block text-[9px] font-bold uppercase tracking-[0.18em]">
                  Your letter
                </label>

                <textarea
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="If I could tell you one more thing..."
                  rows={5}
                  maxLength={1500}
                  className="w-full resize-y border-b border-[#164F9C]/25 bg-transparent py-3 font-display text-lg italic leading-relaxed outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C]"
                />

                <div className="mt-3 flex justify-between font-mono text-[9px] text-[#164F9C]/45">
                  <span>WRITE WHAT YOUR HEART REMEMBERS</span>
                  <span>{message.length}/1500</span>
                </div>

                {error && (
                  <p className="mt-4 text-sm text-red-700">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-9 flex w-full items-center justify-between bg-[#164F9C] px-5 py-4 text-[#FFF9DC] transition hover:bg-[#0D3974] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
                    {loading ? 'Sending your letter...' : 'Send into eternity'}
                  </span>
                  <Send className="size-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="letter-success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[480px] flex-col justify-center border border-[#164F9C]/25 bg-[#FFF9DC]/50 p-8 sm:p-10"
              >
                <Heart className="mb-8 size-7 fill-[#164F9C]" />

                <span className="font-mono text-[9px] uppercase tracking-[0.2em]">
                  A letter has been written
                </span>

                <h3 className="mt-5 font-display text-4xl italic">
                  Dear {recipient.trim() || 'someone'},
                </h3>

                <p className="mt-6 whitespace-pre-wrap font-display text-lg leading-relaxed text-[#164F9C]/80">
                  {message}
                </p>

                <p className="mt-8 font-display text-lg italic">
                  {name.trim() || 'Someone who remembers'}
                </p>

                <div className="mt-10 border-t border-[#164F9C]/20 pt-5">
                  <p className="font-display text-xl italic">
                    Some things remain, even after goodbye.
                  </p>

                  <button
                    type="button"
                    onClick={writeAnother}
                    className="mt-6 text-[9px] font-bold uppercase tracking-[0.2em] underline underline-offset-4"
                  >
                    Write another letter
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* MAIN PAGE */
export default function MysteryOfLove() {
  const reducedMotion = useReducedMotion()

  const reveal = reducedMotion
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.15 },
        variants: {
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        },
      }

  return (
    <main className="overflow-hidden bg-[#F5F0E6] text-[#164F9C]">
      {/* HERO */}
      <section className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-[#164F9C] px-5 pb-10 pt-24 text-[#FFF9DC] sm:px-8 sm:pb-14 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-20 size-[560px] rounded-full border border-[#FFF9DC]/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-40 size-[400px] rounded-full border border-[#FFF9DC]/10"
        />

        <div className="relative z-10 flex items-center justify-between">
          <SectionLabel light>AN ARCHIVE OF LOVE & LOSS</SectionLabel>
          <span className="font-mono text-[9px] text-[#FFF9DC]/40">
            FD — 006
          </span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl py-20">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 font-display text-xl italic text-[#F3E64D] sm:text-2xl"
          >
            A story of love that outlived its summer.
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-display text-[17vw] font-bold leading-[0.72] tracking-[-0.075em] sm:text-[15vw] lg:text-[13vw]"
          >
            Mystery
            <br />
            <span className="font-normal italic text-[#F3E64D]">
              of Love.
            </span>
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-12 flex max-w-xl items-start justify-between gap-8"
          >
            <p className="max-w-xs text-xs leading-[1.9] text-[#FFF9DC]/65 sm:text-sm">
              For the beautiful things that hurt, the people we cannot keep,
              and the memories that refuse to disappear.
            </p>

            <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-[#FFF9DC]/40 sm:block">
              Northern Italy
              <br />
              Summer, 1983
            </span>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#FFF9DC]/20 pt-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#FFF9DC]/40">
            A little love, a little sorrow.
          </span>

          <a
            href="#how-much-sorrow"
            className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.16em] text-[#F3E64D]"
          >
            Scroll to remember
            <ArrowDown className="size-4" />
          </a>
        </div>
      </section>

      {/* CHAPTER I — ELIO & OLIVER */}
      <section
  id="mystery-of-love"
  className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
>
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...reveal}>
            <div className="flex justify-center">
              <SectionLabel>CHAPTER I — THE SUMMER</SectionLabel>
            </div>

            <h2 className="mt-8 font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              How Much Sorrow
              <br />
              <span className="font-normal italic">Can I Take?</span>
            </h2>

            <div className="mx-auto mt-10 h-px w-20 bg-[#164F9C]/40" />

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#164F9C]/45">
              On love, longing & everything left behind.
            </p>
          </motion.div>

         

<motion.div
  {...reveal}
  className="mx-auto mt-20 max-w-6xl"
>
  {/* OPENING STORY */}
  <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >
      <div className="mb-7 flex items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.25em] text-[#164F9C]/45">
          01 / THE BEGINNING
        </span>
        <span className="h-px flex-1 bg-[#164F9C]/20" />
      </div>

      <p className="font-serif text-2xl leading-[1.65] tracking-tight text-[#164F9C] sm:text-3xl md:text-[2.5rem]">
        There are summers that never really leave us.
      </p>

      <p className="mt-7 max-w-xl text-base leading-[2] text-[#164F9C]/70 sm:text-lg">
        They stay somewhere between the warmth of the afternoon sun
        and the sound of a name we no longer get to say. Some memories
        become so deeply intertwined with who we are that even time
        cannot seem to take them away.
      </p>
    </motion.div>

    {/* SIDE NOTE */}
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, x: 25 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: 0.15 }}
      className="relative min-h-[280px] overflow-hidden bg-[#164F9C] p-8 text-[#FFF9DC] sm:p-10"
    >
      <span className="absolute -right-5 -top-12 font-serif text-[220px] italic leading-none text-white/[0.045]">
        83
      </span>

      <div className="relative z-10 flex h-full min-h-[220px] flex-col justify-between">
        <span className="font-mono text-[9px] tracking-[0.25em] text-[#F3E64D]">
          NORTHERN ITALY
        </span>

        <div>
          <p className="font-display text-4xl italic leading-tight sm:text-5xl">
            One summer.
            <br />
            Two hearts.
            <br />
            <span className="text-[#F3E64D]">One goodbye.</span>
          </p>

          <div className="mt-8 h-px w-full bg-[#FFF9DC]/20" />

          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#FFF9DC]/45">
            Estate · 1983
          </p>
        </div>
      </div>
    </motion.div>
  </div>

  {/* ELIo & OLIVER */}
  <div className="mt-24 grid gap-12 border-t border-[#164F9C]/20 pt-12 md:grid-cols-[0.65fr_1.35fr] md:gap-20">
    <div>
      <span className="font-mono text-[10px] tracking-[0.25em] text-[#164F9C]/45">
        02 / TWO STRANGERS
      </span>

      <h3 className="mt-6 font-display text-4xl italic leading-[1.05] sm:text-5xl">
        Elio
        <br />
        <span className="font-normal text-[#164F9C]/45">&</span>
        <br />
        Oliver.
      </h3>

      <p className="mt-6 max-w-[220px] text-xs leading-[1.9] text-[#164F9C]/55">
        A meeting that changed the meaning of an ordinary summer.
      </p>
    </div>

    <div className="space-y-8">
      <p className="text-base leading-[2] text-[#164F9C]/75 sm:text-lg">
        In the summer of 1983, Elio met Oliver. What began as a quiet
        curiosity slowly became something neither of them could easily
        explain. A glance held a little too long, a conversation that
        meant more than it seemed, and moments that made an ordinary
        summer feel extraordinary.
      </p>

      <p className="text-base leading-[2] text-[#164F9C]/75 sm:text-lg">
        They found each other in the little spaces between days. In
        bicycles, swimming pools, old music, books, and the familiar
        landscape of an Italian summer. For a while, the world seemed
        generous enough to let them stay there.
      </p>

      <div className="border-l-2 border-[#164F9C] py-3 pl-6 sm:pl-9">
        <p className="font-display text-2xl italic leading-relaxed text-[#164F9C] sm:text-3xl">
          “Perhaps it was never about how long they had together,
          but how deeply they had felt it.”
        </p>
      </div>
    </div>
  </div>

  {/* THE GOODBYE */}
  <motion.div
    initial={reducedMotion ? false : { opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9 }}
    className="relative mt-24 overflow-hidden bg-[#EAE3D4] px-7 py-12 sm:px-14 sm:py-16"
  >
    <span className="absolute -right-5 -top-12 font-serif text-[180px] italic leading-none text-[#164F9C]/[0.045]">
      II
    </span>

    <div className="relative z-10 mx-auto max-w-3xl">
      <span className="font-mono text-[10px] tracking-[0.25em] text-[#164F9C]/45">
        03 / WHAT REMAINS
      </span>

      <h3 className="mt-7 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
        Some summers are
        <br />
        <span className="italic text-[#164F9C]/55">never really over.</span>
      </h3>

      <div className="mt-9 grid gap-7 sm:grid-cols-2 sm:gap-12">
        <p className="text-sm leading-[2.1] text-[#164F9C]/70 sm:text-base">
          But summer was never meant to last forever. Oliver eventually
          left, carrying the days they shared into a life that continued
          somewhere else. Elio remained with the memories, learning that
          the end of a love does not necessarily mean the end of loving.
        </p>

        <p className="text-sm leading-[2.1] text-[#164F9C]/70 sm:text-base">
          Perhaps the saddest part was not that they had to say goodbye.
          It was that, for a brief moment, they had known exactly what it
          felt like to belong to someone.
        </p>
      </div>
    </div>
  </motion.div>

  {/* CONNECTION TO ALEXANDER & HEPHAESTION */}
  <div className="mt-24">
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-[#164F9C]/20" />
      <span className="font-mono text-[9px] tracking-[0.25em] text-[#164F9C]/45">
        ACROSS THE CENTURIES
      </span>
      <span className="h-px flex-1 bg-[#164F9C]/20" />
    </div>

    <div className="mx-auto mt-12 max-w-3xl text-center">
      <span className="font-display text-5xl italic text-[#164F9C]/20 sm:text-6xl">
        Another time, another love.
      </span>

      <p className="mx-auto mt-8 max-w-2xl text-base leading-[2] text-[#164F9C]/75 sm:text-lg">
        Centuries before Elio and Oliver, there was Alexander and
        Hephaestion. Two different stories, separated by time, yet
        connected by the same question: what remains when the person
        you love is no longer beside you?
      </p>

      <div className="my-10 flex justify-center">
        <span className="size-2 rotate-45 border border-[#164F9C]/50" />
      </div>

      <p className="font-display text-2xl italic leading-relaxed text-[#164F9C] sm:text-3xl">
        Like Alexander, who mourned
        <br className="hidden sm:block" />
        <span className="bg-[#F3E64D] px-2">
          the loss of Hephaestion.
        </span>
      </p>

      <p className="mx-auto mt-8 max-w-lg text-xs leading-[2] text-[#164F9C]/50 sm:text-sm">
        Different lives. Different centuries. The same unbearable
        feeling of having loved someone who could no longer stay.
      </p>
    </div>
  </div>

  {/* CLOSING THOUGHT */}
  <motion.div
    initial={reducedMotion ? false : { opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 1 }}
    className="mt-24 border-y border-[#164F9C]/20 py-12 text-center sm:py-16"
  >
    <span className="font-mono text-[9px] tracking-[0.25em] text-[#164F9C]/45">
      A QUESTION THAT NEVER LEFT
    </span>

    <p className="mx-auto mt-7 max-w-3xl font-display text-3xl italic leading-[1.4] text-[#164F9C] sm:text-4xl md:text-5xl">
      How much sorrow can I take before a memory becomes a place
      I cannot leave?
    </p>

    <p className="mt-8 font-mono text-[9px] tracking-[0.2em] text-[#164F9C]/45">
      SOME THINGS REMAIN, EVEN AFTER GOODBYE.
    </p>
  </motion.div>
</motion.div>

        </div>
      </section>

      {/* CHAPTER II — MEMORY ARCHIVE */}
      <section className="bg-[#164F9C] px-5 py-24 text-[#FFF9DC] sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="text-center">
            <div className="flex justify-center">
              <SectionLabel light>CHAPTER II — MOVING MEMORIES</SectionLabel>
            </div>

            <h2 className="mt-8 font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
              The Things We
              <br />
              Couldn't{' '}
              <span className="font-normal italic text-[#F3E64D]">Keep.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-md text-xs leading-[1.9] text-[#FFF9DC]/55">
              Some memories are too beautiful to be forgotten, and too painful
              to revisit.
            </p>
          </motion.div>

          <div className="mt-20 space-y-24">
            {/* ELIO & OLIVER MEDIA */}
            <MemoryPair
              number="001 — SUMMER, 1983"
              title="Elio & Oliver"
              description="A summer, a love, and a goodbye that never truly ended. Somewhere in Italy, a beautiful memory was made to last."
              video="/videos/mystery-of-love/call-me-by-your-name.mp4"
              image="/images/mystery-of-love/elio-oliver-01.jpg"
              imageAlt="Elio and Oliver"
            />

            {/* ALEXANDER & HEPHAESTION STORY */}
            <div className="-mx-5 sm:-mx-8 lg:-mx-12">
              <AlexanderStory />
            </div>

            {/* ALEXANDER & HEPHAESTION MEDIA */}
            <MemoryPair
              number="002 — AN ANCIENT DEVOTION"
              title="Alexander & Hephaestion"
              description="Two lives intertwined in history. A bond remembered through centuries, beyond the boundaries of time."
              video="/videos/mystery-of-love/alexander-hephaestion.mp4"
              image="/images/mystery-of-love/alexander-hephaestion-01.jpg"
              imageAlt="Alexander and Hephaestion"
            />
          </div>

          <motion.div
            {...reveal}
            className="mt-24 bg-[#F3E64D] px-7 py-10 text-center text-[#164F9C] sm:px-12 sm:py-14"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#164F9C]/75">
  A thought to remember
</span>

           <p className="mx-auto mt-7 max-w-3xl font-light text-2xl leading-[1.6] tracking-[-0.04em] sm:text-3xl md:text-4xl">
  Call me by your name,
  <br />
  <span className="font-medium italic">
    and I'll call you by mine.
  </span>
</p>
           <span className="mt-8 block font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#164F9C]/75">
  — An unfinished story
</span>
          </motion.div>
        </div>
      </section>

      {/* LETTER */}
      <LoveLetter />

      {/* ENDING */}
      <footer className="bg-[#164F9C] px-5 py-14 text-[#FFF9DC] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3E64D]">
              The end, perhaps.
            </span>

            <h2 className="mt-5 font-display text-5xl italic sm:text-7xl">
              Mystery of Love.
            </h2>

            <p className="mt-5 max-w-sm text-xs leading-[1.9] text-[#FFF9DC]/50">
              For every love that ended, but never really left.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-display text-2xl italic text-[#F3E64D]">
              Estate, 1983.
            </span>

            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FFF9DC]/35">
              Futile Devices — A collection of memories
            </p>
          </div>
        </div>
      </footer>
            <MysteryMusicPlayer />

    </main>
  )
}
