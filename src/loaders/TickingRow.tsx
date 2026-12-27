'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-row {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-row i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-row-move var(--time) step-end infinite;
}
@keyframes cool-ticking-row-move {
  0%,
  100% {
    opacity: 1;
  }
  12%,
  99% {
    opacity: 0.16;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ticking-row,
  .cool-ticking-row *,
  .cool-ticking-row::before,
  .cool-ticking-row::after,
  .cool-ticking-row *::before,
  .cool-ticking-row *::after {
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

export interface TickingRowProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in five in a row. It announces itself to screen readers as a status. */
export function TickingRow({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingRowProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-row"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-row" precedence="medium">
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
