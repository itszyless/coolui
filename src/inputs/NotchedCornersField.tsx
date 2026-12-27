'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-notched-corners-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: var(--back);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-notched-corners-field input {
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
.cool-notched-corners-field-label {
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
.cool-notched-corners-field:is(:focus-within, [data-active]) .cool-notched-corners-field-label {
  color: var(--color);
}
.cool-notched-corners-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-notched-corners-field-label {
  translate: -4px -26px;
  font-size: 11px;
  padding: 0 5px;
  background: var(--back);
}
.cool-notched-corners-field {
  border-radius: 4px;
}
.cool-notched-corners-field::after {
  content: "";
  position: absolute;
  inset: 8px;
  --l: linear-gradient(var(--color) 0 0);
  background:
    var(--l) 0 0 / 10px 1.5px,
    var(--l) 0 0 / 1.5px 10px,
    var(--l) 100% 0 / 10px 1.5px,
    var(--l) 100% 0 / 1.5px 10px,
    var(--l) 0 100% / 10px 1.5px,
    var(--l) 0 100% / 1.5px 10px,
    var(--l) 100% 100% / 10px 1.5px,
    var(--l) 100% 100% / 1.5px 10px;
  background-repeat: no-repeat;
  opacity: 0;
  transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
.cool-notched-corners-field:is(:focus-within, [data-active])::after {
  inset: -4px;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-notched-corners-field,
  .cool-notched-corners-field *,
  .cool-notched-corners-field::before,
  .cool-notched-corners-field::after,
  .cool-notched-corners-field *::before,
  .cool-notched-corners-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface NotchedCornersFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
  /** The page colour behind the field. */
  back?: string
}

/** The label settles into the border as corners snap around it. The label is a real label, tied to the input. */
export function NotchedCornersField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  back = '#111113',
  ...props
}: NotchedCornersFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-notched-corners-field ${className ?? ''}`}
      style={{ '--color': color, '--back': back, ...style } as CSSProperties}
    >
      <style href="cool-notched-corners-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-notched-corners-field-label">
        {label}
      </label>
    </div>
  )
}
