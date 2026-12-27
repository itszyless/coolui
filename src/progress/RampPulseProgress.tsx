'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-ramp-pulse-progress {
  position: relative;
  width: 220px;
  height: 70px;
  color: var(--color);
}
.cool-ramp-pulse-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-ramp-pulse-progress i {
  width: 6px;
  height: calc(70px * var(--tall));
  border-radius: 3px;
  background: currentColor;
  opacity: 0.14;
}
.cool-ramp-pulse-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-ramp-pulse-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
.cool-ramp-pulse-progress span[data-head] i {
  animation: cool-ramp-pulse-progress-beat 1s ease-in-out infinite;
}
@keyframes cool-ramp-pulse-progress-beat {
  50% {
    scale: 1.45;
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-ramp-pulse-progress,
  .cool-ramp-pulse-progress *,
  .cool-ramp-pulse-progress::before,
  .cool-ramp-pulse-progress::after,
  .cool-ramp-pulse-progress *::before,
  .cool-ramp-pulse-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent, then a spare and its height. */
const cells = [
  [3, 94, 0, 0.1],
  [8, 91.8, 0, 0.2],
  [12.9, 89.6, 0, 0.2],
  [17.9, 87.4, 0, 0.3],
  [22.8, 85.2, 0, 0.3],
  [27.8, 83, 0, 0.3],
  [32.7, 80.8, 0, 0.4],
  [37.7, 78.6, 0, 0.4],
  [42.6, 76.4, 0, 0.5],
  [47.6, 74.2, 0, 0.5],
  [52.5, 72, 0, 0.6],
  [57.5, 69.8, 0, 0.6],
  [62.4, 67.6, 0, 0.6],
  [67.4, 65.4, 0, 0.7],
  [72.3, 63.2, 0, 0.7],
  [77.3, 61, 0, 0.8],
  [82.2, 58.8, 0, 0.8],
  [87.2, 56.6, 0, 0.9],
  [92.1, 54.4, 0, 0.9],
  [97.1, 52.2, 0, 1],
]

export interface RampPulseProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** The newest cell keeps breathing on bars that climb. Exposes its value to screen readers. */
export function RampPulseProgress({ value, label = 'Progress', color = '#a5b4fc' }: RampPulseProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-ramp-pulse-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-ramp-pulse-progress" precedence="medium">
        {css}
      </style>
      {cells.map(([x, y, , tall], i) => (
        <span
          key={i}
          data-head={i === full - 1 || undefined}
          style={{ left: `${x}%`, top: `${y}%`, '--turn': '0deg', '--tall': tall } as CSSProperties}
        >
          <i data-on={i < full || undefined} />
        </span>
      ))}
    </div>
  )
}
