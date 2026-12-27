'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-jelly {
  position: relative;
  display: inline-block;
}
.cool-living-jelly-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-jelly-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-jelly-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-living-jelly-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-jelly-loop {
  0%,
  60%,
  100% {
    scale: 1 1;
  }
  15% {
    scale: 1.18 0.8;
  }
  30% {
    scale: 0.86 1.18;
  }
  45% {
    scale: 1.06 0.95;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-jelly,
  .cool-living-jelly *,
  .cool-living-jelly::before,
  .cool-living-jelly::after,
  .cool-living-jelly *::before,
  .cool-living-jelly *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingJellyProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters wobble like jelly, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingJelly({ text, duration = 2, stagger = 0.07, running = true }: LivingJellyProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-jelly" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-jelly" precedence="medium">
        {css}
      </style>
      <span className="cool-living-jelly-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-jelly-word">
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
