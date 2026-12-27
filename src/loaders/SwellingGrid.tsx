'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-grid {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-grid i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-grid-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-grid-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-grid,
  .cool-swelling-grid *,
  .cool-swelling-grid::before,
  .cool-swelling-grid::after,
  .cool-swelling-grid *::before,
  .cool-swelling-grid *::after {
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

export interface SwellingGridProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in a three by three grid. It announces itself to screen readers as a status. */
export function SwellingGrid({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingGridProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-grid"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-grid" precedence="medium">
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
