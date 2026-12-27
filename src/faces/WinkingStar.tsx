'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-star {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-star-all {
  transform-origin: 50px 90px;
}
.cool-winking-star-face {
  fill: var(--ink);
}
.cool-winking-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-star-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-star-blink 4.2s infinite;
}
@keyframes cool-winking-star-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-star-all {
  animation: cool-winking-star-go 3s ease-in-out infinite;
}
@keyframes cool-winking-star-go {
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
  .cool-winking-star,
  .cool-winking-star *,
  .cool-winking-star::before,
  .cool-winking-star::after,
  .cool-winking-star *::before,
  .cool-winking-star *::after {
    animation: none !important;
  }
}
`

export interface WinkingStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star that is in on the joke',
}: WinkingStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-star" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-winking-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-winking-star-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-star-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
