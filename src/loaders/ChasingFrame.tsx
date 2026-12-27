'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chasing-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-chasing-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-chasing-frame-move var(--time) ease-in-out infinite;
}
@keyframes cool-chasing-frame-move {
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
  .cool-chasing-frame,
  .cool-chasing-frame *,
  .cool-chasing-frame::before,
  .cool-chasing-frame::after,
  .cool-chasing-frame *::before,
  .cool-chasing-frame *::after {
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

export interface ChasingFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Light chases round in a square frame. It announces itself to screen readers as a status. */
export function ChasingFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: ChasingFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-chasing-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-chasing-frame" precedence="medium">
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
