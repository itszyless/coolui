'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-shine-blur-button {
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
.cool-shine-blur-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-shine-blur-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-shine-blur-button {
  background: linear-gradient(#2a2a31, #1b1b20);
}
.cool-shine-blur-button::before {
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
.cool-shine-blur-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 100% 0;
  transition: translate 0.8s cubic-bezier(0.3, 0.6, 0.3, 1);
}
.cool-shine-blur-button-label {
  display: grid;
}
.cool-shine-blur-button-label > span {
  grid-area: 1 / 1;
  transition:
    opacity 0.35s,
    filter 0.35s,
    scale 0.35s;
}
.cool-shine-blur-button-label > span + span,
.cool-shine-blur-button:is(:hover, :focus-visible, [data-active]) .cool-shine-blur-button-label > span {
  opacity: 0;
  filter: blur(6px);
  scale: 1.15;
}
.cool-shine-blur-button:is(:hover, :focus-visible, [data-active])
  .cool-shine-blur-button-label
  > span
  + span {
  opacity: 1;
  filter: none;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-shine-blur-button,
  .cool-shine-blur-button *,
  .cool-shine-blur-button::before,
  .cool-shine-blur-button::after,
  .cool-shine-blur-button *::before,
  .cool-shine-blur-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ShineBlurButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A glint crosses the surface while the label melts and reforms. Works on hover, on keyboard focus, or when you set `active`. */
export function ShineBlurButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: ShineBlurButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-shine-blur-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-shine-blur-button" precedence="medium">
        {css}
      </style>
      <span className="cool-shine-blur-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
