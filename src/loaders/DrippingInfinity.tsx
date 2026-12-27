'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-infinity {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-infinity i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-infinity-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-infinity-move {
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
  .cool-dripping-infinity,
  .cool-dripping-infinity *,
  .cool-dripping-infinity::before,
  .cool-dripping-infinity::after,
  .cool-dripping-infinity *::before,
  .cool-dripping-infinity *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [93, 50],
  [87.2, 68.2],
  [71.5, 68.2],
  [50, 50],
  [28.5, 31.8],
  [12.8, 31.8],
  [7, 50],
  [12.8, 68.2],
  [28.5, 68.2],
  [50, 50],
  [71.5, 31.8],
  [87.2, 31.8],
]

export interface DrippingInfinityProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in a figure of eight. It announces itself to screen readers as a status. */
export function DrippingInfinity({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingInfinityProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-infinity"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-infinity" precedence="medium">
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
