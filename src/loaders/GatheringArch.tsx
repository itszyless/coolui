'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-arch {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-arch i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-arch-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-arch-move {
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
  .cool-gathering-arch,
  .cool-gathering-arch *,
  .cool-gathering-arch::before,
  .cool-gathering-arch::after,
  .cool-gathering-arch *::before,
  .cool-gathering-arch *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [8, 70, 42, -20],
  [13.6, 49, 36.4, 1],
  [29, 33.6, 21, 16.4],
  [50, 28, 0, 22],
  [71, 33.6, -21, 16.4],
  [86.4, 49, -36.4, 1],
  [92, 70, -42, -20],
]

export interface GatheringArchProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in an arch. It announces itself to screen readers as a status. */
export function GatheringArch({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringArchProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-arch"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-arch" precedence="medium">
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
