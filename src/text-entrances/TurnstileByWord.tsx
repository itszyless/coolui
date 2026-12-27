'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-turnstile-by-word {
  position: relative;
  display: inline-block;
}
.cool-turnstile-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-turnstile-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-turnstile-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-turnstile-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-turnstile-by-word-in {
  from {
    transform: perspective(4em) rotateY(100deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turnstile-by-word,
  .cool-turnstile-by-word *,
  .cool-turnstile-by-word::before,
  .cool-turnstile-by-word::after,
  .cool-turnstile-by-word *::before,
  .cool-turnstile-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface TurnstileByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters turn to face you, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function TurnstileByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: TurnstileByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-turnstile-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-turnstile-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-turnstile-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-turnstile-by-word-word">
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
