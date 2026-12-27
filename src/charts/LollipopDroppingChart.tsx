'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-lollipop-dropping-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-lollipop-dropping-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-lollipop-dropping-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-lollipop-dropping-chart-in var(--duration)
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
@keyframes cool-lollipop-dropping-chart-in {
  from {
    transform: translateY(-120px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lollipop-dropping-chart,
  .cool-lollipop-dropping-chart *,
  .cool-lollipop-dropping-chart::before,
  .cool-lollipop-dropping-chart::after,
  .cool-lollipop-dropping-chart *::before,
  .cool-lollipop-dropping-chart *::after {
    animation: none !important;
  }
}
`

export interface LollipopDroppingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Lollipops that drop in and bounce. Give it a new `key` to play it again. */
export function LollipopDroppingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 1.1,
  stagger = 0.05,
}: LollipopDroppingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-lollipop-dropping-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-lollipop-dropping-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-lollipop-dropping-chart-mark"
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
