'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-stretching-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-stretching-ring i {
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
  animation: cool-stretching-ring-move var(--time) ease-in-out infinite;
}
@keyframes cool-stretching-ring-move {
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
  .cool-stretching-ring,
  .cool-stretching-ring *,
  .cool-stretching-ring::before,
  .cool-stretching-ring::after,
  .cool-stretching-ring *::before,
  .cool-stretching-ring *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 10],
  [78.3, 21.7],
  [90, 50],
  [78.3, 78.3],
  [50, 90],
  [21.7, 78.3],
  [10, 50],
  [21.7, 21.7],
]

export interface StretchingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Thin bars reach and rest in eight dots in a ring. It announces itself to screen readers as a status. */
export function StretchingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: StretchingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-stretching-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-stretching-ring" precedence="medium">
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
