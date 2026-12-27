'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-area-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-area-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-area-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-area-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-area-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-area-dropping-chart,
  .cool-area-dropping-chart *,
  .cool-area-dropping-chart::before,
  .cool-area-dropping-chart::after,
  .cool-area-dropping-chart *::before,
  .cool-area-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface AreaDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Slices of an area that drop in and bounce. Give it a new `key` to play it again. */
export function AreaDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: AreaDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-area-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-area-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-area-dropping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
