'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-shutter-by-word {
  position: relative;
  display: inline-block;
}
.cool-shutter-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-shutter-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-shutter-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-shutter-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-shutter-by-word-in {
  from {
    clip-path: inset(50% 0 50% 0);
    opacity: 0.4;
  }
  to {
    clip-path: inset(-20% -20% -20% -20%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-shutter-by-word,
  .cool-shutter-by-word *,
  .cool-shutter-by-word::before,
  .cool-shutter-by-word::after,
  .cool-shutter-by-word *::before,
  .cool-shutter-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface ShutterByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters open like a blind, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function ShutterByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: ShutterByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-shutter-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-shutter-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-shutter-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-shutter-by-word-word">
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
