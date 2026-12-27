'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-ruled-gem-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 240px;
  max-width: 100%;
  height: 40px;
}
.cool-ruled-gem-slider input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cool-ruled-gem-slider-rail {
  width: 100%;
}
.cool-ruled-gem-slider-thumb {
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
.cool-ruled-gem-slider:has(:focus-visible) {
  outline: 2px solid var(--color);
  outline-offset: 6px;
  border-radius: 6px;
}
.cool-ruled-gem-slider-rail {
  height: 16px;
  background:
    repeating-linear-gradient(90deg, #71717a 0 1px, transparent 1px 10%),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--color) 40%, transparent) calc(var(--v) * 100%),
      transparent 0
    );
  border-right: 1px solid #71717a;
}
.cool-ruled-gem-slider-thumb {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: #fff;
  rotate: calc(45deg + var(--v) * 360deg);
}
.cool-ruled-gem-slider:is(:hover, :active, [data-active]) .cool-ruled-gem-slider-thumb {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-ruled-gem-slider,
  .cool-ruled-gem-slider *,
  .cool-ruled-gem-slider::before,
  .cool-ruled-gem-slider::after,
  .cool-ruled-gem-slider *::before,
  .cool-ruled-gem-slider *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RuledGemSliderProps {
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

/** A gem turns as it slides along a ruler with marks. Arrow keys work, because there is a native range input inside. */
export function RuledGemSlider({
  value,
  defaultValue = 40,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  color = '#a5b4fc',
  active,
}: RuledGemSliderProps) {
  const [own, setOwn] = useState(defaultValue)
  const now = value ?? own

  return (
    <div
      className="cool-ruled-gem-slider"
      data-active={active || undefined}
      style={{ '--v': (now - min) / (max - min || 1), '--color': color } as CSSProperties}
    >
      <style href="cool-ruled-gem-slider" precedence="medium">
        {css}
      </style>
      <span className="cool-ruled-gem-slider-rail" />
      <span className="cool-ruled-gem-slider-thumb" aria-hidden="true"></span>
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
