'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-heart-ignite-progress {
  position: relative;
  width: 126px;
  height: 112px;
  color: var(--color);
}
.cool-heart-ignite-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-heart-ignite-progress i {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: currentColor;
  opacity: 0.14;
}
.cool-heart-ignite-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
  animation: cool-heart-ignite-progress-lit 0.7s ease-out;
}
.cool-heart-ignite-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
@keyframes cool-heart-ignite-progress-lit {
  25% {
    scale: 1.5;
    filter: brightness(1.8);
    box-shadow: 0 0 16px currentColor;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-heart-ignite-progress,
  .cool-heart-ignite-progress *,
  .cool-heart-ignite-progress::before,
  .cool-heart-ignite-progress::after,
  .cool-heart-ignite-progress *::before,
  .cool-heart-ignite-progress *::after {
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

export interface HeartIgniteProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells flare, then settle on a pixel heart. Exposes its value to screen readers. */
export function HeartIgniteProgress({
  value,
  label = 'Progress',
  color = '#a5b4fc',
}: HeartIgniteProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-heart-ignite-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-heart-ignite-progress" precedence="medium">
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
