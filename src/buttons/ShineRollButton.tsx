'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-shine-roll-button {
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
.cool-shine-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-shine-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-shine-roll-button {
  background: linear-gradient(#2a2a31, #1b1b20);
}
.cool-shine-roll-button::before {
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
.cool-shine-roll-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 100% 0;
  transition: translate 0.8s cubic-bezier(0.3, 0.6, 0.3, 1);
}
.cool-shine-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-shine-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-shine-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-shine-roll-button:is(:hover, :focus-visible, [data-active]) .cool-shine-roll-button-label > span {
  translate: 0 -120%;
}
.cool-shine-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-shine-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-shine-roll-button,
  .cool-shine-roll-button *,
  .cool-shine-roll-button::before,
  .cool-shine-roll-button::after,
  .cool-shine-roll-button *::before,
  .cool-shine-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ShineRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** A glint crosses the surface while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function ShineRollButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: ShineRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-shine-roll-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-shine-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-shine-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
