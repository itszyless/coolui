'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-rubber-rail-switch {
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
.cool-rubber-rail-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rubber-rail-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-rubber-rail-switch-knob {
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
.cool-rubber-rail-switch[aria-checked="true"] .cool-rubber-rail-switch-knob {
  translate: 24px 0;
}
.cool-rubber-rail-switch[aria-checked="true"] .cool-rubber-rail-switch-knob {
  animation: cool-rubber-rail-switch-on 0.45s;
}
.cool-rubber-rail-switch:not([aria-checked="true"]) .cool-rubber-rail-switch-knob {
  animation: cool-rubber-rail-switch-off 0.45s;
}
@keyframes cool-rubber-rail-switch-on {
  45% {
    width: 36px;
  }
}
@keyframes cool-rubber-rail-switch-off {
  45% {
    width: 36px;
  }
}
.cool-rubber-rail-switch {
  background: none;
}
.cool-rubber-rail-switch::before {
  content: "";
  position: absolute;
  inset: 10px 2px;
  border-radius: 9px;
  background: #3f3f46;
  transition: background 0.3s;
}
.cool-rubber-rail-switch[aria-checked="true"]::before {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rubber-rail-switch,
  .cool-rubber-rail-switch *,
  .cool-rubber-rail-switch::before,
  .cool-rubber-rail-switch::after,
  .cool-rubber-rail-switch *::before,
  .cool-rubber-rail-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RubberRailSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob stretches as it travels as the track is a thin rail. A real switch for keyboards and screen readers. */
export function RubberRailSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: RubberRailSwitchProps) {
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
      className="cool-rubber-rail-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-rubber-rail-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-rubber-rail-switch-knob" />
    </button>
  )
}
