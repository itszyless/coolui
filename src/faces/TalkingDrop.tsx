'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-drop {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-drop-all {
  transform-origin: 50px 90px;
}
.cool-talking-drop-face {
  fill: var(--ink);
}
.cool-talking-drop-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-drop-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-drop-blink 4.2s infinite;
}
@keyframes cool-talking-drop-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-drop-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-drop-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-drop-talk {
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
  .cool-talking-drop,
  .cool-talking-drop *,
  .cool-talking-drop::before,
  .cool-talking-drop::after,
  .cool-talking-drop *::before,
  .cool-talking-drop *::after {
    animation: none !important;
  }
}
`

export interface TalkingDropProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A drop of water in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingDrop({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A drop of water in the middle of a story',
}: TalkingDropProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-drop"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-drop" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-drop-all">
        <path d="M50 5c18 20 36 36 36 55a36 36 0 0 1-72 0C14 41 32 25 50 5Z" />
        <g className="cool-talking-drop-face" transform="translate(0 9)">
          <g className="cool-talking-drop-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-drop-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
