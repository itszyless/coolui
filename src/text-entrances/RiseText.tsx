'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-rise-text {
  position: relative;
  display: inline-block;
}
.cool-rise-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-rise-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-rise-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-rise-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-rise-text-in {
  from {
    translate: 0 0.7em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-rise-text,
  .cool-rise-text *,
  .cool-rise-text::before,
  .cool-rise-text::after,
  .cool-rise-text *::before,
  .cool-rise-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface RiseTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters rise into place, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function RiseText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: RiseTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-rise-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-rise-text" precedence="medium">
        {css}
      </style>
      <span className="cool-rise-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-rise-text-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i key={j} style={{ animationDelay: `${delay + rank(i) * stagger}s` }}>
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
