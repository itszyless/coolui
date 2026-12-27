'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-bar-fade-progress {
  position: relative;
  width: 240px;
  height: 16px;
  color: var(--color);
}
.cool-bar-fade-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bar-fade-progress i {
  width: 6px;
  height: 16px;
  border-radius: 2px;
  background: currentColor;
  opacity: 0.14;
}
.cool-bar-fade-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-bar-fade-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .cool-bar-fade-progress,
  .cool-bar-fade-progress *,
  .cool-bar-fade-progress::before,
  .cool-bar-fade-progress::after,
  .cool-bar-fade-progress *::before,
  .cool-bar-fade-progress *::after {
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

export interface BarFadeProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells light up on a segmented bar. Exposes its value to screen readers. */
export function BarFadeProgress({ value, label = 'Progress', color = '#a5b4fc' }: BarFadeProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-bar-fade-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-bar-fade-progress" precedence="medium">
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
