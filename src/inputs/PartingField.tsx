'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-parting-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-parting-field input {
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
.cool-parting-field-label {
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
.cool-parting-field:is(:focus-within, [data-active]) .cool-parting-field-label {
  color: var(--color);
}
.cool-parting-field-label {
  left: 0;
  right: 0;
  padding-left: 16px;
}
.cool-parting-field-label > span {
  display: inline-block;
  position: relative;
  left: 0;
  transition:
    left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-parting-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-parting-field-label
  > span {
  left: calc(100% - 16px);
  transform: translateX(-100%);
  opacity: 0.6;
}
.cool-parting-field:is(:focus-within, [data-active]) {
  box-shadow: inset 0 0 0 1.5px var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-parting-field,
  .cool-parting-field *,
  .cool-parting-field::before,
  .cool-parting-field::after,
  .cool-parting-field *::before,
  .cool-parting-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PartingFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label steps aside to the right as the border brightens. The label is a real label, tied to the input. */
export function PartingField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: PartingFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-parting-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-parting-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-parting-field-label">
        <span>{label}</span>
      </label>
    </div>
  )
}
