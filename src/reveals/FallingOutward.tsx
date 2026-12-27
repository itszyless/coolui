'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-falling-outward {
  position: relative;
  overflow: hidden;
}
.cool-falling-outward-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-falling-outward-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.6, 0, 0.9, 0.5);
}
.cool-falling-outward[data-open] .cool-falling-outward-cover i {
  translate: 0 130%;
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-falling-outward,
  .cool-falling-outward *,
  .cool-falling-outward::before,
  .cool-falling-outward::after,
  .cool-falling-outward *::before,
  .cool-falling-outward *::after {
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

export interface FallingOutwardProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles drop off the picture starting in the middle, showing what is underneath. Set `open` to false to cover it again. */
export function FallingOutward({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FallingOutwardProps) {
  return (
    <div
      className="cool-falling-outward"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-falling-outward" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-falling-outward-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
