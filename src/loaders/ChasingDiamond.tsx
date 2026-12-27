'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-diamond {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-diamond i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-diamond-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-diamond-move {
  0% {
    opacity: 1;
    scale: 1;
  }
  100% {
    opacity: 0.12;
    scale: 0.7;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chasing-diamond,
  .cool-chasing-diamond *,
  .cool-chasing-diamond::before,
  .cool-chasing-diamond::after,
  .cool-chasing-diamond *::before,
  .cool-chasing-diamond *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 8],
  [71, 29],
  [92, 50],
  [71, 71],
  [50, 92],
  [29, 71],
  [8, 50],
  [29, 29],
  [50, 50],
]

export interface ChasingDiamondProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in a diamond standing on its tip. It announces itself to screen readers as a status. */
export function ChasingDiamond({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingDiamondProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-diamond"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-diamond" precedence="medium">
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
