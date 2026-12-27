'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-neon-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-living-neon-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-neon-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-neon-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-neon-from-the-middle-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-neon-from-the-middle-loop {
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
  .cool-living-neon-from-the-middle,
  .cool-living-neon-from-the-middle *,
  .cool-living-neon-from-the-middle::before,
  .cool-living-neon-from-the-middle::after,
  .cool-living-neon-from-the-middle *::before,
  .cool-living-neon-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface LivingNeonFromTheMiddleProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters buzz like a neon sign, from the middle outward, for as long as it is on screen. Screen readers get the plain text. */
export function LivingNeonFromTheMiddle({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingNeonFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span
      className="cool-living-neon-from-the-middle"
      style={{ '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-living-neon-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-living-neon-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-neon-from-the-middle-word">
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
