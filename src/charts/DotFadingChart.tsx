'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dot-fading-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-dot-fading-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-dot-fading-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-dot-fading-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-dot-fading-chart-in {
  from {
    filter: blur(8px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dot-fading-chart,
  .cool-dot-fading-chart *,
  .cool-dot-fading-chart::before,
  .cool-dot-fading-chart::after,
  .cool-dot-fading-chart *::before,
  .cool-dot-fading-chart *::after {
    animation: none !important;
  }
}
`

export interface DotFadingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Stacked dots that fade out of a blur. Give it a new `key` to play it again. */
export function DotFadingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: DotFadingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-dot-fading-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-dot-fading-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-dot-fading-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
