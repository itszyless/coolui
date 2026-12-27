'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-rising-edge-toast {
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
  animation: cool-rising-edge-toast-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-rising-edge-toast-icon {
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
.cool-rising-edge-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-rising-edge-toast b {
  display: block;
  font-weight: 500;
}
.cool-rising-edge-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-rising-edge-toast button {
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
.cool-rising-edge-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-rising-edge-toast-in {
  from {
    translate: 0 60px;
    opacity: 0;
  }
}
@property --cool-rising-edge-toast-left {
  syntax: "<angle>";
  inherits: false;
  initial-value: 360deg;
}
.cool-rising-edge-toast::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(var(--color) var(--cool-rising-edge-toast-left), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  animation: cool-rising-edge-toast-time var(--time) linear both;
  pointer-events: none;
}
@keyframes cool-rising-edge-toast-time {
  to {
    --cool-rising-edge-toast-left: 0deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-rising-edge-toast,
  .cool-rising-edge-toast *,
  .cool-rising-edge-toast::before,
  .cool-rising-edge-toast::after,
  .cool-rising-edge-toast *::before,
  .cool-rising-edge-toast *::after {
    animation: none !important;
  }
}
`

export interface RisingEdgeToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Rises from below, then its outline burns away. Announced politely to screen readers. */
export function RisingEdgeToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: RisingEdgeToastProps) {
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })
  useEffect(() => {
    const timer = setTimeout(() => close.current?.(), duration * 1000)
    return () => clearTimeout(timer)
  }, [duration])

  return (
    <div
      role="status"
      className="cool-rising-edge-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-rising-edge-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-rising-edge-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-rising-edge-toast-body">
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
