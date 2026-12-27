'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gauge-ignite-progress {
  position: relative;
  width: 170px;
  height: 95px;
  color: var(--color);
}
.cool-gauge-ignite-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-gauge-ignite-progress i {
  width: 5px;
  height: 18px;
  border-radius: 3px;
  background: currentColor;
  rotate: var(--turn);
  opacity: 0.14;
}
.cool-gauge-ignite-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: var(--turn);
  animation: cool-gauge-ignite-progress-lit 0.7s ease-out;
}
.cool-gauge-ignite-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
@keyframes cool-gauge-ignite-progress-lit {
  25% {
    scale: 1.5;
    filter: brightness(1.8);
    box-shadow: 0 0 16px currentColor;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gauge-ignite-progress,
  .cool-gauge-ignite-progress *,
  .cool-gauge-ignite-progress::before,
  .cool-gauge-ignite-progress::after,
  .cool-gauge-ignite-progress *::before,
  .cool-gauge-ignite-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent, then its angle. */
const cells = [
  [5, 92, -90],
  [5.4, 81.6, -82],
  [6.5, 71.3, -75],
  [8.4, 61.4, -67],
  [11, 52, -60],
  [14.3, 43.3, -52],
  [18.2, 35.4, -45],
  [22.6, 28.5, -37],
  [27.5, 22.7, -30],
  [32.8, 18.1, -22],
  [38.4, 14.7, -15],
  [44.1, 12.7, -7],
  [50, 12, 0],
  [55.9, 12.7, 8],
  [61.6, 14.7, 15],
  [67.2, 18.1, 23],
  [72.5, 22.7, 30],
  [77.4, 28.5, 38],
  [81.8, 35.4, 45],
  [85.7, 43.3, 53],
  [89, 52, 60],
  [91.6, 61.4, 68],
  [93.5, 71.3, 75],
  [94.6, 81.6, 83],
  [95, 92, 90],
]

export interface GaugeIgniteProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells flare, then settle on a half-circle gauge. Exposes its value to screen readers. */
export function GaugeIgniteProgress({
  value,
  label = 'Progress',
  color = '#a5b4fc',
}: GaugeIgniteProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-gauge-ignite-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-gauge-ignite-progress" precedence="medium">
        {css}
      </style>
      {cells.map(([x, y, turn], i) => (
        <span key={i} style={{ left: `${x}%`, top: `${y}%`, '--turn': `${turn}deg` } as CSSProperties}>
          <i data-on={i < full || undefined} />
        </span>
      ))}
    </div>
  )
}
