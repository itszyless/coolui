'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-swelling-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-swelling-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-swelling-frame-move var(--time) ease-in-out infinite;
}
@keyframes cool-swelling-frame-move {
  0%,
  100% {
    scale: 0.4;
  }
  50% {
    scale: 1.2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swelling-frame,
  .cool-swelling-frame *,
  .cool-swelling-frame::before,
  .cool-swelling-frame::after,
  .cool-swelling-frame *::before,
  .cool-swelling-frame *::after {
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

export interface SwellingFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** A swell passes through in a square frame. It announces itself to screen readers as a status. */
export function SwellingFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: SwellingFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-swelling-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-swelling-frame" precedence="medium">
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
