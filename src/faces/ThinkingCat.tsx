'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-cat-all {
  transform-origin: 50px 90px;
}
.cool-thinking-cat-face {
  fill: var(--ink);
}
.cool-thinking-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-cat-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-cat-blink 4.2s infinite;
}
@keyframes cool-thinking-cat-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-cat-look {
  animation: cool-thinking-cat-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-cat-look {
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
  .cool-thinking-cat,
  .cool-thinking-cat *,
  .cool-thinking-cat::before,
  .cool-thinking-cat::after,
  .cool-thinking-cat *::before,
  .cool-thinking-cat *::after {
    animation: none !important;
  }
}
`

export interface ThinkingCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat that is working something out. Plain SVG, sharp at any size. */
export function ThinkingCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat that is working something out',
}: ThinkingCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-thinking-cat-face" transform="translate(0 4)">
          <g className="cool-thinking-cat-eyes">
            <g className="cool-thinking-cat-look">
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
