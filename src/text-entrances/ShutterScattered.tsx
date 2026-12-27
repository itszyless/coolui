'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-shutter-scattered {
  position: relative;
  display: inline-block;
}
.cool-shutter-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-shutter-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-shutter-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-shutter-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-shutter-scattered-in {
  from {
    clip-path: inset(50% 0 50% 0);
    opacity: 0.4;
  }
  to {
    clip-path: inset(-20% -20% -20% -20%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-shutter-scattered,
  .cool-shutter-scattered *,
  .cool-shutter-scattered::before,
  .cool-shutter-scattered::after,
  .cool-shutter-scattered *::before,
  .cool-shutter-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface ShutterScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters open like a blind, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function ShutterScattered({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: ShutterScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-shutter-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-shutter-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-shutter-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-shutter-scattered-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i key={j} style={{ animationDelay: `${delay + rank(i, count) * stagger}s` }}>
                    {letter}
                  </i>
                )
              })}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
