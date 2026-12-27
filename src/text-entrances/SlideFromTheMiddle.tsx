'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-slide-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-slide-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-slide-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-slide-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-slide-from-the-middle-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-slide-from-the-middle-in {
  from {
    translate: 1.4em 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-slide-from-the-middle,
  .cool-slide-from-the-middle *,
  .cool-slide-from-the-middle::before,
  .cool-slide-from-the-middle::after,
  .cool-slide-from-the-middle *::before,
  .cool-slide-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface SlideFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters slide in from the right, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SlideFromTheMiddle({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: SlideFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-slide-from-the-middle" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-slide-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-slide-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-slide-from-the-middle-word">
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
