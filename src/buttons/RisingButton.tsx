'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-rising-button {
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
.cool-rising-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rising-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-rising-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-rising-button::before {
  content: "";
  position: absolute;
  inset: 0 -10%;
  z-index: -1;
  background: var(--color);
  border-radius: 50% 50% 0 0;
  translate: 0 102%;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-rising-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 0 0;
  border-radius: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cool-rising-button,
  .cool-rising-button *,
  .cool-rising-button::before,
  .cool-rising-button::after,
  .cool-rising-button *::before,
  .cool-rising-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RisingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour floods up from below while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function RisingButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: RisingButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-rising-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-rising-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
