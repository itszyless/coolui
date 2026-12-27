'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-doors-relay-button {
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
.cool-doors-relay-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-doors-relay-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-doors-relay-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-doors-relay-button::before,
.cool-doors-relay-button::after {
  content: "";
  position: absolute;
  inset: 0 49.5% 0 0;
  z-index: -1;
  background: var(--color);
  translate: -101% 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-doors-relay-button::after {
  inset: 0 0 0 49.5%;
  translate: 101% 0;
}
.cool-doors-relay-button:is(:hover, :focus-visible, [data-active])::before,
.cool-doors-relay-button:is(:hover, :focus-visible, [data-active])::after {
  translate: 0 0;
}
.cool-doors-relay-button-arrow {
  display: grid;
  overflow: hidden;
  margin-left: 8px;
}
.cool-doors-relay-button-arrow svg {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-doors-relay-button-arrow svg + svg {
  translate: -110% 0;
}
.cool-doors-relay-button:is(:hover, :focus-visible, [data-active]) .cool-doors-relay-button-arrow svg {
  translate: 110% 0;
}
.cool-doors-relay-button:is(:hover, :focus-visible, [data-active]) .cool-doors-relay-button-arrow svg + svg {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-doors-relay-button,
  .cool-doors-relay-button *,
  .cool-doors-relay-button::before,
  .cool-doors-relay-button::after,
  .cool-doors-relay-button *::before,
  .cool-doors-relay-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DoorsRelayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Two doors slide shut while one arrow leaves as the next arrives. Works on hover, on keyboard focus, or when you set `active`. */
export function DoorsRelayButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: DoorsRelayButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-doors-relay-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-doors-relay-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-doors-relay-button-arrow">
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
