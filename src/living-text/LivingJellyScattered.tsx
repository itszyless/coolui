'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-jelly-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-jelly-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-jelly-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-jelly-scattered-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-living-jelly-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-jelly-scattered-loop {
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
  .cool-living-jelly-scattered,
  .cool-living-jelly-scattered *,
  .cool-living-jelly-scattered::before,
  .cool-living-jelly-scattered::after,
  .cool-living-jelly-scattered *::before,
  .cool-living-jelly-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingJellyScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters wobble like jelly, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingJellyScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingJellyScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-jelly-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-jelly-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-jelly-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-jelly-scattered-word">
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
