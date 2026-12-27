'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-glowing-relay-button {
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
.cool-glowing-relay-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-glowing-relay-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-glowing-relay-button {
  overflow: visible;
  background: #17171a;
}
.cool-glowing-relay-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  box-shadow:
    0 0 0 1px var(--color),
    0 0 26px 2px color-mix(in srgb, var(--color) 65%, transparent);
  opacity: 0;
  scale: 0.9;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-relay-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  scale: 1;
}
.cool-glowing-relay-button-arrow {
  display: grid;
  overflow: hidden;
  margin-left: 8px;
}
.cool-glowing-relay-button-arrow svg {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-relay-button-arrow svg + svg {
  translate: -110% 0;
}
.cool-glowing-relay-button:is(:hover, :focus-visible, [data-active]) .cool-glowing-relay-button-arrow svg {
  translate: 110% 0;
}
.cool-glowing-relay-button:is(:hover, :focus-visible, [data-active])
  .cool-glowing-relay-button-arrow
  svg
  + svg {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-glowing-relay-button,
  .cool-glowing-relay-button *,
  .cool-glowing-relay-button::before,
  .cool-glowing-relay-button::after,
  .cool-glowing-relay-button *::before,
  .cool-glowing-relay-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlowingRelayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Light leaks out around it while one arrow leaves as the next arrives. Works on hover, on keyboard focus, or when you set `active`. */
export function GlowingRelayButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: GlowingRelayButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-glowing-relay-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-glowing-relay-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-glowing-relay-button-arrow">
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
