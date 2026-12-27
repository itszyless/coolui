'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-star {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-star-all {
  transform-origin: 50px 90px;
}
.cool-surprised-star-face {
  fill: var(--ink);
}
.cool-surprised-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-star-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-star-blink 4.2s infinite;
}
@keyframes cool-surprised-star-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-star-all {
  animation: cool-surprised-star-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-star-go {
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
  .cool-surprised-star,
  .cool-surprised-star *,
  .cool-surprised-star::before,
  .cool-surprised-star::after,
  .cool-surprised-star *::before,
  .cool-surprised-star *::after {
    animation: none !important;
  }
}
`

export interface SurprisedStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star that did not expect that',
}: SurprisedStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-star" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-surprised-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-surprised-star-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
