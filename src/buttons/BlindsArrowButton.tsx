'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-blinds-arrow-button {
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
.cool-blinds-arrow-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinds-arrow-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-blinds-arrow-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
@property --cool-blinds-arrow-button-slat {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.cool-blinds-arrow-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(
    90deg,
    var(--color) 0 var(--cool-blinds-arrow-button-slat),
    transparent var(--cool-blinds-arrow-button-slat) 12.5%
  );
  transition: --cool-blinds-arrow-button-slat 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.cool-blinds-arrow-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-blinds-arrow-button-slat: 12.6%;
}
.cool-blinds-arrow-button-arrow {
  display: grid;
  width: 0;
  opacity: 0;
  translate: -8px 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-blinds-arrow-button:is(:hover, :focus-visible, [data-active]) .cool-blinds-arrow-button-arrow {
  width: 22px;
  padding-left: 8px;
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinds-arrow-button,
  .cool-blinds-arrow-button *,
  .cool-blinds-arrow-button::before,
  .cool-blinds-arrow-button::after,
  .cool-blinds-arrow-button *::before,
  .cool-blinds-arrow-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlindsArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Slats turn until they meet while an arrow makes room for itself. Works on hover, on keyboard focus, or when you set `active`. */
export function BlindsArrowButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BlindsArrowButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-blinds-arrow-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-blinds-arrow-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-blinds-arrow-button-arrow">
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </span>
    </button>
  )
}
