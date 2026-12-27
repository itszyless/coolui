'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-ink-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-ink-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-ink-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-ink-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-ink-from-the-middle-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-ink-from-the-middle-in {
  from {
    color: var(--ink);
    opacity: 0;
    translate: 0 0.15em;
  }
  40% {
    color: var(--ink);
    opacity: 1;
    translate: 0 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ink-from-the-middle,
  .cool-ink-from-the-middle *,
  .cool-ink-from-the-middle::before,
  .cool-ink-from-the-middle::after,
  .cool-ink-from-the-middle *::before,
  .cool-ink-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface InkFromTheMiddleProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
  ink?: string
}

/** Letters flash with ink, then dry, from the middle outward. Give it a new `key` to play it again. Screen readers get the plain text. */
export function InkFromTheMiddle({
  text,
  duration = 1.1,
  stagger = 0.035,
  delay = 0,
  ink = '#f472b6',
}: InkFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span
      className="cool-ink-from-the-middle"
      style={{ '--duration': `${duration}s`, '--ink': ink } as CSSProperties}
    >
      <style href="cool-ink-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-ink-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-ink-from-the-middle-word">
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
