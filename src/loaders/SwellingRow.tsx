'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-row {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-row i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-row-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-row-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-row,
  .cool-swelling-row *,
  .cool-swelling-row::before,
  .cool-swelling-row::after,
  .cool-swelling-row *::before,
  .cool-swelling-row *::after {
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

export interface SwellingRowProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in five in a row. It announces itself to screen readers as a status. */
export function SwellingRow({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingRowProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-row"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-row" precedence="medium">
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
