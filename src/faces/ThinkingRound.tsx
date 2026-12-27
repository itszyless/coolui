'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-round {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-round-all {
  transform-origin: 50px 90px;
}
.cool-thinking-round-face {
  fill: var(--ink);
}
.cool-thinking-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-round-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-round-blink 4.2s infinite;
}
@keyframes cool-thinking-round-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-round-look {
  animation: cool-thinking-round-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-round-look {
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
  .cool-thinking-round,
  .cool-thinking-round *,
  .cool-thinking-round::before,
  .cool-thinking-round::after,
  .cool-thinking-round *::before,
  .cool-thinking-round *::after {
    animation: none !important;
  }
}
`

export interface ThinkingRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face that is working something out. Plain SVG, sharp at any size. */
export function ThinkingRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face that is working something out',
}: ThinkingRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-round" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-thinking-round-face">
          <g className="cool-thinking-round-eyes">
            <g className="cool-thinking-round-look">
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
