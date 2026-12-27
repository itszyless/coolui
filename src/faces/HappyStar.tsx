'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-star {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-star-all {
  transform-origin: 50px 90px;
}
.cool-happy-star-face {
  fill: var(--ink);
}
.cool-happy-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-star-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-star-blink 4.2s infinite;
}
@keyframes cool-happy-star-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-star-all {
  animation: cool-happy-star-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-star-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-star,
  .cool-happy-star *,
  .cool-happy-star::before,
  .cool-happy-star::after,
  .cool-happy-star *::before,
  .cool-happy-star *::after {
    animation: none !important;
  }
}
`

export interface HappyStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star that is pleased to see you',
}: HappyStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-star" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-happy-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-happy-star-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
