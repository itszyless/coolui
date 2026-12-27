'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-fill-button {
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
.cool-fill-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-fill-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-fill-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-fill-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--color);
  scale: 0 1;
  transform-origin: 0 50%;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-fill-button:is(:hover, :focus-visible, [data-active])::before {
  scale: 1 1;
}

@media (prefers-reduced-motion: reduce) {
  .cool-fill-button,
  .cool-fill-button *,
  .cool-fill-button::before,
  .cool-fill-button::after,
  .cool-fill-button *::before,
  .cool-fill-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour fills it from the left while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function FillButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: FillButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-fill-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-fill-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
