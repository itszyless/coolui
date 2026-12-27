'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-bar-grow-progress {
  position: relative;
  width: 240px;
  height: 16px;
  color: var(--color);
}
.cool-bar-grow-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
}
.cool-bar-grow-progress i {
  width: 6px;
  height: 16px;
  border-radius: 2px;
  background: currentColor;
  opacity: 0.3;
  scale: 0.35;
}
.cool-bar-grow-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-bar-grow-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .cool-bar-grow-progress,
  .cool-bar-grow-progress *,
  .cool-bar-grow-progress::before,
  .cool-bar-grow-progress::after,
  .cool-bar-grow-progress *::before,
  .cool-bar-grow-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent. */
const cells = [
  [2, 50],
  [6.2, 50],
  [10.3, 50],
  [14.5, 50],
  [18.7, 50],
  [22.9, 50],
  [27, 50],
  [31.2, 50],
  [35.4, 50],
  [39.5, 50],
  [43.7, 50],
  [47.9, 50],
  [52, 50],
  [56.2, 50],
  [60.4, 50],
  [64.6, 50],
  [68.7, 50],
  [72.9, 50],
  [77.1, 50],
  [81.2, 50],
  [85.4, 50],
  [89.6, 50],
  [93.7, 50],
  [97.9, 50],
]

export interface BarGrowProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells grow to full size on a segmented bar. Exposes its value to screen readers. */
export function BarGrowProgress({ value, label = 'Progress', color = '#a5b4fc' }: BarGrowProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-bar-grow-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-bar-grow-progress" precedence="medium">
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
