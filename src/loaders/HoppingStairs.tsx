'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-stairs {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-stairs i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-stairs-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-stairs-move {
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
  .cool-hopping-stairs,
  .cool-hopping-stairs *,
  .cool-hopping-stairs::before,
  .cool-hopping-stairs::after,
  .cool-hopping-stairs *::before,
  .cool-hopping-stairs *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [10, 82],
  [30, 66],
  [50, 50],
  [70, 34],
  [90, 18],
]

export interface HoppingStairsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in a flight of stairs. It announces itself to screen readers as a status. */
export function HoppingStairs({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingStairsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-stairs"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-stairs" precedence="medium">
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
