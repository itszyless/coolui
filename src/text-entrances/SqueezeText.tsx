'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-squeeze-text {
  position: relative;
  display: inline-block;
}
.cool-squeeze-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-squeeze-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-squeeze-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-squeeze-text-in var(--duration) cubic-bezier(0.3, 1.5, 0.5, 1) both;
}
@keyframes cool-squeeze-text-in {
  from {
    scale: 0.05 1;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-squeeze-text,
  .cool-squeeze-text *,
  .cool-squeeze-text::before,
  .cool-squeeze-text::after,
  .cool-squeeze-text *::before,
  .cool-squeeze-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface SqueezeTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters widen from a sliver, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SqueezeText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: SqueezeTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-squeeze-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-squeeze-text" precedence="medium">
        {css}
      </style>
      <span className="cool-squeeze-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-squeeze-text-word">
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
