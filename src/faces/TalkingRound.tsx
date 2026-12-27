'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-round {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-round-all {
  transform-origin: 50px 90px;
}
.cool-talking-round-face {
  fill: var(--ink);
}
.cool-talking-round-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-round-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-round-blink 4.2s infinite;
}
@keyframes cool-talking-round-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-round-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-round-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-round-talk {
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
  .cool-talking-round,
  .cool-talking-round *,
  .cool-talking-round::before,
  .cool-talking-round::after,
  .cool-talking-round *::before,
  .cool-talking-round *::after {
    animation: none !important;
  }
}
`

export interface TalkingRoundProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A round face in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingRound({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A round face in the middle of a story',
}: TalkingRoundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-round"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-round" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-round-all">
        <circle cx="50" cy="50" r="42" />
        <g className="cool-talking-round-face">
          <g className="cool-talking-round-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-round-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
