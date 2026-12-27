'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-cornered-roll-button {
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
.cool-cornered-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-cornered-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-cornered-roll-button {
  overflow: visible;
  border-radius: 4px;
}
.cool-cornered-roll-button::before {
  content: "";
  position: absolute;
  inset: 6px;
  --l: linear-gradient(var(--color) 0 0);
  background:
    var(--l) 0 0 / 9px 1.5px,
    var(--l) 0 0 / 1.5px 9px,
    var(--l) 100% 0 / 9px 1.5px,
    var(--l) 100% 0 / 1.5px 9px,
    var(--l) 0 100% / 9px 1.5px,
    var(--l) 0 100% / 1.5px 9px,
    var(--l) 100% 100% / 9px 1.5px,
    var(--l) 100% 100% / 1.5px 9px;
  background-repeat: no-repeat;
  opacity: 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-cornered-roll-button:is(:hover, :focus-visible, [data-active])::before {
  inset: -5px;
  opacity: 1;
}
.cool-cornered-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-cornered-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-cornered-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-cornered-roll-button:is(:hover, :focus-visible, [data-active]) .cool-cornered-roll-button-label > span {
  translate: 0 -120%;
}
.cool-cornered-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-cornered-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-cornered-roll-button,
  .cool-cornered-roll-button *,
  .cool-cornered-roll-button::before,
  .cool-cornered-roll-button::after,
  .cool-cornered-roll-button *::before,
  .cool-cornered-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface CorneredRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Four corners snap into a frame while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function CorneredRollButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: CorneredRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-cornered-roll-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-cornered-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-cornered-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
