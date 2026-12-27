'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-neon-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-neon-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-neon-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-neon-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-neon-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-neon-scattered-loop {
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
  .cool-living-neon-scattered,
  .cool-living-neon-scattered *,
  .cool-living-neon-scattered::before,
  .cool-living-neon-scattered::after,
  .cool-living-neon-scattered *::before,
  .cool-living-neon-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingNeonScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters buzz like a neon sign, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingNeonScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingNeonScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-neon-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-neon-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-neon-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-neon-scattered-word">
              {[...word].map((letter, j) => {
                const i = starts[w] + j
                return (
                  <i
                    key={j}
                    style={{
                      animationDelay: `${rank(i, count) * stagger - duration}s`,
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
