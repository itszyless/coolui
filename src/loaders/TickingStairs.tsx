'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-stairs {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-stairs i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-stairs-move var(--time) step-end infinite;
}
@keyframes cool-ticking-stairs-move {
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
  .cool-ticking-stairs,
  .cool-ticking-stairs *,
  .cool-ticking-stairs::before,
  .cool-ticking-stairs::after,
  .cool-ticking-stairs *::before,
  .cool-ticking-stairs *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [10, 82],
  [30, 66],
  [50, 50],
  [70, 34],
  [90, 18],
]

export interface TickingStairsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in a flight of stairs. It announces itself to screen readers as a status. */
export function TickingStairs({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingStairsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-stairs"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-stairs" precedence="medium">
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
