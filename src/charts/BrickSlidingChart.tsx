'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-brick-sliding-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-brick-sliding-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-brick-sliding-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-brick-sliding-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-brick-sliding-chart-in {
  from {
    transform: translateX(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-brick-sliding-chart,
  .cool-brick-sliding-chart *,
  .cool-brick-sliding-chart::before,
  .cool-brick-sliding-chart::after,
  .cool-brick-sliding-chart *::before,
  .cool-brick-sliding-chart *::after {
    animation: none !important;
  }
}
`

export interface BrickSlidingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Stacked bricks that slide in from the side. Give it a new `key` to play it again. */
export function BrickSlidingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: BrickSlidingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-brick-sliding-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-brick-sliding-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g key={i} className="cool-brick-sliding-chart-mark" style={{ animationDelay: `${i * stagger}s` }}>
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
