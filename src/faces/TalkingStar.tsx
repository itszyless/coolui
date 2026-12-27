'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-star {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-star-all {
  transform-origin: 50px 90px;
}
.cool-talking-star-face {
  fill: var(--ink);
}
.cool-talking-star-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-star-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-star-blink 4.2s infinite;
}
@keyframes cool-talking-star-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-star-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-star-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-star-talk {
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
  .cool-talking-star,
  .cool-talking-star *,
  .cool-talking-star::before,
  .cool-talking-star::after,
  .cool-talking-star *::before,
  .cool-talking-star *::after {
    animation: none !important;
  }
}
`

export interface TalkingStarProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A soft star in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingStar({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A soft star in the middle of a story',
}: TalkingStarProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-star"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-star" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-star-all">
        <path
          d="M50 9l12 24 27 4-19 19 4 27-24-12-24 12 4-27-19-19 27-4Z"
          stroke="var(--color)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g className="cool-talking-star-face" transform="translate(10 14) scale(0.8)">
          <g className="cool-talking-star-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-star-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
