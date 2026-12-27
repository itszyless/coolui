'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-area-sliding-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-area-sliding-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-area-sliding-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-area-sliding-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-area-sliding-chart-in {
  from {
    transform: translateX(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-area-sliding-chart,
  .cool-area-sliding-chart *,
  .cool-area-sliding-chart::before,
  .cool-area-sliding-chart::after,
  .cool-area-sliding-chart *::before,
  .cool-area-sliding-chart *::after {
    animation: none !important;
  }
}
`

export interface AreaSlidingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Slices of an area that slide in from the side. Give it a new `key` to play it again. */
export function AreaSlidingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: AreaSlidingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-area-sliding-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-area-sliding-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-area-sliding-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <path
              d={`M${i * step} 108V${108 - v * 94}L${(i + 1) * step + 0.4} ${108 - (values[i + 1] / most || v) * 94}V108Z`}
              opacity={0.35 + v * 0.65}
            />
          </g>
        )
      })}
    </svg>
  )
}
