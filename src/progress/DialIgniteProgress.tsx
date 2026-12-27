'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-dial-ignite-progress {
  position: relative;
  width: 130px;
  height: 130px;
  color: var(--color);
}
.cool-dial-ignite-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-dial-ignite-progress i {
  width: 4px;
  height: 15px;
  border-radius: 3px;
  background: currentColor;
  rotate: var(--turn);
  opacity: 0.14;
}
.cool-dial-ignite-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: var(--turn);
  animation: cool-dial-ignite-progress-lit 0.7s ease-out;
}
.cool-dial-ignite-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
@keyframes cool-dial-ignite-progress-lit {
  25% {
    scale: 1.5;
    filter: brightness(1.8);
    box-shadow: 0 0 16px currentColor;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dial-ignite-progress,
  .cool-dial-ignite-progress *,
  .cool-dial-ignite-progress::before,
  .cool-dial-ignite-progress::after,
  .cool-dial-ignite-progress *::before,
  .cool-dial-ignite-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent, then its angle. */
const cells = [
  [50, 7, 0],
  [58.4, 7.8, 11],
  [66.5, 10.3, 23],
  [73.9, 14.2, 34],
  [80.4, 19.6, 45],
  [85.8, 26.1, 56],
  [89.7, 33.5, 68],
  [92.2, 41.6, 79],
  [93, 50, 90],
  [92.2, 58.4, 101],
  [89.7, 66.5, 113],
  [85.8, 73.9, 124],
  [80.4, 80.4, 135],
  [73.9, 85.8, 146],
  [66.5, 89.7, 158],
  [58.4, 92.2, 169],
  [50, 93, 180],
  [41.6, 92.2, 191],
  [33.5, 89.7, 203],
  [26.1, 85.8, 214],
  [19.6, 80.4, 225],
  [14.2, 73.9, 236],
  [10.3, 66.5, 248],
  [7.8, 58.4, 259],
  [7, 50, 270],
  [7.8, 41.6, 281],
  [10.3, 33.5, 293],
  [14.2, 26.1, 304],
  [19.6, 19.6, 315],
  [26.1, 14.2, 326],
  [33.5, 10.3, 338],
  [41.6, 7.8, 349],
]

export interface DialIgniteProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells flare, then settle on a round dial. Exposes its value to screen readers. */
export function DialIgniteProgress({
  value,
  label = 'Progress',
  color = '#a5b4fc',
}: DialIgniteProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-dial-ignite-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-dial-ignite-progress" precedence="medium">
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
