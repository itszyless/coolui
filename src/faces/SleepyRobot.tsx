'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-robot-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-robot-face {
  fill: var(--ink);
}
.cool-sleepy-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-robot-all {
  animation: cool-sleepy-robot-go 4s ease-in-out infinite;
}
.cool-sleepy-robot-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-robot-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-robot-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-robot-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-robot,
  .cool-sleepy-robot *,
  .cool-sleepy-robot::before,
  .cool-sleepy-robot::after,
  .cool-sleepy-robot *::before,
  .cool-sleepy-robot *::after {
    animation: none !important;
  }
}
`

export interface SleepyRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot that is half asleep. Plain SVG, sharp at any size. */
export function SleepyRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot that is half asleep',
}: SleepyRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-sleepy-robot-face" transform="translate(0 2)">
          <g className="cool-sleepy-robot-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-robot-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
