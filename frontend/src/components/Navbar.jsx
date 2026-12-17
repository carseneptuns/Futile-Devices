
import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { useUiStore } from '../store/useUiStore.js'
import { MAIN_LINKS } from './navigation.js'

export default function Navbar() {
  const { pathname } = useLocation()
  const { menuOpen, openMenu } = useUiStore()
  const [scrolled, setScrolled] = useState(false)

  const overFilm =
    (pathname === '/' || /^\/cast\/./.test(pathname)) && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        overFilm
          ? 'bg-transparent text-[#FFFBE5]'
          : 'border-b border-[#164F9C]/10 bg-[#FFFBE5]/95 text-[#164F9C] shadow-[0_4px_25px_rgba(22,79,156,0.05)] backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="group flex flex-col leading-none"
          aria-label="Futile Devices home"
        >
          <span className="font-display text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl">
            Futile Devices<span className="text-[#F3E64D]">.</span>
          </span>

          <span
            className={`mt-1.5 text-[8px] font-medium uppercase tracking-[0.3em] transition-colors duration-500 ${
              overFilm ? 'text-white/55' : 'text-[#164F9C]/50'
            }`}
          >
            Memories of summer
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-7 sm:gap-10">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {MAIN_LINKS.map((link) => {
              const active =
                pathname === link.to ||
                (link.to !== '/' && pathname.startsWith(link.to))

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`group relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    overFilm
                      ? 'text-white/80 hover:text-[#F3E64D]'
                      : 'text-[#164F9C]/75 hover:text-[#164F9C]'
                  }`}
                >
                  {link.label}

                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] bg-[#F3E64D] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Menu button */}
          <button
            type="button"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`group flex size-10 items-center justify-center rounded-full transition-all duration-300 hover:rotate-[-8deg] hover:scale-105 ${
              overFilm
                ? 'bg-[#F3E64D] text-[#164F9C]'
                : 'bg-[#164F9C] text-[#F3E64D]'
            }`}
          >
            <Menu
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:rotate-12"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
