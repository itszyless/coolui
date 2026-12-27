'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-winking-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-winking-ghost-all {
  transform-origin: 50px 90px;
}
.cool-winking-ghost-face {
  fill: var(--ink);
}
.cool-winking-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-winking-ghost-eyes {
  transform-origin: 50px 45px;
  animation: cool-winking-ghost-blink 4.2s infinite;
}
@keyframes cool-winking-ghost-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-winking-ghost-all {
  animation: cool-winking-ghost-go 3s ease-in-out infinite;
}
@keyframes cool-winking-ghost-go {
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
  .cool-winking-ghost,
  .cool-winking-ghost *,
  .cool-winking-ghost::before,
  .cool-winking-ghost::after,
  .cool-winking-ghost *::before,
  .cool-winking-ghost *::after {
    animation: none !important;
  }
}
`

export interface WinkingGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost that is in on the joke. Plain SVG, sharp at any size. */
export function WinkingGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost that is in on the joke',
}: WinkingGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-winking-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-winking-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-winking-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-winking-ghost-face">
          <g className="cool-winking-ghost-eyes">
            <circle cx="35" cy="45" r="5" />
            <path className="cool-winking-ghost-wink" d="M58 45q7-6 14 0" />
          </g>
          <path d="M38 60q14 11 25-2" />
        </g>
      </g>
    </svg>
  )
}
