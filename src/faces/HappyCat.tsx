'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-cat-all {
  transform-origin: 50px 90px;
}
.cool-happy-cat-face {
  fill: var(--ink);
}
.cool-happy-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-cat-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-cat-blink 4.2s infinite;
}
@keyframes cool-happy-cat-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-cat-all {
  animation: cool-happy-cat-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-cat-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-cat,
  .cool-happy-cat *,
  .cool-happy-cat::before,
  .cool-happy-cat::after,
  .cool-happy-cat *::before,
  .cool-happy-cat *::after {
    animation: none !important;
  }
}
`

export interface HappyCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat that is pleased to see you',
}: HappyCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-happy-cat-face" transform="translate(0 4)">
          <g className="cool-happy-cat-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
