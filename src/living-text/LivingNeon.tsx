'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-neon {
  position: relative;
  display: inline-block;
}
.cool-living-neon-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-neon-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-neon-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-neon-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-neon-loop {
  0%,
  40%,
  100% {
    opacity: 1;
    text-shadow: 0 0 0.5em currentColor;
  }
  44%,
  50% {
    opacity: 0.35;
    text-shadow: none;
  }
  47% {
    opacity: 0.9;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-neon,
  .cool-living-neon *,
  .cool-living-neon::before,
  .cool-living-neon::after,
  .cool-living-neon *::before,
  .cool-living-neon *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingNeonProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters buzz like a neon sign, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingNeon({ text, duration = 2, stagger = 0.07, running = true }: LivingNeonProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-neon" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-neon" precedence="medium">
        {css}
      </style>
      <span className="cool-living-neon-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-neon-word">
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
