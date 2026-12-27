'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-infinity {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-infinity i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-infinity-move var(--time) step-end infinite;
}
@keyframes cool-ticking-infinity-move {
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
  .cool-ticking-infinity,
  .cool-ticking-infinity *,
  .cool-ticking-infinity::before,
  .cool-ticking-infinity::after,
  .cool-ticking-infinity *::before,
  .cool-ticking-infinity *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [93, 50],
  [87.2, 68.2],
  [71.5, 68.2],
  [50, 50],
  [28.5, 31.8],
  [12.8, 31.8],
  [7, 50],
  [12.8, 68.2],
  [28.5, 68.2],
  [50, 50],
  [71.5, 31.8],
  [87.2, 31.8],
]

export interface TickingInfinityProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in a figure of eight. It announces itself to screen readers as a status. */
export function TickingInfinity({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingInfinityProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-infinity"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-infinity" precedence="medium">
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
