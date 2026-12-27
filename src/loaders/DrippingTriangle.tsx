'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-triangle {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-triangle i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-triangle-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-triangle-move {
  0% {
    translate: 0 -0.16em;
    opacity: 0;
  }
  30%,
  62% {
    translate: 0 0;
    opacity: 1;
  }
  100% {
    translate: 0 0.2em;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dripping-triangle,
  .cool-dripping-triangle *,
  .cool-dripping-triangle::before,
  .cool-dripping-triangle::after,
  .cool-dripping-triangle *::before,
  .cool-dripping-triangle *::after {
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

export interface DrippingTriangleProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in a stacked triangle. It announces itself to screen readers as a status. */
export function DrippingTriangle({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingTriangleProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-triangle"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-triangle" precedence="medium">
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
