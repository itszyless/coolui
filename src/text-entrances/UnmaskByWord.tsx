'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-unmask-by-word {
  position: relative;
  display: inline-block;
}
.cool-unmask-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-unmask-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-unmask-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-unmask-by-word-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-unmask-by-word-word {
  overflow: hidden;
  padding: 0.12em 0;
  margin: -0.12em 0;
}
@keyframes cool-unmask-by-word-in {
  from {
    translate: 0 1.15em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-unmask-by-word,
  .cool-unmask-by-word *,
  .cool-unmask-by-word::before,
  .cool-unmask-by-word::after,
  .cool-unmask-by-word *::before,
  .cool-unmask-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface UnmaskByWordProps {
  text: string
  /** Seconds each letter takes. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  delay?: number
}

/** Letters climb from behind a line, one word at a time. Give it a new `key` to play it again. Screen readers get the plain text. */
export function UnmaskByWord({ text, duration = 0.6, stagger = 0.035, delay = 0 }: UnmaskByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-unmask-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-unmask-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-unmask-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-unmask-by-word-word">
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
