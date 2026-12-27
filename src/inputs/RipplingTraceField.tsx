'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-rippling-trace-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-rippling-trace-field input {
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
.cool-rippling-trace-field-label {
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
.cool-rippling-trace-field:is(:focus-within, [data-active]) .cool-rippling-trace-field-label {
  color: var(--color);
}
.cool-rippling-trace-field-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rippling-trace-field-label i {
  display: inline-block;
  font-style: normal;
  white-space: pre;
  transition:
    translate 0.3s cubic-bezier(0.3, 1.5, 0.5, 1),
    font-size 0.3s;
  transition-delay: calc(var(--i) * 25ms);
}
.cool-rippling-trace-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-rippling-trace-field-label
  i {
  translate: 0 -11px;
  font-size: 11px;
}
.cool-rippling-trace-field input {
  padding-top: 22px;
}
@property --cool-rippling-trace-field-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-rippling-trace-field::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(from 230deg, var(--color) var(--cool-rippling-trace-field-turn), transparent 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  transition: --cool-rippling-trace-field-turn 0.7s cubic-bezier(0.5, 0, 0.2, 1);
  pointer-events: none;
}
.cool-rippling-trace-field:is(:focus-within, [data-active])::after {
  --cool-rippling-trace-field-turn: 360deg;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rippling-trace-field,
  .cool-rippling-trace-field *,
  .cool-rippling-trace-field::before,
  .cool-rippling-trace-field::after,
  .cool-rippling-trace-field *::before,
  .cool-rippling-trace-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RipplingTraceFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label climbs letter by letter as a line runs around the edge. The label is a real label, tied to the input. */
export function RipplingTraceField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: RipplingTraceFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-rippling-trace-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-rippling-trace-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-rippling-trace-field-label">
        <span className="cool-rippling-trace-field-letters" aria-hidden="true">
          {[...label].map((c, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties}>
              {c}
            </i>
          ))}
        </span>
        <span className="cool-rippling-trace-field-read">{label}</span>
      </label>
    </div>
  )
}
