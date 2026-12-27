'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-robot {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-robot-all {
  transform-origin: 50px 90px;
}
.cool-talking-robot-face {
  fill: var(--ink);
}
.cool-talking-robot-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-robot-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-robot-blink 4.2s infinite;
}
@keyframes cool-talking-robot-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-robot-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-robot-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-robot-talk {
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
  .cool-talking-robot,
  .cool-talking-robot *,
  .cool-talking-robot::before,
  .cool-talking-robot::after,
  .cool-talking-robot *::before,
  .cool-talking-robot *::after {
    animation: none !important;
  }
}
`

export interface TalkingRobotProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A robot in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingRobot({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A robot in the middle of a story',
}: TalkingRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-robot"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-robot" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-robot-all">
        <g>
          <path d="M50 4v14M42 4h16" stroke="var(--color)" strokeWidth="5" strokeLinecap="round" />
          <rect x="12" y="18" width="76" height="66" rx="13" />
          <rect x="3" y="42" width="8" height="20" rx="4" />
          <rect x="89" y="42" width="8" height="20" rx="4" />
        </g>
        <g className="cool-talking-robot-face" transform="translate(0 2)">
          <g className="cool-talking-robot-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-robot-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
