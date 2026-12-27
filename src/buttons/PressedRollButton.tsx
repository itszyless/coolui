'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-pressed-roll-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 20px;
  border: 0;
  border-radius: 12px;
  background: #202024;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  color: #f4f4f5;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.35s;
}
.cool-pressed-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-pressed-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-pressed-roll-button {
  overflow: visible;
  background: #26262c;
  box-shadow:
    0 5px 0 #0c0c0e,
    0 5px 0 1px var(--color),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  translate: 0 -2px;
  transition:
    translate 0.16s,
    box-shadow 0.16s;
}
.cool-pressed-roll-button:is(:hover, :focus-visible, [data-active]) {
  translate: 0 2px;
  box-shadow:
    0 1px 0 #0c0c0e,
    0 1px 0 1px var(--color),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
}
.cool-pressed-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-pressed-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-pressed-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-pressed-roll-button:is(:hover, :focus-visible, [data-active]) .cool-pressed-roll-button-label > span {
  translate: 0 -120%;
}
.cool-pressed-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-pressed-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-pressed-roll-button,
  .cool-pressed-roll-button *,
  .cool-pressed-roll-button::before,
  .cool-pressed-roll-button::after,
  .cool-pressed-roll-button *::before,
  .cool-pressed-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PressedRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A thick key that sinks while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function PressedRollButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: PressedRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-pressed-roll-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-pressed-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-pressed-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
