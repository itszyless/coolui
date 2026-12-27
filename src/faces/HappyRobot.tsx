'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-robot-all {
  transform-origin: 50px 90px;
}
.cool-happy-robot-face {
  fill: var(--ink);
}
.cool-happy-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-robot-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-robot-blink 4.2s infinite;
}
@keyframes cool-happy-robot-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-robot-all {
  animation: cool-happy-robot-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-robot-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-robot,
  .cool-happy-robot *,
  .cool-happy-robot::before,
  .cool-happy-robot::after,
  .cool-happy-robot *::before,
  .cool-happy-robot *::after {
    animation: none !important;
  }
}
`

export interface HappyRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot that is pleased to see you',
}: HappyRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-happy-robot-face" transform="translate(0 2)">
          <g className="cool-happy-robot-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
