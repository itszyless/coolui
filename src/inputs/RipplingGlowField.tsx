'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-rippling-glow-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-rippling-glow-field input {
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
.cool-rippling-glow-field-label {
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
.cool-rippling-glow-field:is(:focus-within, [data-active]) .cool-rippling-glow-field-label {
  color: var(--color);
}
.cool-rippling-glow-field-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rippling-glow-field-label i {
  display: inline-block;
  font-style: normal;
  white-space: pre;
  transition:
    translate 0.3s cubic-bezier(0.3, 1.5, 0.5, 1),
    font-size 0.3s;
  transition-delay: calc(var(--i) * 25ms);
}
.cool-rippling-glow-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-rippling-glow-field-label
  i {
  translate: 0 -11px;
  font-size: 11px;
}
.cool-rippling-glow-field input {
  padding-top: 22px;
}
.cool-rippling-glow-field:is(:focus-within, [data-active]) {
  box-shadow:
    inset 0 0 0 1px var(--color),
    0 0 0 4px color-mix(in srgb, var(--color) 22%, transparent),
    0 6px 30px -8px var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rippling-glow-field,
  .cool-rippling-glow-field *,
  .cool-rippling-glow-field::before,
  .cool-rippling-glow-field::after,
  .cool-rippling-glow-field *::before,
  .cool-rippling-glow-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RipplingGlowFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label climbs letter by letter as the field starts to glow. The label is a real label, tied to the input. */
export function RipplingGlowField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: RipplingGlowFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-rippling-glow-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-rippling-glow-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-rippling-glow-field-label">
        <span className="cool-rippling-glow-field-letters" aria-hidden="true">
          {[...label].map((c, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties}>
              {c}
            </i>
          ))}
        </span>
        <span className="cool-rippling-glow-field-read">{label}</span>
      </label>
    </div>
  )
}
