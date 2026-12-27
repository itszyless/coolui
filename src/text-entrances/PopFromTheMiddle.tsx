'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-pop-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-pop-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-pop-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-pop-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-pop-from-the-middle-in var(--duration) cubic-bezier(0.3, 1.9, 0.5, 1) both;
}
@keyframes cool-pop-from-the-middle-in {
  from {
    scale: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pop-from-the-middle,
  .cool-pop-from-the-middle *,
  .cool-pop-from-the-middle::before,
  .cool-pop-from-the-middle::after,
  .cool-pop-from-the-middle *::before,
  .cool-pop-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface PopFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters pop up past their size, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function PopFromTheMiddle({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: PopFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-pop-from-the-middle" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-pop-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-pop-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-pop-from-the-middle-word">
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
