'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-blinds-button {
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
.cool-blinds-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinds-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-blinds-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
@property --cool-blinds-button-slat {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.cool-blinds-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(
    90deg,
    var(--color) 0 var(--cool-blinds-button-slat),
    transparent var(--cool-blinds-button-slat) 12.5%
  );
  transition: --cool-blinds-button-slat 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.cool-blinds-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-blinds-button-slat: 12.6%;
}

@media (prefers-reduced-motion: reduce) {
  .cool-blinds-button,
  .cool-blinds-button *,
  .cool-blinds-button::before,
  .cool-blinds-button::after,
  .cool-blinds-button *::before,
  .cool-blinds-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlindsButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Slats turn until they meet while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function BlindsButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BlindsButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-blinds-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-blinds-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
