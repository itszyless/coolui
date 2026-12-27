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

export interface OrbitingStarsProps {
  color?: string
  running?: boolean
}

/** Pointed stars that circle the pointer. Fills its parent and wanders alone until a pointer arrives. */
export function OrbitingStars({ color = '#ffffff', running = true }: OrbitingStarsProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      const parts = store.current
      if (!parts.length) for (let i = 0; i < 14; i++) parts.push({ x: to.x, y: to.y, s: 0.5, a: 0, i })
      parts.forEach((p, i) => {
        const turn = t * 1.8 + (i / parts.length) * 6.2832
        const far = 34 + 10 * Math.sin(t * 2 + i)
        p.x += (to.x + Math.cos(turn) * far - p.x) * 0.2
        p.y += (to.y + Math.sin(turn) * far - p.y) * 0.2
        p.s = 0.3 + 0.3 * Math.sin(turn + 1)
        p.a = turn + 1.5708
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
