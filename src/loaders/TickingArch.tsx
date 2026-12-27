'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ticking-arch {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-ticking-arch i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-ticking-arch-move var(--time) step-end infinite;
}
@keyframes cool-ticking-arch-move {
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
  .cool-ticking-arch,
  .cool-ticking-arch *,
  .cool-ticking-arch::before,
  .cool-ticking-arch::after,
  .cool-ticking-arch *::before,
  .cool-ticking-arch *::after {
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

export interface TickingArchProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** One lamp at a time, like a clock in an arch. It announces itself to screen readers as a status. */
export function TickingArch({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TickingArchProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-ticking-arch"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-ticking-arch" precedence="medium">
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
