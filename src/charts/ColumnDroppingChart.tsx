'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-column-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-column-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-column-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-column-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-column-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-column-dropping-chart,
  .cool-column-dropping-chart *,
  .cool-column-dropping-chart::before,
  .cool-column-dropping-chart::after,
  .cool-column-dropping-chart *::before,
  .cool-column-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface ColumnDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Columns that drop in and bounce. Give it a new `key` to play it again. */
export function ColumnDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: ColumnDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-column-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-column-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-column-dropping-chart-mark"
            style={{ animationDelay: `${i * stagger}s` }}
          >
            <rect x={i * step + step * 0.18} y={108 - v * 96} width={step * 0.64} height={v * 96} rx={4} />
          </g>
        )
      })}
    </svg>
  )
}
