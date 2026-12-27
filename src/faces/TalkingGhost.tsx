'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-ghost {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-ghost-all {
  transform-origin: 50px 90px;
}
.cool-talking-ghost-face {
  fill: var(--ink);
}
.cool-talking-ghost-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-ghost-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-ghost-blink 4.2s infinite;
}
@keyframes cool-talking-ghost-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-ghost-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-ghost-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-ghost-talk {
  0%,
  100% {
    transform: scale(1, 0.25);
  }
  25% {
    transform: scale(0.7, 1);
  }
  50% {
    transform: scale(1.1, 0.4);
  }
  75% {
    transform: scale(0.9, 1.15);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-talking-ghost,
  .cool-talking-ghost *,
  .cool-talking-ghost::before,
  .cool-talking-ghost::after,
  .cool-talking-ghost *::before,
  .cool-talking-ghost *::after {
    animation: none !important;
  }
}
`

export interface TalkingGhostProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A small ghost in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingGhost({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A small ghost in the middle of a story',
}: TalkingGhostProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-ghost"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-ghost" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-ghost-all">
        <path d="M12 46a38 38 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9Z" />
        <g className="cool-talking-ghost-face">
          <g className="cool-talking-ghost-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-ghost-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
