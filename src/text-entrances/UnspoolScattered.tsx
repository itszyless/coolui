'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unspool-scattered {
  position: relative;
  display: inline-block;
}
.cool-unspool-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unspool-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unspool-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unspool-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-unspool-scattered-in {
  from {
    rotate: -200deg;
    scale: 0.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unspool-scattered,
  .cool-unspool-scattered *,
  .cool-unspool-scattered::before,
  .cool-unspool-scattered::after,
  .cool-unspool-scattered *::before,
  .cool-unspool-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface UnspoolScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters unwind as they arrive, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnspoolScattered({
  text,
  duration = 0.8,
  stagger = 0.035,
  delay = 0,
}: UnspoolScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unspool-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unspool-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-unspool-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unspool-scattered-word">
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
