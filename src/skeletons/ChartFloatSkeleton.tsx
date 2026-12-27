'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chart-float-skeleton {
  position: relative;
  width: 240px;
  height: 140px;
}
.cool-chart-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chart-float-skeleton i {
  animation: cool-chart-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-chart-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chart-float-skeleton,
  .cool-chart-float-skeleton *,
  .cool-chart-float-skeleton::before,
  .cool-chart-float-skeleton::after,
  .cool-chart-float-skeleton *::before,
  .cool-chart-float-skeleton *::after {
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

export interface ChartFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a chart that is still loading. */
export function ChartFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChartFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chart-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chart-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
