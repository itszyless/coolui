'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-range-sliding-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-range-sliding-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-range-sliding-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-range-sliding-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-range-sliding-chart-in {
  from {
    transform: translateX(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-range-sliding-chart,
  .cool-range-sliding-chart *,
  .cool-range-sliding-chart::before,
  .cool-range-sliding-chart::after,
  .cool-range-sliding-chart *::before,
  .cool-range-sliding-chart *::after {
    animation: none !important;
  }
}
`

export interface RangeSlidingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Floating ranges that slide in from the side. Give it a new `key` to play it again. */
export function RangeSlidingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: RangeSlidingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-range-sliding-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-range-sliding-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-range-sliding-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
