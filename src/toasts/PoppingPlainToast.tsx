'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-popping-plain-toast {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 14px;
  width: 290px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border-radius: 16px;
  background: #1c1c20;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.1),
    0 18px 40px -16px #000;
  color: #f4f4f5;
  font-size: 14px;
  transform-origin: 50% 50%;
  animation: cool-popping-plain-toast-in 0.55s cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
.cool-popping-plain-toast-icon {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--color) 20%, transparent);
  color: var(--color);
}
.cool-popping-plain-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-popping-plain-toast b {
  display: block;
  font-weight: 500;
}
.cool-popping-plain-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-popping-plain-toast button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: #a1a1aa;
  font-size: 17px;
  line-height: 1;
  cursor: pointer;
}
.cool-popping-plain-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-popping-plain-toast-in {
  from {
    scale: 0.4;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-popping-plain-toast,
  .cool-popping-plain-toast *,
  .cool-popping-plain-toast::before,
  .cool-popping-plain-toast::after,
  .cool-popping-plain-toast *::before,
  .cool-popping-plain-toast *::after {
    animation: none !important;
  }
}
`

export interface PoppingPlainToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called by the close button. */
  onClose?: () => void
  color?: string
}

/** Pops up with a wobble, then it waits to be dismissed. Announced politely to screen readers. */
export function PoppingPlainToast({
  title,
  text,
  icon = '✓',
  onClose,
  color = '#4ade80',
}: PoppingPlainToastProps) {
  return (
    <div role="status" className="cool-popping-plain-toast" style={{ '--color': color } as CSSProperties}>
      <style href="cool-popping-plain-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-popping-plain-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-popping-plain-toast-body">
        <b>{title}</b>
        {text && <small>{text}</small>}
      </div>
      {onClose && (
        <button type="button" aria-label="Dismiss" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}
