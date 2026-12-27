'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-round {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-round-all {
  transform-origin: 50px 90px;
}
.cool-happy-round-face {
  fill: var(--ink);
}
.cool-happy-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-round-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-round-blink 4.2s infinite;
}
@keyframes cool-happy-round-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-round-all {
  animation: cool-happy-round-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-round-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-round,
  .cool-happy-round *,
  .cool-happy-round::before,
  .cool-happy-round::after,
  .cool-happy-round *::before,
  .cool-happy-round *::after {
    animation: none !important;
  }
}
`

export interface HappyRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face that is pleased to see you',
}: HappyRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-round" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-happy-round-face">
          <g className="cool-happy-round-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
