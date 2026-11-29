import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

// Loud pass (owner 2026-11-29): the amplitudes are tokens, the new motion only exists with motion allowed, the
// hero text stays server HTML, the header has a band, the wipe replaces the slide.
const read = (p) => readFileSync(p, 'utf8')
const css = read('src/app/globals.css')
const loud = css.slice(css.indexOf('/* ===== loud pass'))

test('amplitude tokens exist and the scenes use them', () => {
  for (const v of ['--scene-shift-lg: 96px', '--scene-shift-md: 56px', '--scene-scale-from: 0.96']) assert.ok(css.includes(v), v)
  assert.match(css, /\[data-scene='pre'\]\.scene-stack > \* \{\s*opacity: 0;\s*transform: translateY\(var\(--scene-shift-md\)\)/)
  assert.match(css, /\.scene-pin-stage > \* \{\s*opacity: 0\.12;\s*transform: translateY\(var\(--scene-shift-lg\)\)/)
  assert.match(css, /\.scene-pin-lg \{\s*min-height: 260svh/)
})

test('sections enter whole: scrubbed by view() inside @supports and no-preference, with a fallback', () => {
  assert.match(loud, /@media \(prefers-reduced-motion: no-preference\) \{\s*@supports \(animation-timeline: view\(\)\) \{\s*\.film-scene > :not\(\.film-cue-row\):not\(\[data-hero\]\)/)
  assert.match(loud, /translateY\(var\(--scene-shift-lg\)\) scale\(var\(--scene-scale-from\)\)/)
  assert.match(loud, /@supports not \(animation-timeline: view\(\)\)/)
  assert.match(read('src/components/motion/scroll-fallback.tsx'), /useScroll/)
})

test('hero: text, Fira and ring drift on scroll, 80-200 px; the headline is plain server markup', () => {
  const px = (name) => Number(new RegExp(`@keyframes ${name} \\{[^}]*translate: 0 (-?\\d+)px`).exec(loud)?.[1])
  assert.ok(Math.abs(px('hero-text-out')) >= 80)
  assert.ok(Math.abs(px('hero-fira-out')) >= 80 && Math.abs(px('hero-fira-out')) <= 200)
  assert.ok(Math.abs(px('hero-ring-out')) >= 80 && Math.abs(px('hero-ring-out')) <= 200)
  const hero = read('src/components/hero/hero.tsx')
  assert.match(hero, /hero-scrub-text/)
  assert.doesNotMatch(read('src/components/kinetic-headline.tsx'), /use client/)
  // the headline words rise from under a mask on the strong ease-out, 0.8 s each, and wait for the cold open
  assert.match(css, /\.kinetic-word \{[^}]*animation: word-rise 0\.8s cubic-bezier\(0\.23, 1, 0\.32, 1\)/)
  assert.match(read('src/components/kinetic-headline.tsx'), /var\(--cold-lead, 0s\)/)
})

test('page wipe: clip-path curtain 230 + 270 ms (500 total, full lime at 230 ms), lime, back mirrors, reduced motion has none, palette is instant', () => {
  assert.match(loud, /pt-wipe-old 230ms var\(--ease-wipe\)/)
  assert.match(loud, /pt-wipe-new 270ms var\(--ease-wipe\) 230ms/)
  assert.match(loud, /background: var\(--color-accent\)/)
  assert.match(loud, /:root\[data-nav='back'\] \{\s*--pt-old-to: inset\(0 0 100% 0\)/)
  const wipeAt = loud.indexOf('pt-wipe-old 230ms')
  assert.match(loud.slice(loud.lastIndexOf('@media', wipeAt), wipeAt), /prefers-reduced-motion: no-preference/)
  assert.match(loud, /:root\[data-nav='instant'\]::view-transition-old\(\*\)/)
  assert.match(read('src/components/nav/palette.tsx'), /navInstant/)
  assert.match(read('src/components/nav-types.tsx'), /'instant'/)
})

test('rail: bigger, the current section name always visible next to the active tick', () => {
  const rail = read('src/components/nav/section-rail.tsx')
  assert.match(rail, /const ROW = 36/)
  assert.match(rail, /const MARK = 36/)
  assert.match(css, /\.rail-tick\[aria-current='location'\] \.rail-label \{\s*opacity: 1;/)
})

test('header band covers the strip above the pill so scrolled text never shows through', () => {
  assert.match(read('src/components/header.tsx'), /data-header-band/)
  assert.match(css, /\.header-band \{\s*background: linear-gradient\(to bottom, var\(--color-bg\) 0 80%, transparent\)/)
})

test('loud keyframes animate only transform, opacity, clip-path and individual translate/scale', () => {
  for (const m of loud.matchAll(/@keyframes ([a-z-]+) \{([\s\S]*?)\n\}\n/g)) {
    const props = [...m[2].matchAll(/^\s*([a-z-]+):/gm)].map((x) => x[1]).filter((p) => !['from', 'to'].includes(p))
    for (const p of props) assert.ok(['opacity', 'transform', 'clip-path', 'translate', 'scale'].includes(p), `${m[1]}: ${p}`)
  }
})
