'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-flipping-diagonally {
  position: relative;
  overflow: hidden;
}
.cool-flipping-diagonally-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-flipping-diagonally-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-flipping-diagonally[data-open] .cool-flipping-diagonally-cover i {
  transform: perspective(300px) rotateY(92deg);
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-diagonally,
  .cool-flipping-diagonally *,
  .cool-flipping-diagonally::before,
  .cool-flipping-diagonally::after,
  .cool-flipping-diagonally *::before,
  .cool-flipping-diagonally *::after {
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
  return { wait: (x + y) / (COLS + ROWS - 2) }
})

export interface FlippingDiagonallyProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles flip out of view from corner to corner, showing what is underneath. Set `open` to false to cover it again. */
export function FlippingDiagonally({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FlippingDiagonallyProps) {
  return (
    <div
      className="cool-flipping-diagonally"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-diagonally" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-flipping-diagonally-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
