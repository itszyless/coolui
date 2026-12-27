'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-cross {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-cross i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-cross-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-cross-move {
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
  .cool-gathering-cross,
  .cool-gathering-cross *,
  .cool-gathering-cross::before,
  .cool-gathering-cross::after,
  .cool-gathering-cross *::before,
  .cool-gathering-cross *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [50, 10, 0, 40],
  [50, 30, 0, 20],
  [10, 50, 40, 0],
  [30, 50, 20, 0],
  [50, 50, 0, 0],
  [70, 50, -20, 0],
  [90, 50, -40, 0],
  [50, 70, 0, -20],
  [50, 90, 0, -40],
]

export interface GatheringCrossProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a cross. It announces itself to screen readers as a status. */
export function GatheringCross({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringCrossProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-cross"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-cross" precedence="medium">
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
