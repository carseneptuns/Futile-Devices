
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowDown, Feather, Plus, Trash2 } from 'lucide-react'

const reveal = {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, ease: 'easeOut' },
}

export default function SpeakOrDie() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [entries, setEntries] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!content.trim()) return

        const newEntry = {
            id: Date.now(),
            title: title.trim() || 'Untitled Words',
            content: content.trim(),
            date: new Date().toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            }),
        }

        setEntries((prev) => [newEntry, ...prev])
        setTitle('')
        setContent('')
    }

    const handleDelete = (id) => {
        setEntries((prev) => prev.filter((entry) => entry.id !== id))
    }

    return (
        <main className="min-h-screen overflow-hidden bg-[#FFF9DC] text-[#164F9C]">

            {/* HERO */}
            <section className="relative flex min-h-[85vh] flex-col justify-center overflow-hidden bg-[#164F9C] px-6 py-28 text-[#F3E64D] md:px-16 lg:px-24">
                <div className="absolute right-[-8rem] top-20 h-80 w-80 rounded-full bg-[#F3E64D]/10 blur-3xl" />

                <motion.div {...reveal} className="relative z-10 mx-auto w-full max-w-6xl">
                    <p className="mb-8 text-[10px] uppercase tracking-[0.4em] text-[#F3E64D]/60">
                        Futile Devices — A Collection of Unspoken Words
                    </p>

                    <h1 className="max-w-6xl font-sans text-6xl font-extrabold leading-[0.88] tracking[-0.065em] md:text-8xl lg:text-[112px]">
                        Is It Better to
                        <br />
                        <span className="italic">Speak</span> or to Die?
                    </h1>

                    <div className="mt-10 flex max-w-xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <p className="max-w-md text-sm leading-8 text-[#F3E64D]/70 md:text-base">
                            A quiet place for everything you've wanted to say,
                            but never found the courage to speak.
                        </p>

                        <a
                            href="#meaning"
                            className="flex w-fit items-center gap-3 text-[10px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50"
                        >
                            Discover the meaning <ArrowDown size={14} />
                        </a>
                    </div>
                </motion.div>

                <span className="absolute bottom-8 right-8 text-[9px] tracking-[0.3em] text-[#F3E64D]/40">
                    FD — 008
                </span>
            </section>

            {/* MEANING */}
            <section
                id="meaning"
                className="border-t border-[#164F9C]/15 px-6 py-28 md:px-16 lg:px-24"
            >
                <motion.div {...reveal} className="mx-auto max-w-6xl">
                    <p className="mb-12 text-[10px] uppercase tracking-[0.35em] text-[#164F9C]/50">
                        01 — The Meaning
                    </p>

                    <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
                        <h2 className="font-sans text-5xl font-bold leading-[0.95] tracking-[-0.05em] md:text-7xl">
                            What Does It
                            <br />
                            <span className="font-medium italic text-[#164F9C]/60">
                                Mean to Speak?
                            </span>
                        </h2>

                        <div className="space-y-6 text-sm leading-8 text-[#164F9C]/75 md:text-base">
                            <p>
                                There are things we keep to ourselves. Words left unsaid,
                                feelings carefully hidden, and confessions that never make
                                it past our lips.
                            </p>

                            <p>
                                The question <span className="italic">“Is it better to speak or to die?”</span>
                                is about the weight of silence. It asks whether it is better
                                to reveal what lives inside us, even when the truth might
                                change everything, or to keep carrying it in silence.
                            </p>

                            <p>
                                Speaking does not always mean confessing love. It can mean
                                admitting regret, expressing gratitude, saying goodbye,
                                or finally telling someone how much they mattered.
                            </p>

<div className="mt-8 border-l-2 border-[#F3E64D] py-2 pl-5">
  <p className="font-display text-xl italic leading-relaxed text-[#164F9C] sm:text-2xl">
    Some people leave our lives, but never really
    leave our stories.
  </p>
</div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* QUESTION */}
           {/* QUESTION */}
<section className="relative w-full overflow-hidden bg-[#164F9C] px-6 py-48 text-[#FFF9DC] md:px-16 md:py-56 lg:px-24 lg:py-60">
    <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#F3E64D]/10 blur-3xl" />

    <motion.div
        {...reveal}
        className="relative z-10 mx-auto max-w-5xl text-center"
    >
        <p className="mb-10 text-[10px] uppercase tracking-[0.4em] text-[#FFF9DC]/50">
            02 — A Question for You
        </p>

        <h2 className="font-sans text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            So, Is It Better
            <br />
            <span className="font-medium italic text-[#F3E64D]">
                to Speak or to Die?
            </span>
        </h2>

        <p className="mx-auto mt-10 max-w-lg text-sm leading-8 text-[#FFF9DC]/65">
            If there is something you've been wanting to say,
            someone you've been wanting to reach, or a feeling
            you've been trying to understand — this is your space.
        </p>
    </motion.div>
</section>

            {/* WRITING SPACE */}
            <section id="write" className="px-6 py-28 md:px-16 lg:px-24">
                <motion.div {...reveal} className="mx-auto max-w-4xl">
                    <div className="mb-14 text-center">
                        <Feather size={22} className="mx-auto mb-6" strokeWidth={1} />

                        <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#164F9C]/50">
                            03 — Your Unspoken Words
                        </p>

                        <h3 className="font-sans text-5xl font-bold tracking-[-0.05em] md:text-7xl">
                            Let it <span className="font-medium italic">out.</span>
                        </h3>

                        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#164F9C]/60">
                            No rules, no expectations. Write a letter, a confession,
                            a memory, or simply a thought. It doesn't have to be perfect.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="border border-[#164F9C]/20 bg-white/30 p-6 md:p-12"
                    >
                        <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-[#164F9C]/55">
                            Give your words a title (optional)
                        </label>

                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="A letter I never sent..."
                            className="mb-9 w-full border-b border-[#164F9C]/25 bg-transparent pb-4 font-serif text-xl outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C] md:text-2xl"
                        />

                        <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-[#164F9C]/55">
                            Your words
                        </label>

                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Dear someone,&#10;&#10;There is something I have always wanted to tell you..."
                            rows={9}
                            className="w-full resize-y bg-transparent font-serif text-base leading-8 outline-none placeholder:text-[#164F9C]/30 md:text-lg"
                        />

                        <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#164F9C]/15 pt-6 sm:flex-row sm:items-center">
                            <p className="text-[10px] tracking-wide text-[#164F9C]/45">
                                {content.length} characters · Only your words matter.
                            </p>

                            <button
                                type="submit"
                                disabled={!content.trim()}
                                className="flex items-center justify-center gap-3 bg-[#164F9C] px-7 py-4 text-[10px] uppercase tracking-[0.25em] text-[#FFF9DC] transition-colors hover:bg-[#103B75] disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                Leave your words <Plus size={14} />
                            </button>
                        </div>
                    </form>
                </motion.div>
            </section>

            {/* ENTRIES */}
            <section className="border-t border-[#164F9C]/15 px-6 py-24 md:px-16 lg:px-24">
                <div className="mx-auto max-w-5xl">
                    <div className="mb-12 flex items-end justify-between gap-4">
                        <div>
                            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#164F9C]/50">
                                04 — Words Left Behind
                            </p>
                            <h3 className="font-serif text-3xl italic md:text-5xl">
                                Little pieces of us.
                            </h3>
                        </div>

                        <span className="text-xs text-[#164F9C]/50">
                            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
                        </span>
                    </div>

                    {entries.length === 0 ? (
                        <div className="border-y border-[#164F9C]/15 py-16 text-center">
                            <p className="font-serif text-xl italic text-[#164F9C]/45">
                                No words have been left here yet.
                            </p>
                            <p className="mt-3 text-xs text-[#164F9C]/40">
                                Perhaps yours will be the first.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2">
                            <AnimatePresence>
                                {entries.map((entry) => (
                                    <motion.article
                                        key={entry.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        className="border border-[#164F9C]/15 bg-white/30 p-7"
                                    >
                                        <div className="mb-6 flex items-start justify-between gap-4">
                                            <div>
                                                <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#164F9C]/45">
                                                    {entry.date}
                                                </p>
                                                <h4 className="font-serif text-2xl italic">
                                                    {entry.title}
                                                </h4>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(entry.id)}
                                                aria-label="Delete entry"
                                                className="text-[#164F9C]/40 transition-colors hover:text-red-600"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>

                                        <p className="whitespace-pre-wrap text-sm leading-8 text-[#164F9C]/75">
                                            {entry.content}
                                        </p>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </section>

            {/* ENDING */}
            <footer className="bg-[#F3E64D] px-6 py-24 text-center text-[#164F9C] md:px-16">
                <motion.div {...reveal} className="mx-auto max-w-3xl">
                    <p className="mb-8 text-[10px] uppercase tracking-[0.35em]">
                        Until the words find their way
                    </p>

                   <p className="font-display text-3xl italic leading-relaxed md:text-5xl">
  Some words are meant to be spoken.
  <br />
  Some are meant to be written.
</p>

<p className="mt-10 font-mono text-[9px] font-medium uppercase tracking-[0.25em]">
  Futile Devices · 2026
</p>
                </motion.div>
            </footer>
        </main>
    )
}
