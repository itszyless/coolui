'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-ink-text {
  position: relative;
  display: inline-block;
}
.cool-ink-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-ink-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-ink-text-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-ink-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-ink-text-in {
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
  .cool-ink-text,
  .cool-ink-text *,
  .cool-ink-text::before,
  .cool-ink-text::after,
  .cool-ink-text *::before,
  .cool-ink-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface InkTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
  ink?: string
}

/** Letters flash with ink, then dry, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function InkText({ text, duration = 1.1, stagger = 0.035, delay = 0, ink = '#f472b6' }: InkTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-ink-text" style={{ '--duration': `${duration}s`, '--ink': ink } as CSSProperties}>
      <style href="cool-ink-text" precedence="medium">
        {css}
      </style>
      <span className="cool-ink-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-ink-text-word">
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
