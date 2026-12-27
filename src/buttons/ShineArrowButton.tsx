'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-shine-arrow-button {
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
.cool-shine-arrow-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-shine-arrow-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-shine-arrow-button {
  background: linear-gradient(#2a2a31, #1b1b20);
}
.cool-shine-arrow-button::before {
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
.cool-shine-arrow-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 100% 0;
  transition: translate 0.8s cubic-bezier(0.3, 0.6, 0.3, 1);
}
.cool-shine-arrow-button-arrow {
  display: grid;
  width: 0;
  opacity: 0;
  translate: -8px 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-shine-arrow-button:is(:hover, :focus-visible, [data-active]) .cool-shine-arrow-button-arrow {
  width: 22px;
  padding-left: 8px;
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-shine-arrow-button,
  .cool-shine-arrow-button *,
  .cool-shine-arrow-button::before,
  .cool-shine-arrow-button::after,
  .cool-shine-arrow-button *::before,
  .cool-shine-arrow-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ShineArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A glint crosses the surface while an arrow makes room for itself. Works on hover, on keyboard focus, or when you set `active`. */
export function ShineArrowButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: ShineArrowButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-shine-arrow-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-shine-arrow-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-shine-arrow-button-arrow">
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
