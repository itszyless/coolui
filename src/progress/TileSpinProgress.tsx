'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-tile-spin-progress {
  position: relative;
  width: 120px;
  height: 120px;
  color: var(--color);
}
.cool-tile-spin-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-tile-spin-progress i {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: currentColor;
  opacity: 0.18;
  scale: 0.6;
  rotate: calc(var(--turn) + 180deg);
}
.cool-tile-spin-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-tile-spin-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .cool-tile-spin-progress,
  .cool-tile-spin-progress *,
  .cool-tile-spin-progress::before,
  .cool-tile-spin-progress::after,
  .cool-tile-spin-progress *::before,
  .cool-tile-spin-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent. */
const cells = [
  [10, 90],
  [30, 90],
  [50, 90],
  [70, 90],
  [90, 90],
  [10, 70],
  [30, 70],
  [50, 70],
  [70, 70],
  [90, 70],
  [10, 50],
  [30, 50],
  [50, 50],
  [70, 50],
  [90, 50],
  [10, 30],
  [30, 30],
  [50, 30],
  [70, 30],
  [90, 30],
  [10, 10],
  [30, 10],
  [50, 10],
  [70, 10],
  [90, 10],
]

export interface TileSpinProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells spin as they fill on a square of tiles. Exposes its value to screen readers. */
export function TileSpinProgress({ value, label = 'Progress', color = '#a5b4fc' }: TileSpinProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-tile-spin-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-tile-spin-progress" precedence="medium">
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
