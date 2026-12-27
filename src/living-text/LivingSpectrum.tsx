'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spectrum {
  position: relative;
  display: inline-block;
}
.cool-living-spectrum-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spectrum-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spectrum-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spectrum-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spectrum-loop {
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
  .cool-living-spectrum,
  .cool-living-spectrum *,
  .cool-living-spectrum::before,
  .cool-living-spectrum::after,
  .cool-living-spectrum *::before,
  .cool-living-spectrum *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingSpectrumProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Colour flows through the letters, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpectrum({ text, duration = 2, stagger = 0.07, running = true }: LivingSpectrumProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-spectrum" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-spectrum" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spectrum-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spectrum-word">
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
