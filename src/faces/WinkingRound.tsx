'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-round {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-round-all {
  transform-origin: 50px 90px;
}
.cool-winking-round-face {
  fill: var(--ink);
}
.cool-winking-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-round-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-round-blink 4.2s infinite;
}
@keyframes cool-winking-round-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-round-all {
  animation: cool-winking-round-go 3s ease-in-out infinite;
}
@keyframes cool-winking-round-go {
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
  .cool-winking-round,
  .cool-winking-round *,
  .cool-winking-round::before,
  .cool-winking-round::after,
  .cool-winking-round *::before,
  .cool-winking-round *::after {
    animation: none !important;
  }
}
`

export interface WinkingRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face that is in on the joke',
}: WinkingRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-round" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-winking-round-face">
          <g className="cool-winking-round-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-round-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
