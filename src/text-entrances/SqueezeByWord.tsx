'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-squeeze-by-word {
  position: relative;
  display: inline-block;
}
.cool-squeeze-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-squeeze-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-squeeze-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-squeeze-by-word-in var(--duration) cubic-bezier(0.3, 1.5, 0.5, 1) both;
}
@keyframes cool-squeeze-by-word-in {
  from {
    scale: 0.05 1;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-squeeze-by-word,
  .cool-squeeze-by-word *,
  .cool-squeeze-by-word::before,
  .cool-squeeze-by-word::after,
  .cool-squeeze-by-word *::before,
  .cool-squeeze-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface SqueezeByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters widen from a sliver, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function SqueezeByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: SqueezeByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-squeeze-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-squeeze-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-squeeze-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-squeeze-by-word-word">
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
