'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-ring-move var(--time) step-end infinite;
}
@keyframes cool-ticking-ring-move {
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
  .cool-ticking-ring,
  .cool-ticking-ring *,
  .cool-ticking-ring::before,
  .cool-ticking-ring::after,
  .cool-ticking-ring *::before,
  .cool-ticking-ring *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 10],
  [78.3, 21.7],
  [90, 50],
  [78.3, 78.3],
  [50, 90],
  [21.7, 78.3],
  [10, 50],
  [21.7, 21.7],
]

export interface TickingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in eight dots in a ring. It announces itself to screen readers as a status. */
export function TickingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-ring" precedence="medium">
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
