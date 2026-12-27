'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-wave-grow-progress {
  position: relative;
  width: 240px;
  height: 60px;
  color: var(--color);
}
.cool-wave-grow-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
}
.cool-wave-grow-progress i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.3;
  scale: 0.35;
}
.cool-wave-grow-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-wave-grow-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .cool-wave-grow-progress,
  .cool-wave-grow-progress *,
  .cool-wave-grow-progress::before,
  .cool-wave-grow-progress::after,
  .cool-wave-grow-progress *::before,
  .cool-wave-grow-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent. */
const cells = [
  [2, 50],
  [5.8, 72.4],
  [9.7, 83.7],
  [13.5, 78.3],
  [17.4, 58.8],
  [21.2, 35],
  [25, 18.6],
  [28.9, 17.8],
  [32.7, 33],
  [36.6, 56.6],
  [40.4, 77],
  [44.2, 83.9],
  [48.1, 74],
  [51.9, 52.2],
  [55.8, 29.3],
  [59.6, 16.6],
  [63.4, 20.6],
  [67.3, 39.1],
  [71.1, 63],
  [75, 80.5],
  [78.8, 82.8],
  [82.6, 68.9],
  [86.5, 45.5],
  [90.3, 24.4],
  [94.2, 16],
  [98, 24.5],
]

export interface WaveGrowProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells grow to full size on beads on a wave. Exposes its value to screen readers. */
export function WaveGrowProgress({ value, label = 'Progress', color = '#a5b4fc' }: WaveGrowProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-wave-grow-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-wave-grow-progress" precedence="medium">
        {css}
      </style>
      {cells.map(([x, y], i) => (
        <span key={i} style={{ left: `${x}%`, top: `${y}%`, '--turn': '0deg' } as CSSProperties}>
          <i data-on={i < full || undefined} />
        </span>
      ))}
    </div>
  )
}
