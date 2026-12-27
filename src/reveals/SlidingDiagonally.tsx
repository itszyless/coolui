'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-sliding-diagonally {
  position: relative;
  overflow: hidden;
}
.cool-sliding-diagonally-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-sliding-diagonally-cover i {
  margin: -0.5px;
  background: var(--color);
  transform-origin: 0 50%;
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-sliding-diagonally[data-open] .cool-sliding-diagonally-cover i {
  scale: 0 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-diagonally,
  .cool-sliding-diagonally *,
  .cool-sliding-diagonally::before,
  .cool-sliding-diagonally::after,
  .cool-sliding-diagonally *::before,
  .cool-sliding-diagonally *::after {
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

export interface SlidingDiagonallyProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles slide shut sideways from corner to corner, showing what is underneath. Set `open` to false to cover it again. */
export function SlidingDiagonally({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: SlidingDiagonallyProps) {
  return (
    <div
      className="cool-sliding-diagonally"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-sliding-diagonally" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-sliding-diagonally-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
