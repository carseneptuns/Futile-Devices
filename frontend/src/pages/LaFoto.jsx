
import { Download, Trash2, ArrowUpRight, Aperture, ImagePlus } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

import PhotoDropzone from '../components/PhotoDropzone.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { apiAsset } from '../services/api.js'
import {
  deletePhoto,
  generatePhoto,
  listPhotos,
  uploadPhoto,
} from '../services/photos.js'
import { downloadBlob } from '../utils/files.js'

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'
const CREAM = '#FFF9DC'
const PAPER = '#F5F0E6'

const TONES = [
  {
    key: 'golden',
    label: 'Golden Hour',
    description: 'A little warmth from the afternoon sun.',
    number: '01',
    color: '#D9A77D',
  },
  {
    key: 'faded',
    label: 'Faded Memories',
    description: 'Soft colors from an old photograph.',
    number: '02',
    color: '#C7B99A',
  },
  {
    key: 'olive',
    label: 'Olive Grove',
    description: 'Earthy greens and Italian countryside.',
    number: '03',
    color: '#8D936D',
  },
  {
    key: 'silver',
    label: 'Silver Screen',
    description: 'A timeless monochrome photograph.',
    number: '04',
    color: '#92918D',
  },
]

const LAYOUTS = [
  {
    key: 'editorial',
    label: 'The Print',
    description: 'Cream borders and editorial details.',
    number: 'A',
  },
  {
    key: 'full',
    label: 'The Poster',
    description: 'A photograph from edge to edge.',
    number: 'B',
  },
]

function Eyebrow({ children, light = false }) {
  return (
    <span
      className={`text-[9px] font-bold uppercase tracking-[0.24em] ${
        light ? 'text-[#FFF9DC]/50' : 'text-[#164F9C]/45'
      }`}
    >
      {children}
    </span>
  )
}

function StudioHeading({ number, children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-[10px] text-[#164F9C]/35">
        {number}
      </span>
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#164F9C]">
        {children}
      </h3>
      <div className="h-px flex-1 bg-[#164F9C]/10" />
    </div>
  )
}

function ToneChoices({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {TONES.map((tone) => {
        const active = value === tone.key

        return (
          <button
            key={tone.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tone.key)}
            className={`group relative overflow-hidden border p-3 text-left transition duration-200 ${
              active
                ? 'border-[#164F9C] bg-[#164F9C] text-[#FFF9DC]'
                : 'border-[#164F9C]/15 bg-transparent text-[#164F9C] hover:border-[#164F9C]/50'
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className="size-5 rounded-full border border-black/10"
                style={{ backgroundColor: tone.color }}
              />

              <span
                className={`font-mono text-[9px] ${
                  active ? 'text-[#FFF9DC]/50' : 'text-[#164F9C]/35'
                }`}
              >
                {tone.number}
              </span>
            </div>

            <span className="block text-xs font-semibold">
              {tone.label}
            </span>

            <span
              className={`mt-1 block text-[9px] leading-relaxed ${
                active ? 'text-[#FFF9DC]/60' : 'text-[#164F9C]/45'
              }`}
            >
              {tone.description}
            </span>

            {active && (
              <span className="absolute right-0 top-0 size-0 border-l-[22px] border-t-[22px] border-l-transparent border-t-[#F3E64D]" />
            )}
          </button>
        )
      })}
    </div>
  )
}

function LayoutChoices({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {LAYOUTS.map((item) => {
        const active = value === item.key

        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.key)}
            className={`border p-3 text-left transition duration-200 ${
              active
                ? 'border-[#164F9C] bg-[#164F9C] text-[#FFF9DC]'
                : 'border-[#164F9C]/15 text-[#164F9C] hover:border-[#164F9C]/50 hover:bg-[#F3E64D]/30'
            }`}
          >
            <span className="flex items-center justify-between">
              <span className="font-display text-2xl italic">
                {item.number}
              </span>

              {active && (
                <span className="size-1.5 rounded-full bg-[#F3E64D]" />
              )}
            </span>

            <span className="mt-3 block text-xs font-semibold">
              {item.label}
            </span>

            <span
              className={`mt-1 block text-[9px] leading-relaxed ${
                active ? 'text-[#FFF9DC]/60' : 'text-[#164F9C]/45'
              }`}
            >
              {item.description}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function EmptyPrint({ number, description }) {
  return (
    <div className="grid aspect-[4/5] place-items-center bg-[#EAE1C8] px-6 text-center">
      <div>
        <span className="font-display text-7xl italic text-[#164F9C]/20">
          {number}
        </span>

        <p className="mx-auto mt-3 max-w-[170px] text-[10px] leading-relaxed text-[#164F9C]/45">
          {description}
        </p>
      </div>
    </div>
  )
}

export default function LaFoto() {
  useDocumentTitle('La Foto')

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [photo, setPhoto] = useState(null)

  const [tone, setTone] = useState('golden')
  const [layout, setLayout] = useState('full')
  const [title, setTitle] = useState('Call Me By Your Name')

  const [status, setStatus] = useState({
    busy: false,
    message: '',
    error: '',
  })

  const saved = useFetch(listPhotos)

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return undefined
    }

    const url = URL.createObjectURL(file)
    setPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [file])

  const say = (message) => {
    setStatus({
      busy: false,
      message,
      error: '',
    })
  }

  const fail = (error) => {
    setStatus({
      busy: false,
      message: '',
      error,
    })
  }

  const choose = (next) => {
    setFile(next)
    setPhoto(null)
    say('')
  }

  const remember = (record) => {
    saved.setData((list) => [
      record,
      ...(list || []).filter((item) => item.id !== record.id),
    ])
  }

  const generate = async () => {
    if (!file) return

    setStatus({
      busy: true,
      message: 'Preparing your summer memory...',
      error: '',
    })

    try {
      let record = photo

      if (!record) {
        record = await uploadPhoto(file)
        setPhoto(record)
        remember(record)
      }

      const result = await generatePhoto({
        photo_id: record.id,
        tone,
        layout,
        title,
      })

      setPhoto(result)
      remember(result)

      say('Your photograph has been developed.')
    } catch (error) {
      if (error.status === 404) {
        setPhoto(null)
      }

      fail(error.message)
    }
  }

  const download = async (record) => {
    try {
      const response = await fetch(
        apiAsset(record.generated_url),
        { credentials: 'include' },
      )

      if (!response.ok) {
        throw new Error()
      }

      downloadBlob(
        await response.blob(),
        `futile-devices-la-foto-${record.id}.jpg`,
      )
    } catch {
      fail('The download failed. Please try again.')
    }
  }

  const remove = async (record) => {
    if (
      !window.confirm(
        'Delete this photograph and its original for good?',
      )
    ) {
      return
    }

    try {
      await deletePhoto(record.id)

      saved.setData((list) =>
        (list || []).filter((item) => item.id !== record.id),
      )

      if (photo?.id === record.id) {
        setPhoto(null)
        setFile(null)
        setPreview(null)
      }

      say('Photograph removed from your archive.')
    } catch (error) {
      fail(error.message)
    }
  }

  const hasResult = Boolean(photo?.generated_url)

  return (
    <div className="page !mb-0 !pb-0 bg-[#F5F0E6]">

      {/* INTRODUCTION */}
      <section className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#164F9C] px-6 py-16 text-[#FFF9DC] sm:px-12 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-40 size-[460px] rounded-full border border-[#FFF9DC]/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-24 size-[330px] rounded-full border border-[#FFF9DC]/10"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <Aperture className="size-4 text-[#F3E64D]" />

              <Eyebrow light>
                Futile Devices presents · The photography room
              </Eyebrow>
            </div>

            <span className="font-mono text-[9px] tracking-widest text-[#FFF9DC]/40">
              NORTHERN ITALY — 1983
            </span>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="font-display text-xl italic text-[#F3E64D]">
                A little light, a little time.
              </p>

              <h1 className="mt-4 font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-8xl lg:text-9xl">
                The Summer
                <br />
                Darkroom<span className="text-[#F3E64D]">.</span>
              </h1>

              <p className="mt-7 max-w-md text-sm leading-relaxed text-[#FFF9DC]/65 sm:text-base">
                Turn an ordinary photograph into a memory that feels
                like it belongs to another summer.
              </p>
            </div>

            <div className="hidden rotate-[-8deg] border border-[#F3E64D]/60 px-7 py-5 text-center text-[#F3E64D] md:block">
              <span className="block text-[9px] font-bold tracking-[0.25em]">
                ESTATE
              </span>

              <span className="font-display text-6xl italic">
                1983
              </span>

              <span className="mt-1 block text-[8px] tracking-[0.2em]">
                ITALIA
              </span>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#FFF9DC]/15 pt-5 text-[9px] uppercase tracking-[0.17em] text-[#FFF9DC]/45">
            <span>01 — Select a photograph</span>
            <span>02 — Choose a film tone</span>
            <span>03 — Develop your memory</span>
          </div>
        </div>
      </section>

      {/* DARKROOM WORKSPACE */}
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow>01 / The darkroom</Eyebrow>

              <h2 className="mt-3 font-display text-4xl font-bold text-[#164F9C] sm:text-5xl">
                Develop a memory.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#164F9C]/55">
                Every photograph has a story. Give yours the colors,
                atmosphere, and feeling of an old summer film.
              </p>
            </div>

            <div className="text-right">
              <span className="block font-mono text-[10px] text-[#164F9C]/40">
                STUDIO NO. 001
              </span>

              <span className="mt-1 block font-mono text-[9px] text-[#164F9C]/30">
                ANALOG PHOTO PROCESS
              </span>
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)]">

            {/* LEFT CONTROL PANEL */}
            <aside className="border border-[#164F9C]/15 bg-[#FFF9DC]">
              <div className="flex items-center justify-between border-b border-[#164F9C]/15 bg-[#164F9C] px-5 py-4 text-[#FFF9DC]">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                  The control room
                </span>

                <Aperture className="size-4 text-[#F3E64D]" />
              </div>

              <div className="space-y-7 p-5 sm:p-6">

                {/* UPLOAD */}
                <div>
                  <StudioHeading number="01">
                    Original photograph
                  </StudioHeading>

                  <PhotoDropzone
                    onFile={choose}
                    onReject={fail}
                  />
                </div>

                <div className="h-px bg-[#164F9C]/10" />

                {/* TONES */}
                <div>
                  <StudioHeading number="02">
                    Choose your film
                  </StudioHeading>

                  <ToneChoices
                    value={tone}
                    onChange={setTone}
                  />
                </div>

                <div className="h-px bg-[#164F9C]/10" />

                {/* LAYOUT */}
                <div>
                  <StudioHeading number="03">
                    Print composition
                  </StudioHeading>

                  <LayoutChoices
                    value={layout}
                    onChange={setLayout}
                  />
                </div>

                <div className="h-px bg-[#164F9C]/10" />

                {/* TITLE */}
                <div>
                  <StudioHeading number="04">
                    Your photograph title
                  </StudioHeading>

                  <label className="block">
                    <span className="sr-only">
                      Photograph title
                    </span>

                    <input
                      maxLength={28}
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="Call Me By Your Name"
                      className="w-full border-b border-[#164F9C]/25 bg-transparent py-3 font-display text-2xl italic text-[#164F9C] outline-none placeholder:text-[#164F9C]/25 focus:border-[#164F9C]"
                    />

                    <span className="mt-2 block text-right font-mono text-[9px] text-[#164F9C]/35">
                      {title.length} / 28 CHARACTERS
                    </span>
                  </label>
                </div>

                {/* GENERATE */}
                <button
                  type="button"
                  onClick={generate}
                  disabled={!file || status.busy}
                  className="group flex w-full items-center justify-between bg-[#164F9C] px-5 py-5 text-left text-[#FFF9DC] transition duration-300 hover:bg-[#103D79] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>
                    <span className="block text-sm font-semibold">
                      {status.busy
                        ? 'Developing your photograph...'
                        : 'Develop photograph'}
                    </span>

                    <span className="mt-1 block text-[9px] uppercase tracking-[0.15em] text-[#FFF9DC]/50">
                      {status.busy
                        ? 'Please wait a little'
                        : 'Create your summer print'}
                    </span>
                  </span>

                  <ArrowUpRight className="size-5 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </button>

                {status.message && (
                  <p role="status" className="text-xs leading-relaxed text-[#164F9C]/65">
                    {status.message}
                  </p>
                )}

                {status.error && (
                  <p role="alert" className="text-xs leading-relaxed text-red-800">
                    {status.error}
                  </p>
                )}

                <div className="border-t border-[#164F9C]/10 pt-4">
                  <p className="text-[9px] leading-relaxed text-[#164F9C]/40">
                    Developed with conventional image processing.
                    No AI image generation is involved.
                  </p>
                </div>
              </div>
            </aside>

            {/* RIGHT PHOTO TABLE */}
            <div className="min-w-0">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <Eyebrow>02 / The print table</Eyebrow>

                  <h3 className="mt-2 font-display text-2xl italic text-[#164F9C]">
                    Before & after.
                  </h3>
                </div>

                <span className="font-mono text-[9px] text-[#164F9C]/35">
                  FIG. 001 — 002
                </span>
              </div>

              <div className="grid items-start gap-6 md:grid-cols-2">

                {/* ORIGINAL */}
                <figure className="min-w-0">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#164F9C]/60">
                      Original negative
                    </span>

                    <span className="font-mono text-[9px] text-[#164F9C]/35">
                      01
                    </span>
                  </div>

                  <div className="bg-[#164F9C] p-2 shadow-[0_12px_30px_rgba(22,79,156,0.12)] sm:p-3">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Original uploaded photograph"
                        className="aspect-[4/5] w-full bg-[#EAE1C8] object-cover"
                      />
                    ) : (
                      <EmptyPrint
                        number="01"
                        description="Your original photograph will appear here."
                      />
                    )}
                  </div>

                  <figcaption className="mt-3 flex justify-between text-[8px] uppercase tracking-[0.16em] text-[#164F9C]/40">
                    <span>Unedited memory</span>
                    <span>Original</span>
                  </figcaption>
                </figure>

                {/* DEVELOPED */}
                <figure className="min-w-0">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#164F9C]/60">
                      Developed print
                    </span>

                    <span className="font-mono text-[9px] text-[#164F9C]/35">
                      02
                    </span>
                  </div>

                  <div className="bg-[#F3E64D] p-2 shadow-[0_12px_30px_rgba(22,79,156,0.12)] sm:p-3">
                    {hasResult ? (
                      <motion.img
                        key={`${photo.id}-${photo.generated_url}`}
                        src={apiAsset(photo.generated_url)}
                        alt="Developed photograph"
                        width="1600"
                        height="2000"
                        className="aspect-[4/5] w-full bg-[#EAE1C8] object-cover"
                        initial={{ opacity: 0, filter: 'brightness(1.5)' }}
                        animate={{ opacity: 1, filter: 'brightness(1)' }}
                        transition={{ duration: 1.1 }}
                      />
                    ) : (
                      <EmptyPrint
                        number="02"
                        description="Your developed summer print will appear here."
                      />
                    )}
                  </div>

                  <figcaption className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[8px] uppercase tracking-[0.16em] text-[#164F9C]/40">
                      Summer edition
                    </span>

                    {hasResult && (
                      <button
                        type="button"
                        onClick={() => download(photo)}
                        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#164F9C] transition hover:text-[#A56C30]"
                      >
                        <Download className="size-3.5" />
                        Save print
                      </button>
                    )}
                  </figcaption>
                </figure>
              </div>

              {/* RESULT NOTE */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#164F9C]/15 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center bg-[#F3E64D] text-[#164F9C]">
                    <Aperture className="size-4" />
                  </span>

                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#164F9C]">
                      Your selected treatment
                    </span>

                    <span className="mt-1 block text-[10px] text-[#164F9C]/50">
                      {TONES.find((item) => item.key === tone)?.label}
                      {' · '}
                      {LAYOUTS.find((item) => item.key === layout)?.label}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-[9px] text-[#164F9C]/35">
                  1600 × 2000 PX
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEMORY ARCHIVE */}
      <section
  aria-labelledby="archive-heading"
  className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#F3E64D] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
>
        <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full border border-[#164F9C]/10" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>03 / Personal collection</Eyebrow>

              <h2
                id="archive-heading"
                className="mt-3 font-display text-4xl font-bold tracking-tight text-[#164F9C] sm:text-6xl"
              >
                The memory archive.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#164F9C]/60">
                Little pieces of time, carefully kept. Every photograph
                has somewhere to belong.
              </p>
            </div>

            <div className="text-right">
              <span className="block font-display text-6xl italic leading-none text-[#164F9C]/30">
                {String(saved.data?.length || 0).padStart(2, '0')}
              </span>

              <span className="mt-2 block text-[8px] font-bold uppercase tracking-[0.18em] text-[#164F9C]/45">
                Saved memories
              </span>
            </div>
          </div>

          <div className="mt-10 h-px bg-[#164F9C]/20" />

          {saved.loading && (
            <Loading className="py-10" />
          )}

          {saved.error && (
            <ErrorMessage
              error={saved.error}
              onRetry={saved.retry}
              className="py-8"
            />
          )}

          {!saved.loading && !saved.error && saved.data?.length === 0 && (
            <div className="py-16 text-center">
              <ImagePlus className="mx-auto size-8 text-[#164F9C]/35" />

              <p className="mt-5 font-display text-2xl italic text-[#164F9C]/65">
                Nothing here just yet.
              </p>

              <p className="mt-2 text-xs text-[#164F9C]/45">
                Your first photograph is waiting to be developed.
              </p>
            </div>
          )}

          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {saved.data?.map((record, index) => (
              <li key={record.id} className="min-w-0">
                <div className="group bg-[#FFF9DC] p-2 shadow-[0_8px_20px_rgba(22,79,156,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(22,79,156,0.16)] sm:p-3">
                  <div className="relative overflow-hidden">
                    <img
                      src={apiAsset(
                        record.generated_url || record.original_url,
                      )}
                      alt={
                        record.title
                          ? `Photograph titled ${record.title}`
                          : 'Saved photograph'
                      }
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.025]"
                    />

                    <span className="absolute left-2 top-2 bg-[#FFF9DC]/90 px-2 py-1 font-mono text-[8px] text-[#164F9C]">
                      NO. {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3">
                    <span className="truncate font-mono text-[8px] uppercase tracking-wider text-[#164F9C]/40">
                      Summer archive
                    </span>

                    <div className="flex shrink-0 items-center">
                      {record.generated_url && (
                        <button
                          type="button"
                          title="Download photograph"
                          aria-label="Download photograph"
                          onClick={() => download(record)}
                          className="grid size-8 place-items-center text-[#164F9C] transition hover:bg-[#F3E64D]"
                        >
                          <Download className="size-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        title="Delete photograph"
                        aria-label="Delete photograph"
                        onClick={() => remove(record)}
                        className="grid size-8 place-items-center text-[#A23B2A] transition hover:bg-[#F3E64D]"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {record.title && (
                  <p className="mt-3 truncate font-display text-lg italic text-[#164F9C]">
                    {record.title}
                  </p>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-[#164F9C]/20 pt-5">
            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/45">
              Futile Devices · Photography archive
            </span>

            <span className="font-display text-sm italic text-[#164F9C]/50">
              Some summers never really leave us.
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
