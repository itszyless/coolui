'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-grid {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-grid i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-grid-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-grid-move {
  0%,
  10% {
    rotate: 0deg;
  }
  60%,
  100% {
    rotate: 180deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-tumbling-grid,
  .cool-tumbling-grid *,
  .cool-tumbling-grid::before,
  .cool-tumbling-grid::after,
  .cool-tumbling-grid *::before,
  .cool-tumbling-grid *::after {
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

export interface TumblingGridProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in a three by three grid. It announces itself to screen readers as a status. */
export function TumblingGrid({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingGridProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-grid"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-grid" precedence="medium">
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
