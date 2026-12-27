'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-pop-backwards {
  position: relative;
  display: inline-block;
}
.cool-pop-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-pop-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-pop-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-pop-backwards-in var(--duration) cubic-bezier(0.3, 1.9, 0.5, 1) both;
}
@keyframes cool-pop-backwards-in {
  from {
    scale: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pop-backwards,
  .cool-pop-backwards *,
  .cool-pop-backwards::before,
  .cool-pop-backwards::after,
  .cool-pop-backwards *::before,
  .cool-pop-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface PopBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters pop up past their size, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function PopBackwards({ text, duration = 0.6, stagger = 0.035, delay = 0 }: PopBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-pop-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-pop-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-pop-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-pop-backwards-word">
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
