'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-parting-corners-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-parting-corners-field input {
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
.cool-parting-corners-field-label {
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
.cool-parting-corners-field:is(:focus-within, [data-active]) .cool-parting-corners-field-label {
  color: var(--color);
}
.cool-parting-corners-field-label {
  left: 0;
  right: 0;
  padding-left: 16px;
}
.cool-parting-corners-field-label > span {
  display: inline-block;
  position: relative;
  left: 0;
  transition:
    left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-parting-corners-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-parting-corners-field-label
  > span {
  left: calc(100% - 16px);
  transform: translateX(-100%);
  opacity: 0.6;
}
.cool-parting-corners-field {
  border-radius: 4px;
}
.cool-parting-corners-field::after {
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
.cool-parting-corners-field:is(:focus-within, [data-active])::after {
  inset: -4px;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-parting-corners-field,
  .cool-parting-corners-field *,
  .cool-parting-corners-field::before,
  .cool-parting-corners-field::after,
  .cool-parting-corners-field *::before,
  .cool-parting-corners-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PartingCornersFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label steps aside to the right as corners snap around it. The label is a real label, tied to the input. */
export function PartingCornersField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: PartingCornersFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-parting-corners-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-parting-corners-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-parting-corners-field-label">
        <span>{label}</span>
      </label>
    </div>
  )
}
