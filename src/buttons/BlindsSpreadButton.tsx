'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-blinds-spread-button {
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
.cool-blinds-spread-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinds-spread-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-blinds-spread-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
@property --cool-blinds-spread-button-slat {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.cool-blinds-spread-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(
    90deg,
    var(--color) 0 var(--cool-blinds-spread-button-slat),
    transparent var(--cool-blinds-spread-button-slat) 12.5%
  );
  transition: --cool-blinds-spread-button-slat 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.cool-blinds-spread-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-blinds-spread-button-slat: 12.6%;
}
.cool-blinds-spread-button-label {
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-blinds-spread-button:is(:hover, :focus-visible, [data-active]) .cool-blinds-spread-button-label {
  letter-spacing: 0.09em;
  margin-right: -0.09em;
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinds-spread-button,
  .cool-blinds-spread-button *,
  .cool-blinds-spread-button::before,
  .cool-blinds-spread-button::after,
  .cool-blinds-spread-button *::before,
  .cool-blinds-spread-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlindsSpreadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Slats turn until they meet while the letters step apart. Works on hover, on keyboard focus, or when you set `active`. */
export function BlindsSpreadButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BlindsSpreadButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-blinds-spread-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-blinds-spread-button" precedence="medium">
        {css}
      </style>
      <span className="cool-blinds-spread-button-label">{children}</span>
    </button>
  )
}
