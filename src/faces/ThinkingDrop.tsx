'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-thinking-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-thinking-drop-all {
  transform-origin: 50px 90px;
}
.cool-thinking-drop-face {
  fill: var(--ink);
}
.cool-thinking-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-thinking-drop-eyes {
  transform-origin: 50px 45px;
  animation: cool-thinking-drop-blink 4.2s infinite;
}
@keyframes cool-thinking-drop-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-thinking-drop-look {
  animation: cool-thinking-drop-look 4s ease-in-out infinite;
}
@keyframes cool-thinking-drop-look {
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
  .cool-thinking-drop,
  .cool-thinking-drop *,
  .cool-thinking-drop::before,
  .cool-thinking-drop::after,
  .cool-thinking-drop *::before,
  .cool-thinking-drop *::after {
    animation: none !important;
  }
}
`

export interface ThinkingDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water that is working something out. Plain SVG, sharp at any size. */
export function ThinkingDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water that is working something out',
}: ThinkingDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-thinking-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-thinking-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-thinking-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-thinking-drop-face" transform="translate(0 9)">
          <g className="cool-thinking-drop-eyes">
            <g className="cool-thinking-drop-look">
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
