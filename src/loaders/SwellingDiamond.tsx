'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-diamond {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-diamond i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-diamond-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-diamond-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-diamond,
  .cool-swelling-diamond *,
  .cool-swelling-diamond::before,
  .cool-swelling-diamond::after,
  .cool-swelling-diamond *::before,
  .cool-swelling-diamond *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 8],
  [71, 29],
  [92, 50],
  [71, 71],
  [50, 92],
  [29, 71],
  [8, 50],
  [29, 29],
  [50, 50],
]

export interface SwellingDiamondProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in a diamond standing on its tip. It announces itself to screen readers as a status. */
export function SwellingDiamond({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingDiamondProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-diamond"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-diamond" precedence="medium">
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
