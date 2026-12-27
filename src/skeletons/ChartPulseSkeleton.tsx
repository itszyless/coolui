'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chart-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 140px;
}
.cool-chart-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chart-pulse-skeleton i {
  animation: cool-chart-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-chart-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chart-pulse-skeleton,
  .cool-chart-pulse-skeleton *,
  .cool-chart-pulse-skeleton::before,
  .cool-chart-pulse-skeleton::after,
  .cool-chart-pulse-skeleton *::before,
  .cool-chart-pulse-skeleton *::after {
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

export interface ChartPulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a chart that is still loading. */
export function ChartPulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChartPulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chart-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chart-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
