'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-robot-all {
  transform-origin: 50px 90px;
}
.cool-winking-robot-face {
  fill: var(--ink);
}
.cool-winking-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-robot-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-robot-blink 4.2s infinite;
}
@keyframes cool-winking-robot-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-robot-all {
  animation: cool-winking-robot-go 3s ease-in-out infinite;
}
@keyframes cool-winking-robot-go {
  0%,
  60%,
  100% {
    rotate: 0deg;
  }
  20%,
  45% {
    rotate: 9deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-winking-robot,
  .cool-winking-robot *,
  .cool-winking-robot::before,
  .cool-winking-robot::after,
  .cool-winking-robot *::before,
  .cool-winking-robot *::after {
    animation: none !important;
  }
}
`

export interface WinkingRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot that is in on the joke',
}: WinkingRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-winking-robot-face" transform="translate(0 2)">
          <g className="cool-winking-robot-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-robot-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
