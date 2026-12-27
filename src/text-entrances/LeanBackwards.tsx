'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-lean-backwards {
  position: relative;
  display: inline-block;
}
.cool-lean-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-lean-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-lean-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-lean-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lean-backwards-in {
  from {
    transform: skewX(-40deg) translateX(-0.6em);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lean-backwards,
  .cool-lean-backwards *,
  .cool-lean-backwards::before,
  .cool-lean-backwards::after,
  .cool-lean-backwards *::before,
  .cool-lean-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface LeanBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters straighten from a hard lean, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function LeanBackwards({ text, duration = 0.6, stagger = 0.035, delay = 0 }: LeanBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-lean-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-lean-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-lean-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-lean-backwards-word">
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
