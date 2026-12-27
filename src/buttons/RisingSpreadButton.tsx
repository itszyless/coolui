'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-rising-spread-button {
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
.cool-rising-spread-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rising-spread-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-rising-spread-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-rising-spread-button::before {
  content: "";
  position: absolute;
  inset: 0 -10%;
  z-index: -1;
  background: var(--color);
  border-radius: 50% 50% 0 0;
  translate: 0 102%;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-rising-spread-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 0 0;
  border-radius: 0;
}
.cool-rising-spread-button-label {
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-rising-spread-button:is(:hover, :focus-visible, [data-active]) .cool-rising-spread-button-label {
  letter-spacing: 0.09em;
  margin-right: -0.09em;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rising-spread-button,
  .cool-rising-spread-button *,
  .cool-rising-spread-button::before,
  .cool-rising-spread-button::after,
  .cool-rising-spread-button *::before,
  .cool-rising-spread-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RisingSpreadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour floods up from below while the letters step apart. Works on hover, on keyboard focus, or when you set `active`. */
export function RisingSpreadButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: RisingSpreadButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-rising-spread-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-rising-spread-button" precedence="medium">
        {css}
      </style>
      <span className="cool-rising-spread-button-label">{children}</span>
    </button>
  )
}
