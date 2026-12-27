'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-ghost-all {
  transform-origin: 50px 90px;
}
.cool-happy-ghost-face {
  fill: var(--ink);
}
.cool-happy-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-ghost-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-ghost-blink 4.2s infinite;
}
@keyframes cool-happy-ghost-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-ghost-all {
  animation: cool-happy-ghost-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-ghost-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-ghost,
  .cool-happy-ghost *,
  .cool-happy-ghost::before,
  .cool-happy-ghost::after,
  .cool-happy-ghost *::before,
  .cool-happy-ghost *::after {
    animation: none !important;
  }
}
`

export interface HappyGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost that is pleased to see you',
}: HappyGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-happy-ghost-face">
          <g className="cool-happy-ghost-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
