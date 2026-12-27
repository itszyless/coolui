'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dot-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-dot-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-dot-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-dot-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-dot-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dot-dropping-chart,
  .cool-dot-dropping-chart *,
  .cool-dot-dropping-chart::before,
  .cool-dot-dropping-chart::after,
  .cool-dot-dropping-chart *::before,
  .cool-dot-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface DotDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Stacked dots that drop in and bounce. Give it a new `key` to play it again. */
export function DotDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: DotDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-dot-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-dot-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-dot-dropping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
