'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-hairline-ring-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 240px;
  max-width: 100%;
  height: 40px;
}
.cool-hairline-ring-slider input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cool-hairline-ring-slider-rail {
  width: 100%;
}
.cool-hairline-ring-slider-thumb {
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
.cool-hairline-ring-slider:has(:focus-visible) {
  outline: 2px solid var(--color);
  outline-offset: 6px;
  border-radius: 6px;
}
.cool-hairline-ring-slider-rail {
  height: 1.5px;
  background: linear-gradient(90deg, var(--color) calc(var(--v) * 100%), #71717a 0);
}
.cool-hairline-ring-slider-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #18181b;
  box-shadow: inset 0 0 0 5px #fff;
}
.cool-hairline-ring-slider:is(:hover, :active, [data-active]) .cool-hairline-ring-slider-thumb {
  width: 26px;
  height: 26px;
  box-shadow: inset 0 0 0 2.5px var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-hairline-ring-slider,
  .cool-hairline-ring-slider *,
  .cool-hairline-ring-slider::before,
  .cool-hairline-ring-slider::after,
  .cool-hairline-ring-slider *::before,
  .cool-hairline-ring-slider *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HairlineRingSliderProps {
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

/** A ring opens as you hold it along one thin line. Arrow keys work, because there is a native range input inside. */
export function HairlineRingSlider({
  value,
  defaultValue = 40,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  color = '#a5b4fc',
  active,
}: HairlineRingSliderProps) {
  const [own, setOwn] = useState(defaultValue)
  const now = value ?? own

  return (
    <div
      className="cool-hairline-ring-slider"
      data-active={active || undefined}
      style={{ '--v': (now - min) / (max - min || 1), '--color': color } as CSSProperties}
    >
      <style href="cool-hairline-ring-slider" precedence="medium">
        {css}
      </style>
      <span className="cool-hairline-ring-slider-rail" />
      <span className="cool-hairline-ring-slider-thumb" aria-hidden="true"></span>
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
