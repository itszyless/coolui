'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-ring {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-ring i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-ring-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-ring-move {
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
  .cool-hopping-ring,
  .cool-hopping-ring *,
  .cool-hopping-ring::before,
  .cool-hopping-ring::after,
  .cool-hopping-ring *::before,
  .cool-hopping-ring *::after {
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

export interface HoppingRingProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in eight dots in a ring. It announces itself to screen readers as a status. */
export function HoppingRing({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingRingProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-ring"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-ring" precedence="medium">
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
