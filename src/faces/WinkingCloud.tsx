'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-cloud-all {
  transform-origin: 50px 90px;
}
.cool-winking-cloud-face {
  fill: var(--ink);
}
.cool-winking-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-cloud-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-cloud-blink 4.2s infinite;
}
@keyframes cool-winking-cloud-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-cloud-all {
  animation: cool-winking-cloud-go 3s ease-in-out infinite;
}
@keyframes cool-winking-cloud-go {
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
  .cool-winking-cloud,
  .cool-winking-cloud *,
  .cool-winking-cloud::before,
  .cool-winking-cloud::after,
  .cool-winking-cloud *::before,
  .cool-winking-cloud *::after {
    animation: none !important;
  }
}
`

export interface WinkingCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud that is in on the joke',
}: WinkingCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-winking-cloud-face" transform="translate(0 6)">
          <g className="cool-winking-cloud-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-cloud-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
