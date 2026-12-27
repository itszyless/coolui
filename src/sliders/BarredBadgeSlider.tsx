'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-barred-badge-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 240px;
  max-width: 100%;
  height: 40px;
}
.cool-barred-badge-slider input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cool-barred-badge-slider-rail {
  width: 100%;
}
.cool-barred-badge-slider-thumb {
  position: absolute;
  left: calc(var(--v) * 100%);
  top: 50%;
  translate: -50% -50%;
  box-sizing: border-box;
  transition:
    scale 0.25s,
    width 0.25s,
    height 0.25s,
    background 0.25s,
    box-shadow 0.25s;
}
.cool-barred-badge-slider:has(:focus-visible) {
  outline: 2px solid var(--color);
  outline-offset: 6px;
  border-radius: 6px;
}
.cool-barred-badge-slider-rail {
  height: 28px;
  background: linear-gradient(90deg, var(--color) calc(var(--v) * 100%), #3f3f46 0);
  mask: repeating-linear-gradient(90deg, #000 0 3px, transparent 3px 8px);
}
.cool-barred-badge-slider-thumb {
  min-width: 38px;
  height: 26px;
  border-radius: 13px;
  background: #fff;
  display: grid;
  place-items: center;
}
.cool-barred-badge-slider-thumb b {
  color: #111113;
  font-size: 12px;
  font-weight: 600;
}
.cool-barred-badge-slider:is(:hover, :active, [data-active]) .cool-barred-badge-slider-thumb {
  background: var(--color);
  scale: 1.08;
}
@media (prefers-reduced-motion: reduce) {
  .cool-barred-badge-slider,
  .cool-barred-badge-slider *,
  .cool-barred-badge-slider::before,
  .cool-barred-badge-slider::after,
  .cool-barred-badge-slider *::before,
  .cool-barred-badge-slider *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BarredBadgeSliderProps {
  /** Leave this out and the slider keeps its own value. */
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  label: string
  color?: string
  /** Holds the pressed look. */
  active?: boolean
}

/** The handle is the number itself along a row of bars. Arrow keys work, because there is a native range input inside. */
export function BarredBadgeSlider({
  value,
  defaultValue = 40,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  color = '#a5b4fc',
  active,
}: BarredBadgeSliderProps) {
  const [own, setOwn] = useState(defaultValue)
  const now = value ?? own

  return (
    <div
      className="cool-barred-badge-slider"
      data-active={active || undefined}
      style={{ '--v': (now - min) / (max - min || 1), '--color': color } as CSSProperties}
    >
      <style href="cool-barred-badge-slider" precedence="medium">
        {css}
      </style>
      <span className="cool-barred-badge-slider-rail" />
      <span className="cool-barred-badge-slider-thumb" aria-hidden="true">
        <b>{now}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={now}
        aria-label={label}
        onChange={(e) => {
          setOwn(Number(e.target.value))
          onChange?.(Number(e.target.value))
        }}
      />
    </div>
  )
}
