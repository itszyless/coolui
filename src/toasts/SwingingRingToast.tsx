'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-swinging-ring-toast {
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
  transform-origin: 50% 0;
  animation: cool-swinging-ring-toast-in 0.7s cubic-bezier(0.3, 1.7, 0.5, 1) both;
}
.cool-swinging-ring-toast-icon {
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
.cool-swinging-ring-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-swinging-ring-toast b {
  display: block;
  font-weight: 500;
}
.cool-swinging-ring-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-swinging-ring-toast button {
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
.cool-swinging-ring-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-swinging-ring-toast-in {
  from {
    transform: perspective(500px) rotateX(-100deg);
    opacity: 0;
  }
}
@property --cool-swinging-ring-toast-left {
  syntax: "<angle>";
  inherits: false;
  initial-value: 360deg;
}
.cool-swinging-ring-toast-icon::after {
  content: "";
  position: absolute;
  inset: -4px;
  padding: 2px;
  border-radius: 50%;
  background: conic-gradient(var(--color) var(--cool-swinging-ring-toast-left), rgba(255, 255, 255, 0.12) 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  animation: cool-swinging-ring-toast-time var(--time) linear both;
}
@keyframes cool-swinging-ring-toast-time {
  to {
    --cool-swinging-ring-toast-left: 0deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-swinging-ring-toast,
  .cool-swinging-ring-toast *,
  .cool-swinging-ring-toast::before,
  .cool-swinging-ring-toast::after,
  .cool-swinging-ring-toast *::before,
  .cool-swinging-ring-toast *::after {
    animation: none !important;
  }
}
`

export interface SwingingRingToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Swings down like a sign, then a ring closes around its icon. Announced politely to screen readers. */
export function SwingingRingToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: SwingingRingToastProps) {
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
      className="cool-swinging-ring-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-swinging-ring-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-swinging-ring-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-swinging-ring-toast-body">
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
