'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-boxy-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-boxy-face {
  fill: var(--ink);
}
.cool-sleepy-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-boxy-all {
  animation: cool-sleepy-boxy-go 4s ease-in-out infinite;
}
.cool-sleepy-boxy-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-boxy-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-boxy-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-boxy-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-boxy,
  .cool-sleepy-boxy *,
  .cool-sleepy-boxy::before,
  .cool-sleepy-boxy::after,
  .cool-sleepy-boxy *::before,
  .cool-sleepy-boxy *::after {
    animation: none !important;
  }
}
`

export interface SleepyBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face that is half asleep. Plain SVG, sharp at any size. */
export function SleepyBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face that is half asleep',
}: SleepyBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-sleepy-boxy-face">
          <g className="cool-sleepy-boxy-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-boxy-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
