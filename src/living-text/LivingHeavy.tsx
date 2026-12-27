'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-heavy {
  position: relative;
  display: inline-block;
}
.cool-living-heavy-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-heavy-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-heavy-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-heavy-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-heavy-loop {
  0%,
  70%,
  100% {
    font-weight: 300;
  }
  30% {
    font-weight: 850;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-heavy,
  .cool-living-heavy *,
  .cool-living-heavy::before,
  .cool-living-heavy::after,
  .cool-living-heavy *::before,
  .cool-living-heavy *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingHeavyProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Weight rolls through the word, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingHeavy({ text, duration = 2, stagger = 0.07, running = true }: LivingHeavyProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-heavy" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-heavy" precedence="medium">
        {css}
      </style>
      <span className="cool-living-heavy-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-heavy-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i
                    key={j}
                    style={{
                      animationDelay: `${rank(i) * stagger - duration}s`,
                      animationPlayState: running ? 'running' : 'paused',
                    }}
                  >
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
