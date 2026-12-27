'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-flipping-grid {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-flipping-grid i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  width: 0.17em;
  height: 0.17em;
  margin: -0.085em;
  border-radius: 0.035em;
  animation: cool-flipping-grid-move var(--time) ease-in-out infinite;
}
@keyframes cool-flipping-grid-move {
  0%,
  20% {
    transform: perspective(1em) rotateX(0);
  }
  70%,
  100% {
    transform: perspective(1em) rotateX(180deg);
  }
  45% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-grid,
  .cool-flipping-grid *,
  .cool-flipping-grid::before,
  .cool-flipping-grid::after,
  .cool-flipping-grid *::before,
  .cool-flipping-grid *::after {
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

export interface FlippingGridProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Tiles turn over like cards in a three by three grid. It announces itself to screen readers as a status. */
export function FlippingGrid({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: FlippingGridProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-flipping-grid"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-flipping-grid" precedence="medium">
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
