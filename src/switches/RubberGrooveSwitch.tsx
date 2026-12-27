'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-rubber-groove-switch {
  position: relative;
  width: 52px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 28px;
  background: #3f3f46;
  cursor: pointer;
  transition:
    background 0.35s,
    box-shadow 0.35s;
}
.cool-rubber-groove-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rubber-groove-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-rubber-groove-switch-knob {
  position: absolute;
  left: 3px;
  top: 3px;
  width: 22px;
  height: 22px;
  border-radius: 11px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  transition:
    translate 0.35s cubic-bezier(0.3, 0.7, 0.2, 1),
    background 0.3s;
}
.cool-rubber-groove-switch[aria-checked="true"] .cool-rubber-groove-switch-knob {
  translate: 24px 0;
}
.cool-rubber-groove-switch[aria-checked="true"] .cool-rubber-groove-switch-knob {
  animation: cool-rubber-groove-switch-on 0.45s;
}
.cool-rubber-groove-switch:not([aria-checked="true"]) .cool-rubber-groove-switch-knob {
  animation: cool-rubber-groove-switch-off 0.45s;
}
@keyframes cool-rubber-groove-switch-on {
  45% {
    width: 36px;
  }
}
@keyframes cool-rubber-groove-switch-off {
  45% {
    width: 36px;
  }
}
.cool-rubber-groove-switch {
  background: #0e0e10;
  box-shadow:
    inset 0 2px 5px #000,
    0 1px 0 rgba(255, 255, 255, 0.14);
}
.cool-rubber-groove-switch-knob {
  background: linear-gradient(#fafafa, #a1a1aa);
}
.cool-rubber-groove-switch[aria-checked="true"] {
  background: color-mix(in srgb, var(--color) 60%, #0e0e10);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rubber-groove-switch,
  .cool-rubber-groove-switch *,
  .cool-rubber-groove-switch::before,
  .cool-rubber-groove-switch::after,
  .cool-rubber-groove-switch *::before,
  .cool-rubber-groove-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RubberGrooveSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob stretches as it travels as the track is pressed into the page. A real switch for keyboards and screen readers. */
export function RubberGrooveSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: RubberGrooveSwitchProps) {
  const [own, setOwn] = useState(defaultChecked)
  const on = checked ?? own
  const flip = () => {
    setOwn(!on)
    onChange?.(!on)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={flip}
      className="cool-rubber-groove-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-rubber-groove-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-rubber-groove-switch-knob" />
    </button>
  )
}
