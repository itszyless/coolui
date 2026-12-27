'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-column-popping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-column-popping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-column-popping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-column-popping-chart-in var(--duration) cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
@keyframes cool-column-popping-chart-in {
  from {
    transform: scale(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-column-popping-chart,
  .cool-column-popping-chart *,
  .cool-column-popping-chart::before,
  .cool-column-popping-chart::after,
  .cool-column-popping-chart *::before,
  .cool-column-popping-chart *::after {
    animation: none !important;
  }
}
`

export interface ColumnPoppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Columns that pop up from nothing. Give it a new `key` to play it again. */
export function ColumnPoppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: ColumnPoppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-column-popping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-column-popping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-column-popping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <rect x={i * step + step * 0.18} y={108 - v * 96} width={step * 0.64} height={v * 96} rx={4} />
          </g>
        )
      })}
    </svg>
  )
}
