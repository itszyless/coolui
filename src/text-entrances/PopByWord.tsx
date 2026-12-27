'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-pop-by-word {
  position: relative;
  display: inline-block;
}
.cool-pop-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-pop-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-pop-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-pop-by-word-in var(--duration) cubic-bezier(0.3, 1.9, 0.5, 1) both;
}
@keyframes cool-pop-by-word-in {
  from {
    scale: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pop-by-word,
  .cool-pop-by-word *,
  .cool-pop-by-word::before,
  .cool-pop-by-word::after,
  .cool-pop-by-word *::before,
  .cool-pop-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface PopByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters pop up past their size, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function PopByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: PopByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-pop-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-pop-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-pop-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-pop-by-word-word">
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
