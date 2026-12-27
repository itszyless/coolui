'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-cat-all {
  transform-origin: 50px 90px;
}
.cool-winking-cat-face {
  fill: var(--ink);
}
.cool-winking-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-cat-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-cat-blink 4.2s infinite;
}
@keyframes cool-winking-cat-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-cat-all {
  animation: cool-winking-cat-go 3s ease-in-out infinite;
}
@keyframes cool-winking-cat-go {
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
  .cool-winking-cat,
  .cool-winking-cat *,
  .cool-winking-cat::before,
  .cool-winking-cat::after,
  .cool-winking-cat *::before,
  .cool-winking-cat *::after {
    animation: none !important;
  }
}
`

export interface WinkingCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat that is in on the joke',
}: WinkingCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-winking-cat-face" transform="translate(0 4)">
          <g className="cool-winking-cat-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-cat-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
