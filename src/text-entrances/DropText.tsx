'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-drop-text {
  position: relative;
  display: inline-block;
}
.cool-drop-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-drop-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-drop-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-drop-text-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-drop-text-in {
  from {
    translate: 0 -0.9em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-drop-text,
  .cool-drop-text *,
  .cool-drop-text::before,
  .cool-drop-text::after,
  .cool-drop-text *::before,
  .cool-drop-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface DropTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters drop in and bounce, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function DropText({ text, duration = 0.9, stagger = 0.035, delay = 0 }: DropTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-drop-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-drop-text" precedence="medium">
        {css}
      </style>
      <span className="cool-drop-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-drop-text-word">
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
