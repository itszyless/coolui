'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-star {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-star-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-star-face {
  fill: var(--ink);
}
.cool-sleepy-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-star-all {
  animation: cool-sleepy-star-go 4s ease-in-out infinite;
}
.cool-sleepy-star-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-star-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-star-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-star-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-star,
  .cool-sleepy-star *,
  .cool-sleepy-star::before,
  .cool-sleepy-star::after,
  .cool-sleepy-star *::before,
  .cool-sleepy-star *::after {
    animation: none !important;
  }
}
`

export interface SleepyStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star that is half asleep. Plain SVG, sharp at any size. */
export function SleepyStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star that is half asleep',
}: SleepyStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-star" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-sleepy-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-sleepy-star-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-star-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
