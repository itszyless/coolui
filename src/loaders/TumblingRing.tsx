'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-ring-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-ring-move {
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
  .cool-tumbling-ring,
  .cool-tumbling-ring *,
  .cool-tumbling-ring::before,
  .cool-tumbling-ring::after,
  .cool-tumbling-ring *::before,
  .cool-tumbling-ring *::after {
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

export interface TumblingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in eight dots in a ring. It announces itself to screen readers as a status. */
export function TumblingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-ring" precedence="medium">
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
