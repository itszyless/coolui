'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-talking-cat {
  overflow: visible;
  fill: var(--color);
}
.cool-talking-cat-all {
  transform-origin: 50px 90px;
}
.cool-talking-cat-face {
  fill: var(--ink);
}
.cool-talking-cat-face path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-talking-cat-eyes {
  transform-origin: 50px 45px;
  animation: cool-talking-cat-blink 4.2s infinite;
}
@keyframes cool-talking-cat-blink {
  0%,
  94%,
  100% {
    scale: 1 1;
  }
  97% {
    scale: 1 0.08;
  }
}
.cool-talking-cat-mouth {
  transform-origin: 50px 63px;
  animation: cool-talking-cat-talk 0.9s ease-in-out infinite;
}
@keyframes cool-talking-cat-talk {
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
  .cool-talking-cat,
  .cool-talking-cat *,
  .cool-talking-cat::before,
  .cool-talking-cat::after,
  .cool-talking-cat *::before,
  .cool-talking-cat *::after {
    animation: none !important;
  }
}
`

export interface TalkingCatProps {
  size?: number
  color?: string
  /** Eyes and mouth. */
  ink?: string
  label?: string
}

/** A cat in the middle of a story. Plain SVG, sharp at any size. */
export function TalkingCat({
  size = 110,
  color = '#f4f4f5',
  ink = '#18181b',
  label = 'A cat in the middle of a story',
}: TalkingCatProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className="cool-talking-cat"
      style={{ '--color': color, '--ink': ink } as CSSProperties}
    >
      <style href="cool-talking-cat" precedence="medium">
        {css}
      </style>
      <g className="cool-talking-cat-all">
        <path d="M14 10l20 13a50 50 0 0 1 32 0l20-13 3 45a39 37 0 0 1-78 0Z" />
        <g className="cool-talking-cat-face" transform="translate(0 4)">
          <g className="cool-talking-cat-eyes">
            <circle cx="35" cy="45" r="5" />
            <circle cx="65" cy="45" r="5" />
          </g>
          <ellipse className="cool-talking-cat-mouth" cx="50" cy="63" rx="10" ry="7" fill="var(--ink)" />
        </g>
      </g>
    </svg>
  )
}
