'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-fading-diagonally {
  position: relative;
  overflow: hidden;
}
.cool-fading-diagonally-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-fading-diagonally-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-fading-diagonally[data-open] .cool-fading-diagonally-cover i {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-fading-diagonally,
  .cool-fading-diagonally *,
  .cool-fading-diagonally::before,
  .cool-fading-diagonally::after,
  .cool-fading-diagonally *::before,
  .cool-fading-diagonally *::after {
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

export interface FadingDiagonallyProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles fade away from corner to corner, showing what is underneath. Set `open` to false to cover it again. */
export function FadingDiagonally({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FadingDiagonallyProps) {
  return (
    <div
      className="cool-fading-diagonally"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-fading-diagonally" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-fading-diagonally-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
