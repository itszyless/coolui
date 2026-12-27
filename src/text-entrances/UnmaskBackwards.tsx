'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unmask-backwards {
  position: relative;
  display: inline-block;
}
.cool-unmask-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unmask-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unmask-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unmask-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-unmask-backwards-word {
  overflow: hidden;
  padding: 0.12em 0;
  margin: -0.12em 0;
}
@keyframes cool-unmask-backwards-in {
  from {
    translate: 0 1.15em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unmask-backwards,
  .cool-unmask-backwards *,
  .cool-unmask-backwards::before,
  .cool-unmask-backwards::after,
  .cool-unmask-backwards *::before,
  .cool-unmask-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface UnmaskBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters climb from behind a line, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnmaskBackwards({ text, duration = 0.6, stagger = 0.035, delay = 0 }: UnmaskBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unmask-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unmask-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-unmask-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unmask-backwards-word">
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
