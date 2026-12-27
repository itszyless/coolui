'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-ring-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-ring-move {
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
  .cool-chasing-ring,
  .cool-chasing-ring *,
  .cool-chasing-ring::before,
  .cool-chasing-ring::after,
  .cool-chasing-ring *::before,
  .cool-chasing-ring *::after {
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

export interface ChasingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in eight dots in a ring. It announces itself to screen readers as a status. */
export function ChasingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-ring" precedence="medium">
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
