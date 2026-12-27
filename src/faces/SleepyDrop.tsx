'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-drop-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-drop-face {
  fill: var(--ink);
}
.cool-sleepy-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-drop-all {
  animation: cool-sleepy-drop-go 4s ease-in-out infinite;
}
.cool-sleepy-drop-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-drop-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-drop-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-drop-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-drop,
  .cool-sleepy-drop *,
  .cool-sleepy-drop::before,
  .cool-sleepy-drop::after,
  .cool-sleepy-drop *::before,
  .cool-sleepy-drop *::after {
    animation: none !important;
  }
}
`

export interface SleepyDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water that is half asleep. Plain SVG, sharp at any size. */
export function SleepyDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water that is half asleep',
}: SleepyDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-sleepy-drop-face" transform="translate(0 9)">
          <g className="cool-sleepy-drop-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-drop-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
