'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-ruled-bubble-slider {
  position: relative;
  display: flex;
  align-items: center;
  width: 240px;
  max-width: 100%;
  height: 40px;
}
.cool-ruled-bubble-slider input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cool-ruled-bubble-slider-rail {
  width: 100%;
}
.cool-ruled-bubble-slider-thumb {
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
.cool-ruled-bubble-slider:has(:focus-visible) {
  outline: 2px solid var(--color);
  outline-offset: 6px;
  border-radius: 6px;
}
.cool-ruled-bubble-slider-rail {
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
.cool-ruled-bubble-slider-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
}
.cool-ruled-bubble-slider-thumb b {
  position: absolute;
  left: 50%;
  bottom: 26px;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--color);
  color: #111113;
  font-size: 12px;
  font-weight: 600;
  translate: -50% 10px;
  scale: 0.4;
  opacity: 0;
  transform-origin: 50% 100%;
  transition: all 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.cool-ruled-bubble-slider:is(:hover, :active, [data-active]) .cool-ruled-bubble-slider-thumb b {
  translate: -50% 0;
  scale: 1;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-ruled-bubble-slider,
  .cool-ruled-bubble-slider *,
  .cool-ruled-bubble-slider::before,
  .cool-ruled-bubble-slider::after,
  .cool-ruled-bubble-slider *::before,
  .cool-ruled-bubble-slider *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RuledBubbleSliderProps {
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

/** The value rises in a bubble along a ruler with marks. Arrow keys work, because there is a native range input inside. */
export function RuledBubbleSlider({
  value,
  defaultValue = 40,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  color = '#a5b4fc',
  active,
}: RuledBubbleSliderProps) {
  const [own, setOwn] = useState(defaultValue)
  const now = value ?? own

  return (
    <div
      className="cool-ruled-bubble-slider"
      data-active={active || undefined}
      style={{ '--v': (now - min) / (max - min || 1), '--color': color } as CSSProperties}
    >
      <style href="cool-ruled-bubble-slider" precedence="medium">
        {css}
      </style>
      <span className="cool-ruled-bubble-slider-rail" />
      <span className="cool-ruled-bubble-slider-thumb" aria-hidden="true">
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
