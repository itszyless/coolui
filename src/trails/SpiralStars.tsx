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

export interface SpiralStarsProps {
  color?: string
  running?: boolean
}

/** Pointed stars wound into a spiral. Fills its parent and wanders alone until a pointer arrives. */
export function SpiralStars({ color = '#ffffff', running = true }: SpiralStarsProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      const parts = store.current
      if (!parts.length) for (let i = 0; i < 26; i++) parts.push({ x: to.x, y: to.y, s: 0, a: 0, i })
      parts.forEach((p, i) => {
        const turn = i * 0.62 - t * 2.4
        const ease = 0.32 - i * 0.008
        p.x += (to.x + Math.cos(turn) * i * 2.5 - p.x) * ease
        p.y += (to.y + Math.sin(turn) * i * 2.5 - p.y) * ease
        p.s = 0.75 * (1 - i / parts.length)
        p.a = turn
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
