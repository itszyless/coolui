'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-lean-text {
  position: relative;
  display: inline-block;
}
.cool-lean-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-lean-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-lean-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-lean-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lean-text-in {
  from {
    transform: skewX(-40deg) translateX(-0.6em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lean-text,
  .cool-lean-text *,
  .cool-lean-text::before,
  .cool-lean-text::after,
  .cool-lean-text *::before,
  .cool-lean-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LeanTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters straighten from a hard lean, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function LeanText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: LeanTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-lean-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-lean-text" precedence="medium">
        {css}
      </style>
      <span className="cool-lean-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-lean-text-word">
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
