'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spin {
  position: relative;
  display: inline-block;
}
.cool-living-spin-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spin-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spin-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spin-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spin-loop {
  0%,
  55% {
    transform: perspective(5em) rotateY(0);
  }
  95%,
  100% {
    transform: perspective(5em) rotateY(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-spin,
  .cool-living-spin *,
  .cool-living-spin::before,
  .cool-living-spin::after,
  .cool-living-spin *::before,
  .cool-living-spin *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingSpinProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters take turns spinning, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpin({ text, duration = 2, stagger = 0.07, running = true }: LivingSpinProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-spin" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-spin" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spin-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spin-word">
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
