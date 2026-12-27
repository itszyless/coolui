'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-cat-all {
  transform-origin: 50px 90px;
}
.cool-surprised-cat-face {
  fill: var(--ink);
}
.cool-surprised-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-cat-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-cat-blink 4.2s infinite;
}
@keyframes cool-surprised-cat-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-cat-all {
  animation: cool-surprised-cat-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-cat-go {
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
  .cool-surprised-cat,
  .cool-surprised-cat *,
  .cool-surprised-cat::before,
  .cool-surprised-cat::after,
  .cool-surprised-cat *::before,
  .cool-surprised-cat *::after {
    animation: none !important;
  }
}
`

export interface SurprisedCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat that did not expect that',
}: SurprisedCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-surprised-cat-face" transform="translate(0 4)">
          <g className="cool-surprised-cat-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
