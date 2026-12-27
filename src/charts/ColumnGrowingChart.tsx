'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-column-growing-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-column-growing-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-column-growing-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: cool-column-growing-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-column-growing-chart-in {
  from {
    transform: scaleY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-column-growing-chart,
  .cool-column-growing-chart *,
  .cool-column-growing-chart::before,
  .cool-column-growing-chart::after,
  .cool-column-growing-chart *::before,
  .cool-column-growing-chart *::after {
    animation: none !important;
  }
}
`

export interface ColumnGrowingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Columns that grow from the base. Give it a new `key` to play it again. */
export function ColumnGrowingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: ColumnGrowingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-column-growing-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-column-growing-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-column-growing-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <rect x={i * step + step * 0.18} y={108 - v * 96} width={step * 0.64} height={v * 96} rx={4} />
          </g>
        )
      })}
    </svg>
  )
}
