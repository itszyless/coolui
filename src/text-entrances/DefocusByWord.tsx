'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-defocus-by-word {
  position: relative;
  display: inline-block;
}
.cool-defocus-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-defocus-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-defocus-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-defocus-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-defocus-by-word-in {
  from {
    filter: blur(0.35em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-defocus-by-word,
  .cool-defocus-by-word *,
  .cool-defocus-by-word::before,
  .cool-defocus-by-word::after,
  .cool-defocus-by-word *::before,
  .cool-defocus-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface DefocusByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters come into focus, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function DefocusByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: DefocusByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-defocus-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-defocus-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-defocus-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-defocus-by-word-word">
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
