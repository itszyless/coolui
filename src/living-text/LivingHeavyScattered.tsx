'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-heavy-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-heavy-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-heavy-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-heavy-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-heavy-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-heavy-scattered-loop {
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
  .cool-living-heavy-scattered,
  .cool-living-heavy-scattered *,
  .cool-living-heavy-scattered::before,
  .cool-living-heavy-scattered::after,
  .cool-living-heavy-scattered *::before,
  .cool-living-heavy-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingHeavyScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Weight rolls through the word, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingHeavyScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingHeavyScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-heavy-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-heavy-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-heavy-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-heavy-scattered-word">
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
