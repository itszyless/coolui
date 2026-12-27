'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-lean-by-word {
  position: relative;
  display: inline-block;
}
.cool-lean-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-lean-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-lean-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-lean-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lean-by-word-in {
  from {
    transform: skewX(-40deg) translateX(-0.6em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lean-by-word,
  .cool-lean-by-word *,
  .cool-lean-by-word::before,
  .cool-lean-by-word::after,
  .cool-lean-by-word *::before,
  .cool-lean-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LeanByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters straighten from a hard lean, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function LeanByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: LeanByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-lean-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-lean-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-lean-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-lean-by-word-word">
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
