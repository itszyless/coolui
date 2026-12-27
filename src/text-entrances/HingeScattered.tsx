'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-hinge-scattered {
  position: relative;
  display: inline-block;
}
.cool-hinge-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-hinge-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-hinge-scattered-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-hinge-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-hinge-scattered-in {
  from {
    transform: perspective(4em) rotateX(-95deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-hinge-scattered,
  .cool-hinge-scattered *,
  .cool-hinge-scattered::before,
  .cool-hinge-scattered::after,
  .cool-hinge-scattered *::before,
  .cool-hinge-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface HingeScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters swing up on a hinge, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function HingeScattered({ text, duration = 0.6, stagger = 0.035, delay = 0 }: HingeScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-hinge-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-hinge-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-hinge-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-hinge-scattered-word">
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
