'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-drop-all {
  transform-origin: 50px 90px;
}
.cool-winking-drop-face {
  fill: var(--ink);
}
.cool-winking-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-drop-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-drop-blink 4.2s infinite;
}
@keyframes cool-winking-drop-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-drop-all {
  animation: cool-winking-drop-go 3s ease-in-out infinite;
}
@keyframes cool-winking-drop-go {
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
  .cool-winking-drop,
  .cool-winking-drop *,
  .cool-winking-drop::before,
  .cool-winking-drop::after,
  .cool-winking-drop *::before,
  .cool-winking-drop *::after {
    animation: none !important;
  }
}
`

export interface WinkingDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water that is in on the joke',
}: WinkingDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-winking-drop-face" transform="translate(0 9)">
          <g className="cool-winking-drop-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-drop-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
