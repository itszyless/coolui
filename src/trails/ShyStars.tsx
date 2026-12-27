'use client'

import { useRef } from 'react'
import { useCanvas } from '../useCanvas'
import { usePointer, wander } from '../usePointer'

interface Part {
  x: number
  y: number
  s: number
  a: number
  i: number
  vx?: number
  vy?: number
}

export interface ShyStarsProps {
  color?: string
  running?: boolean
}

/** Pointed stars that back away from the pointer. Fills its parent and wanders alone until a pointer arrives. */
export function ShyStars({ color = '#ffffff', running = true }: ShyStarsProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      const parts = store.current
      if (!parts.length) for (let i = 0; i < 48; i++) parts.push({ x: 0, y: 0, s: 0.3, a: 0, i })
      parts.forEach((p, i) => {
        const hx = ((i % 8) + 0.5) * (w / 8)
        const hy = (Math.floor(i / 8) + 0.5) * (h / 6)
        const away = Math.atan2(hy - to.y, hx - to.x)
        const push = Math.max(0, 1 - Math.hypot(hx - to.x, hy - to.y) / 110)
        p.x = hx + Math.cos(away) * push * 38
        p.y = hy + Math.sin(away) * push * 38
        p.s = 0.12 + push * 0.6
        p.a = away
      })
      store.current = parts
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      for (const p of parts) {
        ctx.globalAlpha = Math.min(1, 0.15 + p.s)
        const reach = 3 + p.s * 11
        ctx.beginPath()
        for (let k = 0; k < 8; k++) {
          const r = k % 2 ? reach * 0.32 : reach
          ctx.lineTo(p.x + Math.cos(p.a + k * 0.7854) * r, p.y + Math.sin(p.a + k * 0.7854) * r)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    { running },
  )
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
