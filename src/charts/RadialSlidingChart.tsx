'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-radial-sliding-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-radial-sliding-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-radial-sliding-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-radial-sliding-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-radial-sliding-chart-in {
  from {
    transform: translateX(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-radial-sliding-chart,
  .cool-radial-sliding-chart *,
  .cool-radial-sliding-chart::before,
  .cool-radial-sliding-chart::after,
  .cool-radial-sliding-chart *::before,
  .cool-radial-sliding-chart *::after {
    animation: none !important;
  }
}
`

export interface RadialSlidingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Bars around a circle that slide in from the side. Give it a new `key` to play it again. */
export function RadialSlidingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: RadialSlidingChartProps) {
  const most = Math.max(...values, 0.0001)
  const angle = (i: number) => (i / values.length) * 6.2832 - 1.5708

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-radial-sliding-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-radial-sliding-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-radial-sliding-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
