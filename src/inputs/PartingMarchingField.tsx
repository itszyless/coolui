'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-parting-marching-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-parting-marching-field input {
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
.cool-parting-marching-field-label {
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
.cool-parting-marching-field:is(:focus-within, [data-active]) .cool-parting-marching-field-label {
  color: var(--color);
}
.cool-parting-marching-field-label {
  left: 0;
  right: 0;
  padding-left: 16px;
}
.cool-parting-marching-field-label > span {
  display: inline-block;
  position: relative;
  left: 0;
  transition:
    left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-parting-marching-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-parting-marching-field-label
  > span {
  left: calc(100% - 16px);
  transform: translateX(-100%);
  opacity: 0.6;
}
.cool-parting-marching-field {
  border-radius: 10px 10px 0 0;
}
.cool-parting-marching-field::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: repeating-linear-gradient(90deg, var(--color) 0 8px, transparent 8px 14px);
  opacity: 0;
  transition: opacity 0.3s;
  animation: cool-parting-marching-field-walk 0.6s linear infinite;
}
.cool-parting-marching-field:is(:focus-within, [data-active])::after {
  opacity: 1;
}
@keyframes cool-parting-marching-field-walk {
  to {
    background-position: 14px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-parting-marching-field,
  .cool-parting-marching-field *,
  .cool-parting-marching-field::before,
  .cool-parting-marching-field::after,
  .cool-parting-marching-field *::before,
  .cool-parting-marching-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PartingMarchingFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label steps aside to the right as dashes march along the bottom. The label is a real label, tied to the input. */
export function PartingMarchingField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: PartingMarchingFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-parting-marching-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-parting-marching-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-parting-marching-field-label">
        <span>{label}</span>
      </label>
    </div>
  )
}
