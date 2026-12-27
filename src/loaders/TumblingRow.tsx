'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-row {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-row i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-row-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-row-move {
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
  .cool-tumbling-row,
  .cool-tumbling-row *,
  .cool-tumbling-row::before,
  .cool-tumbling-row::after,
  .cool-tumbling-row *::before,
  .cool-tumbling-row *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [10, 50],
  [30, 50],
  [50, 50],
  [70, 50],
  [90, 50],
]

export interface TumblingRowProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in five in a row. It announces itself to screen readers as a status. */
export function TumblingRow({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingRowProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-row"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-row" precedence="medium">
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
