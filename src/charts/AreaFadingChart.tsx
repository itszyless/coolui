'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-area-fading-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-area-fading-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-area-fading-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-area-fading-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-area-fading-chart-in {
  from {
    filter: blur(8px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-area-fading-chart,
  .cool-area-fading-chart *,
  .cool-area-fading-chart::before,
  .cool-area-fading-chart::after,
  .cool-area-fading-chart *::before,
  .cool-area-fading-chart *::after {
    animation: none !important;
  }
}
`

export interface AreaFadingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Slices of an area that fade out of a blur. Give it a new `key` to play it again. */
export function AreaFadingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: AreaFadingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-area-fading-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-area-fading-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-area-fading-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
