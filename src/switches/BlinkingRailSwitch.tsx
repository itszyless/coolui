'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-blinking-rail-switch {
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
.cool-blinking-rail-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinking-rail-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-blinking-rail-switch-knob {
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
.cool-blinking-rail-switch[aria-checked="true"] .cool-blinking-rail-switch-knob {
  translate: 24px 0;
}
.cool-blinking-rail-switch-knob {
  transition: translate 0s 0.16s;
}
.cool-blinking-rail-switch[aria-checked="true"] .cool-blinking-rail-switch-knob {
  animation: cool-blinking-rail-switch-on 0.34s;
}
.cool-blinking-rail-switch:not([aria-checked="true"]) .cool-blinking-rail-switch-knob {
  animation: cool-blinking-rail-switch-off 0.34s;
}
@keyframes cool-blinking-rail-switch-on {
  48% {
    scale: 0;
  }
}
@keyframes cool-blinking-rail-switch-off {
  48% {
    scale: 0;
  }
}
.cool-blinking-rail-switch {
  background: none;
}
.cool-blinking-rail-switch::before {
  content: "";
  position: absolute;
  inset: 10px 2px;
  border-radius: 9px;
  background: #3f3f46;
  transition: background 0.3s;
}
.cool-blinking-rail-switch[aria-checked="true"]::before {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinking-rail-switch,
  .cool-blinking-rail-switch *,
  .cool-blinking-rail-switch::before,
  .cool-blinking-rail-switch::after,
  .cool-blinking-rail-switch *::before,
  .cool-blinking-rail-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlinkingRailSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob vanishes and reappears as the track is a thin rail. A real switch for keyboards and screen readers. */
export function BlinkingRailSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: BlinkingRailSwitchProps) {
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
      className="cool-blinking-rail-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-blinking-rail-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-blinking-rail-switch-knob" />
    </button>
  )
}
