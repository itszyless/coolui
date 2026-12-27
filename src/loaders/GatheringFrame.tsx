'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gathering-frame {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
}
.cool-gathering-frame i {
  position: absolute;
  width: 0.14em;
  height: 0.14em;
  margin: -0.07em;
  border-radius: 50%;
  background: currentColor;
  animation: cool-gathering-frame-move var(--time) cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes cool-gathering-frame-move {
  0%,
  15%,
  100% {
    translate: 0 0;
  }
  50%,
  60% {
    translate: calc(var(--x) * 0.82) calc(var(--y) * 0.82);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gathering-frame,
  .cool-gathering-frame *,
  .cool-gathering-frame::before,
  .cool-gathering-frame::after,
  .cool-gathering-frame *::before,
  .cool-gathering-frame *::after {
    animation: none !important;
  }
}
`

/** Left, top, and how far to travel, in percent of the size. */
const spots = [
  [14, 14, 36, 36],
  [38, 14, 12, 36],
  [62, 14, -12, 36],
  [86, 14, -36, 36],
  [86, 38, -36, 12],
  [86, 62, -36, -12],
  [86, 86, -36, -36],
  [62, 86, -12, -36],
  [38, 86, 12, -36],
  [14, 86, 36, -36],
  [14, 62, 36, -12],
  [14, 38, 36, 12],
]

export interface GatheringFrameProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
  /** Read out by screen readers. */
  label?: string
}

/** Everything pulls to the middle and returns in a square frame. It announces itself to screen readers as a status. */
export function GatheringFrame({
  size = 56,
  color = 'currentColor',
  speed = 1,
  running = true,
  label = 'Loading',
}: GatheringFrameProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className="cool-gathering-frame"
      style={{ fontSize: size, color, '--time': `${1.3 / speed}s` } as CSSProperties}
    >
      <style href="cool-gathering-frame" precedence="medium">
        {css}
      </style>
      {spots.map(([x, y, dx, dy], i) => (
        <i
          key={i}
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              animationPlayState: running ? 'running' : 'paused',
              animationDelay: `calc(var(--time) * ${(i / spots.length) * 0.25 - 1})`,
              '--x': `${dx / 100}em`,
              '--y': `${dy / 100}em`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}
