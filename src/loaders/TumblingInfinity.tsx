'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-infinity {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-infinity i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-infinity-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-infinity-move {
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
  .cool-tumbling-infinity,
  .cool-tumbling-infinity *,
  .cool-tumbling-infinity::before,
  .cool-tumbling-infinity::after,
  .cool-tumbling-infinity *::before,
  .cool-tumbling-infinity *::after {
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

export interface TumblingInfinityProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in a figure of eight. It announces itself to screen readers as a status. */
export function TumblingInfinity({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingInfinityProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-infinity"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-infinity" precedence="medium">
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
