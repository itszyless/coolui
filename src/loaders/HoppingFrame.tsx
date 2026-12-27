'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-hopping-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-hopping-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-hopping-frame-move var(--time) ease-in-out infinite;
}
@keyframes cool-hopping-frame-move {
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
  .cool-hopping-frame,
  .cool-hopping-frame *,
  .cool-hopping-frame::before,
  .cool-hopping-frame::after,
  .cool-hopping-frame *::before,
  .cool-hopping-frame *::after {
    animation: none !important;
  }
}
`

/** Left and top of every mark, in percent. */
const spots = [
  [14, 14],
  [38, 14],
  [62, 14],
  [86, 14],
  [86, 38],
  [86, 62],
  [86, 86],
  [62, 86],
  [38, 86],
  [14, 86],
  [14, 62],
  [14, 38],
]

export interface HoppingFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Each one hops in turn in a square frame. It announces itself to screen readers as a status. */
export function HoppingFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: HoppingFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-hopping-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-hopping-frame" precedence="medium">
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
