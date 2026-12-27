'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-boxy-all {
  transform-origin: 50px 90px;
}
.cool-winking-boxy-face {
  fill: var(--ink);
}
.cool-winking-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-boxy-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-boxy-blink 4.2s infinite;
}
@keyframes cool-winking-boxy-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-boxy-all {
  animation: cool-winking-boxy-go 3s ease-in-out infinite;
}
@keyframes cool-winking-boxy-go {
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
  .cool-winking-boxy,
  .cool-winking-boxy *,
  .cool-winking-boxy::before,
  .cool-winking-boxy::after,
  .cool-winking-boxy *::before,
  .cool-winking-boxy *::after {
    animation: none !important;
  }
}
`

export interface WinkingBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face that is in on the joke',
}: WinkingBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-winking-boxy-face">
          <g className="cool-winking-boxy-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-boxy-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
