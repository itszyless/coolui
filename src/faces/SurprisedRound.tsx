'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-round {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-round-all {
  transform-origin: 50px 90px;
}
.cool-surprised-round-face {
  fill: var(--ink);
}
.cool-surprised-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-round-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-round-blink 4.2s infinite;
}
@keyframes cool-surprised-round-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-round-all {
  animation: cool-surprised-round-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-round-go {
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
  .cool-surprised-round,
  .cool-surprised-round *,
  .cool-surprised-round::before,
  .cool-surprised-round::after,
  .cool-surprised-round *::before,
  .cool-surprised-round *::after {
    animation: none !important;
  }
}
`

export interface SurprisedRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face that did not expect that',
}: SurprisedRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-round" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-surprised-round-face">
          <g className="cool-surprised-round-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
