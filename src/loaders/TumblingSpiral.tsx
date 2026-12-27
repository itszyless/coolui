'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-spiral {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-spiral i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-spiral-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-spiral-move {
  0%,
  10% {
    rotate: 0deg;
  }
  60%,
  100% {
    rotate: 180deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-tumbling-spiral,
  .cool-tumbling-spiral *,
  .cool-tumbling-spiral::before,
  .cool-tumbling-spiral::after,
  .cool-tumbling-spiral *::before,
  .cool-tumbling-spiral *::after {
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

export interface TumblingSpiralProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in a spiral winding out. It announces itself to screen readers as a status. */
export function TumblingSpiral({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingSpiralProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-spiral"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-spiral" precedence="medium">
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
