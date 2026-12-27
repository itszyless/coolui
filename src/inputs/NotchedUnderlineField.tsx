'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-notched-underline-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: var(--back);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-notched-underline-field input {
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
.cool-notched-underline-field-label {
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
.cool-notched-underline-field:is(:focus-within, [data-active]) .cool-notched-underline-field-label {
  color: var(--color);
}
.cool-notched-underline-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-notched-underline-field-label {
  translate: -4px -26px;
  font-size: 11px;
  padding: 0 5px;
  background: var(--back);
}
.cool-notched-underline-field {
  border-radius: 10px 10px 0 0;
  box-shadow: inset 0 -1px 0 #52525b;
}
.cool-notched-underline-field::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: var(--color);
  scale: 0 1;
  transition: scale 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-notched-underline-field:is(:focus-within, [data-active])::after {
  scale: 1 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-notched-underline-field,
  .cool-notched-underline-field *,
  .cool-notched-underline-field::before,
  .cool-notched-underline-field::after,
  .cool-notched-underline-field *::before,
  .cool-notched-underline-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface NotchedUnderlineFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
  /** The page colour behind the field. */
  back?: string
}

/** The label settles into the border as a line grows from the middle. The label is a real label, tied to the input. */
export function NotchedUnderlineField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  back = '#111113',
  ...props
}: NotchedUnderlineFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-notched-underline-field ${className ?? ''}`}
      style={{ '--color': color, '--back': back, ...style } as CSSProperties}
    >
      <style href="cool-notched-underline-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-notched-underline-field-label">
        {label}
      </label>
    </div>
  )
}
