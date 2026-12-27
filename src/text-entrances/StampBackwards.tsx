'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-stamp-backwards {
  position: relative;
  display: inline-block;
}
.cool-stamp-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-stamp-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-stamp-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-stamp-backwards-in var(--duration) cubic-bezier(0.3, 0.9, 0.3, 1) both;
}
@keyframes cool-stamp-backwards-in {
  from {
    scale: 2.6;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-stamp-backwards,
  .cool-stamp-backwards *,
  .cool-stamp-backwards::before,
  .cool-stamp-backwards::after,
  .cool-stamp-backwards *::before,
  .cool-stamp-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface StampBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters land like a stamp, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function StampBackwards({ text, duration = 0.4, stagger = 0.035, delay = 0 }: StampBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-stamp-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-stamp-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-stamp-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-stamp-backwards-word">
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
