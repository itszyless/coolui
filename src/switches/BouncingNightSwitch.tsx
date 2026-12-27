'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-bouncing-night-switch {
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
.cool-bouncing-night-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-bouncing-night-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-bouncing-night-switch-knob {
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
.cool-bouncing-night-switch[aria-checked="true"] .cool-bouncing-night-switch-knob {
  translate: 24px 0;
}
.cool-bouncing-night-switch-knob {
  transition: translate 0.6s linear(0, 0.5 12%, 1.12 28%, 1.18 36%, 0.97 56%, 1.02 74%, 1);
}
.cool-bouncing-night-switch {
  overflow: hidden;
  background: #7dd3fc;
}
.cool-bouncing-night-switch::before {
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
.cool-bouncing-night-switch-knob {
  background: #fde047;
}
.cool-bouncing-night-switch[aria-checked="true"]::before {
  opacity: 1;
}
.cool-bouncing-night-switch[aria-checked="true"] .cool-bouncing-night-switch-knob {
  background: #e4e4e7;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bouncing-night-switch,
  .cool-bouncing-night-switch *,
  .cool-bouncing-night-switch::before,
  .cool-bouncing-night-switch::after,
  .cool-bouncing-night-switch *::before,
  .cool-bouncing-night-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BouncingNightSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob overshoots and settles as day turns to night behind it. A real switch for keyboards and screen readers. */
export function BouncingNightSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: BouncingNightSwitchProps) {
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
      className="cool-bouncing-night-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-bouncing-night-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-bouncing-night-switch-knob" />
    </button>
  )
}
