'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-squeeze-scattered {
  position: relative;
  display: inline-block;
}
.cool-squeeze-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-squeeze-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-squeeze-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-squeeze-scattered-in var(--duration) cubic-bezier(0.3, 1.5, 0.5, 1) both;
}
@keyframes cool-squeeze-scattered-in {
  from {
    scale: 0.05 1;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-squeeze-scattered,
  .cool-squeeze-scattered *,
  .cool-squeeze-scattered::before,
  .cool-squeeze-scattered::after,
  .cool-squeeze-scattered *::before,
  .cool-squeeze-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface SqueezeScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters widen from a sliver, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SqueezeScattered({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: SqueezeScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-squeeze-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-squeeze-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-squeeze-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-squeeze-scattered-word">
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
