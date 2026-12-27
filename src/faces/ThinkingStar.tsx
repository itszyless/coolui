'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-star {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-star-all {
  transform-origin: 50px 90px;
}
.cool-thinking-star-face {
  fill: var(--ink);
}
.cool-thinking-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-star-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-star-blink 4.2s infinite;
}
@keyframes cool-thinking-star-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-star-look {
  animation: cool-thinking-star-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-star-look {
  0%,
  20% {
    translate: 5px -6px;
  }
  45%,
  70% {
    translate: -5px -6px;
  }
  95%,
  100% {
    translate: 5px -6px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-thinking-star,
  .cool-thinking-star *,
  .cool-thinking-star::before,
  .cool-thinking-star::after,
  .cool-thinking-star *::before,
  .cool-thinking-star *::after {
    animation: none !important;
  }
}
`

export interface ThinkingStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star that is working something out. Plain SVG, sharp at any size. */
export function ThinkingStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star that is working something out',
}: ThinkingStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-star" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-thinking-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-thinking-star-eyes">
            <g className="cool-thinking-star-look">
              <circle cx="35" cy="45" r="5" />
              <circle cx="65" cy="45" r="5" />
            </g>
          </g>
          <path d="M42 64h14" />
        </g>
      </g>
    </svg>
  )
}
