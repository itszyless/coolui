'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-triangle {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-triangle i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-triangle-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-triangle-move {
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
  .cool-chasing-triangle,
  .cool-chasing-triangle *,
  .cool-chasing-triangle::before,
  .cool-chasing-triangle::after,
  .cool-chasing-triangle *::before,
  .cool-chasing-triangle *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 18],
  [35, 46],
  [65, 46],
  [20, 74],
  [50, 74],
  [80, 74],
]

export interface ChasingTriangleProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in a stacked triangle. It announces itself to screen readers as a status. */
export function ChasingTriangle({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingTriangleProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-triangle"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-triangle" precedence="medium">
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
