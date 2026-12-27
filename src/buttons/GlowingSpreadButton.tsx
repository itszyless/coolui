'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-glowing-spread-button {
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
.cool-glowing-spread-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-glowing-spread-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-glowing-spread-button {
  overflow: visible;
  background: #17171a;
}
.cool-glowing-spread-button::before {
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
.cool-glowing-spread-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  scale: 1;
}
.cool-glowing-spread-button-label {
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-spread-button:is(:hover, :focus-visible, [data-active]) .cool-glowing-spread-button-label {
  letter-spacing: 0.09em;
  margin-right: -0.09em;
}
@media (prefers-reduced-motion: reduce) {
  .cool-glowing-spread-button,
  .cool-glowing-spread-button *,
  .cool-glowing-spread-button::before,
  .cool-glowing-spread-button::after,
  .cool-glowing-spread-button *::before,
  .cool-glowing-spread-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlowingSpreadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Light leaks out around it while the letters step apart. Works on hover, on keyboard focus, or when you set `active`. */
export function GlowingSpreadButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: GlowingSpreadButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-glowing-spread-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-glowing-spread-button" precedence="medium">
        {css}
      </style>
      <span className="cool-glowing-spread-button-label">{children}</span>
    </button>
  )
}
