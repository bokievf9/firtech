'use client'

import { ArrowCounterClockwise, Check, Star } from '@phosphor-icons/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { DayAgentCopy } from '@/content/agent-days'
import { cn } from '@/lib/cn'

// The scripted live demo of a day agent (`copy.demo.steps`): the bubbles arrive one by one once the block scrolls into
// view; the script stops at the `draft` step until the visitor presses the owner's button (`approve`), then plays the
// rest. Pure script, no network and nothing is stored. Under reduced motion the bubbles come without delay. «Показать ещё
// раз» replays it. The first bubble of a script that has no gate plays through to the end.
const GAP_MS = 1100

export function DayAgentDemo({ demo, badge }: { demo: DayAgentCopy['demo']; badge: string }) {
  const steps = demo.steps
  const gate = steps.findIndex((s) => s.kind === 'draft' && s.approve)
  const [shown, setShown] = useState(0)
  const [approved, setApproved] = useState(false)
  const [run, setRun] = useState(0)
  const [started, setStarted] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      const id = setTimeout(() => setStarted(true), 0)
      return () => clearTimeout(id)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The script's clock: one more bubble every GAP_MS, up to the gate (included) until it is approved.
  useEffect(() => {
    if (!started) return
    const limit = gate >= 0 && !approved ? gate + 1 : steps.length
    if (shown >= limit) return
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(() => setShown((n) => n + 1), reduce ? 0 : shown === 0 ? 400 : GAP_MS)
    return () => clearTimeout(id)
  }, [started, shown, approved, gate, steps.length, run])

  const replay = useCallback(() => {
    setShown(0)
    setApproved(false)
    setRun((n) => n + 1)
  }, [])

  const waiting = gate >= 0 && !approved && shown > gate
  const finished = shown >= steps.length

  return (
    <div ref={root} data-day-demo data-demo-state={finished ? 'done' : waiting ? 'waiting' : started ? 'playing' : 'idle'} className="material-regular rounded-card border border-hairline border-glass-line p-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-footnote font-medium text-accent-text">{badge}</p>
        <p className="text-footnote text-faint">{demo.example}</p>
      </div>
      <ol aria-live="polite" className="mt-5 grid min-h-[22rem] content-start gap-3">
        {steps.slice(0, shown).map((step, i) => (
          <li
            key={`${run}-${i}`}
            data-demo-step={step.kind}
            className={cn(
              'demo-step-in max-w-[92%] rounded-tile border px-4 py-3 text-callout sm:max-w-[78%]',
              step.kind === 'review' && 'justify-self-start rounded-bl-sm border-line bg-surface',
              step.kind === 'agent' && 'justify-self-end rounded-br-sm border-accent-text/25 bg-accent/15',
              step.kind === 'draft' && 'justify-self-end rounded-br-sm border-accent-text/40 bg-elevated',
              step.kind === 'done' && 'justify-self-start rounded-bl-sm border-accent-text/40 bg-surface',
            )}
          >
            <p className="flex items-center gap-1.5 text-caption font-medium text-muted">
              {step.kind === 'review' && <Star size={12} weight="fill" aria-hidden="true" className="text-accent-text" />}
              {step.kind === 'done' && <Check size={12} weight="bold" aria-hidden="true" className="text-accent-text" />}
              {step.label}
            </p>
            <p className="mt-1 text-fg">{step.text}</p>
            {step.kind === 'draft' && step.approve && !approved && (
              <button
                type="button"
                data-demo-approve
                onClick={() => setApproved(true)}
                className="pressable mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-callout font-medium text-accent-ink"
              >
                <Check size={14} weight="bold" aria-hidden="true" />
                {step.approve}
              </button>
            )}
          </li>
        ))}
      </ol>
      {finished && (
        <button
          type="button"
          data-demo-replay
          onClick={replay}
          className="pressable mt-4 inline-flex items-center gap-1.5 text-callout font-medium text-accent-text hover:underline"
        >
          <ArrowCounterClockwise size={14} aria-hidden="true" />
          {demo.replay}
        </button>
      )}
    </div>
  )
}
