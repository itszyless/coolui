'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-radial-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-radial-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-radial-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-radial-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-radial-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-radial-dropping-chart,
  .cool-radial-dropping-chart *,
  .cool-radial-dropping-chart::before,
  .cool-radial-dropping-chart::after,
  .cool-radial-dropping-chart *::before,
  .cool-radial-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface RadialDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Bars around a circle that drop in and bounce. Give it a new `key` to play it again. */
export function RadialDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: RadialDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const angle = (i: number) => (i / values.length) * 6.2832 - 1.5708

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-radial-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-radial-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-radial-dropping-chart-mark"
            style={{ animationDelay: `${i * stagger}s` }}
          >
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
