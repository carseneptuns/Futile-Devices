
import { ArrowUpRight, Aperture, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { lockScroll } from '../animations/smoothScroll.js'
import { useUiStore } from '../store/useUiStore.js'
import { ARCHIVE_LINKS, MAIN_LINKS } from './navigation.js'

const BLUE = '#164F9C'
const YELLOW = '#F3E64D'
const CREAM = '#FFF9DC'

function Panel({ onClose }) {
  const closeButton = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const opener = document.activeElement
    closeButton.current?.focus()
    lockScroll(true)

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)

      requestAnimationFrame(() => {
        opener?.focus?.({ preventScroll: true })
      })
    }
  }, [onClose])

  const list = (links, offset = 0) => (
    <ul className="space-y-1">
      {links.map((link, index) => {
        const active = pathname === link.to

        return (
          <motion.li
            key={link.to}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.12 + (index + offset) * 0.07,
            }}
          >
            <Link
              to={link.to}
              onClick={onClose}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-center justify-between border-b py-3 transition-colors duration-300 ${
                active
                  ? 'border-[#F3E64D]/60 text-[#F3E64D]'
                  : 'border-[#FFF9DC]/10 text-[#FFF9DC]/75 hover:border-[#F3E64D]/50 hover:text-[#F3E64D]'
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[9px] text-[#FFF9DC]/30">
                  {String(index + 1 + offset).padStart(2, '0')}
                </span>

                <span className="font-display text-3xl italic tracking-tight sm:text-4xl">
                  {link.label}
                </span>
              </span>

              <ArrowUpRight
                className={`size-4 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                  active ? 'text-[#F3E64D]' : 'text-[#FFF9DC]/25'
                }`}
              />
            </Link>
          </motion.li>
        )
      })}
    </ul>
  )

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-[#071C39]/75 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-lenis-prevent
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col overflow-y-auto bg-[#164F9C] px-7 py-7 text-[#FFF9DC] shadow-2xl sm:px-10"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{
          duration: 0.55,
          ease: [0.32, 0.72, 0, 1],
        }}
      >
        {/* Decorative circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-32 size-[380px] rounded-full border border-[#FFF9DC]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-44 size-[260px] rounded-full border border-[#FFF9DC]/10"
        />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#FFF9DC]/15 pb-5">
          <div className="flex items-center gap-3">
            <Aperture className="size-5 text-[#F3E64D]" />

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em]">
                Futile Devices
              </span>
              <span className="mt-1 block font-mono text-[8px] tracking-[0.16em] text-[#FFF9DC]/40">
                THE SUMMER COLLECTION
              </span>
            </div>
          </div>

          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center border border-[#FFF9DC]/20 transition duration-300 hover:border-[#F3E64D] hover:bg-[#F3E64D] hover:text-[#164F9C]"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Menu introduction */}
        <div className="relative z-10 mb-10 mt-12">
          <span className="font-display text-xl italic text-[#F3E64D]">
            Where the summer stays.
          </span>

          <h2 className="mt-3 font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl">
            Take a
            <br />
            little look<span className="text-[#F3E64D]">.</span>
          </h2>

          <p className="mt-5 max-w-[250px] text-xs leading-relaxed text-[#FFF9DC]/50">
            A collection of moments, stories, and things that deserve to be remembered.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="All pages" className="relative z-10 flex-1">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[9px] text-[#F3E64D]">
              01
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#FFF9DC]/45">
              Main collection
            </span>
            <div className="h-px flex-1 bg-[#FFF9DC]/15" />
          </div>

          {list(MAIN_LINKS)}

          <div className="mb-4 mt-10 flex items-center gap-3">
            <span className="font-mono text-[9px] text-[#F3E64D]">
              02
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#FFF9DC]/45">
              The archives
            </span>
            <div className="h-px flex-1 bg-[#FFF9DC]/15" />
          </div>

          {list(ARCHIVE_LINKS, MAIN_LINKS.length)}
        </nav>

        {/* Footer */}
        <div className="relative z-10 mt-12 border-t border-[#FFF9DC]/15 pt-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="block font-display text-2xl italic text-[#F3E64D]">
                Estate, 1983.
              </span>
              <span className="mt-2 block text-[8px] uppercase tracking-[0.2em] text-[#FFF9DC]/35">
                Northern Italy · Made with memories
              </span>
            </div>

            <span className="font-mono text-[9px] text-[#FFF9DC]/30">
              FD — 001
            </span>
          </div>
        </div>
      </motion.div>
    </>
  )
}

export default function Sidebar() {
  const { menuOpen, closeMenu } = useUiStore()
  const { key } = useLocation()

  useEffect(() => closeMenu(), [key, closeMenu])

  return (
    <AnimatePresence>
      {menuOpen && <Panel onClose={closeMenu} />}
    </AnimatePresence>
  )
}
