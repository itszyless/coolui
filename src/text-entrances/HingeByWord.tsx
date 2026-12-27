'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-hinge-by-word {
  position: relative;
  display: inline-block;
}
.cool-hinge-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-hinge-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-hinge-by-word-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-hinge-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-hinge-by-word-in {
  from {
    transform: perspective(4em) rotateX(-95deg);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-hinge-by-word,
  .cool-hinge-by-word *,
  .cool-hinge-by-word::before,
  .cool-hinge-by-word::after,
  .cool-hinge-by-word *::before,
  .cool-hinge-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface HingeByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters swing up on a hinge, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function HingeByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: HingeByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-hinge-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-hinge-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-hinge-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-hinge-by-word-word">
              {[...word].map((letter, j) => (
                <i key={j} style={{ animationDelay: `${delay + rank(w) * stagger}s` }}>
                  {letter}
                </i>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
