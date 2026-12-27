'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-surprised-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-surprised-ghost-all {
  transform-origin: 50px 90px;
}
.cool-surprised-ghost-face {
  fill: var(--ink);
}
.cool-surprised-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-surprised-ghost-eyes {
  transform-origin: 50px 45px;
  animation: cool-surprised-ghost-blink 4.2s infinite;
}
@keyframes cool-surprised-ghost-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-surprised-ghost-all {
  animation: cool-surprised-ghost-go 2.2s cubic-bezier(0.3, 1.6, 0.5, 1) infinite;
}
@keyframes cool-surprised-ghost-go {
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
  .cool-surprised-ghost,
  .cool-surprised-ghost *,
  .cool-surprised-ghost::before,
  .cool-surprised-ghost::after,
  .cool-surprised-ghost *::before,
  .cool-surprised-ghost *::after {
    animation: none !important;
  }
}
`

export interface SurprisedGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost that did not expect that. Plain SVG, sharp at any size. */
export function SurprisedGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost that did not expect that',
}: SurprisedGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-surprised-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-surprised-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-surprised-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-surprised-ghost-face">
          <g className="cool-surprised-ghost-eyes">
            <circle cx="35" cy="43" r="7" />
            <circle cx="65" cy="43" r="7" />
          </g>
          <ellipse cx="50" cy="66" rx="6" ry="8" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
