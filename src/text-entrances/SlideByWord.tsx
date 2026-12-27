'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-slide-by-word {
  position: relative;
  display: inline-block;
}
.cool-slide-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-slide-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-slide-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-slide-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-slide-by-word-in {
  from {
    translate: 1.4em 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-slide-by-word,
  .cool-slide-by-word *,
  .cool-slide-by-word::before,
  .cool-slide-by-word::after,
  .cool-slide-by-word *::before,
  .cool-slide-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface SlideByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters slide in from the right, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SlideByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: SlideByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-slide-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-slide-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-slide-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-slide-by-word-word">
              {[...word].map((letter, j) => (
                <i key={j} style={{ animationDelay: `${delay + rank(w) * stagger}s` }}>
                  {letter}
                </i>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
