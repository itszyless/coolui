'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-cloud-all {
  transform-origin: 50px 90px;
}
.cool-happy-cloud-face {
  fill: var(--ink);
}
.cool-happy-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-cloud-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-cloud-blink 4.2s infinite;
}
@keyframes cool-happy-cloud-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-cloud-all {
  animation: cool-happy-cloud-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-cloud-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-cloud,
  .cool-happy-cloud *,
  .cool-happy-cloud::before,
  .cool-happy-cloud::after,
  .cool-happy-cloud *::before,
  .cool-happy-cloud *::after {
    animation: none !important;
  }
}
`

export interface HappyCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud that is pleased to see you',
}: HappyCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-happy-cloud-face" transform="translate(0 6)">
          <g className="cool-happy-cloud-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
