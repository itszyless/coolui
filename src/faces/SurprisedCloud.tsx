'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-cloud-all {
  transform-origin: 50px 90px;
}
.cool-surprised-cloud-face {
  fill: var(--ink);
}
.cool-surprised-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-cloud-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-cloud-blink 4.2s infinite;
}
@keyframes cool-surprised-cloud-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-cloud-all {
  animation: cool-surprised-cloud-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-cloud-go {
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
  .cool-surprised-cloud,
  .cool-surprised-cloud *,
  .cool-surprised-cloud::before,
  .cool-surprised-cloud::after,
  .cool-surprised-cloud *::before,
  .cool-surprised-cloud *::after {
    animation: none !important;
  }
}
`

export interface SurprisedCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud that did not expect that',
}: SurprisedCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-surprised-cloud-face" transform="translate(0 6)">
          <g className="cool-surprised-cloud-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
