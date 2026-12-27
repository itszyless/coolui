'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-hinge-backwards {
  position: relative;
  display: inline-block;
}
.cool-hinge-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-hinge-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-hinge-backwards-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-hinge-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-hinge-backwards-in {
  from {
    transform: perspective(4em) rotateX(-95deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-hinge-backwards,
  .cool-hinge-backwards *,
  .cool-hinge-backwards::before,
  .cool-hinge-backwards::after,
  .cool-hinge-backwards *::before,
  .cool-hinge-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface HingeBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters swing up on a hinge, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function HingeBackwards({ text, duration = 0.6, stagger = 0.035, delay = 0 }: HingeBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-hinge-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-hinge-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-hinge-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-hinge-backwards-word">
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
