'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-blinking-groove-switch {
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
.cool-blinking-groove-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinking-groove-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-blinking-groove-switch-knob {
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
.cool-blinking-groove-switch[aria-checked="true"] .cool-blinking-groove-switch-knob {
  translate: 24px 0;
}
.cool-blinking-groove-switch-knob {
  transition: translate 0s 0.16s;
}
.cool-blinking-groove-switch[aria-checked="true"] .cool-blinking-groove-switch-knob {
  animation: cool-blinking-groove-switch-on 0.34s;
}
.cool-blinking-groove-switch:not([aria-checked="true"]) .cool-blinking-groove-switch-knob {
  animation: cool-blinking-groove-switch-off 0.34s;
}
@keyframes cool-blinking-groove-switch-on {
  48% {
    scale: 0;
  }
}
@keyframes cool-blinking-groove-switch-off {
  48% {
    scale: 0;
  }
}
.cool-blinking-groove-switch {
  background: #0e0e10;
  box-shadow:
    inset 0 2px 5px #000,
    0 1px 0 rgba(255, 255, 255, 0.14);
}
.cool-blinking-groove-switch-knob {
  background: linear-gradient(#fafafa, #a1a1aa);
}
.cool-blinking-groove-switch[aria-checked="true"] {
  background: color-mix(in srgb, var(--color) 60%, #0e0e10);
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinking-groove-switch,
  .cool-blinking-groove-switch *,
  .cool-blinking-groove-switch::before,
  .cool-blinking-groove-switch::after,
  .cool-blinking-groove-switch *::before,
  .cool-blinking-groove-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlinkingGrooveSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob vanishes and reappears as the track is pressed into the page. A real switch for keyboards and screen readers. */
export function BlinkingGrooveSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: BlinkingGrooveSwitchProps) {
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
      className="cool-blinking-groove-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-blinking-groove-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-blinking-groove-switch-knob" />
    </button>
  )
}
