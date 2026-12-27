'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-swing {
  position: relative;
  display: inline-block;
}
.cool-living-swing-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-swing-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-swing-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 0;
  animation: cool-living-swing-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-swing-loop {
  0%,
  100% {
    rotate: 9deg;
  }
  50% {
    rotate: -9deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-swing,
  .cool-living-swing *,
  .cool-living-swing::before,
  .cool-living-swing::after,
  .cool-living-swing *::before,
  .cool-living-swing *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number) {
  return i
}

export interface LivingSwingProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters hang and swing, letter by letter, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSwing({ text, duration = 2, stagger = 0.07, running = true }: LivingSwingProps) {
  const words = text.split(' ')
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-swing" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-swing" precedence="medium">
        {css}
      </style>
      <span className="cool-living-swing-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-swing-word">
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
