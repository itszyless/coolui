'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dot-growing-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-dot-growing-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-dot-growing-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: cool-dot-growing-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-dot-growing-chart-in {
  from {
    transform: scaleY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dot-growing-chart,
  .cool-dot-growing-chart *,
  .cool-dot-growing-chart::before,
  .cool-dot-growing-chart::after,
  .cool-dot-growing-chart *::before,
  .cool-dot-growing-chart *::after {
    animation: none !important;
  }
}
`

export interface DotGrowingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Stacked dots that grow from the base. Give it a new `key` to play it again. */
export function DotGrowingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: DotGrowingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-dot-growing-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-dot-growing-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-dot-growing-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <g>
              {Array.from({ length: Math.max(1, Math.round(v * 9)) }, (_, j) => (
                <circle key={j} cx={(i + 0.5) * step} cy={103 - j * 11} r={4} />
              ))}
            </g>
          </g>
        )
      })}
    </svg>
  )
}
