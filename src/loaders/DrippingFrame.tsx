'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dripping-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-dripping-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-dripping-frame-move var(--time) ease-in-out infinite;
}
@keyframes cool-dripping-frame-move {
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
  .cool-dripping-frame,
  .cool-dripping-frame *,
  .cool-dripping-frame::before,
  .cool-dripping-frame::after,
  .cool-dripping-frame *::before,
  .cool-dripping-frame *::after {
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

export interface DrippingFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Drops form, hang and fall in a square frame. It announces itself to screen readers as a status. */
export function DrippingFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: DrippingFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-dripping-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-dripping-frame" precedence="medium">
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
