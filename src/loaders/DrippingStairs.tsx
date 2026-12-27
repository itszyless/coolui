'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-stairs {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-stairs i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-stairs-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-stairs-move {
  0% {
    translate: 0 -0.16em;
    opacity: 0;
  }
  30%,
  62% {
    translate: 0 0;
    opacity: 1;
  }
  100% {
    translate: 0 0.2em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dripping-stairs,
  .cool-dripping-stairs *,
  .cool-dripping-stairs::before,
  .cool-dripping-stairs::after,
  .cool-dripping-stairs *::before,
  .cool-dripping-stairs *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [10, 82],
  [30, 66],
  [50, 50],
  [70, 34],
  [90, 18],
]

export interface DrippingStairsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in a flight of stairs. It announces itself to screen readers as a status. */
export function DrippingStairs({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingStairsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-stairs"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-stairs" precedence="medium">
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
