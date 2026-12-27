'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-battery-drop-progress {
  position: relative;
  width: 150px;
  height: 54px;
  color: var(--color);
}
.cool-battery-drop-progress i {
  position: absolute;
  translate: 0 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-battery-drop-progress i {
  width: 12px;
  height: 36px;
  border-radius: 4px;
  background: currentColor;
  opacity: 0;
  translate: 0 -16px;
}
.cool-battery-drop-progress i[data-on] {
  opacity: 1;
  scale: 1;
  translate: 0 0;
  rotate: 0deg;
}
.cool-battery-drop-progress span {
  position: absolute;
  width: 0;
  height: 0;
  display: grid;
  place-items: center;
}
.cool-battery-drop-progress span::before {
  content: "";
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.25;
}
.cool-battery-drop-progress::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #52525b;
  border-radius: 12px;
}
.cool-battery-drop-progress::after {
  content: "";
  position: absolute;
  right: -8px;
  top: 17px;
  width: 5px;
  height: 20px;
  border-radius: 0 4px 4px 0;
  background: #52525b;
}

@media (prefers-reduced-motion: reduce) {
  .cool-battery-drop-progress,
  .cool-battery-drop-progress *,
  .cool-battery-drop-progress::before,
  .cool-battery-drop-progress::after,
  .cool-battery-drop-progress *::before,
  .cool-battery-drop-progress *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

/** Left and top of every cell in percent. */
const cells = [
  [11, 50],
  [22.1, 50],
  [33.2, 50],
  [44.3, 50],
  [55.4, 50],
  [66.5, 50],
  [77.6, 50],
  [88.7, 50],
]

export interface BatteryDropProgressProps {
  /** 0 to 1. */
  value: number
  label?: string
  color?: string
}

/** Cells drop into place on a battery. Exposes its value to screen readers. */
export function BatteryDropProgress({
  value,
  label = 'Progress',
  color = '#a5b4fc',
}: BatteryDropProgressProps) {
  const full = Math.round(Math.min(1, Math.max(0, value)) * cells.length)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className="cool-battery-drop-progress"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-battery-drop-progress" precedence="medium">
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
