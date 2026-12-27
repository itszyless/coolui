'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-flipping-at-random {
  position: relative;
  overflow: hidden;
}
.cool-flipping-at-random-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-flipping-at-random-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-flipping-at-random[data-open] .cool-flipping-at-random-cover i {
  transform: perspective(300px) rotateY(92deg);
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-at-random,
  .cool-flipping-at-random *,
  .cool-flipping-at-random::before,
  .cool-flipping-at-random::after,
  .cool-flipping-at-random *::before,
  .cool-flipping-at-random *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

const COLS = 8
const ROWS = 5
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS
  const y = Math.floor(i / COLS)
  return { wait: ((x * 7 + y * 13 + ((x * y) % 5) * 3) % 17) / 16 }
})

export interface FlippingAtRandomProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles flip out of view in no order, showing what is underneath. Set `open` to false to cover it again. */
export function FlippingAtRandom({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FlippingAtRandomProps) {
  return (
    <div
      className="cool-flipping-at-random"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-at-random" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-flipping-at-random-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
