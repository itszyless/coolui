'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unspool-by-word {
  position: relative;
  display: inline-block;
}
.cool-unspool-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unspool-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unspool-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unspool-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-unspool-by-word-in {
  from {
    rotate: -200deg;
    scale: 0.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unspool-by-word,
  .cool-unspool-by-word *,
  .cool-unspool-by-word::before,
  .cool-unspool-by-word::after,
  .cool-unspool-by-word *::before,
  .cool-unspool-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface UnspoolByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters unwind as they arrive, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnspoolByWord({ text, duration = 0.8, stagger = 0.035, delay = 0 }: UnspoolByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-unspool-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unspool-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-unspool-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unspool-by-word-word">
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
