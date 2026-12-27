'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-flipping-outward {
  position: relative;
  overflow: hidden;
}
.cool-flipping-outward-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-flipping-outward-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-flipping-outward[data-open] .cool-flipping-outward-cover i {
  transform: perspective(300px) rotateY(92deg);
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-outward,
  .cool-flipping-outward *,
  .cool-flipping-outward::before,
  .cool-flipping-outward::after,
  .cool-flipping-outward *::before,
  .cool-flipping-outward *::after {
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
  return { wait: Math.hypot(x - (COLS - 1) / 2, y - (ROWS - 1) / 2) / 4.4 }
})

export interface FlippingOutwardProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles flip out of view starting in the middle, showing what is underneath. Set `open` to false to cover it again. */
export function FlippingOutward({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FlippingOutwardProps) {
  return (
    <div
      className="cool-flipping-outward"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-outward" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-flipping-outward-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
