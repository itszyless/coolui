'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-lollipop-sliding-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-lollipop-sliding-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-lollipop-sliding-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-lollipop-sliding-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lollipop-sliding-chart-in {
  from {
    transform: translateX(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lollipop-sliding-chart,
  .cool-lollipop-sliding-chart *,
  .cool-lollipop-sliding-chart::before,
  .cool-lollipop-sliding-chart::after,
  .cool-lollipop-sliding-chart *::before,
  .cool-lollipop-sliding-chart *::after {
    animation: none !important;
  }
}
`

export interface LollipopSlidingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Lollipops that slide in from the side. Give it a new `key` to play it again. */
export function LollipopSlidingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: LollipopSlidingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-lollipop-sliding-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-lollipop-sliding-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-lollipop-sliding-chart-mark"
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
