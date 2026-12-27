'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-fading-outward {
  position: relative;
  overflow: hidden;
}
.cool-fading-outward-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-fading-outward-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-fading-outward[data-open] .cool-fading-outward-cover i {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-fading-outward,
  .cool-fading-outward *,
  .cool-fading-outward::before,
  .cool-fading-outward::after,
  .cool-fading-outward *::before,
  .cool-fading-outward *::after {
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

export interface FadingOutwardProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles fade away starting in the middle, showing what is underneath. Set `open` to false to cover it again. */
export function FadingOutward({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FadingOutwardProps) {
  return (
    <div
      className="cool-fading-outward"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-fading-outward" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-fading-outward-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
