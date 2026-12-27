'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chart-draft-skeleton {
  position: relative;
  width: 240px;
  height: 140px;
}
.cool-chart-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chart-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-chart-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-chart-draft-skeleton-go {
  0% {
    scale: 0 1;
  }
  30%,
  75% {
    scale: 1 1;
    opacity: 1;
  }
  95%,
  100% {
    scale: 1 1;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chart-draft-skeleton,
  .cool-chart-draft-skeleton *,
  .cool-chart-draft-skeleton::before,
  .cool-chart-draft-skeleton::after,
  .cool-chart-draft-skeleton *::before,
  .cool-chart-draft-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 90, 27, 50, 6],
  [35, 56, 27, 84, 6],
  [70, 78, 27, 62, 6],
  [105, 30, 27, 110, 6],
  [140, 48, 27, 92, 6],
  [175, 12, 27, 128, 6],
  [210, 66, 27, 74, 6],
]

export interface ChartDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a chart that is still loading. */
export function ChartDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChartDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chart-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chart-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
