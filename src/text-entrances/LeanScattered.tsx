'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-lean-scattered {
  position: relative;
  display: inline-block;
}
.cool-lean-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-lean-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-lean-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-lean-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lean-scattered-in {
  from {
    transform: skewX(-40deg) translateX(-0.6em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lean-scattered,
  .cool-lean-scattered *,
  .cool-lean-scattered::before,
  .cool-lean-scattered::after,
  .cool-lean-scattered *::before,
  .cool-lean-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LeanScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters straighten from a hard lean, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function LeanScattered({ text, duration = 0.6, stagger = 0.035, delay = 0 }: LeanScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-lean-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-lean-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-lean-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-lean-scattered-word">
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
