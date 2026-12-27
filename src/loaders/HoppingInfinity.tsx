'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-infinity {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-infinity i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-infinity-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-infinity-move {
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
  .cool-hopping-infinity,
  .cool-hopping-infinity *,
  .cool-hopping-infinity::before,
  .cool-hopping-infinity::after,
  .cool-hopping-infinity *::before,
  .cool-hopping-infinity *::after {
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

export interface HoppingInfinityProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in a figure of eight. It announces itself to screen readers as a status. */
export function HoppingInfinity({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingInfinityProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-infinity"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-infinity" precedence="medium">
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
