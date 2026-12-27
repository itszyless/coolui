'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-cloud {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-cloud-all {
  transform-origin: 50px 90px;
}
.cool-talking-cloud-face {
  fill: var(--ink);
}
.cool-talking-cloud-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-cloud-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-cloud-blink 4.2s infinite;
}
@keyframes cool-talking-cloud-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-cloud-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-cloud-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-cloud-talk {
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
  .cool-talking-cloud,
  .cool-talking-cloud *,
  .cool-talking-cloud::before,
  .cool-talking-cloud::after,
  .cool-talking-cloud *::before,
  .cool-talking-cloud *::after {
    animation: none !important;
  }
}
`

export interface TalkingCloudProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cloud in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingCloud({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cloud in the middle of a story',
}: TalkingCloudProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-cloud"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-cloud" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-cloud-all">
        <path d="M27 86a21 21 0 0 1-9-40 24 24 0 0 1 34-26 24 24 0 0 1 34 27 21 21 0 0 1-10 39Z" />
        <g className="cool-talking-cloud-face" transform="translate(0 6)">
          <g className="cool-talking-cloud-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-cloud-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
