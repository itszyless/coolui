'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-boxy-all {
  transform-origin: 50px 90px;
}
.cool-thinking-boxy-face {
  fill: var(--ink);
}
.cool-thinking-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-boxy-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-boxy-blink 4.2s infinite;
}
@keyframes cool-thinking-boxy-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-boxy-look {
  animation: cool-thinking-boxy-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-boxy-look {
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
  .cool-thinking-boxy,
  .cool-thinking-boxy *,
  .cool-thinking-boxy::before,
  .cool-thinking-boxy::after,
  .cool-thinking-boxy *::before,
  .cool-thinking-boxy *::after {
    animation: none !important;
  }
}
`

export interface ThinkingBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face that is working something out. Plain SVG, sharp at any size. */
export function ThinkingBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face that is working something out',
}: ThinkingBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-thinking-boxy-face">
          <g className="cool-thinking-boxy-eyes">
            <g className="cool-thinking-boxy-look">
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
