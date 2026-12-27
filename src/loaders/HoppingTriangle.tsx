'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-triangle {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-triangle i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-triangle-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-triangle-move {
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
  .cool-hopping-triangle,
  .cool-hopping-triangle *,
  .cool-hopping-triangle::before,
  .cool-hopping-triangle::after,
  .cool-hopping-triangle *::before,
  .cool-hopping-triangle *::after {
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

export interface HoppingTriangleProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in a stacked triangle. It announces itself to screen readers as a status. */
export function HoppingTriangle({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingTriangleProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-triangle"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-triangle" precedence="medium">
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
