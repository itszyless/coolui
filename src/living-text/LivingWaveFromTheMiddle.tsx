'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-wave-from-the-middle {
  position: relative;
  display: inline-block;
}
.cool-living-wave-from-the-middle-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-wave-from-the-middle-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-wave-from-the-middle-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-wave-from-the-middle-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-wave-from-the-middle-loop {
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
  .cool-living-wave-from-the-middle,
  .cool-living-wave-from-the-middle *,
  .cool-living-wave-from-the-middle::before,
  .cool-living-wave-from-the-middle::after,
  .cool-living-wave-from-the-middle *::before,
  .cool-living-wave-from-the-middle *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return Math.abs(i - (count - 1) / 2) * 2
}

export interface LivingWaveFromTheMiddleProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** A wave runs under the letters, from the middle outward, for as long as it is on screen. Screen readers get the plain text. */
export function LivingWaveFromTheMiddle({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingWaveFromTheMiddleProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span
      className="cool-living-wave-from-the-middle"
      style={{ '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-living-wave-from-the-middle" precedence="medium">
        {css}
      </style>
      <span className="cool-living-wave-from-the-middle-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-wave-from-the-middle-word">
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
