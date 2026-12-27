'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-ring-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-ring-move {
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
  .cool-gathering-ring,
  .cool-gathering-ring *,
  .cool-gathering-ring::before,
  .cool-gathering-ring::after,
  .cool-gathering-ring *::before,
  .cool-gathering-ring *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [50, 10, 0, 40],
  [78.3, 21.7, -28.3, 28.3],
  [90, 50, -40, 0],
  [78.3, 78.3, -28.3, -28.3],
  [50, 90, 0, -40],
  [21.7, 78.3, 28.3, -28.3],
  [10, 50, 40, 0],
  [21.7, 21.7, 28.3, 28.3],
]

export interface GatheringRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in eight dots in a ring. It announces itself to screen readers as a status. */
export function GatheringRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-ring" precedence="medium">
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
