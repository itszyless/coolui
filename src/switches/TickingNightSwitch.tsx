'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-ticking-night-switch {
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
.cool-ticking-night-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-ticking-night-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-ticking-night-switch-knob {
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
.cool-ticking-night-switch[aria-checked="true"] .cool-ticking-night-switch-knob {
  translate: 24px 0;
}
.cool-ticking-night-switch-knob::after {
  content: "";
  position: absolute;
  left: 8px;
  top: 4px;
  width: 5px;
  height: 9px;
  border: solid #111;
  border-width: 0 2px 2px 0;
  rotate: 45deg;
  scale: 0;
  transition: scale 0.3s 0.1s cubic-bezier(0.3, 1.8, 0.5, 1);
}
.cool-ticking-night-switch[aria-checked="true"] .cool-ticking-night-switch-knob::after {
  scale: 1;
}
.cool-ticking-night-switch {
  overflow: hidden;
  background: #7dd3fc;
}
.cool-ticking-night-switch::before {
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
.cool-ticking-night-switch-knob {
  background: #fde047;
}
.cool-ticking-night-switch[aria-checked="true"]::before {
  opacity: 1;
}
.cool-ticking-night-switch[aria-checked="true"] .cool-ticking-night-switch-knob {
  background: #e4e4e7;
}
@media (prefers-reduced-motion: reduce) {
  .cool-ticking-night-switch,
  .cool-ticking-night-switch *,
  .cool-ticking-night-switch::before,
  .cool-ticking-night-switch::after,
  .cool-ticking-night-switch *::before,
  .cool-ticking-night-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface TickingNightSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** A tick draws itself on the knob as day turns to night behind it. A real switch for keyboards and screen readers. */
export function TickingNightSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: TickingNightSwitchProps) {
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
      className="cool-ticking-night-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-ticking-night-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-ticking-night-switch-knob" />
    </button>
  )
}
