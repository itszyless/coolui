'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-bloom-relay-button {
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
.cool-bloom-relay-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-bloom-relay-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-bloom-relay-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-bloom-relay-button::before {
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
.cool-bloom-relay-button:is(:hover, :focus-visible, [data-active])::before {
  scale: 1;
}
.cool-bloom-relay-button-arrow {
  display: grid;
  overflow: hidden;
  margin-left: 8px;
}
.cool-bloom-relay-button-arrow svg {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bloom-relay-button-arrow svg + svg {
  translate: -110% 0;
}
.cool-bloom-relay-button:is(:hover, :focus-visible, [data-active]) .cool-bloom-relay-button-arrow svg {
  translate: 110% 0;
}
.cool-bloom-relay-button:is(:hover, :focus-visible, [data-active]) .cool-bloom-relay-button-arrow svg + svg {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bloom-relay-button,
  .cool-bloom-relay-button *,
  .cool-bloom-relay-button::before,
  .cool-bloom-relay-button::after,
  .cool-bloom-relay-button *::before,
  .cool-bloom-relay-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BloomRelayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour opens from the centre while one arrow leaves as the next arrives. Works on hover, on keyboard focus, or when you set `active`. */
export function BloomRelayButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BloomRelayButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-bloom-relay-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-bloom-relay-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-bloom-relay-button-arrow">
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
