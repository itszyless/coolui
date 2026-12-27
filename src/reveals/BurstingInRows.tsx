'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-bursting-in-rows {
  position: relative;
  overflow: hidden;
}
.cool-bursting-in-rows-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-bursting-in-rows-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-bursting-in-rows[data-open] .cool-bursting-in-rows-cover i {
  scale: 1.7;
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bursting-in-rows,
  .cool-bursting-in-rows *,
  .cool-bursting-in-rows::before,
  .cool-bursting-in-rows::after,
  .cool-bursting-in-rows *::before,
  .cool-bursting-in-rows *::after {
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
  return { wait: (y * COLS + x) / (COLS * ROWS - 1) }
})

export interface BurstingInRowsProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles swell and pop row by row, like reading, showing what is underneath. Set `open` to false to cover it again. */
export function BurstingInRows({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: BurstingInRowsProps) {
  return (
    <div
      className="cool-bursting-in-rows"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-bursting-in-rows" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-bursting-in-rows-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
