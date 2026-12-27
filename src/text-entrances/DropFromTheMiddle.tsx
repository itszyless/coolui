'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-drop-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-drop-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-drop-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-drop-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-drop-from-the-middle-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-drop-from-the-middle-in {
  from {
    translate: 0 -0.9em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-drop-from-the-middle,
  .cool-drop-from-the-middle *,
  .cool-drop-from-the-middle::before,
  .cool-drop-from-the-middle::after,
  .cool-drop-from-the-middle *::before,
  .cool-drop-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface DropFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters drop in and bounce, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function DropFromTheMiddle({
  text,
  duration = 0.9,
  stagger = 0.035,
  delay = 0,
}: DropFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-drop-from-the-middle" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-drop-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-drop-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-drop-from-the-middle-word">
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
