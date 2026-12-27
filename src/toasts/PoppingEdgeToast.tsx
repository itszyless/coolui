'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-popping-edge-toast {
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
  animation: cool-popping-edge-toast-in 0.55s cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
.cool-popping-edge-toast-icon {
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
.cool-popping-edge-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-popping-edge-toast b {
  display: block;
  font-weight: 500;
}
.cool-popping-edge-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-popping-edge-toast button {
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
.cool-popping-edge-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-popping-edge-toast-in {
  from {
    scale: 0.4;
    opacity: 0;
  }
}
@property --cool-popping-edge-toast-left {
  syntax: "<angle>";
  inherits: false;
  initial-value: 360deg;
}
.cool-popping-edge-toast::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(var(--color) var(--cool-popping-edge-toast-left), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  animation: cool-popping-edge-toast-time var(--time) linear both;
  pointer-events: none;
}
@keyframes cool-popping-edge-toast-time {
  to {
    --cool-popping-edge-toast-left: 0deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-popping-edge-toast,
  .cool-popping-edge-toast *,
  .cool-popping-edge-toast::before,
  .cool-popping-edge-toast::after,
  .cool-popping-edge-toast *::before,
  .cool-popping-edge-toast *::after {
    animation: none !important;
  }
}
`

export interface PoppingEdgeToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Pops up with a wobble, then its outline burns away. Announced politely to screen readers. */
export function PoppingEdgeToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: PoppingEdgeToastProps) {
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
      className="cool-popping-edge-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-popping-edge-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-popping-edge-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-popping-edge-toast-body">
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
