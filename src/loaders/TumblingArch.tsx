'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-arch {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-arch i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-arch-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-arch-move {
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
  .cool-tumbling-arch,
  .cool-tumbling-arch *,
  .cool-tumbling-arch::before,
  .cool-tumbling-arch::after,
  .cool-tumbling-arch *::before,
  .cool-tumbling-arch *::after {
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

export interface TumblingArchProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in an arch. It announces itself to screen readers as a status. */
export function TumblingArch({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingArchProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-arch"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-arch" precedence="medium">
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
