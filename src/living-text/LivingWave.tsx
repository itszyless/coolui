'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-wave {
  position: relative;
  display: inline-block;
}
.cool-living-wave-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-wave-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-wave-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-wave-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-wave-loop {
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
  .cool-living-wave,
  .cool-living-wave *,
  .cool-living-wave::before,
  .cool-living-wave::after,
  .cool-living-wave *::before,
  .cool-living-wave *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingWaveProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** A wave runs under the letters, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingWave({ text, duration = 2, stagger = 0.07, running = true }: LivingWaveProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-wave" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-wave" precedence="medium">
        {css}
      </style>
      <span className="cool-living-wave-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-wave-word">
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
