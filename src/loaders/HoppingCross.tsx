'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-cross {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-cross i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-cross-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-cross-move {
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
  .cool-hopping-cross,
  .cool-hopping-cross *,
  .cool-hopping-cross::before,
  .cool-hopping-cross::after,
  .cool-hopping-cross *::before,
  .cool-hopping-cross *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [50, 10],
  [50, 30],
  [10, 50],
  [30, 50],
  [50, 50],
  [70, 50],
  [90, 50],
  [50, 70],
  [50, 90],
]

export interface HoppingCrossProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in a cross. It announces itself to screen readers as a status. */
export function HoppingCross({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingCrossProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-cross"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-cross" precedence="medium">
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
