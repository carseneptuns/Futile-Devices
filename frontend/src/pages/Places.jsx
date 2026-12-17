
import { X, ArrowUpRight, MapPin, ArrowDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { lockScroll } from '../animations/smoothScroll.js'
import MusicPlayer from '../components/MusicPlayer.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { getPlace, getPlaces } from '../services/archive.js'

const BLUE = '#0C4EA0'
const YELLOW = '#E8E044'

function PlaceDialog({ slug, onClose }) {
  const dialog = useRef(null)

  const {
    data: place,
    error,
    loading,
    retry,
  } = useFetch((o) => getPlace(slug, o), slug)

  useEffect(() => {
    const node = dialog.current
    if (!node) return

    node.showModal()
    lockScroll(true)

    return () => {
      node.close()
      lockScroll(false)
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-label={place?.name || 'Location'}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="m-auto max-h-[90svh] w-[min(94vw,58rem)] overflow-y-auto bg-[#F4F0DF] p-0 text-[#24231D] backdrop:bg-[#071D38]/80"
    >
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="sticky top-0 z-20 flex h-0 justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="m-4 grid size-10 place-items-center rounded-full bg-[#0C4EA0] text-[#E8E044] transition hover:rotate-90"
            >
              <X size={19} />
            </button>
          </div>

          {loading && <Loading />}

          {error && (
            <ErrorMessage
              error={error}
              onRetry={retry}
              className="px-6 py-20"
            />
          )}

          {place && (
            <>
              <div className="relative">
                <img
                  src={place.location_image}
                  alt={place.name}
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071D38]/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 text-white sm:p-10">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-[#E8E044]">
                    Locations · Lombardy, Italy
                  </p>

                  <h2 className="font-display text-4xl font-light italic sm:text-6xl">
                    {place.name}
                  </h2>
                </div>
              </div>

              <div className="grid gap-10 p-6 sm:grid-cols-[1.3fr_0.7fr] sm:p-10">
                <div>
                  <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#0C4EA0]">
                    The story behind the place
                  </p>

                  {place.full_description.split('\n\n').map((paragraph, i) => (
                    <p
                      key={i}
                      className="mb-5 font-serif text-lg leading-[1.9] text-[#454239]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="space-y-8 border-t border-[#24231D]/20 pt-6 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
                  <div>
                    <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#0C4EA0]">
                      01 / Atmosphere
                    </p>
                    <p className="font-serif text-base italic leading-relaxed">
                      {place.atmosphere}
                    </p>
                  </div>

                  <div>
                    <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#0C4EA0]">
                      02 / In the film
                    </p>
                    <p className="font-serif text-base italic leading-relaxed">
                      {place.film_connection}
                    </p>
                  </div>

                  <div className="border-t border-[#24231D]/20 pt-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#0C4EA0]">
                      A summer to remember
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </dialog>
  )
}

export default function Places() {
  useDocumentTitle('Places')

  const { slug } = useParams()
  const navigate = useNavigate()

  const {
    data,
    error,
    loading,
    retry,
  } = useFetch(getPlaces)

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F0DF] text-[#24231D]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0C4EA0] px-6 pb-20 pt-36 text-[#E8E044] md:px-16 md:pb-28 md:pt-44">

        <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full border border-[#E8E044]/15 md:size-[500px]" />
        <div className="pointer-events-none absolute -right-5 -top-14 size-64 rounded-full border border-[#E8E044]/10 md:size-[400px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em]"
          >
            <MapPin size={13} />
            Somewhere in Northern Italy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-display text-6xl font-light italic leading-[0.95] md:text-8xl lg:text-9xl"
          >
            Places of
            <br />
            <span className="not-italic">Summer.</span>
          </motion.h1>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#E8E044]/30 pt-6 md:flex-row md:items-end">
            <p className="max-w-md font-serif text-lg leading-relaxed text-[#E8E044]/85 md:text-xl">
              Some places stay with us long after summer ends.
              Discover the landscapes, streets and quiet corners
              that became part of Elio and Oliver's story.
            </p>

            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em]">
              Scroll to explore
              <ArrowDown size={15} />
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION COLLECTION */}
      <section className="px-6 py-20 md:px-16 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex items-end justify-between border-b border-[#24231D]/20 pb-5">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#0C4EA0]">
                The locations
              </p>
              <h2 className="font-display text-3xl font-light italic md:text-5xl">
                A map of memories
              </h2>
            </div>

            <p className="hidden text-xs tracking-widest text-[#24231D]/50 sm:block">
              ITALY · 1983
            </p>
          </div>

          {loading && <Loading />}

          {error && (
            <ErrorMessage error={error} onRetry={retry} />
          )}

          {data?.length === 0 && (
            <p className="py-20 text-center font-serif text-lg italic">
              No locations yet. Run the seed command.
            </p>
          )}

          <div className="space-y-20 md:space-y-32">
            {data?.map((place, index) => {
              const reverse = index % 2 !== 0

              return (
                <motion.article
                  key={place.slug}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group grid items-center gap-7 md:grid-cols-12 md:gap-12 ${
                    reverse ? 'md:[&>div:first-child]:order-2' : ''
                  }`}
                >

                  {/* IMAGE */}
                  <Link
                    to={`/place/${place.slug}`}
                    preventScrollReset
                    aria-label={`Explore ${place.name}`}
                    className="relative block overflow-hidden md:col-span-7"
                  >
                    <div className="relative overflow-hidden bg-[#0C4EA0]">
                      <img
                        src={place.location_image}
                        alt={place.name}
                        loading="lazy"
                        className={`aspect-[5/4] w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-105 ${
                          reverse ? 'md:aspect-[4/3]' : ''
                        }`}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-40" />

                      <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-white">
                        Location No. {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-[#E8E044] text-[#0C4EA0] transition duration-500 group-hover:rotate-45">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>
                  </Link>

                  {/* TEXT */}
                  <div className="md:col-span-5 md:px-2">
                    <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#0C4EA0]">
                      <span className="h-px w-8 bg-[#0C4EA0]" />
                      {String(index + 1).padStart(2, '0')} / The archive
                    </p>

                    <h3 className="font-display text-4xl font-light italic leading-tight md:text-5xl lg:text-6xl">
                      {place.name}
                    </h3>

                    <p className="mt-5 max-w-md font-serif text-base leading-[1.9] text-[#24231D]/70 md:text-lg">
                      {place.short_description}
                    </p>

                    <Link
                      to={`/place/${place.slug}`}
                      preventScrollReset
                      className="mt-8 inline-flex items-center gap-4 border-b border-[#0C4EA0]/50 pb-2 text-[10px] uppercase tracking-[0.25em] text-[#0C4EA0] transition-all hover:gap-7 hover:border-[#0C4EA0]"
                    >
                      Discover location
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>

                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="relative overflow-hidden bg-[#0C4EA0] px-6 py-20 text-center text-[#E8E044] md:px-16 md:py-28">
        <p className="mb-6 text-[10px] uppercase tracking-[0.4em]">
          Somewhere, sometime, in summer
        </p>

        <h2 className="mx-auto max-w-3xl font-display text-4xl font-light italic leading-tight md:text-6xl">
          Perhaps we were somewhere
          <br />
          we will never be again.
        </h2>

        <p className="mt-8 font-serif text-sm italic text-[#E8E044]/70">
          Call Me by Your Name · 2017
        </p>
      </section>

      {slug && (
        <PlaceDialog
          key={slug}
          slug={slug}
          onClose={() => navigate('/place')}
        />
      )}

      <MusicPlayer />
    </main>
  )
}
