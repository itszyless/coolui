'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-shimmer-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-shimmer-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-shimmer-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-shimmer-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-shimmer-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-shimmer-scattered-loop {
  0%,
  60%,
  100% {
    opacity: 0.35;
  }
  25% {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-shimmer-scattered,
  .cool-living-shimmer-scattered *,
  .cool-living-shimmer-scattered::before,
  .cool-living-shimmer-scattered::after,
  .cool-living-shimmer-scattered *::before,
  .cool-living-shimmer-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingShimmerScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Light passes over the letters, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingShimmerScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingShimmerScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-shimmer-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-shimmer-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-shimmer-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-shimmer-scattered-word">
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
