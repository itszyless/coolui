'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-grid {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-grid i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-grid-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-grid-move {
  0%,
  15%,
  100% {
    translate: 0 0;
  }
  50%,
  60% {
    translate: calc(var(--x) * 0.82) calc(var(--y) * 0.82);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gathering-grid,
  .cool-gathering-grid *,
  .cool-gathering-grid::before,
  .cool-gathering-grid::after,
  .cool-gathering-grid *::before,
  .cool-gathering-grid *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [20, 20, 30, 30],
  [50, 20, 0, 30],
  [80, 20, -30, 30],
  [20, 50, 30, 0],
  [50, 50, 0, 0],
  [80, 50, -30, 0],
  [20, 80, 30, -30],
  [50, 80, 0, -30],
  [80, 80, -30, -30],
]

export interface GatheringGridProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a three by three grid. It announces itself to screen readers as a status. */
export function GatheringGrid({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringGridProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-grid"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-grid" precedence="medium">
        {css}
      </style>
      {spots.map(([x, y, dx, dy], i) => (
        <i
          key={i}
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              animationPlayState: running ? 'running' : 'paused',
              animationDelay: `calc(var(--time) * ${(i / spots.length) * 0.25 - 1})`,
              '--x': `${dx / 100}em`,
              '--y': `${dy / 100}em`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}
