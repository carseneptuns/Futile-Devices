import Lenis from 'lenis'
import { useEffect } from 'react'

import { gsap, ScrollTrigger } from './gsap.js'

let lenis = null

/** One Lenis instance, driven by GSAP's clock so ScrollTrigger stays in step. */
export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return undefined
    lenis = new Lenis({ lerp: 0.1 })
    const instance = lenis
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [enabled])
}

export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, { immediate, force: true, duration: 1.4 })
  } else if (typeof target === 'number') {
    window.scrollTo(0, target)
  } else {
    target.scrollIntoView()
  }
}

export const lockScroll = (locked) => {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}
