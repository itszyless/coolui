'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-shimmer {
  position: relative;
  display: inline-block;
}
.cool-living-shimmer-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-shimmer-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-shimmer-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-shimmer-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-shimmer-loop {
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
  .cool-living-shimmer,
  .cool-living-shimmer *,
  .cool-living-shimmer::before,
  .cool-living-shimmer::after,
  .cool-living-shimmer *::before,
  .cool-living-shimmer *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingShimmerProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Light passes over the letters, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingShimmer({ text, duration = 2, stagger = 0.07, running = true }: LivingShimmerProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-shimmer" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-shimmer" precedence="medium">
        {css}
      </style>
      <span className="cool-living-shimmer-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-shimmer-word">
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
