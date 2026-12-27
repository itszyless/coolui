'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-barred-gem-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 240px;
  max-width: 100%;
  height: 40px;
}
.cool-barred-gem-slider input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cool-barred-gem-slider-rail {
  width: 100%;
}
.cool-barred-gem-slider-thumb {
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
.cool-barred-gem-slider:has(:focus-visible) {
  outline: 2px solid var(--color);
  outline-offset: 6px;
  border-radius: 6px;
}
.cool-barred-gem-slider-rail {
  height: 28px;
  background: linear-gradient(90deg, var(--color) calc(var(--v) * 100%), #3f3f46 0);
  mask: repeating-linear-gradient(90deg, #000 0 3px, transparent 3px 8px);
}
.cool-barred-gem-slider-thumb {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: #fff;
  rotate: calc(45deg + var(--v) * 360deg);
}
.cool-barred-gem-slider:is(:hover, :active, [data-active]) .cool-barred-gem-slider-thumb {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-barred-gem-slider,
  .cool-barred-gem-slider *,
  .cool-barred-gem-slider::before,
  .cool-barred-gem-slider::after,
  .cool-barred-gem-slider *::before,
  .cool-barred-gem-slider *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BarredGemSliderProps {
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

/** A gem turns as it slides along a row of bars. Arrow keys work, because there is a native range input inside. */
export function BarredGemSlider({
  value,
  defaultValue = 40,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  color = '#a5b4fc',
  active,
}: BarredGemSliderProps) {
  const [own, setOwn] = useState(defaultValue)
  const now = value ?? own

  return (
    <div
      className="cool-barred-gem-slider"
      data-active={active || undefined}
      style={{ '--v': (now - min) / (max - min || 1), '--color': color } as CSSProperties}
    >
      <style href="cool-barred-gem-slider" precedence="medium">
        {css}
      </style>
      <span className="cool-barred-gem-slider-rail" />
      <span className="cool-barred-gem-slider-thumb" aria-hidden="true"></span>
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
