'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unspool-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-unspool-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unspool-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unspool-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unspool-from-the-middle-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-unspool-from-the-middle-in {
  from {
    rotate: -200deg;
    scale: 0.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unspool-from-the-middle,
  .cool-unspool-from-the-middle *,
  .cool-unspool-from-the-middle::before,
  .cool-unspool-from-the-middle::after,
  .cool-unspool-from-the-middle *::before,
  .cool-unspool-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface UnspoolFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters unwind as they arrive, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnspoolFromTheMiddle({
  text,
  duration = 0.8,
  stagger = 0.035,
  delay = 0,
}: UnspoolFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unspool-from-the-middle" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unspool-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-unspool-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unspool-from-the-middle-word">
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
