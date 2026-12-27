'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-ghost-all {
  transform-origin: 50px 90px;
}
.cool-thinking-ghost-face {
  fill: var(--ink);
}
.cool-thinking-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-ghost-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-ghost-blink 4.2s infinite;
}
@keyframes cool-thinking-ghost-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-ghost-look {
  animation: cool-thinking-ghost-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-ghost-look {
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
  .cool-thinking-ghost,
  .cool-thinking-ghost *,
  .cool-thinking-ghost::before,
  .cool-thinking-ghost::after,
  .cool-thinking-ghost *::before,
  .cool-thinking-ghost *::after {
    animation: none !important;
  }
}
`

export interface ThinkingGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost that is working something out. Plain SVG, sharp at any size. */
export function ThinkingGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost that is working something out',
}: ThinkingGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-thinking-ghost-face">
          <g className="cool-thinking-ghost-eyes">
            <g className="cool-thinking-ghost-look">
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
