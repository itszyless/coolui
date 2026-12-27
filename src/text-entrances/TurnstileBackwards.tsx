'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-turnstile-backwards {
  position: relative;
  display: inline-block;
}
.cool-turnstile-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-turnstile-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-turnstile-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-turnstile-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-turnstile-backwards-in {
  from {
    transform: perspective(4em) rotateY(100deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turnstile-backwards,
  .cool-turnstile-backwards *,
  .cool-turnstile-backwards::before,
  .cool-turnstile-backwards::after,
  .cool-turnstile-backwards *::before,
  .cool-turnstile-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface TurnstileBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters turn to face you, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function TurnstileBackwards({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: TurnstileBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-turnstile-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-turnstile-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-turnstile-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-turnstile-backwards-word">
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
