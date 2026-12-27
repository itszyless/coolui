'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spin-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-spin-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spin-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spin-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spin-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spin-scattered-loop {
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
  .cool-living-spin-scattered,
  .cool-living-spin-scattered *,
  .cool-living-spin-scattered::before,
  .cool-living-spin-scattered::after,
  .cool-living-spin-scattered *::before,
  .cool-living-spin-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingSpinScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters take turns spinning, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpinScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSpinScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-spin-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-spin-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spin-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spin-scattered-word">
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
