'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-parting-trace-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-parting-trace-field input {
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
.cool-parting-trace-field-label {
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
.cool-parting-trace-field:is(:focus-within, [data-active]) .cool-parting-trace-field-label {
  color: var(--color);
}
.cool-parting-trace-field-label {
  left: 0;
  right: 0;
  padding-left: 16px;
}
.cool-parting-trace-field-label > span {
  display: inline-block;
  position: relative;
  left: 0;
  transition:
    left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-parting-trace-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-parting-trace-field-label
  > span {
  left: calc(100% - 16px);
  transform: translateX(-100%);
  opacity: 0.6;
}
@property --cool-parting-trace-field-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-parting-trace-field::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(from 230deg, var(--color) var(--cool-parting-trace-field-turn), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  transition: --cool-parting-trace-field-turn 0.7s cubic-bezier(0.5, 0, 0.2, 1);
  pointer-events: none;
}
.cool-parting-trace-field:is(:focus-within, [data-active])::after {
  --cool-parting-trace-field-turn: 360deg;
}
@media (prefers-reduced-motion: reduce) {
  .cool-parting-trace-field,
  .cool-parting-trace-field *,
  .cool-parting-trace-field::before,
  .cool-parting-trace-field::after,
  .cool-parting-trace-field *::before,
  .cool-parting-trace-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface PartingTraceFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label steps aside to the right as a line runs around the edge. The label is a real label, tied to the input. */
export function PartingTraceField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: PartingTraceFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-parting-trace-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-parting-trace-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-parting-trace-field-label">
        <span>{label}</span>
      </label>
    </div>
  )
}
