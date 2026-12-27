'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-pressed-arrow-button {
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
.cool-pressed-arrow-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-pressed-arrow-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-pressed-arrow-button {
  overflow: visible;
  background: #26262c;
  box-shadow:
    0 5px 0 #0c0c0e,
    0 5px 0 1px var(--color),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  translate: 0 -2px;
  transition:
    translate 0.16s,
    box-shadow 0.16s;
}
.cool-pressed-arrow-button:is(:hover, :focus-visible, [data-active]) {
  translate: 0 2px;
  box-shadow:
    0 1px 0 #0c0c0e,
    0 1px 0 1px var(--color),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
}
.cool-pressed-arrow-button-arrow {
  display: grid;
  width: 0;
  opacity: 0;
  translate: -8px 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-pressed-arrow-button:is(:hover, :focus-visible, [data-active]) .cool-pressed-arrow-button-arrow {
  width: 22px;
  padding-left: 8px;
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-pressed-arrow-button,
  .cool-pressed-arrow-button *,
  .cool-pressed-arrow-button::before,
  .cool-pressed-arrow-button::after,
  .cool-pressed-arrow-button *::before,
  .cool-pressed-arrow-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PressedArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A thick key that sinks while an arrow makes room for itself. Works on hover, on keyboard focus, or when you set `active`. */
export function PressedArrowButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: PressedArrowButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-pressed-arrow-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-pressed-arrow-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-pressed-arrow-button-arrow">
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
