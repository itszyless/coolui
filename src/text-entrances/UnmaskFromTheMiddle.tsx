'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unmask-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-unmask-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unmask-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unmask-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unmask-from-the-middle-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-unmask-from-the-middle-word {
  overflow: hidden;
  padding: 0.12em 0;
  margin: -0.12em 0;
}
@keyframes cool-unmask-from-the-middle-in {
  from {
    translate: 0 1.15em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unmask-from-the-middle,
  .cool-unmask-from-the-middle *,
  .cool-unmask-from-the-middle::before,
  .cool-unmask-from-the-middle::after,
  .cool-unmask-from-the-middle *::before,
  .cool-unmask-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface UnmaskFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters climb from behind a line, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnmaskFromTheMiddle({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: UnmaskFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unmask-from-the-middle" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unmask-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-unmask-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unmask-from-the-middle-word">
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
