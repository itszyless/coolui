'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-shutter-backwards {
  position: relative;
  display: inline-block;
}
.cool-shutter-backwards-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-shutter-backwards-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-shutter-backwards-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-shutter-backwards-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-shutter-backwards-in {
  from {
    clip-path: inset(50% 0 50% 0);
    opacity: 0.4;
  }
  to {
    clip-path: inset(-20% -20% -20% -20%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-shutter-backwards,
  .cool-shutter-backwards *,
  .cool-shutter-backwards::before,
  .cool-shutter-backwards::after,
  .cool-shutter-backwards *::before,
  .cool-shutter-backwards *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return count - 1 - i
}

export interface ShutterBackwardsProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters open like a blind, from the last letter to the first. Give it a new `key` to play it again. Screen readers get the plain text. */
export function ShutterBackwards({
  text,
  duration = 0.6,
  stagger = 0.035,
  delay = 0,
}: ShutterBackwardsProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-shutter-backwards" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-shutter-backwards" precedence="medium">
        {css}
      </style>
      <span className="cool-shutter-backwards-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-shutter-backwards-word">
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
