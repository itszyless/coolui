'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-brick-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-brick-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-brick-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-brick-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-brick-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-brick-dropping-chart,
  .cool-brick-dropping-chart *,
  .cool-brick-dropping-chart::before,
  .cool-brick-dropping-chart::after,
  .cool-brick-dropping-chart *::before,
  .cool-brick-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface BrickDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Stacked bricks that drop in and bounce. Give it a new `key` to play it again. */
export function BrickDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: BrickDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-brick-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-brick-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-brick-dropping-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
            <g>
              {Array.from({ length: Math.max(1, Math.round(v * 8)) }, (_, j) => (
                <rect
                  key={j}
                  x={i * step + step * 0.12}
                  y={98 - j * 12}
                  width={step * 0.76}
                  height={9}
                  rx={2}
                  opacity={0.35 + j * 0.09}
                />
              ))}
            </g>
          </g>
        )
      })}
    </svg>
  )
}
