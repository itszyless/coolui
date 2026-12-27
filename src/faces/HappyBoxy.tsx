'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-boxy-all {
  transform-origin: 50px 90px;
}
.cool-happy-boxy-face {
  fill: var(--ink);
}
.cool-happy-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-boxy-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-boxy-blink 4.2s infinite;
}
@keyframes cool-happy-boxy-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-boxy-all {
  animation: cool-happy-boxy-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-boxy-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-boxy,
  .cool-happy-boxy *,
  .cool-happy-boxy::before,
  .cool-happy-boxy::after,
  .cool-happy-boxy *::before,
  .cool-happy-boxy *::after {
    animation: none !important;
  }
}
`

export interface HappyBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face that is pleased to see you',
}: HappyBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-happy-boxy-face">
          <g className="cool-happy-boxy-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
