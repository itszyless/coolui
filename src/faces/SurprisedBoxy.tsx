'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-boxy-all {
  transform-origin: 50px 90px;
}
.cool-surprised-boxy-face {
  fill: var(--ink);
}
.cool-surprised-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-boxy-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-boxy-blink 4.2s infinite;
}
@keyframes cool-surprised-boxy-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-boxy-all {
  animation: cool-surprised-boxy-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-boxy-go {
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
  .cool-surprised-boxy,
  .cool-surprised-boxy *,
  .cool-surprised-boxy::before,
  .cool-surprised-boxy::after,
  .cool-surprised-boxy *::before,
  .cool-surprised-boxy *::after {
    animation: none !important;
  }
}
`

export interface SurprisedBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face that did not expect that',
}: SurprisedBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-surprised-boxy-face">
          <g className="cool-surprised-boxy-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
