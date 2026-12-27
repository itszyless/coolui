'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-fading-in-rows {
  position: relative;
  overflow: hidden;
}
.cool-fading-in-rows-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-fading-in-rows-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-fading-in-rows[data-open] .cool-fading-in-rows-cover i {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-fading-in-rows,
  .cool-fading-in-rows *,
  .cool-fading-in-rows::before,
  .cool-fading-in-rows::after,
  .cool-fading-in-rows *::before,
  .cool-fading-in-rows *::after {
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

export interface FadingInRowsProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles fade away row by row, like reading, showing what is underneath. Set `open` to false to cover it again. */
export function FadingInRows({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FadingInRowsProps) {
  return (
    <div
      className="cool-fading-in-rows"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-fading-in-rows" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-fading-in-rows-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
