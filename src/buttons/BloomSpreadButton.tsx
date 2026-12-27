'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-bloom-spread-button {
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
.cool-bloom-spread-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-bloom-spread-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-bloom-spread-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-bloom-spread-button::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 110%;
  aspect-ratio: 1;
  z-index: -1;
  border-radius: 50%;
  background: var(--color);
  translate: -50% -50%;
  scale: 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bloom-spread-button:is(:hover, :focus-visible, [data-active])::before {
  scale: 1;
}
.cool-bloom-spread-button-label {
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bloom-spread-button:is(:hover, :focus-visible, [data-active]) .cool-bloom-spread-button-label {
  letter-spacing: 0.09em;
  margin-right: -0.09em;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bloom-spread-button,
  .cool-bloom-spread-button *,
  .cool-bloom-spread-button::before,
  .cool-bloom-spread-button::after,
  .cool-bloom-spread-button *::before,
  .cool-bloom-spread-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BloomSpreadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour opens from the centre while the letters step apart. Works on hover, on keyboard focus, or when you set `active`. */
export function BloomSpreadButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BloomSpreadButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-bloom-spread-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-bloom-spread-button" precedence="medium">
        {css}
      </style>
      <span className="cool-bloom-spread-button-label">{children}</span>
    </button>
  )
}
