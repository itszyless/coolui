'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-cloud-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-cloud-face {
  fill: var(--ink);
}
.cool-sleepy-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-cloud-all {
  animation: cool-sleepy-cloud-go 4s ease-in-out infinite;
}
.cool-sleepy-cloud-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-cloud-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-cloud-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-cloud-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-cloud,
  .cool-sleepy-cloud *,
  .cool-sleepy-cloud::before,
  .cool-sleepy-cloud::after,
  .cool-sleepy-cloud *::before,
  .cool-sleepy-cloud *::after {
    animation: none !important;
  }
}
`

export interface SleepyCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud that is half asleep. Plain SVG, sharp at any size. */
export function SleepyCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud that is half asleep',
}: SleepyCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-sleepy-cloud-face" transform="translate(0 6)">
          <g className="cool-sleepy-cloud-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-cloud-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
