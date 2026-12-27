'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-rolling-rail-switch {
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
.cool-rolling-rail-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rolling-rail-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-rolling-rail-switch-knob {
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
.cool-rolling-rail-switch[aria-checked="true"] .cool-rolling-rail-switch-knob {
  translate: 24px 0;
}
.cool-rolling-rail-switch-knob::after {
  content: "";
  position: absolute;
  left: 10px;
  top: 4px;
  width: 2px;
  height: 7px;
  border-radius: 2px;
  background: #111;
}
.cool-rolling-rail-switch-knob {
  transition:
    translate 0.5s cubic-bezier(0.3, 0.7, 0.2, 1),
    rotate 0.5s cubic-bezier(0.3, 0.7, 0.2, 1);
}
.cool-rolling-rail-switch[aria-checked="true"] .cool-rolling-rail-switch-knob {
  rotate: 360deg;
}
.cool-rolling-rail-switch {
  background: none;
}
.cool-rolling-rail-switch::before {
  content: "";
  position: absolute;
  inset: 10px 2px;
  border-radius: 9px;
  background: #3f3f46;
  transition: background 0.3s;
}
.cool-rolling-rail-switch[aria-checked="true"]::before {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-rail-switch,
  .cool-rolling-rail-switch *,
  .cool-rolling-rail-switch::before,
  .cool-rolling-rail-switch::after,
  .cool-rolling-rail-switch *::before,
  .cool-rolling-rail-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingRailSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob rolls like a wheel as the track is a thin rail. A real switch for keyboards and screen readers. */
export function RollingRailSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: RollingRailSwitchProps) {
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
      className="cool-rolling-rail-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-rail-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-rail-switch-knob" />
    </button>
  )
}
