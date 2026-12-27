'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-infinity {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-infinity i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-infinity-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-infinity-move {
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
  .cool-gathering-infinity,
  .cool-gathering-infinity *,
  .cool-gathering-infinity::before,
  .cool-gathering-infinity::after,
  .cool-gathering-infinity *::before,
  .cool-gathering-infinity *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [93, 50, -43, 0],
  [87.2, 68.2, -37.2, -18.2],
  [71.5, 68.2, -21.5, -18.2],
  [50, 50, 0, 0],
  [28.5, 31.8, 21.5, 18.2],
  [12.8, 31.8, 37.2, 18.2],
  [7, 50, 43, 0],
  [12.8, 68.2, 37.2, -18.2],
  [28.5, 68.2, 21.5, -18.2],
  [50, 50, 0, 0],
  [71.5, 31.8, -21.5, 18.2],
  [87.2, 31.8, -37.2, 18.2],
]

export interface GatheringInfinityProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a figure of eight. It announces itself to screen readers as a status. */
export function GatheringInfinity({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringInfinityProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-infinity"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-infinity" precedence="medium">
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
