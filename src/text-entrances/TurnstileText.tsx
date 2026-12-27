'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-turnstile-text {
  position: relative;
  display: inline-block;
}
.cool-turnstile-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-turnstile-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-turnstile-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-turnstile-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-turnstile-text-in {
  from {
    transform: perspective(4em) rotateY(100deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turnstile-text,
  .cool-turnstile-text *,
  .cool-turnstile-text::before,
  .cool-turnstile-text::after,
  .cool-turnstile-text *::before,
  .cool-turnstile-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface TurnstileTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters turn to face you, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function TurnstileText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: TurnstileTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-turnstile-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-turnstile-text" precedence="medium">
        {css}
      </style>
      <span className="cool-turnstile-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-turnstile-text-word">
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
