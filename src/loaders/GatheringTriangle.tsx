'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-triangle {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-triangle i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-triangle-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-triangle-move {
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
  .cool-gathering-triangle,
  .cool-gathering-triangle *,
  .cool-gathering-triangle::before,
  .cool-gathering-triangle::after,
  .cool-gathering-triangle *::before,
  .cool-gathering-triangle *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [50, 18, 0, 32],
  [35, 46, 15, 4],
  [65, 46, -15, 4],
  [20, 74, 30, -24],
  [50, 74, 0, -24],
  [80, 74, -30, -24],
]

export interface GatheringTriangleProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a stacked triangle. It announces itself to screen readers as a status. */
export function GatheringTriangle({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringTriangleProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-triangle"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-triangle" precedence="medium">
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
