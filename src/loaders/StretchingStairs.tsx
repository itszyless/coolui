'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-stretching-stairs {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-stretching-stairs i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  width: 0.07em;
  height: 0.2em;
  margin: -0.1em -0.035em;
  border-radius: 0.04em;
  animation: cool-stretching-stairs-move var(--time) ease-in-out infinite;
}
@keyframes cool-stretching-stairs-move {
  0%,
  100% {
    scale: 1 0.35;
    opacity: 0.45;
  }
  40% {
    scale: 1 1.25;
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-stretching-stairs,
  .cool-stretching-stairs *,
  .cool-stretching-stairs::before,
  .cool-stretching-stairs::after,
  .cool-stretching-stairs *::before,
  .cool-stretching-stairs *::after {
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

export interface StretchingStairsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Thin bars reach and rest in a flight of stairs. It announces itself to screen readers as a status. */
export function StretchingStairs({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: StretchingStairsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-stretching-stairs"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-stretching-stairs" precedence="medium">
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
