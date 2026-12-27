'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-rolling-flood-switch {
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
.cool-rolling-flood-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rolling-flood-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-rolling-flood-switch-knob {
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
.cool-rolling-flood-switch[aria-checked="true"] .cool-rolling-flood-switch-knob {
  translate: 24px 0;
}
.cool-rolling-flood-switch-knob::after {
  content: "";
  position: absolute;
  left: 10px;
  top: 4px;
  width: 2px;
  height: 7px;
  border-radius: 2px;
  background: #111;
}
.cool-rolling-flood-switch-knob {
  transition:
    translate 0.5s cubic-bezier(0.3, 0.7, 0.2, 1),
    rotate 0.5s cubic-bezier(0.3, 0.7, 0.2, 1);
}
.cool-rolling-flood-switch[aria-checked="true"] .cool-rolling-flood-switch-knob {
  rotate: 360deg;
}
.cool-rolling-flood-switch {
  overflow: hidden;
}
.cool-rolling-flood-switch::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--color);
  clip-path: circle(0 at 14px 50%);
  transition: clip-path 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.cool-rolling-flood-switch[aria-checked="true"]::before {
  clip-path: circle(60px at 38px 50%);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-flood-switch,
  .cool-rolling-flood-switch *,
  .cool-rolling-flood-switch::before,
  .cool-rolling-flood-switch::after,
  .cool-rolling-flood-switch *::before,
  .cool-rolling-flood-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingFloodSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob rolls like a wheel as colour floods out of the knob. A real switch for keyboards and screen readers. */
export function RollingFloodSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: RollingFloodSwitchProps) {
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
      className="cool-rolling-flood-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-flood-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-flood-switch-knob" />
    </button>
  )
}
