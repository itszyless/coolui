'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-ink-scattered {
  position: relative;
  display: inline-block;
}
.cool-ink-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-ink-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-ink-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-ink-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-ink-scattered-in {
  from {
    color: var(--ink);
    opacity: 0;
    translate: 0 0.15em;
  }
  40% {
    color: var(--ink);
    opacity: 1;
    translate: 0 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ink-scattered,
  .cool-ink-scattered *,
  .cool-ink-scattered::before,
  .cool-ink-scattered::after,
  .cool-ink-scattered *::before,
  .cool-ink-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface InkScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
  ink?: string
}

/** Letters flash with ink, then dry, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function InkScattered({
  text,
  duration = 1.1,
  stagger = 0.035,
  delay = 0,
  ink = '#f472b6',
}: InkScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span
      className="cool-ink-scattered"
      style={{ '--duration': `${duration}s`, '--ink': ink } as CSSProperties}
    >
      <style href="cool-ink-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-ink-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-ink-scattered-word">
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
