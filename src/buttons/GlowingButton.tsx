'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-glowing-button {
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
.cool-glowing-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-glowing-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-glowing-button {
  overflow: visible;
  background: #17171a;
}
.cool-glowing-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  box-shadow:
    0 0 0 1px var(--color),
    0 0 26px 2px color-mix(in srgb, var(--color) 65%, transparent);
  opacity: 0;
  scale: 0.9;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  scale: 1;
}

@media (prefers-reduced-motion: reduce) {
  .cool-glowing-button,
  .cool-glowing-button *,
  .cool-glowing-button::before,
  .cool-glowing-button::after,
  .cool-glowing-button *::before,
  .cool-glowing-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlowingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Light leaks out around it while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function GlowingButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: GlowingButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-glowing-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-glowing-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
