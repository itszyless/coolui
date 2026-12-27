'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-drop-all {
  transform-origin: 50px 90px;
}
.cool-surprised-drop-face {
  fill: var(--ink);
}
.cool-surprised-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-drop-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-drop-blink 4.2s infinite;
}
@keyframes cool-surprised-drop-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-drop-all {
  animation: cool-surprised-drop-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-drop-go {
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
  .cool-surprised-drop,
  .cool-surprised-drop *,
  .cool-surprised-drop::before,
  .cool-surprised-drop::after,
  .cool-surprised-drop *::before,
  .cool-surprised-drop *::after {
    animation: none !important;
  }
}
`

export interface SurprisedDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water that did not expect that',
}: SurprisedDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-surprised-drop-face" transform="translate(0 9)">
          <g className="cool-surprised-drop-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
