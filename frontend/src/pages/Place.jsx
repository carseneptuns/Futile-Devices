
import { X, ArrowUpRight, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { lockScroll } from '../animations/smoothScroll.js'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { getPlace, getPlaces } from '../services/archive.js'


const ease = [0.22, 1, 0.36, 1]


function PlaceDialog({ slug, onClose }) {
  const dialog = useRef(null)

  const {
    data: place,
    error,
    loading,
    retry
  } = useFetch((o) => getPlace(slug, o), slug)

  useEffect(() => {
    const node = dialog.current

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
      onClick={(event) => {
        if (event.target === dialog.current) onClose()
      }}
      className="m-auto max-h-[92svh] w-[min(94vw,70rem)] overflow-y-auto bg-[#f5f1e5] p-0 text-[#242b35] backdrop:bg-[#101b2a]/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative">

        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-20 flex size-11 items-center justify-center rounded-full bg-[#f5f1e5] text-[#242b35] transition hover:bg-[#e8c96b]"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {loading && <Loading />}

        {error && (
          <ErrorMessage
            error={error}
            onRetry={retry}
            className="px-6 py-20"
          />
        )}

        {place && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="relative">
              <img
                src={place.location_image}
                alt={place.name}
                className="aspect-[16/9] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101b2a]/65 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white md:bottom-12 md:left-12">
                <p className="label mb-3 text-white/70">
                  FILM LOCATION ARCHIVE
                </p>

                <h2 className="font-display text-4xl italic md:text-6xl">
                  {place.name}
                </h2>
              </div>
            </div>

            <div className="grid gap-10 p-7 md:grid-cols-[1.3fr_0.7fr] md:p-12">

              <div>
                <p className="label mb-5 text-[#b48a35]">
                  THE STORY BEHIND THE PLACE
                </p>

                {place.full_description
                  .split('\n\n')
                  .map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mb-5 font-serif text-lg leading-8 text-[#454943]"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>

              <div className="space-y-8 border-t border-[#242b35]/15 pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">

                <div>
                  <p className="label mb-3 text-[#b48a35]">
                    ATMOSPHERE
                  </p>

                  <p className="font-serif text-lg italic leading-relaxed">
                    {place.atmosphere}
                  </p>
                </div>

                <div>
                  <p className="label mb-3 text-[#b48a35]">
                    IN THE FILM
                  </p>

                  <p className="text-sm leading-7 text-[#454943]">
                    {place.film_connection}
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </div>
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
    retry
  } = useFetch(getPlaces)


  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f1e5] px-6 pb-32 pt-28 text-[#242b35] md:px-14 md:pt-36">

      <div className="mx-auto max-w-7xl">

        {/* HERO */}
        <motion.header
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          className="relative mb-20 border-b border-[#242b35]/20 pb-12 md:mb-28 md:pb-16"
        >
          <div className="mb-10 flex items-center justify-between">
            <p className="label text-[#b48a35]">
              CALL ME BY YOUR NAME — ARCHIVE
            </p>

            <p className="label text-[#242b35]/40">
              CHAPTER 04 / LOCATIONS
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-2 -top-10 size-24 rounded-full bg-[#e8c96b]/50 blur-2xl md:right-24 md:size-40" />

            <h1 className="relative font-display text-7xl font-light leading-[0.95] tracking-tight md:text-[10rem]">
              Places<span className="text-[#b48a35]">.</span>
            </h1>

            <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <p className="max-w-lg font-serif text-xl italic leading-relaxed text-[#242b35]/65 md:text-2xl">
                Every place holds a memory.
                Discover the landscapes, quiet streets
                and summer afternoons that shaped
                the story.
              </p>

              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-[#242b35]/20">
                  <MapPin size={16} />
                </span>

                <span className="label text-[#242b35]/55">
                  LOMBARDY, ITALY
                </span>
              </div>
            </div>
          </div>
        </motion.header>


        {/* SECTION HEADING */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="label mb-2 text-[#b48a35]">
              EXPLORE THE FILM
            </p>

            <h2 className="font-display text-3xl italic md:text-4xl">
              Somewhere in Italy
            </h2>
          </div>

          <p className="label text-[#242b35]/40">
            SELECTED LOCATIONS
          </p>
        </div>


        {/* STATES */}
        {loading && <Loading />}

        {error && (
          <ErrorMessage
            error={error}
            onRetry={retry}
          />
        )}

        {data?.length === 0 && (
          <p className="py-20 font-serif text-xl italic">
            No locations available yet.
          </p>
        )}


        {/* LOCATION GALLERY */}
        {data?.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-7">

            {data.map((place, i) => {

              const featured = i === 0

              const layout = featured
                ? 'md:col-span-7'
                : i % 3 === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-6'

              const imageRatio = featured
                ? 'aspect-[4/5] md:aspect-[5/4]'
                : i % 3 === 1
                  ? 'aspect-[4/3] md:aspect-[4/5]'
                  : 'aspect-[4/3]'

              return (
                <motion.article
                  key={place.slug}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.9,
                    delay: (i % 2) * 0.12,
                    ease
                  }}
                  className={`group relative ${layout}`}
                >

                  <Link
                    to={`/place/${place.slug}`}
                    preventScrollReset
                    aria-label={`Explore ${place.name}`}
                    className="relative block overflow-hidden bg-[#202b38]"
                  >

                    {/* IMAGE */}
                    <div className={`relative overflow-hidden ${imageRatio}`}>
                      <img
                        src={place.location_image}
                        alt={place.name}
                        width="1200"
                        height="900"
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#101b2a]/85 via-[#101b2a]/10 to-transparent transition-opacity duration-700 group-hover:from-[#101b2a]/95" />

                      {/* TOP INFORMATION */}
                      <div className="absolute left-5 right-5 top-5 flex items-center justify-between md:left-8 md:right-8 md:top-8">
                        <span className="label text-white/80">
                          LOCATION — {String(i + 1).padStart(2, '0')}
                        </span>

                        <span className="flex size-10 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-[#e8c96b] group-hover:bg-[#e8c96b] group-hover:text-[#242b35]">
                          <ArrowUpRight size={19} />
                        </span>
                      </div>

                      {/* BOTTOM CONTENT */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-9">

                        <p className="label mb-3 text-[#e8c96b]">
                          {featured ? 'THE MAIN SETTING' : 'DISCOVER THIS PLACE'}
                        </p>

                        <h3 className="font-display text-3xl font-light italic leading-tight md:text-5xl">
                          {place.name}
                        </h3>

                        <div className="mt-4 flex items-end justify-between gap-4">
                          <p className="max-w-md text-sm leading-relaxed text-white/75 md:text-base">
                            {place.short_description}
                          </p>

                          <span className="label shrink-0 text-white/70">
                            EXPLORE
                          </span>
                        </div>
                      </div>

                    </div>
                  </Link>
                </motion.article>
              )
            })}

          </div>
        )}


        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 border-t border-[#242b35]/20 pt-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="font-serif text-xl italic text-[#242b35]/65">
              Some summers never really end.
            </p>

            <p className="label text-[#242b35]/40">
              FUTILE DEVICES — LOCATION ARCHIVE
            </p>
          </div>
        </motion.div>

      </div>


      {/* LOCATION DETAIL */}
      {slug && (
        <PlaceDialog
          key={slug}
          slug={slug}
          onClose={() => navigate('/place')}
        />
      )}

    </main>
  )
}
