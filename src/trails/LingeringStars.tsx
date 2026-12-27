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

export interface LingeringStarsProps {
  color?: string
  running?: boolean
}

/** Pointed stars left behind like footprints. Fills its parent and wanders alone until a pointer arrives. */
export function LingeringStars({ color = '#ffffff', running = true }: LingeringStarsProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      let parts = store.current
      const last = parts[parts.length - 1]
      if (!last || Math.hypot(to.x - last.x, to.y - last.y) > 13)
        parts.push({
          x: to.x,
          y: to.y,
          s: 1,
          a: last ? Math.atan2(to.y - last.y, to.x - last.x) : 0,
          i: (last?.i ?? 0) + 1,
        })
      parts = parts.filter((p) => p.s > 0.03)
      parts.forEach((p) => {
        p.s -= 0.011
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
