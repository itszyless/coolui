'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-heart-pulse-progress {
  position: relative;
  width: 126px;
  height: 112px;
  color: var(--color);
}
.cool-heart-pulse-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-heart-pulse-progress i {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: currentColor;
  opacity: 0.14;
}
.cool-heart-pulse-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-heart-pulse-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
.cool-heart-pulse-progress span[data-head] i {
  animation: cool-heart-pulse-progress-beat 1s ease-in-out infinite;
}
@keyframes cool-heart-pulse-progress-beat {
  50% {
    scale: 1.45;
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-heart-pulse-progress,
  .cool-heart-pulse-progress *,
  .cool-heart-pulse-progress::before,
  .cool-heart-pulse-progress::after,
  .cool-heart-pulse-progress *::before,
  .cool-heart-pulse-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent. */
const cells = [
  [49.9, 91.3],
  [64.2, 74.7],
  [49.9, 74.7],
  [35.7, 74.7],
  [78.5, 58.1],
  [64.2, 58.1],
  [49.9, 58.1],
  [35.7, 58.1],
  [21.4, 58.1],
  [92.8, 41.5],
  [78.5, 41.5],
  [64.2, 41.5],
  [49.9, 41.5],
  [35.7, 41.5],
  [21.4, 41.5],
  [7.1, 41.5],
  [92.8, 24.9],
  [78.5, 24.9],
  [64.2, 24.9],
  [49.9, 24.9],
  [35.7, 24.9],
  [21.4, 24.9],
  [7.1, 24.9],
  [78.5, 8.3],
  [64.2, 8.3],
  [35.7, 8.3],
  [21.4, 8.3],
]

export interface HeartPulseProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** The newest cell keeps breathing on a pixel heart. Exposes its value to screen readers. */
export function HeartPulseProgress({
  value,
  label = 'Progress',
  color = '#a5b4fc',
}: HeartPulseProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-heart-pulse-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-heart-pulse-progress" precedence="medium">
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
