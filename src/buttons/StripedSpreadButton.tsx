'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-striped-spread-button {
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
.cool-striped-spread-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-striped-spread-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-striped-spread-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-striped-spread-button::before {
  content: "";
  position: absolute;
  inset: 0 -30px;
  z-index: -1;
  background: repeating-linear-gradient(
    115deg,
    var(--color) 0 10px,
    color-mix(in srgb, var(--color) 78%, #000) 10px 20px
  );
  opacity: 0;
  transition: opacity 0.3s;
  animation: cool-striped-spread-button-run 0.8s linear infinite paused;
}
.cool-striped-spread-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-striped-spread-button-run {
  to {
    translate: 22.07px 0;
  }
}
.cool-striped-spread-button-label {
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-striped-spread-button:is(:hover, :focus-visible, [data-active]) .cool-striped-spread-button-label {
  letter-spacing: 0.09em;
  margin-right: -0.09em;
}
@media (prefers-reduced-motion: reduce) {
  .cool-striped-spread-button,
  .cool-striped-spread-button *,
  .cool-striped-spread-button::before,
  .cool-striped-spread-button::after,
  .cool-striped-spread-button *::before,
  .cool-striped-spread-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface StripedSpreadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Moving stripes slide under it while the letters step apart. Works on hover, on keyboard focus, or when you set `active`. */
export function StripedSpreadButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: StripedSpreadButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-striped-spread-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-striped-spread-button" precedence="medium">
        {css}
      </style>
      <span className="cool-striped-spread-button-label">{children}</span>
    </button>
  )
}
