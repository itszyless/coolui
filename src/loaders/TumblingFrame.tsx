'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tumbling-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-tumbling-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  border-radius: 0.02em;
  animation: cool-tumbling-frame-move var(--time) cubic-bezier(0.6, 0, 0.2, 1) infinite;
}
@keyframes cool-tumbling-frame-move {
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
  .cool-tumbling-frame,
  .cool-tumbling-frame *,
  .cool-tumbling-frame::before,
  .cool-tumbling-frame::after,
  .cool-tumbling-frame *::before,
  .cool-tumbling-frame *::after {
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

export interface TumblingFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Squares roll over one by one in a square frame. It announces itself to screen readers as a status. */
export function TumblingFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: TumblingFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-tumbling-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-tumbling-frame" precedence="medium">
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
