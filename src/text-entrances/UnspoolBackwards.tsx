'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unspool-backwards {
  position: relative;
  display: inline-block;
}
.cool-unspool-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unspool-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unspool-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unspool-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-unspool-backwards-in {
  from {
    rotate: -200deg;
    scale: 0.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unspool-backwards,
  .cool-unspool-backwards *,
  .cool-unspool-backwards::before,
  .cool-unspool-backwards::after,
  .cool-unspool-backwards *::before,
  .cool-unspool-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface UnspoolBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters unwind as they arrive, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnspoolBackwards({
  text,
  duration = 0.8,
  stagger = 0.035,
  delay = 0,
}: UnspoolBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unspool-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unspool-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-unspool-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unspool-backwards-word">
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
