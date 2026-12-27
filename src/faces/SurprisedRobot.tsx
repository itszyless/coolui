'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-robot-all {
  transform-origin: 50px 90px;
}
.cool-surprised-robot-face {
  fill: var(--ink);
}
.cool-surprised-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-robot-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-robot-blink 4.2s infinite;
}
@keyframes cool-surprised-robot-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-robot-all {
  animation: cool-surprised-robot-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-robot-go {
  0%,
  60%,
  100% {
    scale: 1;
  }
  12% {
    scale: 1.07;
    translate: 0 -5px;
  }
  24% {
    scale: 0.98;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-surprised-robot,
  .cool-surprised-robot *,
  .cool-surprised-robot::before,
  .cool-surprised-robot::after,
  .cool-surprised-robot *::before,
  .cool-surprised-robot *::after {
    animation: none !important;
  }
}
`

export interface SurprisedRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot that did not expect that',
}: SurprisedRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-surprised-robot-face" transform="translate(0 2)">
          <g className="cool-surprised-robot-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
