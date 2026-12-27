'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-stairs {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-stairs i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-stairs-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-stairs-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-stairs,
  .cool-swelling-stairs *,
  .cool-swelling-stairs::before,
  .cool-swelling-stairs::after,
  .cool-swelling-stairs *::before,
  .cool-swelling-stairs *::after {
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

export interface SwellingStairsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in a flight of stairs. It announces itself to screen readers as a status. */
export function SwellingStairs({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingStairsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-stairs"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-stairs" precedence="medium">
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
