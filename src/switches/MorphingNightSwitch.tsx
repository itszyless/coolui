'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-morphing-night-switch {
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
.cool-morphing-night-switch:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-morphing-night-switch:disabled {
  opacity: 0.5;
  cursor: default;
}
.cool-morphing-night-switch-knob {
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
.cool-morphing-night-switch[aria-checked="true"] .cool-morphing-night-switch-knob {
  translate: 24px 0;
}
.cool-morphing-night-switch-knob {
  transition:
    translate 0.4s,
    border-radius 0.4s,
    rotate 0.4s;
}
.cool-morphing-night-switch[aria-checked="true"] .cool-morphing-night-switch-knob {
  border-radius: 6px;
  rotate: 90deg;
}
.cool-morphing-night-switch {
  overflow: hidden;
  background: #7dd3fc;
}
.cool-morphing-night-switch::before {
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
.cool-morphing-night-switch-knob {
  background: #fde047;
}
.cool-morphing-night-switch[aria-checked="true"]::before {
  opacity: 1;
}
.cool-morphing-night-switch[aria-checked="true"] .cool-morphing-night-switch-knob {
  background: #e4e4e7;
}
@media (prefers-reduced-motion: reduce) {
  .cool-morphing-night-switch,
  .cool-morphing-night-switch *,
  .cool-morphing-night-switch::before,
  .cool-morphing-night-switch::after,
  .cool-morphing-night-switch *::before,
  .cool-morphing-night-switch *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface MorphingNightSwitchProps {
  /** Leave this out and the switch keeps its own state. */
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** What it turns on. */
  label: string
  color?: string
  disabled?: boolean
}

/** The knob turns from round to square as day turns to night behind it. A real switch for keyboards and screen readers. */
export function MorphingNightSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  color = '#4ade80',
  disabled = false,
}: MorphingNightSwitchProps) {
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
      className="cool-morphing-night-switch"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-morphing-night-switch" precedence="medium">
        {css}
      </style>
      <span className="cool-morphing-night-switch-knob" />
    </button>
  )
}
