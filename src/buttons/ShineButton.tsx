'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-shine-button {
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
.cool-shine-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-shine-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-shine-button {
  background: linear-gradient(#2a2a31, #1b1b20);
}
.cool-shine-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    105deg,
    transparent 35%,
    color-mix(in srgb, var(--color) 75%, transparent) 50%,
    transparent 65%
  );
  translate: -100% 0;
}
.cool-shine-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 100% 0;
  transition: translate 0.8s cubic-bezier(0.3, 0.6, 0.3, 1);
}

@media (prefers-reduced-motion: reduce) {
  .cool-shine-button,
  .cool-shine-button *,
  .cool-shine-button::before,
  .cool-shine-button::after,
  .cool-shine-button *::before,
  .cool-shine-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ShineButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A glint crosses the surface while the label holds still. Works on hover, on keyboard focus, or when you set `active`. */
export function ShineButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: ShineButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-shine-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-shine-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
    </button>
  )
}
