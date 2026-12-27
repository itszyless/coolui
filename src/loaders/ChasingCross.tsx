'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-cross {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-cross i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-cross-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-cross-move {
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
  .cool-chasing-cross,
  .cool-chasing-cross *,
  .cool-chasing-cross::before,
  .cool-chasing-cross::after,
  .cool-chasing-cross *::before,
  .cool-chasing-cross *::after {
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

export interface ChasingCrossProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in a cross. It announces itself to screen readers as a status. */
export function ChasingCross({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingCrossProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-cross"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-cross" precedence="medium">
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
