'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-radial-popping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-radial-popping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-radial-popping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-radial-popping-chart-in var(--duration) cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
@keyframes cool-radial-popping-chart-in {
  from {
    transform: scale(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-radial-popping-chart,
  .cool-radial-popping-chart *,
  .cool-radial-popping-chart::before,
  .cool-radial-popping-chart::after,
  .cool-radial-popping-chart *::before,
  .cool-radial-popping-chart *::after {
    animation: none !important;
  }
}
`

export interface RadialPoppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Bars around a circle that pop up from nothing. Give it a new `key` to play it again. */
export function RadialPoppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: RadialPoppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const angle = (i: number) => (i / values.length) * 6.2832 - 1.5708

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-radial-popping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-radial-popping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-radial-popping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <line
              x1={110 + Math.cos(angle(i)) * 20}
              y1={55 + Math.sin(angle(i)) * 20}
              x2={110 + Math.cos(angle(i)) * (24 + v * 30)}
              y2={55 + Math.sin(angle(i)) * (24 + v * 30)}
              strokeWidth={6}
            />
          </g>
        )
      })}
    </svg>
  )
}
