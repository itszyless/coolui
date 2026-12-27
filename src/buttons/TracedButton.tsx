'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-traced-button {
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
.cool-traced-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-traced-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
@property --cool-traced-button-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-traced-button::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(from 200deg, var(--color) var(--cool-traced-button-turn), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  transition: --cool-traced-button-turn 0.7s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-traced-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-traced-button-turn: 360deg;
}

@media (prefers-reduced-motion: reduce) {
  .cool-traced-button,
  .cool-traced-button *,
  .cool-traced-button::before,
  .cool-traced-button::after,
  .cool-traced-button *::before,
  .cool-traced-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface TracedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A line draws itself round the edge while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function TracedButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: TracedButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-traced-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-traced-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
