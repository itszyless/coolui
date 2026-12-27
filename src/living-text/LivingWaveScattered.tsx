'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-wave-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-wave-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-wave-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-wave-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-wave-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-wave-scattered-loop {
  0%,
  60%,
  100% {
    translate: 0 0;
  }
  30% {
    translate: 0 -0.28em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-wave-scattered,
  .cool-living-wave-scattered *,
  .cool-living-wave-scattered::before,
  .cool-living-wave-scattered::after,
  .cool-living-wave-scattered *::before,
  .cool-living-wave-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingWaveScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** A wave runs under the letters, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingWaveScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingWaveScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-wave-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-wave-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-wave-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-wave-scattered-word">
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
