'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-unfolding-plain-toast {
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
  animation: cool-unfolding-plain-toast-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-unfolding-plain-toast-icon {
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
.cool-unfolding-plain-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-unfolding-plain-toast b {
  display: block;
  font-weight: 500;
}
.cool-unfolding-plain-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-unfolding-plain-toast button {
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
.cool-unfolding-plain-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-unfolding-plain-toast-in {
  from {
    clip-path: circle(20px at 30px 50%);
    translate: 120px 0;
  }
  to {
    clip-path: circle(400px at 30px 50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-unfolding-plain-toast,
  .cool-unfolding-plain-toast *,
  .cool-unfolding-plain-toast::before,
  .cool-unfolding-plain-toast::after,
  .cool-unfolding-plain-toast *::before,
  .cool-unfolding-plain-toast *::after {
    animation: none !important;
  }
}
`

export interface UnfoldingPlainToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called by the close button. */
  onClose?: () => void
  color?: string
}

/** Unfolds from a small dot, then it waits to be dismissed. Announced politely to screen readers. */
export function UnfoldingPlainToast({
  title,
  text,
  icon = '✓',
  onClose,
  color = '#4ade80',
}: UnfoldingPlainToastProps) {
  return (
    <div role="status" className="cool-unfolding-plain-toast" style={{ '--color': color } as CSSProperties}>
      <style href="cool-unfolding-plain-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-unfolding-plain-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-unfolding-plain-toast-body">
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
