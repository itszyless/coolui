'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-ink-by-word {
  position: relative;
  display: inline-block;
}
.cool-ink-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-ink-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-ink-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-ink-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-ink-by-word-in {
  from {
    color: var(--ink);
    opacity: 0;
    translate: 0 0.15em;
  }
  40% {
    color: var(--ink);
    opacity: 1;
    translate: 0 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ink-by-word,
  .cool-ink-by-word *,
  .cool-ink-by-word::before,
  .cool-ink-by-word::after,
  .cool-ink-by-word *::before,
  .cool-ink-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface InkByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
  ink?: string
}

/** Letters flash with ink, then dry, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function InkByWord({
  text,
  duration = 1.1,
  stagger = 0.035,
  delay = 0,
  ink = '#f472b6',
}: InkByWordProps) {
  const words = text.split(' ')

  return (
    <span
      className="cool-ink-by-word"
      style={{ '--duration': `${duration}s`, '--ink': ink } as CSSProperties}
    >
      <style href="cool-ink-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-ink-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-ink-by-word-word">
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
