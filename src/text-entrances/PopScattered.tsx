'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-pop-scattered {
  position: relative;
  display: inline-block;
}
.cool-pop-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-pop-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-pop-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-pop-scattered-in var(--duration) cubic-bezier(0.3, 1.9, 0.5, 1) both;
}
@keyframes cool-pop-scattered-in {
  from {
    scale: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pop-scattered,
  .cool-pop-scattered *,
  .cool-pop-scattered::before,
  .cool-pop-scattered::after,
  .cool-pop-scattered *::before,
  .cool-pop-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface PopScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters pop up past their size, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function PopScattered({ text, duration = 0.6, stagger = 0.035, delay = 0 }: PopScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-pop-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-pop-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-pop-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-pop-scattered-word">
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
