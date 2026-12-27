'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-pop-text {
  position: relative;
  display: inline-block;
}
.cool-pop-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-pop-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-pop-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-pop-text-in var(--duration) cubic-bezier(0.3, 1.9, 0.5, 1) both;
}
@keyframes cool-pop-text-in {
  from {
    scale: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pop-text,
  .cool-pop-text *,
  .cool-pop-text::before,
  .cool-pop-text::after,
  .cool-pop-text *::before,
  .cool-pop-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface PopTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters pop up past their size, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function PopText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: PopTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-pop-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-pop-text" precedence="medium">
        {css}
      </style>
      <span className="cool-pop-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-pop-text-word">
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
