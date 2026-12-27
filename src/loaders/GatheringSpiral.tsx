'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-spiral {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-spiral i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-spiral-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-spiral-move {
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
  .cool-gathering-spiral,
  .cool-gathering-spiral *,
  .cool-gathering-spiral::before,
  .cool-gathering-spiral::after,
  .cool-gathering-spiral *::before,
  .cool-gathering-spiral *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [55, 50, -5, 0],
  [55.1, 57.2, -5.1, -7.2],
  [45.9, 61.9, 4.1, -11.9],
  [34.3, 54.7, 15.7, -4.7],
  [34, 37.6, 16, 12.4],
  [50.9, 26, -0.9, 24],
  [73.2, 34.7, -23.2, 15.3],
  [79.5, 61.3, -29.5, -11.3],
  [58.9, 84.3, -8.9, -34.3],
  [24.9, 80.1, 25.1, -30.1],
  [7.1, 46.8, 42.9, 3.2],
]

export interface GatheringSpiralProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a spiral winding out. It announces itself to screen readers as a status. */
export function GatheringSpiral({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringSpiralProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-spiral"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-spiral" precedence="medium">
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
