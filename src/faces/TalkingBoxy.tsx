'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-boxy {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-boxy-all {
  transform-origin: 50px 90px;
}
.cool-talking-boxy-face {
  fill: var(--ink);
}
.cool-talking-boxy-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-boxy-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-boxy-blink 4.2s infinite;
}
@keyframes cool-talking-boxy-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-boxy-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-boxy-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-boxy-talk {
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
  .cool-talking-boxy,
  .cool-talking-boxy *,
  .cool-talking-boxy::before,
  .cool-talking-boxy::after,
  .cool-talking-boxy *::before,
  .cool-talking-boxy *::after {
    animation: none !important;
  }
}
`

export interface TalkingBoxyProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A square face in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingBoxy({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A square face in the middle of a story',
}: TalkingBoxyProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-boxy"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-boxy" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-boxy-all">
        <rect x="10" y="12" width="80" height="78" rx="18" />
        <g className="cool-talking-boxy-face">
          <g className="cool-talking-boxy-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-boxy-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
