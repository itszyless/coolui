'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spectrum-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-spectrum-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spectrum-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spectrum-scattered-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spectrum-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spectrum-scattered-loop {
  0%,
  100% {
    color: #5eead4;
  }
  33% {
    color: #818cf8;
  }
  66% {
    color: #f472b6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-spectrum-scattered,
  .cool-living-spectrum-scattered *,
  .cool-living-spectrum-scattered::before,
  .cool-living-spectrum-scattered::after,
  .cool-living-spectrum-scattered *::before,
  .cool-living-spectrum-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingSpectrumScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Colour flows through the letters, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpectrumScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSpectrumScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span
      className="cool-living-spectrum-scattered"
      style={{ '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-living-spectrum-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spectrum-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spectrum-scattered-word">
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
