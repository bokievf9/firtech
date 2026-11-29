'use client'

import { useScroll } from 'motion/react'
import { useEffect } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

// Loud pass fallback for browsers without scroll-driven CSS animations (Firefox). Where `view()` / `scroll()` work this
// renders nothing and does nothing. Otherwise: (1) the home sections (children of `.film-scene`) are marked
// `data-enter="pre"` and flip to "on" once when they scroll into view (CSS transition in globals.css, only when
// <html data-enter-js> is set, so the page is plain without scripting); (2) the hero progress 0..1 over its first 85% of
// a screen is written to `--hs` on the hero, which the CSS turns into the text fade and the Fira/ring drift.
export function ScrollFallback() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()

  useEffect(() => {
    if (reduce || typeof CSS === 'undefined' || CSS.supports('animation-timeline: view()')) return
    const root = document.documentElement
    const items = Array.from(document.querySelectorAll<HTMLElement>('.film-scene > :not(.film-cue-row):not([data-hero])'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          ;(e.target as HTMLElement).dataset.enter = 'on'
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    for (const el of items) {
      // A section already above the viewport (anchor jump, reload mid-page) is never hidden.
      if (el.getBoundingClientRect().bottom < 0) continue
      el.dataset.enter = 'pre'
      io.observe(el)
    }
    root.dataset.enterJs = ''
    return () => {
      io.disconnect()
      delete root.dataset.enterJs
      for (const el of items) delete el.dataset.enter
    }
  }, [reduce])

  useEffect(() => {
    if (reduce || typeof CSS === 'undefined' || CSS.supports('animation-timeline: scroll()')) return
    const hero = document.querySelector<HTMLElement>('[data-hero]')
    if (!hero) return
    const write = (y: number) => hero.style.setProperty('--hs', Math.min(1, Math.max(0, y / (window.innerHeight * 0.85))).toFixed(3))
    write(scrollY.get())
    const off = scrollY.on('change', write)
    return () => {
      off()
      hero.style.removeProperty('--hs')
    }
  }, [reduce, scrollY])

  return null
}
