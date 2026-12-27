'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-spiral {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-spiral i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-spiral-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-spiral-move {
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
  .cool-dripping-spiral,
  .cool-dripping-spiral *,
  .cool-dripping-spiral::before,
  .cool-dripping-spiral::after,
  .cool-dripping-spiral *::before,
  .cool-dripping-spiral *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [55, 50],
  [55.1, 57.2],
  [45.9, 61.9],
  [34.3, 54.7],
  [34, 37.6],
  [50.9, 26],
  [73.2, 34.7],
  [79.5, 61.3],
  [58.9, 84.3],
  [24.9, 80.1],
  [7.1, 46.8],
]

export interface DrippingSpiralProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in a spiral winding out. It announces itself to screen readers as a status. */
export function DrippingSpiral({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingSpiralProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-spiral"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-spiral" precedence="medium">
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
