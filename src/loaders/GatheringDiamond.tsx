'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-diamond {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-diamond i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-diamond-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-diamond-move {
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
  .cool-gathering-diamond,
  .cool-gathering-diamond *,
  .cool-gathering-diamond::before,
  .cool-gathering-diamond::after,
  .cool-gathering-diamond *::before,
  .cool-gathering-diamond *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [50, 8, 0, 42],
  [71, 29, -21, 21],
  [92, 50, -42, 0],
  [71, 71, -21, -21],
  [50, 92, 0, -42],
  [29, 71, 21, -21],
  [8, 50, 42, 0],
  [29, 29, 21, 21],
  [50, 50, 0, 0],
]

export interface GatheringDiamondProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a diamond standing on its tip. It announces itself to screen readers as a status. */
export function GatheringDiamond({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringDiamondProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-diamond"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-diamond" precedence="medium">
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
