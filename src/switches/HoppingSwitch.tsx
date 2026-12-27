'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-hopping-switch {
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
.cool-hopping-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hopping-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-hopping-switch-knob {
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
.cool-hopping-switch[aria-checked="true"] .cool-hopping-switch-knob {
  translate: 24px 0;
}
.cool-hopping-switch[aria-checked="true"] .cool-hopping-switch-knob {
  animation: cool-hopping-switch-on 0.45s;
}
.cool-hopping-switch:not([aria-checked="true"]) .cool-hopping-switch-knob {
  animation: cool-hopping-switch-off 0.45s;
}
@keyframes cool-hopping-switch-on {
  45% {
    margin-top: -15px;
  }
}
@keyframes cool-hopping-switch-off {
  45% {
    margin-top: -15px;
  }
}
.cool-hopping-switch[aria-checked="true"] {
  background: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-hopping-switch,
  .cool-hopping-switch *,
  .cool-hopping-switch::before,
  .cool-hopping-switch::after,
  .cool-hopping-switch *::before,
  .cool-hopping-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HoppingSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob hops across as the track takes on colour. A real switch for keyboards and screen readers. */
export function HoppingSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: HoppingSwitchProps) {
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
      className="cool-hopping-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-hopping-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-hopping-switch-knob" />
    </button>
  )
}
