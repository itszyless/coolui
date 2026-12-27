'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-tagged-marching-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-tagged-marching-field input {
  position: relative;
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 0;
  outline: 0;
  background: none;
  color: #f4f4f5;
  font: inherit;
  font-size: 15px;
  box-sizing: border-box;
}
.cool-tagged-marching-field-label {
  position: absolute;
  left: 16px;
  top: 16px;
  z-index: 1;
  color: #a1a1aa;
  font-size: 15px;
  line-height: 20px;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
.cool-tagged-marching-field:is(:focus-within, [data-active]) .cool-tagged-marching-field-label {
  color: var(--color);
}
.cool-tagged-marching-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-tagged-marching-field-label {
  translate: -6px -26px;
  font-size: 11px;
  padding: 1px 8px;
  border-radius: 9px;
  background: var(--color);
  color: #111113;
}
.cool-tagged-marching-field {
  border-radius: 10px 10px 0 0;
}
.cool-tagged-marching-field::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: repeating-linear-gradient(90deg, var(--color) 0 8px, transparent 8px 14px);
  opacity: 0;
  transition: opacity 0.3s;
  animation: cool-tagged-marching-field-walk 0.6s linear infinite;
}
.cool-tagged-marching-field:is(:focus-within, [data-active])::after {
  opacity: 1;
}
@keyframes cool-tagged-marching-field-walk {
  to {
    background-position: 14px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-tagged-marching-field,
  .cool-tagged-marching-field *,
  .cool-tagged-marching-field::before,
  .cool-tagged-marching-field::after,
  .cool-tagged-marching-field *::before,
  .cool-tagged-marching-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface TaggedMarchingFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label becomes a small tag as dashes march along the bottom. The label is a real label, tied to the input. */
export function TaggedMarchingField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: TaggedMarchingFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-tagged-marching-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-tagged-marching-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-tagged-marching-field-label">
        {label}
      </label>
    </div>
  )
}
