'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-shrinking-diagonally {
  position: relative;
  overflow: hidden;
}
.cool-shrinking-diagonally-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-shrinking-diagonally-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-shrinking-diagonally[data-open] .cool-shrinking-diagonally-cover i {
  scale: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-shrinking-diagonally,
  .cool-shrinking-diagonally *,
  .cool-shrinking-diagonally::before,
  .cool-shrinking-diagonally::after,
  .cool-shrinking-diagonally *::before,
  .cool-shrinking-diagonally *::after {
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

export interface ShrinkingDiagonallyProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles shrink to nothing from corner to corner, showing what is underneath. Set `open` to false to cover it again. */
export function ShrinkingDiagonally({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: ShrinkingDiagonallyProps) {
  return (
    <div
      className="cool-shrinking-diagonally"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-shrinking-diagonally" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-shrinking-diagonally-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
