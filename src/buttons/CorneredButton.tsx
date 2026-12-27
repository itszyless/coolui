'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-cornered-button {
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
.cool-cornered-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-cornered-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-cornered-button {
  overflow: visible;
  border-radius: 4px;
}
.cool-cornered-button::before {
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
.cool-cornered-button:is(:hover, :focus-visible, [data-active])::before {
  inset: -5px;
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .cool-cornered-button,
  .cool-cornered-button *,
  .cool-cornered-button::before,
  .cool-cornered-button::after,
  .cool-cornered-button *::before,
  .cool-cornered-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface CorneredButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Four corners snap into a frame while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function CorneredButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: CorneredButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-cornered-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-cornered-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
