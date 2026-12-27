'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-slant-arrow-button {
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
.cool-slant-arrow-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-slant-arrow-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-slant-arrow-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-slant-arrow-button::before {
  content: "";
  position: absolute;
  inset: 0 -25%;
  z-index: -1;
  background: var(--color);
  transform: translateX(-125%) skewX(-24deg);
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-duration: 0.6s;
}
.cool-slant-arrow-button:is(:hover, :focus-visible, [data-active])::before {
  transform: translateX(0) skewX(-24deg);
}
.cool-slant-arrow-button-arrow {
  display: grid;
  width: 0;
  opacity: 0;
  translate: -8px 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-slant-arrow-button:is(:hover, :focus-visible, [data-active]) .cool-slant-arrow-button-arrow {
  width: 22px;
  padding-left: 8px;
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-slant-arrow-button,
  .cool-slant-arrow-button *,
  .cool-slant-arrow-button::before,
  .cool-slant-arrow-button::after,
  .cool-slant-arrow-button *::before,
  .cool-slant-arrow-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SlantArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** A slanted sheet slides across while an arrow makes room for itself. Works on hover, on keyboard focus, or when you set `active`. */
export function SlantArrowButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: SlantArrowButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-slant-arrow-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-slant-arrow-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-slant-arrow-button-arrow">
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
