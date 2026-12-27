'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-hinge-text {
  position: relative;
  display: inline-block;
}
.cool-hinge-text-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-hinge-text-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-hinge-text-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-hinge-text-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-hinge-text-in {
  from {
    transform: perspective(4em) rotateX(-95deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-hinge-text,
  .cool-hinge-text *,
  .cool-hinge-text::before,
  .cool-hinge-text::after,
  .cool-hinge-text *::before,
  .cool-hinge-text *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface HingeTextProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters swing up on a hinge, letter by letter. Give it a new `key` to play it again. Screen readers get the plain text. */
export function HingeText({ text, duration = 0.6, stagger = 0.035, delay = 0 }: HingeTextProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-hinge-text" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-hinge-text" precedence="medium">
        {css}
      </style>
      <span className="cool-hinge-text-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-hinge-text-word">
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
