'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-drop-by-word {
  position: relative;
  display: inline-block;
}
.cool-drop-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-drop-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-drop-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-drop-by-word-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-drop-by-word-in {
  from {
    translate: 0 -0.9em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-drop-by-word,
  .cool-drop-by-word *,
  .cool-drop-by-word::before,
  .cool-drop-by-word::after,
  .cool-drop-by-word *::before,
  .cool-drop-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface DropByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters drop in and bounce, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function DropByWord({ text, duration = 0.9, stagger = 0.035, delay = 0 }: DropByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-drop-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-drop-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-drop-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-drop-by-word-word">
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
