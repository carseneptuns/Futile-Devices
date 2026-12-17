
import { ArrowDown, Download, ImagePlus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import PhotoDropzone from '../components/PhotoDropzone.jsx'
import PostcardCanvas from '../components/PostcardCanvas.jsx'
import SavedPostcard from '../components/SavedPostcard.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import {
  createPostcard,
  deletePostcard,
  listPostcards,
} from '../services/postcards.js'
import {
  canvasToBlob,
  downloadBlob,
  loadImage,
} from '../utils/files.js'
import { today } from '../utils/format.js'

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'
const CREAM = '#FFFBE5'

const PRESETS = [
  { key: 'orchard', label: 'The Orchard', number: '01' },
  { key: 'lake', label: 'By the Lake', number: '02' },
  { key: 'piazza', label: 'The Piazza', number: '03' },
  { key: 'road', label: 'Summer Road', number: '04' },
]

function FieldLabel({ children, note }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#164F9C]">
        {children}
      </span>

      {note && (
        <span className="text-[10px] text-[#164F9C]/45">
          {note}
        </span>
      )}
    </div>
  )
}

export default function Postcard() {
  useDocumentTitle('Postcard')

  const canvas = useRef(null)
  const request = useRef(0)

  const [photo, setPhoto] = useState({
    file: null,
    image: null,
    preset: null,
  })

  const [story, setStory] = useState('')
  const [creatorName, setCreatorName] = useState('')
  const [date, setDate] = useState(today)
  const [watermarkSide, setWatermarkSide] = useState('left')

  const [status, setStatus] = useState({
    busy: false,
    message: '',
    error: '',
  })

  const saved = useFetch(listPostcards)

  const fail = (error) => {
    setStatus({
      busy: false,
      message: '',
      error,
    })
  }

  const usePhoto = async (getFile, preset = null) => {
    const ticket = ++request.current

    setStatus({
      busy: false,
      message: '',
      error: '',
    })

    try {
      const file = await getFile()
      const url = URL.createObjectURL(file)

      const image = await loadImage(url).finally(() => {
        URL.revokeObjectURL(url)
      })

      if (ticket === request.current) {
        setPhoto({
          file,
          image,
          preset,
        })
      }
    } catch (error) {
      if (ticket === request.current) {
        fail(error.message)
      }
    }
  }

  const choosePreset = (key) =>
    usePhoto(async () => {
      const response = await fetch(`/images/presets/${key}.jpg`)

      if (!response.ok) {
        throw new Error('That preset photograph is missing.')
      }

      return new File(
        [await response.blob()],
        `${key}.jpg`,
        { type: 'image/jpeg' },
      )
    }, key)

  useEffect(() => {
    choosePreset(PRESETS[0].key)

    return () => {
      request.current += 1
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const complete =
    photo.image &&
    story.trim() &&
    creatorName.trim() &&
    date

  const generate = async (event) => {
    event.preventDefault()

    if (!complete) {
      return fail(
        'Add a photograph, a story, your name and a date first.',
      )
    }

    setStatus({
      busy: true,
      message: '',
      error: '',
    })

    const body = new FormData()

    body.append('image', photo.file)
    body.append('story', story)
    body.append('creator_name', creatorName)
    body.append('postcard_date', date)
    body.append('watermark_side', watermarkSide)

    try {
      const created = await createPostcard(body)

      saved.setData((list) => [created, ...(list || [])])

      setStatus({
        busy: false,
        message: `Postcard ${created.id} saved. You can download it now.`,
        error: '',
      })
    } catch (error) {
      fail(error.message)
    }
  }

  const download = async (type, extension) => {
    try {
      downloadBlob(
        await canvasToBlob(canvas.current, type),
        `futile-devices-postcard.${extension}`,
      )
    } catch (error) {
      fail(error.message)
    }
  }

  const remove = async (postcard) => {
    if (!window.confirm('Delete this postcard for good?')) return

    try {
      await deletePostcard(postcard.id)

      saved.setData((list) =>
        list.filter((item) => item.id !== postcard.id),
      )

      setStatus({
        busy: false,
        message: 'Postcard deleted.',
        error: '',
      })
    } catch (error) {
      fail(error.message)
    }
  }

  return (
    <main className="overflow-hidden bg-[#FFFBE5]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#164F9C] px-5 pb-20 pt-36 text-[#FFFBE5] sm:px-8 sm:pb-28 sm:pt-44">

        <div className="pointer-events-none absolute -right-32 -top-32 size-[500px] rounded-full border border-[#F3E64D]/15" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-[370px] rounded-full border border-[#F3E64D]/15" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-12 flex items-center gap-3">
            <span className="h-px w-9 bg-[#F3E64D]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#F3E64D]">
              The summer archive · 1983
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

            <div>
              <h1 className="font-display text-6xl font-bold leading-[0.85] tracking-[-0.065em] sm:text-8xl lg:text-[112px]">
                A moment
                <br />
                <span className="font-normal italic text-[#F3E64D]">
                  to remember.
                </span>
              </h1>
            </div>

            <div className="max-w-sm lg:justify-self-end">
              <p className="font-display text-2xl italic leading-snug text-white/90 sm:text-3xl">
                Some summers never really leave us.
              </p>

              <p className="mt-5 text-sm leading-7 text-white/60">
                Turn your favorite photographs into little
                keepsakes. Write down a memory, capture a feeling,
                and let it live a little longer.
              </p>
            </div>

          </div>

          <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/50">
              Futile Devices · Postcard Studio
            </span>

            <span className="font-display text-sm italic text-[#F3E64D]">
              Italia, 1983
            </span>
          </div>

        </div>
      </section>

      {/* POSTCARD STUDIO */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#164F9C]/50">
                Create your own memory · 01
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#164F9C] sm:text-5xl">
                The postcard studio.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-[#164F9C]/60">
              A photograph, a few words, and a moment that
              deserves to be remembered.
            </p>

          </div>

          {/* EDITOR */}
          <div className="grid items-start gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

            {/* LEFT: FORM */}
            <form
              onSubmit={generate}
              className="space-y-10"
            >

              {/* Photograph */}
              <fieldset>
                <div className="mb-5 flex items-center justify-between border-b border-[#164F9C]/20 pb-3">
                  <FieldLabel>01 / Choose your photograph</FieldLabel>
                  <span className="text-[10px] text-[#164F9C]/40">
                    04 PRESETS
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      aria-pressed={photo.preset === preset.key}
                      onClick={() => choosePreset(preset.key)}
                      className="group text-left"
                    >
                      <div className="relative overflow-hidden bg-[#E9DFC4]">
                        <img
                          src={`/images/presets/${preset.key}.jpg`}
                          alt={preset.label}
                          className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className={`absolute inset-0 border-[3px] transition-colors ${
                          photo.preset === preset.key
                            ? 'border-[#F3E64D]'
                            : 'border-transparent group-hover:border-white/70'
                        }`} />

                        {photo.preset === preset.key && (
                          <span className="absolute right-2 top-2 flex size-6 items-center justify-center bg-[#F3E64D] text-xs font-bold text-[#164F9C]">
                            ✓
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#164F9C]">
                          {preset.label}
                        </span>

                        <span className="text-[9px] tracking-widest text-[#164F9C]/40">
                          {preset.number}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <PhotoDropzone
                    onFile={(file) => usePhoto(async () => file)}
                    onReject={fail}
                  />
                </div>

                {photo.image && (
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#164F9C]/55">
                    <ImagePlus className="size-3.5" />
                    {photo.file?.name || 'Photograph selected'}
                  </p>
                )}
              </fieldset>

              {/* Story */}
              <label className="block">
                <div className="mb-3 flex items-center justify-between border-b border-[#164F9C]/20 pb-3">
                  <FieldLabel>02 / Write a little something</FieldLabel>
                  <span className="text-[10px] text-[#164F9C]/40">
                    {story.length}/240
                  </span>
                </div>

                <textarea
                  className="min-h-36 w-full resize-y border-0 border-b border-[#164F9C]/25 bg-transparent px-0 py-4 font-display text-xl leading-relaxed text-[#164F9C] outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C]"
                  rows="4"
                  maxLength={240}
                  placeholder="I wish you could have seen this..."
                  value={story}
                  onChange={(event) => setStory(event.target.value)}
                />

                <p className="mt-3 text-xs leading-relaxed text-[#164F9C]/45">
                  Write a memory, a little note, or something
                  you wish you could say.
                </p>
              </label>

              {/* Name */}
              <div className="grid grid-cols-2 gap-5">

                <label className="block min-w-0">
                  <div className="mb-3 border-b border-[#164F9C]/20 pb-3">
                    <FieldLabel>03 / Your name</FieldLabel>
                  </div>

                  <input
                    className="w-full border-0 border-b border-[#164F9C]/25 bg-transparent px-0 py-3 text-sm text-[#164F9C] outline-none placeholder:text-[#164F9C]/30 focus:border-[#164F9C]"
                    maxLength={40}
                    placeholder="Your name"
                    value={creatorName}
                    onChange={(event) => setCreatorName(event.target.value)}
                  />
                </label>

                <label className="block min-w-0">
                  <div className="mb-3 border-b border-[#164F9C]/20 pb-3">
                    <FieldLabel>04 / Date</FieldLabel>
                  </div>

                  <input
                    className="w-full border-0 border-b border-[#164F9C]/25 bg-transparent px-0 py-3 text-sm text-[#164F9C] outline-none focus:border-[#164F9C]"
                    type="date"
                    min="1900-01-01"
                    max="2100-12-31"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                  />
                </label>

              </div>

              {/* Watermark */}
              <fieldset>
                <div className="mb-4 border-b border-[#164F9C]/20 pb-3">
                  <FieldLabel>05 / Watermark position</FieldLabel>
                </div>

                <div className="flex gap-3">
                  {['left', 'right'].map((side) => (
                    <button
                      key={side}
                      type="button"
                      aria-pressed={watermarkSide === side}
                      onClick={() => setWatermarkSide(side)}
                      className={`flex-1 border px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition ${
                        watermarkSide === side
                          ? 'border-[#164F9C] bg-[#164F9C] text-[#F3E64D]'
                          : 'border-[#164F9C]/20 text-[#164F9C]/60 hover:border-[#164F9C]'
                      }`}
                    >
                      {side}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Generate */}
              <div className="border-t border-[#164F9C]/20 pt-6">

                <button
                  type="submit"
                  disabled={status.busy}
                  className="group flex w-full items-center justify-between bg-[#164F9C] px-6 py-5 text-left text-[#FFFBE5] transition-colors hover:bg-[#103B76] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-[#F3E64D]">
                      {status.busy ? 'Please wait' : 'Ready to create'}
                    </span>

                    <span className="mt-1 block font-display text-xl italic">
                      {status.busy ? 'Saving your postcard...' : 'Generate postcard'}
                    </span>
                  </span>

                  <ArrowDown className="size-5 -rotate-90 transition-transform group-hover:translate-x-1" />
                </button>

                {status.message && (
                  <p role="status" className="mt-4 text-sm text-[#164F9C]">
                    {status.message}
                  </p>
                )}

                {status.error && (
                  <p role="alert" className="mt-4 text-sm text-red-800">
                    {status.error}
                  </p>
                )}

              </div>
            </form>

            {/* RIGHT: PREVIEW */}
            <section
              aria-label="Postcard preview"
              className="min-w-0 lg:sticky lg:top-28"
            >

              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#164F9C]/45">
                    The final photograph · 02
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold text-[#164F9C]">
                    Your little memory.
                  </h3>
                </div>

                <span className="text-[9px] uppercase tracking-widest text-[#164F9C]/40">
                  1800 × 1200 px
                </span>
              </div>

              {/* Canvas preview */}
              <div className="relative bg-[#164F9C] p-2 shadow-[0_25px_65px_rgba(22,79,156,0.18)] sm:p-3">
                <PostcardCanvas
                  ref={canvas}
                  className="block h-auto w-full"
                  card={{
                    image: photo.image,
                    story,
                    creatorName,
                    date,
                    watermarkSide,
                  }}
                />
              </div>

              {/* Download */}
              <div className="mt-6 grid grid-cols-2 gap-3">

                <button
                  type="button"
                  disabled={!complete}
                  onClick={() => download('image/png', 'png')}
                  className="flex items-center justify-center gap-2 border border-[#164F9C]/30 px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#164F9C] transition-colors hover:bg-[#164F9C] hover:text-[#F3E64D] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Download className="size-4" />
                  PNG
                </button>

                <button
                  type="button"
                  disabled={!complete}
                  onClick={() => download('image/jpeg', 'jpg')}
                  className="flex items-center justify-center gap-2 border border-[#164F9C]/30 px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#164F9C] transition-colors hover:bg-[#164F9C] hover:text-[#F3E64D] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Download className="size-4" />
                  JPEG
                </button>

              </div>

              <p className="mt-4 text-center text-xs leading-relaxed text-[#164F9C]/45">
                Your postcard is rendered in high resolution,
                ready to keep or share.
              </p>

            </section>
          </div>
        </div>
      </section>

      {/* SAVED COLLECTION */}
      <section
        aria-labelledby="saved-heading"
        className="bg-[#164F9C] px-5 py-20 text-[#FFFBE5] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-6 border-b border-white/20 pb-9 sm:flex-row sm:items-end">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F3E64D]">
                Little things worth keeping · 03
              </p>

              <h2
                id="saved-heading"
                className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
              >
                The memory archive.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/55">
              Every postcard holds a moment that you
              decided not to forget.
            </p>

          </div>

          {/* Loading */}
          {saved.loading && (
            <div className="mt-10">
              <Loading />
            </div>
          )}

          {/* Error */}
          {saved.error && (
            <div className="mt-10">
              <ErrorMessage
                error={saved.error}
                onRetry={saved.retry}
              />
            </div>
          )}

          {/* Empty state */}
          {saved.data?.length === 0 && (
            <div className="py-24 text-center">

              <p className="font-display text-3xl italic text-[#F3E64D] sm:text-4xl">
                Nothing here, just yet.
              </p>

              <p className="mt-4 text-sm text-white/50">
                Make your first postcard and let the memories begin.
              </p>

            </div>
          )}

          {/* Saved postcards */}
          {saved.data?.length > 0 && (
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {saved.data.map((postcard) => (
                <SavedPostcard
                  key={postcard.id}
                  postcard={postcard}
                  onDelete={remove}
                />
              ))}
            </ul>
          )}

        </div>
      </section>

    </main>
  )
}
