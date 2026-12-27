'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-swing-scattered {
  position: relative;
  display: inline-block;
}
.cool-living-swing-scattered-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-swing-scattered-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-swing-scattered-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 0;
  animation: cool-living-swing-scattered-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-swing-scattered-loop {
  0%,
  100% {
    rotate: 9deg;
  }
  50% {
    rotate: -9deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-swing-scattered,
  .cool-living-swing-scattered *,
  .cool-living-swing-scattered::before,
  .cool-living-swing-scattered::after,
  .cool-living-swing-scattered *::before,
  .cool-living-swing-scattered *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(i: number, count: number) {
  return (i * 7 + (i % 3) * 11) % count
}

export interface LivingSwingScatteredProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters hang and swing, in no order at all, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSwingScattered({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSwingScatteredProps) {
  const words = text.split(' ')
  const count = Math.max(1, words.join('').length)
  const starts = words.map((_, w) => words.slice(0, w).join('').length)

  return (
    <span className="cool-living-swing-scattered" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-swing-scattered" precedence="medium">
        {css}
      </style>
      <span className="cool-living-swing-scattered-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-swing-scattered-word">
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
