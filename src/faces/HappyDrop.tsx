'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-happy-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-happy-drop-all {
  transform-origin: 50px 90px;
}
.cool-happy-drop-face {
  fill: var(--ink);
}
.cool-happy-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-happy-drop-eyes {
  transform-origin: 50px 45px;
  animation: cool-happy-drop-blink 4.2s infinite;
}
@keyframes cool-happy-drop-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-happy-drop-all {
  animation: cool-happy-drop-go 2.6s ease-in-out infinite;
}
@keyframes cool-happy-drop-go {
  50% {
    translate: 0 -3px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-happy-drop,
  .cool-happy-drop *,
  .cool-happy-drop::before,
  .cool-happy-drop::after,
  .cool-happy-drop *::before,
  .cool-happy-drop *::after {
    animation: none !important;
  }
}
`

export interface HappyDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water that is pleased to see you. Plain SVG, sharp at any size. */
export function HappyDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water that is pleased to see you',
}: HappyDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-happy-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-happy-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-happy-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-happy-drop-face" transform="translate(0 9)">
          <g className="cool-happy-drop-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <path d="M36 60q14 13 28 0" />
        </g>
      </g>
    </svg>
  )
}
