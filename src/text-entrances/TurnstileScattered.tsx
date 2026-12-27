'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-turnstile-scattered {
  position: relative;
  display: inline-block;
}
.cool-turnstile-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-turnstile-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-turnstile-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-turnstile-scattered-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-turnstile-scattered-in {
  from {
    transform: perspective(4em) rotateY(100deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turnstile-scattered,
  .cool-turnstile-scattered *,
  .cool-turnstile-scattered::before,
  .cool-turnstile-scattered::after,
  .cool-turnstile-scattered *::before,
  .cool-turnstile-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface TurnstileScatteredProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters turn to face you, in no order at all. Give it a new `key` to play it again. Screen readers get the plain text. */
export function TurnstileScattered({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: TurnstileScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-turnstile-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-turnstile-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-turnstile-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-turnstile-scattered-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i key={j} style={{ animationDelay: `${delay + rank(i, count) * stagger}s` }}>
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
