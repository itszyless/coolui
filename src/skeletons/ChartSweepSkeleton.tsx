'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chart-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 140px;
}
.cool-chart-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chart-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-chart-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-chart-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chart-sweep-skeleton,
  .cool-chart-sweep-skeleton *,
  .cool-chart-sweep-skeleton::before,
  .cool-chart-sweep-skeleton::after,
  .cool-chart-sweep-skeleton *::before,
  .cool-chart-sweep-skeleton *::after {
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

export interface ChartSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a chart that is still loading. */
export function ChartSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChartSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chart-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chart-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
