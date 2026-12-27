'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-striped-arrow-button {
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
.cool-striped-arrow-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-striped-arrow-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-striped-arrow-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-striped-arrow-button::before {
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
  animation: cool-striped-arrow-button-run 0.8s linear infinite paused;
}
.cool-striped-arrow-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-striped-arrow-button-run {
  to {
    translate: 22.07px 0;
  }
}
.cool-striped-arrow-button-arrow {
  display: grid;
  width: 0;
  opacity: 0;
  translate: -8px 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-striped-arrow-button:is(:hover, :focus-visible, [data-active]) .cool-striped-arrow-button-arrow {
  width: 22px;
  padding-left: 8px;
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-striped-arrow-button,
  .cool-striped-arrow-button *,
  .cool-striped-arrow-button::before,
  .cool-striped-arrow-button::after,
  .cool-striped-arrow-button *::before,
  .cool-striped-arrow-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface StripedArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Moving stripes slide under it while an arrow makes room for itself. Works on hover, on keyboard focus, or when you set `active`. */
export function StripedArrowButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: StripedArrowButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-striped-arrow-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-striped-arrow-button" precedence="medium">
        {css}
      </style>
      <span>{children}</span>
      <span className="cool-striped-arrow-button-arrow">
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
