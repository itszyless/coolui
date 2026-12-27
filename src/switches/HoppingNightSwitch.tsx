'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-hopping-night-switch {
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
.cool-hopping-night-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hopping-night-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-hopping-night-switch-knob {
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
.cool-hopping-night-switch[aria-checked="true"] .cool-hopping-night-switch-knob {
  translate: 24px 0;
}
.cool-hopping-night-switch[aria-checked="true"] .cool-hopping-night-switch-knob {
  animation: cool-hopping-night-switch-on 0.45s;
}
.cool-hopping-night-switch:not([aria-checked="true"]) .cool-hopping-night-switch-knob {
  animation: cool-hopping-night-switch-off 0.45s;
}
@keyframes cool-hopping-night-switch-on {
  45% {
    margin-top: -15px;
  }
}
@keyframes cool-hopping-night-switch-off {
  45% {
    margin-top: -15px;
  }
}
.cool-hopping-night-switch {
  overflow: hidden;
  background: #7dd3fc;
}
.cool-hopping-night-switch::before {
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
.cool-hopping-night-switch-knob {
  background: #fde047;
}
.cool-hopping-night-switch[aria-checked="true"]::before {
  opacity: 1;
}
.cool-hopping-night-switch[aria-checked="true"] .cool-hopping-night-switch-knob {
  background: #e4e4e7;
}
@media (prefers-reduced-motion: reduce) {
  .cool-hopping-night-switch,
  .cool-hopping-night-switch *,
  .cool-hopping-night-switch::before,
  .cool-hopping-night-switch::after,
  .cool-hopping-night-switch *::before,
  .cool-hopping-night-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HoppingNightSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob hops across as day turns to night behind it. A real switch for keyboards and screen readers. */
export function HoppingNightSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: HoppingNightSwitchProps) {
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
      className="cool-hopping-night-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-hopping-night-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-hopping-night-switch-knob" />
    </button>
  )
}
