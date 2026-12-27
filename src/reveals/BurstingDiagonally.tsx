'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-bursting-diagonally {
  position: relative;
  overflow: hidden;
}
.cool-bursting-diagonally-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-bursting-diagonally-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-bursting-diagonally[data-open] .cool-bursting-diagonally-cover i {
  scale: 1.7;
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bursting-diagonally,
  .cool-bursting-diagonally *,
  .cool-bursting-diagonally::before,
  .cool-bursting-diagonally::after,
  .cool-bursting-diagonally *::before,
  .cool-bursting-diagonally *::after {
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

export interface BurstingDiagonallyProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles swell and pop from corner to corner, showing what is underneath. Set `open` to false to cover it again. */
export function BurstingDiagonally({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: BurstingDiagonallyProps) {
  return (
    <div
      className="cool-bursting-diagonally"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-bursting-diagonally" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-bursting-diagonally-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
