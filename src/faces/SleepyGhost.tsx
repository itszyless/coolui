'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-sleepy-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-sleepy-ghost-all {
  transform-origin: 50px 90px;
}
.cool-sleepy-ghost-face {
  fill: var(--ink);
}
.cool-sleepy-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sleepy-ghost-all {
  animation: cool-sleepy-ghost-go 4s ease-in-out infinite;
}
.cool-sleepy-ghost-yawn {
  transform-origin: 50px 64px;
  animation: cool-sleepy-ghost-yawn 4s ease-in-out infinite;
}
@keyframes cool-sleepy-ghost-go {
  50% {
    rotate: 6deg;
    translate: 0 3px;
  }
}
@keyframes cool-sleepy-ghost-yawn {
  40%,
  60% {
    transform: scale(1.5, 2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sleepy-ghost,
  .cool-sleepy-ghost *,
  .cool-sleepy-ghost::before,
  .cool-sleepy-ghost::after,
  .cool-sleepy-ghost *::before,
  .cool-sleepy-ghost *::after {
    animation: none !important;
  }
}
`

export interface SleepyGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost that is half asleep. Plain SVG, sharp at any size. */
export function SleepyGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost that is half asleep',
}: SleepyGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-sleepy-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-sleepy-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-sleepy-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-sleepy-ghost-face">
          <g className="cool-sleepy-ghost-eyes">
            <path d="M28 46q7 5 14 0M58 46q7 5 14 0" />
          </g>
          <ellipse className="cool-sleepy-ghost-yawn" cx="50" cy="64" rx="5" ry="4" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
