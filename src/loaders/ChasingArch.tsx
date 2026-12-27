'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-arch {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-arch i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-arch-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-arch-move {
  0% {
    opacity: 1;
    scale: 1;
  }
  100% {
    opacity: 0.12;
    scale: 0.7;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chasing-arch,
  .cool-chasing-arch *,
  .cool-chasing-arch::before,
  .cool-chasing-arch::after,
  .cool-chasing-arch *::before,
  .cool-chasing-arch *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [8, 70],
  [13.6, 49],
  [29, 33.6],
  [50, 28],
  [71, 33.6],
  [86.4, 49],
  [92, 70],
]

export interface ChasingArchProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in an arch. It announces itself to screen readers as a status. */
export function ChasingArch({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingArchProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-arch"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-arch" precedence="medium">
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
