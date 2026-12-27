'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-round {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-round-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-round-face {
  fill: var(--ink);
}
.cool-sleepy-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-round-all {
  animation: cool-sleepy-round-go 4s ease-in-out infinite;
}
.cool-sleepy-round-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-round-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-round-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-round-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-round,
  .cool-sleepy-round *,
  .cool-sleepy-round::before,
  .cool-sleepy-round::after,
  .cool-sleepy-round *::before,
  .cool-sleepy-round *::after {
    animation: none !important;
  }
}
`

export interface SleepyRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face that is half asleep. Plain SVG, sharp at any size. */
export function SleepyRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face that is half asleep',
}: SleepyRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-round" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-sleepy-round-face">
          <g className="cool-sleepy-round-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-round-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
