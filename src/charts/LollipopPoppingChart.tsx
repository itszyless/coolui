'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-lollipop-popping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-lollipop-popping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-lollipop-popping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-lollipop-popping-chart-in var(--duration) cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
@keyframes cool-lollipop-popping-chart-in {
  from {
    transform: scale(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lollipop-popping-chart,
  .cool-lollipop-popping-chart *,
  .cool-lollipop-popping-chart::before,
  .cool-lollipop-popping-chart::after,
  .cool-lollipop-popping-chart *::before,
  .cool-lollipop-popping-chart *::after {
    animation: none !important;
  }
}
`

export interface LollipopPoppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Lollipops that pop up from nothing. Give it a new `key` to play it again. */
export function LollipopPoppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: LollipopPoppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-lollipop-popping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-lollipop-popping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-lollipop-popping-chart-mark"
            style={{ animationDelay: `${i * stagger}s` }}
          >
            <g>
              <line x1={(i + 0.5) * step} x2={(i + 0.5) * step} y1={108} y2={108 - v * 92} />
              <circle cx={(i + 0.5) * step} cy={108 - v * 92} r={5.5} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
