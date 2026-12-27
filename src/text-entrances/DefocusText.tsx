'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-defocus-text {
  position: relative;
  display: inline-block;
}
.cool-defocus-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-defocus-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-defocus-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-defocus-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-defocus-text-in {
  from {
    filter: blur(0.35em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-defocus-text,
  .cool-defocus-text *,
  .cool-defocus-text::before,
  .cool-defocus-text::after,
  .cool-defocus-text *::before,
  .cool-defocus-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface DefocusTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters come into focus, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function DefocusText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: DefocusTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-defocus-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-defocus-text" precedence="medium">
        {css}
      </style>
      <span className="cool-defocus-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-defocus-text-word">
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
