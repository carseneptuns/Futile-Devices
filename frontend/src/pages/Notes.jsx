
import { Download, FilePlus2, Save, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useReducer, useRef, useState } from 'react'

import DrawingToolbar from '../components/DrawingToolbar.jsx'
import Notebook from '../components/Notebook.jsx'
import { ErrorMessage, Loading } from '../components/States.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFetch } from '../hooks/useFetch.js'
import { createNote, deleteNote, getNote, listNotes, updateNote } from '../services/notes.js'
import { emptyHistory, historyReducer } from '../utils/drawing.js'
import { exportNotebook } from '../utils/exportNotebook.js'
import { downloadBlob } from '../utils/files.js'
import { formatDate } from '../utils/format.js'

const DRAFT_KEY = 'fd-notes-draft'
const BLANK = { id: null, title: '', content: '', strokes: [], background: 'ruled' }

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'
const CREAM = '#FFF9DC'

const readDraft = () => {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY))
    return draft && Array.isArray(draft.strokes) && typeof draft.content === 'string' ? draft : null
  } catch {
    return null
  }
}

const writeDraft = (draft) => {
  try {
    if (draft) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    else localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* the page still works without a draft */
  }
}

function FieldLabel({ children, note }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#164F9C]">
        {children}
      </span>
      {note && <span className="text-[11px] text-[#164F9C]/55">{note}</span>}
    </div>
  )
}

export default function Notes() {
  useDocumentTitle('Notes')

  const page = useRef(null)
  const [start] = useState(() => readDraft() || BLANK)
  const [noteId, setNoteId] = useState(start.id)
  const [title, setTitle] = useState(start.title)
  const [content, setContent] = useState(start.content)
  const [opened, setOpened] = useState({ key: 0, content: start.content })
  const [history, dispatch] = useReducer(historyReducer, start.strokes, emptyHistory)
  const [background, setBackground] = useState(start.background)
  const [tool, setTool] = useState('write')
  const [color, setColor] = useState('#2b2620')
  const [size, setSize] = useState(3)
  const [dirty, setDirty] = useState(Boolean(readDraft()))
  const [pageFull, setPageFull] = useState(false)
  const [status, setStatus] = useState({ busy: false, message: '', error: '' })

  const saved = useFetch(listNotes)

  const say = (message) => setStatus({ busy: false, message, error: '' })
  const fail = (error) => setStatus({ busy: false, message: '', error })

  const edit = (setter) => (value) => {
    setter(value)
    setDirty(true)
    say('')
  }

  const draw = useCallback((action) => {
    dispatch(action)
    setDirty(true)
  }, [])

  useEffect(() => {
    if (dirty) {
      writeDraft({ id: noteId, title, content, strokes: history.present, background })
    }
  }, [dirty, noteId, title, content, history.present, background])

  useEffect(() => {
    const onKey = (event) => {
      if (
        tool === 'write' ||
        !(event.ctrlKey || event.metaKey) ||
        event.target.closest?.('input, [contenteditable]')
      ) return

      const key = event.key.toLowerCase()

      if (key === 'z' || key === 'y') {
        event.preventDefault()
        draw({ type: key === 'y' || event.shiftKey ? 'redo' : 'undo' })
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [tool, draw])

  const show = (note) => {
    setNoteId(note.id)
    setTitle(note.title)
    setContent(note.content)
    setOpened((o) => ({ key: o.key + 1, content: note.content }))
    dispatch({ type: 'load', strokes: note.strokes })
    setBackground(note.background)
    setPageFull(false)
    setDirty(false)
    writeDraft(null)
  }

  const mayLeave = () => !dirty || window.confirm('Discard the changes you have not saved?')

  const open = async (id) => {
    if (!mayLeave()) return

    setStatus({ busy: true, message: 'Opening…', error: '' })

    try {
      const note = await getNote(id)

      show({
        id: note.id,
        title: note.title,
        content: note.content,
        strokes: note.drawing_data.strokes,
        background: note.background_style,
      })

      say('')
      page.current.scrollIntoView({ block: 'nearest' })
    } catch (error) {
      fail(error.message)
    }
  }

  const save = async () => {
    if (!title.trim() && !content.trim() && !history.present.length) {
      return fail('Write or draw something before saving.')
    }

    setStatus({ busy: true, message: 'Saving…', error: '' })

    const body = {
      title,
      content,
      drawing_data: { version: 1, strokes: history.present },
      background_style: background,
    }

    try {
      const note = noteId
        ? await updateNote(noteId, body)
        : await createNote(body)

      setNoteId(note.id)
      setTitle(note.title)
      setDirty(false)
      writeDraft(null)

      saved.setData((list) => [
        note,
        ...(list || []).filter((n) => n.id !== note.id),
      ])

      say('Page saved.')
    } catch (error) {
      if (error.status === 404) setNoteId(null)

      fail(
        error.status === 404
          ? 'That page no longer exists. Save again to keep this as a new page.'
          : error.message
      )
    }
  }

  const remove = async () => {
    if (!window.confirm('Delete this page for good?')) return

    setStatus({ busy: true, message: 'Deleting…', error: '' })

    try {
      await deleteNote(noteId)
      saved.setData((list) => (list || []).filter((n) => n.id !== noteId))
      show(BLANK)
      say('Page deleted.')
    } catch (error) {
      fail(error.message)
    }
  }

  const exportImage = async () => {
    setStatus({ busy: true, message: 'Preparing the image…', error: '' })

    try {
      downloadBlob(
        await exportNotebook(page.current, { title, strokes: history.present, background }),
        'futile-devices-journal.png'
      )

      say('Image downloaded.')
    } catch {
      fail('The page could not be exported. Try again.')
    }
  }

  return (
    <div className="overflow-hidden bg-[#FFF9DC] text-[#164F9C]">

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#164F9C] px-6 pb-20 pt-24 text-[#FFF9DC] md:px-12 md:pb-28 md:pt-32">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full border border-[#F3E64D]/20 md:h-[30rem] md:w-[30rem]" />
        <div className="pointer-events-none absolute -right-10 top-20 h-52 w-52 rounded-full border border-[#F3E64D]/15 md:h-[25rem] md:w-[25rem]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-10 bg-[#F3E64D]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F3E64D]">
              A personal summer journal
            </p>
          </div>

          <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <h1 className="max-w-4xl font-display text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-[112px]">
                Dear
                <br />
                <span className="italic text-[#F3E64D]">summer.</span>
              </h1>

              <p className="mt-8 max-w-md text-sm leading-7 text-[#FFF9DC]/75 md:text-base">
                A little space for everything worth remembering.
                Write down your thoughts, collect little moments,
                and let the pages keep them safe.
              </p>
            </div>

            <div className="hidden pb-3 text-right md:block">
              <p className="font-display text-5xl italic text-[#F3E64D]">1983</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#FFF9DC]/55">
                Somewhere in Italy
              </p>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-[#FFF9DC]/20 pt-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#FFF9DC]/60">
              Notes &amp; sketches
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#F3E64D]">
              No. 01 — Personal archive
            </span>
          </div>
        </div>
      </section>

      {/* NOTEBOOK WORKSPACE */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#164F9C]/55">
                The writing room
              </p>
              <h2 className="font-display text-4xl tracking-tight md:text-5xl">
                Your little corner.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-6 text-[#164F9C]/65">
              Every thought deserves a place. Start with a blank page
              and see where it takes you.
            </p>
          </div>

          {/* TOOLBAR */}
          <div className="sticky top-16 z-20 mb-8 border-y border-[#164F9C]/15 bg-[#FFF9DC]/95 py-3 backdrop-blur-md">
            <DrawingToolbar
              {...{ tool, setTool, color, setColor, size, setSize, history, background }}
              dispatch={draw}
              setBackground={edit(setBackground)}
            />
          </div>

          <div className="grid items-start gap-12 xl:grid-cols-[minmax(0,1fr)_19rem]">

            {/* NOTEBOOK */}
            <div className="min-w-0">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/50">
                    Currently writing
                  </p>
                  <p className="mt-1 font-display text-xl italic">
                    {title.trim() || 'An untitled page'}
                  </p>
                </div>

                <span className="shrink-0 text-[10px] uppercase tracking-[0.15em] text-[#164F9C]/50">
                  {dirty ? 'Unsaved changes' : noteId ? 'Saved page' : 'New page'}
                </span>
              </div>

             <div className="relative mx-auto w-full max-w-[600px] bg-[#164F9C] p-2 shadow-[0_20px_50px_rgba(22,79,156,0.16)] sm:p-3">
                <div className="bg-[#FFF9DC] p-1 sm:p-2">
                  <Notebook
                    ref={page}
                    title={title}
                    onTitle={edit(setTitle)}
                    initialText={opened.content}
                    key={opened.key}
                    onText={edit(setContent)}
                    onPageFull={setPageFull}
                    strokes={history.present}
                    onStroke={(stroke) => draw({ type: 'add', stroke })}
                    {...{ tool, color, size, background }}
                  />
                </div>
              </div>

              {pageFull && (
                <p role="alert" className="mt-4 border-l-2 border-[#164F9C] pl-3 text-sm">
                  This page is full. Start a new page to keep writing.
                </p>
              )}

              {/* PAGE ACTIONS */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={save}
                  disabled={status.busy}
                  className="inline-flex items-center gap-2 bg-[#164F9C] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FFF9DC] transition hover:bg-[#103D7B] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save aria-hidden="true" className="size-4" />
                  {noteId ? 'Save changes' : 'Save page'}
                </button>

                <button
                  type="button"
                  onClick={() => mayLeave() && (show(BLANK), say(''))}
                  className="inline-flex items-center gap-2 border border-[#164F9C]/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition hover:bg-[#F3E64D]"
                >
                  <FilePlus2 aria-hidden="true" className="size-4" />
                  New page
                </button>

                <button
                  type="button"
                  onClick={exportImage}
                  disabled={status.busy}
                  className="inline-flex items-center gap-2 border border-[#164F9C]/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition hover:bg-[#F3E64D] disabled:opacity-50"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Export image
                </button>

                {noteId && (
                  <button
                    type="button"
                    onClick={remove}
                    disabled={status.busy}
                    className="inline-flex items-center gap-2 border border-red-900/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-red-900 transition hover:bg-red-900 hover:text-white disabled:opacity-50"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                    Delete
                  </button>
                )}
              </div>

              <p role="status" className="mt-4 min-h-6 text-xs text-[#164F9C]/65">
                {status.message || (dirty ? 'This page has unsaved changes.' : '')}
              </p>

              {status.error && (
                <p role="alert" className="mt-2 text-sm text-red-800">
                  {status.error}
                </p>
              )}
            </div>

            {/* SAVED PAGES */}
            <aside aria-label="Your pages" className="xl:sticky xl:top-36">
              <div className="border-t-4 border-[#164F9C] bg-[#F3E64D] p-5 sm:p-6">
                <div className="mb-7 flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#164F9C]/60">
                      Your collection
                    </p>
                    <h3 className="mt-2 font-display text-3xl tracking-tight">
                      The pages.
                    </h3>
                  </div>
                  <span className="font-display text-3xl italic">01</span>
                </div>

                <div className="mb-5 flex items-center justify-between border-b border-[#164F9C]/20 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
                    Saved entries
                  </span>
                  <span className="text-xs">
                    {saved.data?.length ?? '—'} pages
                  </span>
                </div>

                {saved.loading && <Loading className="py-8" />}

                {saved.error && (
                  <ErrorMessage
                    error={saved.error}
                    onRetry={saved.retry}
                    className="py-6"
                  />
                )}

                {saved.data?.length === 0 && (
                  <p className="py-5 text-sm leading-6 text-[#164F9C]/65">
                    No memories here yet. Your first page is waiting to be written.
                  </p>
                )}

                <ul className="divide-y divide-[#164F9C]/20">
                  {saved.data?.map((note, index) => (
                    <li key={note.id}>
                      <button
                        type="button"
                        onClick={() => open(note.id)}
                        aria-current={note.id === noteId ? 'true' : undefined}
                        className="group block w-full py-4 text-left transition"
                      >
                        <div className="flex items-start gap-3">
                          <span className="pt-1 font-display text-sm italic text-[#164F9C]/45">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <div className="min-w-0 flex-1">
                            <span className="block truncate font-display text-lg leading-tight">
                              {note.title || 'Untitled page'}
                            </span>
                            <span className="mt-2 block text-[10px] uppercase tracking-[0.12em] text-[#164F9C]/55">
                              Edited {formatDate(note.updated_at)}
                            </span>
                          </div>

                          <span className="pt-1 text-lg transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </div>

                        {note.id === noteId && (
                          <span className="mt-3 inline-block bg-[#164F9C] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#F3E64D]">
                            Currently open
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border border-[#164F9C]/20 p-5">
                <p className="font-display text-xl italic">
                  “We were somewhere in the summer.”
                </p>
                <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-[#164F9C]/50">
                  A note to remember
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#164F9C] px-6 py-12 text-[#FFF9DC] md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-display text-2xl italic md:text-3xl">
            Keep a little piece of every moment.
          </p>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3E64D]">
            Futile Devices · Summer 1983
          </span>
        </div>
      </section>
    </div>
  )
}
