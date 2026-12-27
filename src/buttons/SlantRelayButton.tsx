'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-slant-relay-button {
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
.cool-slant-relay-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-slant-relay-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-slant-relay-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-slant-relay-button::before {
  content: "";
  position: absolute;
  inset: 0 -25%;
  z-index: -1;
  background: var(--color);
  transform: translateX(-125%) skewX(-24deg);
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-duration: 0.6s;
}
.cool-slant-relay-button:is(:hover, :focus-visible, [data-active])::before {
  transform: translateX(0) skewX(-24deg);
}
.cool-slant-relay-button-arrow {
  display: grid;
  overflow: hidden;
  margin-left: 8px;
}
.cool-slant-relay-button-arrow svg {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-slant-relay-button-arrow svg + svg {
  translate: -110% 0;
}
.cool-slant-relay-button:is(:hover, :focus-visible, [data-active]) .cool-slant-relay-button-arrow svg {
  translate: 110% 0;
}
.cool-slant-relay-button:is(:hover, :focus-visible, [data-active]) .cool-slant-relay-button-arrow svg + svg {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-slant-relay-button,
  .cool-slant-relay-button *,
  .cool-slant-relay-button::before,
  .cool-slant-relay-button::after,
  .cool-slant-relay-button *::before,
  .cool-slant-relay-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SlantRelayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** A slanted sheet slides across while one arrow leaves as the next arrives. Works on hover, on keyboard focus, or when you set `active`. */
export function SlantRelayButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: SlantRelayButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-slant-relay-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-slant-relay-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-slant-relay-button-arrow">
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
