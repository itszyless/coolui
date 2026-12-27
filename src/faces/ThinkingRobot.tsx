'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-robot-all {
  transform-origin: 50px 90px;
}
.cool-thinking-robot-face {
  fill: var(--ink);
}
.cool-thinking-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-robot-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-robot-blink 4.2s infinite;
}
@keyframes cool-thinking-robot-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-robot-look {
  animation: cool-thinking-robot-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-robot-look {
  0%,
  20% {
    translate: 5px -6px;
  }
  45%,
  70% {
    translate: -5px -6px;
  }
  95%,
  100% {
    translate: 5px -6px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-thinking-robot,
  .cool-thinking-robot *,
  .cool-thinking-robot::before,
  .cool-thinking-robot::after,
  .cool-thinking-robot *::before,
  .cool-thinking-robot *::after {
    animation: none !important;
  }
}
`

export interface ThinkingRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot that is working something out. Plain SVG, sharp at any size. */
export function ThinkingRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot that is working something out',
}: ThinkingRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-thinking-robot-face" transform="translate(0 2)">
          <g className="cool-thinking-robot-eyes">
            <g className="cool-thinking-robot-look">
              <circle cx="35" cy="45" r="5" />
              <circle cx="65" cy="45" r="5" />
            </g>
          </g>
          <path d="M42 64h14" />
        </g>
      </g>
    </svg>
  )
}
