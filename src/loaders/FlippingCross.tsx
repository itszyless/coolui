'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-flipping-cross {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-flipping-cross i {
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
  animation: cool-flipping-cross-move var(--time) ease-in-out infinite;
}
@keyframes cool-flipping-cross-move {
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
  .cool-flipping-cross,
  .cool-flipping-cross *,
  .cool-flipping-cross::before,
  .cool-flipping-cross::after,
  .cool-flipping-cross *::before,
  .cool-flipping-cross *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 10],
  [50, 30],
  [10, 50],
  [30, 50],
  [50, 50],
  [70, 50],
  [90, 50],
  [50, 70],
  [50, 90],
]

export interface FlippingCrossProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Tiles turn over like cards in a cross. It announces itself to screen readers as a status. */
export function FlippingCross({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: FlippingCrossProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-flipping-cross"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-flipping-cross" precedence="medium">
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
