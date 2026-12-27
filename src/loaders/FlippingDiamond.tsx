'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-flipping-diamond {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-flipping-diamond i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  width: 0.17em;
  height: 0.17em;
  margin: -0.085em;
  border-radius: 0.035em;
  animation: cool-flipping-diamond-move var(--time) ease-in-out infinite;
}
@keyframes cool-flipping-diamond-move {
  0%,
  20% {
    transform: perspective(1em) rotateX(0);
  }
  70%,
  100% {
    transform: perspective(1em) rotateX(180deg);
  }
  45% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-diamond,
  .cool-flipping-diamond *,
  .cool-flipping-diamond::before,
  .cool-flipping-diamond::after,
  .cool-flipping-diamond *::before,
  .cool-flipping-diamond *::after {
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

export interface FlippingDiamondProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Tiles turn over like cards in a diamond standing on its tip. It announces itself to screen readers as a status. */
export function FlippingDiamond({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: FlippingDiamondProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-flipping-diamond"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-flipping-diamond" precedence="medium">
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
