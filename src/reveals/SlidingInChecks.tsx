'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-sliding-in-checks {
  position: relative;
  overflow: hidden;
}
.cool-sliding-in-checks-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-sliding-in-checks-cover i {
  margin: -0.5px;
  background: var(--color);
  transform-origin: 0 50%;
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-sliding-in-checks[data-open] .cool-sliding-in-checks-cover i {
  scale: 0 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-in-checks,
  .cool-sliding-in-checks *,
  .cool-sliding-in-checks::before,
  .cool-sliding-in-checks::after,
  .cool-sliding-in-checks *::before,
  .cool-sliding-in-checks *::after {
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
  return { wait: ((x + y) % 2) * 0.55 + (y / ROWS) * 0.45 }
})

export interface SlidingInChecksProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles slide shut sideways in two checkerboard passes, showing what is underneath. Set `open` to false to cover it again. */
export function SlidingInChecks({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: SlidingInChecksProps) {
  return (
    <div
      className="cool-sliding-in-checks"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-sliding-in-checks" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-sliding-in-checks-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
