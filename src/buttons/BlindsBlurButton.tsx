'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-blinds-blur-button {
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
.cool-blinds-blur-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinds-blur-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-blinds-blur-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
@property --cool-blinds-blur-button-slat {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.cool-blinds-blur-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(
    90deg,
    var(--color) 0 var(--cool-blinds-blur-button-slat),
    transparent var(--cool-blinds-blur-button-slat) 12.5%
  );
  transition: --cool-blinds-blur-button-slat 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.cool-blinds-blur-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-blinds-blur-button-slat: 12.6%;
}
.cool-blinds-blur-button-label {
  display: grid;
}
.cool-blinds-blur-button-label > span {
  grid-area: 1 / 1;
  transition:
    opacity 0.35s,
    filter 0.35s,
    scale 0.35s;
}
.cool-blinds-blur-button-label > span + span,
.cool-blinds-blur-button:is(:hover, :focus-visible, [data-active]) .cool-blinds-blur-button-label > span {
  opacity: 0;
  filter: blur(6px);
  scale: 1.15;
}
.cool-blinds-blur-button:is(:hover, :focus-visible, [data-active])
  .cool-blinds-blur-button-label
  > span
  + span {
  opacity: 1;
  filter: none;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinds-blur-button,
  .cool-blinds-blur-button *,
  .cool-blinds-blur-button::before,
  .cool-blinds-blur-button::after,
  .cool-blinds-blur-button *::before,
  .cool-blinds-blur-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlindsBlurButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Slats turn until they meet while the label melts and reforms. Works on hover, on keyboard focus, or when you set `active`. */
export function BlindsBlurButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BlindsBlurButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-blinds-blur-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-blinds-blur-button" precedence="medium">
        {css}
      </style>
      <span className="cool-blinds-blur-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
