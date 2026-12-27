'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-traced-relay-button {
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
.cool-traced-relay-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-traced-relay-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
@property --cool-traced-relay-button-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-traced-relay-button::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(from 200deg, var(--color) var(--cool-traced-relay-button-turn), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  transition: --cool-traced-relay-button-turn 0.7s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-traced-relay-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-traced-relay-button-turn: 360deg;
}
.cool-traced-relay-button-arrow {
  display: grid;
  overflow: hidden;
  margin-left: 8px;
}
.cool-traced-relay-button-arrow svg {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-traced-relay-button-arrow svg + svg {
  translate: -110% 0;
}
.cool-traced-relay-button:is(:hover, :focus-visible, [data-active]) .cool-traced-relay-button-arrow svg {
  translate: 110% 0;
}
.cool-traced-relay-button:is(:hover, :focus-visible, [data-active])
  .cool-traced-relay-button-arrow
  svg
  + svg {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-traced-relay-button,
  .cool-traced-relay-button *,
  .cool-traced-relay-button::before,
  .cool-traced-relay-button::after,
  .cool-traced-relay-button *::before,
  .cool-traced-relay-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface TracedRelayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A line draws itself round the edge while one arrow leaves as the next arrives. Works on hover, on keyboard focus, or when you set `active`. */
export function TracedRelayButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: TracedRelayButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-traced-relay-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-traced-relay-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-traced-relay-button-arrow">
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
