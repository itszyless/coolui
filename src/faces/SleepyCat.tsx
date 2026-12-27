'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-cat-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-cat-face {
  fill: var(--ink);
}
.cool-sleepy-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-cat-all {
  animation: cool-sleepy-cat-go 4s ease-in-out infinite;
}
.cool-sleepy-cat-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-cat-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-cat-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-cat-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-cat,
  .cool-sleepy-cat *,
  .cool-sleepy-cat::before,
  .cool-sleepy-cat::after,
  .cool-sleepy-cat *::before,
  .cool-sleepy-cat *::after {
    animation: none !important;
  }
}
`

export interface SleepyCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat that is half asleep. Plain SVG, sharp at any size. */
export function SleepyCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat that is half asleep',
}: SleepyCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-sleepy-cat-face" transform="translate(0 4)">
          <g className="cool-sleepy-cat-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-cat-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
