'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-range-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-range-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-range-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-range-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-range-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-range-dropping-chart,
  .cool-range-dropping-chart *,
  .cool-range-dropping-chart::before,
  .cool-range-dropping-chart::after,
  .cool-range-dropping-chart *::before,
  .cool-range-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface RangeDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Floating ranges that drop in and bounce. Give it a new `key` to play it again. */
export function RangeDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: RangeDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-range-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-range-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-range-dropping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <rect
              x={i * step + step * 0.3}
              y={92 - v * 80}
              width={step * 0.4}
              height={18 + v * 42}
              rx={step * 0.2}
            />
          </g>
        )
      })}
    </svg>
  )
}
