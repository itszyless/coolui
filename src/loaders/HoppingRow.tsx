'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-row {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-row i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-row-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-row-move {
  0%,
  55%,
  100% {
    translate: 0 0;
    animation-timing-function: cubic-bezier(0.3, 0.7, 0.4, 1);
  }
  25% {
    translate: 0 -0.17em;
    animation-timing-function: cubic-bezier(0.6, 0, 0.7, 0.3);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-hopping-row,
  .cool-hopping-row *,
  .cool-hopping-row::before,
  .cool-hopping-row::after,
  .cool-hopping-row *::before,
  .cool-hopping-row *::after {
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

export interface HoppingRowProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in five in a row. It announces itself to screen readers as a status. */
export function HoppingRow({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingRowProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-row"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-row" precedence="medium">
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
