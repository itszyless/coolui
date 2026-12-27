'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-rubber-night-switch {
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
.cool-rubber-night-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rubber-night-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-rubber-night-switch-knob {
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
.cool-rubber-night-switch[aria-checked="true"] .cool-rubber-night-switch-knob {
  translate: 24px 0;
}
.cool-rubber-night-switch[aria-checked="true"] .cool-rubber-night-switch-knob {
  animation: cool-rubber-night-switch-on 0.45s;
}
.cool-rubber-night-switch:not([aria-checked="true"]) .cool-rubber-night-switch-knob {
  animation: cool-rubber-night-switch-off 0.45s;
}
@keyframes cool-rubber-night-switch-on {
  45% {
    width: 36px;
  }
}
@keyframes cool-rubber-night-switch-off {
  45% {
    width: 36px;
  }
}
.cool-rubber-night-switch {
  overflow: hidden;
  background: #7dd3fc;
}
.cool-rubber-night-switch::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    radial-gradient(circle, #fff 1px, transparent 1.5px) 6px 6px / 11px 9px,
    #1e1b4b;
  opacity: 0;
  transition: opacity 0.4s;
}
.cool-rubber-night-switch-knob {
  background: #fde047;
}
.cool-rubber-night-switch[aria-checked="true"]::before {
  opacity: 1;
}
.cool-rubber-night-switch[aria-checked="true"] .cool-rubber-night-switch-knob {
  background: #e4e4e7;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rubber-night-switch,
  .cool-rubber-night-switch *,
  .cool-rubber-night-switch::before,
  .cool-rubber-night-switch::after,
  .cool-rubber-night-switch *::before,
  .cool-rubber-night-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RubberNightSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob stretches as it travels as day turns to night behind it. A real switch for keyboards and screen readers. */
export function RubberNightSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: RubberNightSwitchProps) {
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
      className="cool-rubber-night-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-rubber-night-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-rubber-night-switch-knob" />
    </button>
  )
}
