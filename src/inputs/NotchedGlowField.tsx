'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-notched-glow-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: var(--back);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-notched-glow-field input {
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
.cool-notched-glow-field-label {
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
.cool-notched-glow-field:is(:focus-within, [data-active]) .cool-notched-glow-field-label {
  color: var(--color);
}
.cool-notched-glow-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-notched-glow-field-label {
  translate: -4px -26px;
  font-size: 11px;
  padding: 0 5px;
  background: var(--back);
}
.cool-notched-glow-field:is(:focus-within, [data-active]) {
  box-shadow:
    inset 0 0 0 1px var(--color),
    0 0 0 4px color-mix(in srgb, var(--color) 22%, transparent),
    0 6px 30px -8px var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-notched-glow-field,
  .cool-notched-glow-field *,
  .cool-notched-glow-field::before,
  .cool-notched-glow-field::after,
  .cool-notched-glow-field *::before,
  .cool-notched-glow-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface NotchedGlowFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
  /** The page colour behind the field. */
  back?: string
}

/** The label settles into the border as the field starts to glow. The label is a real label, tied to the input. */
export function NotchedGlowField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  back = '#111113',
  ...props
}: NotchedGlowFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-notched-glow-field ${className ?? ''}`}
      style={{ '--color': color, '--back': back, ...style } as CSSProperties}
    >
      <style href="cool-notched-glow-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-notched-glow-field-label">
        {label}
      </label>
    </div>
  )
}
