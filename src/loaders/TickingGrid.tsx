'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-grid {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-grid i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-grid-move var(--time) step-end infinite;
}
@keyframes cool-ticking-grid-move {
  0%,
  100% {
    opacity: 1;
  }
  12%,
  99% {
    opacity: 0.16;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ticking-grid,
  .cool-ticking-grid *,
  .cool-ticking-grid::before,
  .cool-ticking-grid::after,
  .cool-ticking-grid *::before,
  .cool-ticking-grid *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [20, 20],
  [50, 20],
  [80, 20],
  [20, 50],
  [50, 50],
  [80, 50],
  [20, 80],
  [50, 80],
  [80, 80],
]

export interface TickingGridProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in a three by three grid. It announces itself to screen readers as a status. */
export function TickingGrid({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingGridProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-grid"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-grid" precedence="medium">
        {css}
      </style>
      {spots.map(([x, y], i) => (
        <i
          key={i}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationPlayState: running ? 'running' : 'paused',
            animationDelay: `calc(var(--time) * ${i / spots.length - 1})`,
          }}
        />
      ))}
    </span>
  )
}
