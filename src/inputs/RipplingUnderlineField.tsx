'use client'

import { useId, type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-rippling-underline-field {
  position: relative;
  width: 250px;
  max-width: 100%;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.13);
  transition: box-shadow 0.3s;
}
.cool-rippling-underline-field input {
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
.cool-rippling-underline-field-label {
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
.cool-rippling-underline-field:is(:focus-within, [data-active]) .cool-rippling-underline-field-label {
  color: var(--color);
}
.cool-rippling-underline-field-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rippling-underline-field-label i {
  display: inline-block;
  font-style: normal;
  white-space: pre;
  transition:
    translate 0.3s cubic-bezier(0.3, 1.5, 0.5, 1),
    font-size 0.3s;
  transition-delay: calc(var(--i) * 25ms);
}
.cool-rippling-underline-field:is(:focus-within, [data-active], :has(input:not(:placeholder-shown)))
  .cool-rippling-underline-field-label
  i {
  translate: 0 -11px;
  font-size: 11px;
}
.cool-rippling-underline-field input {
  padding-top: 22px;
}
.cool-rippling-underline-field {
  border-radius: 10px 10px 0 0;
  box-shadow: inset 0 -1px 0 #52525b;
}
.cool-rippling-underline-field::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: var(--color);
  scale: 0 1;
  transition: scale 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-rippling-underline-field:is(:focus-within, [data-active])::after {
  scale: 1 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rippling-underline-field,
  .cool-rippling-underline-field *,
  .cool-rippling-underline-field::before,
  .cool-rippling-underline-field::after,
  .cool-rippling-underline-field *::before,
  .cool-rippling-underline-field *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RipplingUnderlineFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Holds the focused look. */
  active?: boolean
  color?: string
}

/** The label climbs letter by letter as a line grows from the middle. The label is a real label, tied to the input. */
export function RipplingUnderlineField({
  id,
  className,
  style,
  label,
  active,
  color = '#a5b4fc',
  ...props
}: RipplingUnderlineFieldProps) {
  const own = useId()

  return (
    <div
      data-active={active || undefined}
      className={`cool-rippling-underline-field ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-rippling-underline-field" precedence="medium">
        {css}
      </style>
      <input {...props} id={id ?? own} placeholder=" " />
      <label htmlFor={id ?? own} className="cool-rippling-underline-field-label">
        <span className="cool-rippling-underline-field-letters" aria-hidden="true">
          {[...label].map((c, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties}>
              {c}
            </i>
          ))}
        </span>
        <span className="cool-rippling-underline-field-read">{label}</span>
      </label>
    </div>
  )
}
