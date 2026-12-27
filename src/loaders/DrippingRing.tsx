'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-ring-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-ring-move {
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
  .cool-dripping-ring,
  .cool-dripping-ring *,
  .cool-dripping-ring::before,
  .cool-dripping-ring::after,
  .cool-dripping-ring *::before,
  .cool-dripping-ring *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 10],
  [78.3, 21.7],
  [90, 50],
  [78.3, 78.3],
  [50, 90],
  [21.7, 78.3],
  [10, 50],
  [21.7, 21.7],
]

export interface DrippingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in eight dots in a ring. It announces itself to screen readers as a status. */
export function DrippingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-ring" precedence="medium">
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
