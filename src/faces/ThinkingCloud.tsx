'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-cloud-all {
  transform-origin: 50px 90px;
}
.cool-thinking-cloud-face {
  fill: var(--ink);
}
.cool-thinking-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-cloud-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-cloud-blink 4.2s infinite;
}
@keyframes cool-thinking-cloud-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-cloud-look {
  animation: cool-thinking-cloud-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-cloud-look {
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
  .cool-thinking-cloud,
  .cool-thinking-cloud *,
  .cool-thinking-cloud::before,
  .cool-thinking-cloud::after,
  .cool-thinking-cloud *::before,
  .cool-thinking-cloud *::after {
    animation: none !important;
  }
}
`

export interface ThinkingCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud that is working something out. Plain SVG, sharp at any size. */
export function ThinkingCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud that is working something out',
}: ThinkingCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-thinking-cloud-face" transform="translate(0 6)">
          <g className="cool-thinking-cloud-eyes">
            <g className="cool-thinking-cloud-look">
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
