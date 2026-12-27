'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unmask-text {
  position: relative;
  display: inline-block;
}
.cool-unmask-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unmask-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unmask-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unmask-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-unmask-text-word {
  overflow: hidden;
  padding: 0.12em 0;
  margin: -0.12em 0;
}
@keyframes cool-unmask-text-in {
  from {
    translate: 0 1.15em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unmask-text,
  .cool-unmask-text *,
  .cool-unmask-text::before,
  .cool-unmask-text::after,
  .cool-unmask-text *::before,
  .cool-unmask-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface UnmaskTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters climb from behind a line, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnmaskText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: UnmaskTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unmask-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unmask-text" precedence="medium">
        {css}
      </style>
      <span className="cool-unmask-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unmask-text-word">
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
