'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-striped-blur-button {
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
.cool-striped-blur-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-striped-blur-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-striped-blur-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-striped-blur-button::before {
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
  animation: cool-striped-blur-button-run 0.8s linear infinite paused;
}
.cool-striped-blur-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-striped-blur-button-run {
  to {
    translate: 22.07px 0;
  }
}
.cool-striped-blur-button-label {
  display: grid;
}
.cool-striped-blur-button-label > span {
  grid-area: 1 / 1;
  transition:
    opacity 0.35s,
    filter 0.35s,
    scale 0.35s;
}
.cool-striped-blur-button-label > span + span,
.cool-striped-blur-button:is(:hover, :focus-visible, [data-active]) .cool-striped-blur-button-label > span {
  opacity: 0;
  filter: blur(6px);
  scale: 1.15;
}
.cool-striped-blur-button:is(:hover, :focus-visible, [data-active])
  .cool-striped-blur-button-label
  > span
  + span {
  opacity: 1;
  filter: none;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-striped-blur-button,
  .cool-striped-blur-button *,
  .cool-striped-blur-button::before,
  .cool-striped-blur-button::after,
  .cool-striped-blur-button *::before,
  .cool-striped-blur-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface StripedBlurButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Moving stripes slide under it while the label melts and reforms. Works on hover, on keyboard focus, or when you set `active`. */
export function StripedBlurButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: StripedBlurButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-striped-blur-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-striped-blur-button" precedence="medium">
        {css}
      </style>
      <span className="cool-striped-blur-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
