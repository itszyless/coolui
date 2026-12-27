'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-wave-pulse-progress {
  position: relative;
  width: 240px;
  height: 60px;
  color: var(--color);
}
.cool-wave-pulse-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-wave-pulse-progress i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.14;
}
.cool-wave-pulse-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-wave-pulse-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
.cool-wave-pulse-progress span[data-head] i {
  animation: cool-wave-pulse-progress-beat 1s ease-in-out infinite;
}
@keyframes cool-wave-pulse-progress-beat {
  50% {
    scale: 1.45;
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-wave-pulse-progress,
  .cool-wave-pulse-progress *,
  .cool-wave-pulse-progress::before,
  .cool-wave-pulse-progress::after,
  .cool-wave-pulse-progress *::before,
  .cool-wave-pulse-progress *::after {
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

export interface WavePulseProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** The newest cell keeps breathing on beads on a wave. Exposes its value to screen readers. */
export function WavePulseProgress({ value, label = 'Progress', color = '#a5b4fc' }: WavePulseProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-wave-pulse-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-wave-pulse-progress" precedence="medium">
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
