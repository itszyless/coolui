'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-shutter-text {
  position: relative;
  display: inline-block;
}
.cool-shutter-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-shutter-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-shutter-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-shutter-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-shutter-text-in {
  from {
    clip-path: inset(50% 0 50% 0);
    opacity: 0.4;
  }
  to {
    clip-path: inset(-20% -20% -20% -20%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-shutter-text,
  .cool-shutter-text *,
  .cool-shutter-text::before,
  .cool-shutter-text::after,
  .cool-shutter-text *::before,
  .cool-shutter-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface ShutterTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters open like a blind, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function ShutterText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: ShutterTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-shutter-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-shutter-text" precedence="medium">
        {css}
      </style>
      <span className="cool-shutter-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-shutter-text-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i key={j} style={{ animationDelay: `${delay + rank(i) * stagger}s` }}>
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
