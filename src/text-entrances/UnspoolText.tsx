'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unspool-text {
  position: relative;
  display: inline-block;
}
.cool-unspool-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unspool-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unspool-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unspool-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-unspool-text-in {
  from {
    rotate: -200deg;
    scale: 0.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unspool-text,
  .cool-unspool-text *,
  .cool-unspool-text::before,
  .cool-unspool-text::after,
  .cool-unspool-text *::before,
  .cool-unspool-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface UnspoolTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters unwind as they arrive, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnspoolText({ text, duration = 0.8, stagger = 0.035, delay = 0 }: UnspoolTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-unspool-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unspool-text" precedence="medium">
        {css}
      </style>
      <span className="cool-unspool-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unspool-text-word">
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
