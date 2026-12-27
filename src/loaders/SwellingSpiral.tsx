'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-spiral {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-spiral i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-spiral-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-spiral-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-spiral,
  .cool-swelling-spiral *,
  .cool-swelling-spiral::before,
  .cool-swelling-spiral::after,
  .cool-swelling-spiral *::before,
  .cool-swelling-spiral *::after {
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

export interface SwellingSpiralProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in a spiral winding out. It announces itself to screen readers as a status. */
export function SwellingSpiral({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingSpiralProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-spiral"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-spiral" precedence="medium">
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
