'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-lollipop-fading-chart {
  display: block;
  width: 100%;
  max-width: 300px;
  overflow: visible;
  fill: var(--color);
  stroke: none;
}
.cool-lollipop-fading-chart line {
  stroke: var(--color);
  stroke-width: 2;
  stroke-linecap: round;
}
.cool-lollipop-fading-chart-mark {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: cool-lollipop-fading-chart-in var(--duration) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-lollipop-fading-chart-in {
  from {
    filter: blur(8px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-lollipop-fading-chart,
  .cool-lollipop-fading-chart *,
  .cool-lollipop-fading-chart::before,
  .cool-lollipop-fading-chart::after,
  .cool-lollipop-fading-chart *::before,
  .cool-lollipop-fading-chart *::after {
    animation: none !important;
  }
}
`

export interface LollipopFadingChartProps {
  values: number[]
  /** Describes the chart to screen readers. */
  label: string
  color?: string
  duration?: number
  stagger?: number
}

/** Lollipops that fade out of a blur. Give it a new `key` to play it again. */
export function LollipopFadingChart({
  values,
  label,
  color = '#a5b4fc',
  duration = 0.7,
  stagger = 0.05,
}: LollipopFadingChartProps) {
  const most = Math.max(...values, 0.0001)
  const step = 220 / values.length

  return (
    <svg
      viewBox="0 0 220 110"
      role="img"
      aria-label={`${label}: ${values.join(', ')}`}
      className="cool-lollipop-fading-chart"
      style={{ '--color': color, '--duration': `${duration}s` } as CSSProperties}
    >
      <style href="cool-lollipop-fading-chart" precedence="medium">
        {css}
      </style>
      {values.map((value, i) => {
        const v = value / most
        return (
          <g
            key={i}
            className="cool-lollipop-fading-chart-mark"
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
