'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-bouncing-flood-switch {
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
.cool-bouncing-flood-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-bouncing-flood-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-bouncing-flood-switch-knob {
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
.cool-bouncing-flood-switch[aria-checked="true"] .cool-bouncing-flood-switch-knob {
  translate: 24px 0;
}
.cool-bouncing-flood-switch-knob {
  transition: translate 0.6s linear(0, 0.5 12%, 1.12 28%, 1.18 36%, 0.97 56%, 1.02 74%, 1);
}
.cool-bouncing-flood-switch {
  overflow: hidden;
}
.cool-bouncing-flood-switch::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--color);
  clip-path: circle(0 at 14px 50%);
  transition: clip-path 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.cool-bouncing-flood-switch[aria-checked="true"]::before {
  clip-path: circle(60px at 38px 50%);
}
@media (prefers-reduced-motion: reduce) {
  .cool-bouncing-flood-switch,
  .cool-bouncing-flood-switch *,
  .cool-bouncing-flood-switch::before,
  .cool-bouncing-flood-switch::after,
  .cool-bouncing-flood-switch *::before,
  .cool-bouncing-flood-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BouncingFloodSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob overshoots and settles as colour floods out of the knob. A real switch for keyboards and screen readers. */
export function BouncingFloodSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: BouncingFloodSwitchProps) {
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
      className="cool-bouncing-flood-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-bouncing-flood-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-bouncing-flood-switch-knob" />
    </button>
  )
}
