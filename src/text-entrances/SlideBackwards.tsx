'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-slide-backwards {
  position: relative;
  display: inline-block;
}
.cool-slide-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-slide-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-slide-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-slide-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-slide-backwards-in {
  from {
    translate: 1.4em 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-slide-backwards,
  .cool-slide-backwards *,
  .cool-slide-backwards::before,
  .cool-slide-backwards::after,
  .cool-slide-backwards *::before,
  .cool-slide-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface SlideBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters slide in from the right, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SlideBackwards({ text, duration = 0.6, stagger = 0.035, delay = 0 }: SlideBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-slide-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-slide-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-slide-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-slide-backwards-word">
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
