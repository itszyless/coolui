'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chart-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 140px;
}
.cool-chart-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chart-cascade-skeleton i {
  animation: cool-chart-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-chart-cascade-skeleton-go {
  0%,
  60%,
  100% {
    background: var(--color);
  }
  25% {
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chart-cascade-skeleton,
  .cool-chart-cascade-skeleton *,
  .cool-chart-cascade-skeleton::before,
  .cool-chart-cascade-skeleton::after,
  .cool-chart-cascade-skeleton *::before,
  .cool-chart-cascade-skeleton *::after {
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

export interface ChartCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a chart that is still loading. */
export function ChartCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChartCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chart-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chart-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
