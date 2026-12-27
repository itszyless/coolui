'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-floating-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-floating-field input {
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
.cool-floating-field-label {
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
.cool-floating-field:is(:focus-within, [data-active]) .cool-floating-field-label {
  color: var(--color);
}
.cool-floating-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-floating-field-label {
  translate: 0 -11px;
  font-size: 11px;
}
.cool-floating-field input {
  padding-top: 22px;
}
.cool-floating-field:is(:focus-within, [data-active]) {
  box-shadow: inset 0 0 0 1.5px var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-floating-field,
  .cool-floating-field *,
  .cool-floating-field::before,
  .cool-floating-field::after,
  .cool-floating-field *::before,
  .cool-floating-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FloatingFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label floats up to make room as the border brightens. The label is a real label, tied to the input. */
export function FloatingField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: FloatingFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-floating-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-floating-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-floating-field-label">
        {label}
      </label>
    </div>
  )
}
