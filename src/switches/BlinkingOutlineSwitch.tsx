'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-blinking-outline-switch {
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
.cool-blinking-outline-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinking-outline-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-blinking-outline-switch-knob {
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
.cool-blinking-outline-switch[aria-checked="true"] .cool-blinking-outline-switch-knob {
  translate: 24px 0;
}
.cool-blinking-outline-switch-knob {
  transition: translate 0s 0.16s;
}
.cool-blinking-outline-switch[aria-checked="true"] .cool-blinking-outline-switch-knob {
  animation: cool-blinking-outline-switch-on 0.34s;
}
.cool-blinking-outline-switch:not([aria-checked="true"]) .cool-blinking-outline-switch-knob {
  animation: cool-blinking-outline-switch-off 0.34s;
}
@keyframes cool-blinking-outline-switch-on {
  48% {
    scale: 0;
  }
}
@keyframes cool-blinking-outline-switch-off {
  48% {
    scale: 0;
  }
}
.cool-blinking-outline-switch {
  background: none;
  box-shadow: inset 0 0 0 1.5px #52525b;
}
.cool-blinking-outline-switch-knob {
  background: #71717a;
  box-shadow: none;
}
.cool-blinking-outline-switch[aria-checked="true"] {
  box-shadow: inset 0 0 0 1.5px var(--color);
}
.cool-blinking-outline-switch[aria-checked="true"] .cool-blinking-outline-switch-knob {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinking-outline-switch,
  .cool-blinking-outline-switch *,
  .cool-blinking-outline-switch::before,
  .cool-blinking-outline-switch::after,
  .cool-blinking-outline-switch *::before,
  .cool-blinking-outline-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlinkingOutlineSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob vanishes and reappears as only the outline lights up. A real switch for keyboards and screen readers. */
export function BlinkingOutlineSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: BlinkingOutlineSwitchProps) {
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
      className="cool-blinking-outline-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-blinking-outline-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-blinking-outline-switch-knob" />
    </button>
  )
}
