'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-triangle {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-triangle i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-triangle-move var(--time) step-end infinite;
}
@keyframes cool-ticking-triangle-move {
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
  .cool-ticking-triangle,
  .cool-ticking-triangle *,
  .cool-ticking-triangle::before,
  .cool-ticking-triangle::after,
  .cool-ticking-triangle *::before,
  .cool-ticking-triangle *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 18],
  [35, 46],
  [65, 46],
  [20, 74],
  [50, 74],
  [80, 74],
]

export interface TickingTriangleProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in a stacked triangle. It announces itself to screen readers as a status. */
export function TickingTriangle({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingTriangleProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-triangle"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-triangle" precedence="medium">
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
