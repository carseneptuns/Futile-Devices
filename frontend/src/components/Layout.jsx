import { useReducedMotion } from 'motion/react'
import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { ScrollTrigger } from '../animations/gsap.js'
import { scrollToTarget, useSmoothScroll } from '../animations/smoothScroll.js'
import { useUiStore } from '../store/useUiStore.js'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import { Loading } from './States.jsx'

/** Scrolls to the top on a new page, or to the #section named in the URL. */
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  const section = pathname.startsWith('/place') ? '/place' : pathname

  useEffect(() => {
    if (!hash) scrollToTarget(0, { immediate: true })
  }, [section, hash])

  useEffect(() => {
    if (!hash) return undefined
    let timer
    let tries = 0
    // The page may still be loading, so wait for the section to exist.
    const find = () => {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        ScrollTrigger.refresh()
        scrollToTarget(target)
      } else if (tries++ < 40) {
        timer = setTimeout(find, 100)
      }
    }
    timer = setTimeout(find, 60)
    return () => clearTimeout(timer)
  }, [hash, key])
}

export default function Layout() {
  const reduced = useReducedMotion()
  const menuOpen = useUiStore((s) => s.menuOpen)
  useSmoothScroll(!reduced)
  useScrollOnNavigate()

  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 bg-ink px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div inert={menuOpen}>
        <Navbar />
        <main id="content" tabIndex={-1} className="min-h-svh outline-none">
          <Suspense fallback={<Loading className="min-h-svh" />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
      <Sidebar />
    </>
  )
}
