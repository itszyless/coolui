'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-spiral {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-spiral i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-spiral-move var(--time) step-end infinite;
}
@keyframes cool-ticking-spiral-move {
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
  .cool-ticking-spiral,
  .cool-ticking-spiral *,
  .cool-ticking-spiral::before,
  .cool-ticking-spiral::after,
  .cool-ticking-spiral *::before,
  .cool-ticking-spiral *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [55, 50],
  [55.1, 57.2],
  [45.9, 61.9],
  [34.3, 54.7],
  [34, 37.6],
  [50.9, 26],
  [73.2, 34.7],
  [79.5, 61.3],
  [58.9, 84.3],
  [24.9, 80.1],
  [7.1, 46.8],
]

export interface TickingSpiralProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in a spiral winding out. It announces itself to screen readers as a status. */
export function TickingSpiral({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingSpiralProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-spiral"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-spiral" precedence="medium">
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
