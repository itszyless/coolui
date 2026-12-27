'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-bar-pulse-progress {
  position: relative;
  width: 240px;
  height: 16px;
  color: var(--color);
}
.cool-bar-pulse-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bar-pulse-progress i {
  width: 6px;
  height: 16px;
  border-radius: 2px;
  background: currentColor;
  opacity: 0.14;
}
.cool-bar-pulse-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-bar-pulse-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
.cool-bar-pulse-progress span[data-head] i {
  animation: cool-bar-pulse-progress-beat 1s ease-in-out infinite;
}
@keyframes cool-bar-pulse-progress-beat {
  50% {
    scale: 1.45;
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-bar-pulse-progress,
  .cool-bar-pulse-progress *,
  .cool-bar-pulse-progress::before,
  .cool-bar-pulse-progress::after,
  .cool-bar-pulse-progress *::before,
  .cool-bar-pulse-progress *::after {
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

export interface BarPulseProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** The newest cell keeps breathing on a segmented bar. Exposes its value to screen readers. */
export function BarPulseProgress({ value, label = 'Progress', color = '#a5b4fc' }: BarPulseProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-bar-pulse-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-bar-pulse-progress" precedence="medium">
        {css}
      </style>
      {cells.map(([x, y], i) => (
        <span
          key={i}
          data-head={i === full - 1 || undefined}
          style={{ left: `${x}%`, top: `${y}%`, '--turn': '0deg' } as CSSProperties}
        >
          <i data-on={i < full || undefined} />
        </span>
      ))}
    </div>
  )
}
