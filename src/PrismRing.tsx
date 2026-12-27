'use client'

import { useCanvas } from './useCanvas'

export interface PrismRingProps {
  /** Energy from 0 to 1. Leave it out to play a simulated voice. */
  level?: number
  colors?: string[]
  size?: number
  thickness?: number
  /** How far the ring strays from a perfect circle. */
  wobble?: number
  strands?: number
  speed?: number
  running?: boolean
}

/** Strands of light that loop around a centre and bend with sound. */
export function PrismRing({
  level, colors = ['#5eead4', '#818cf8', '#f472b6'], size = 160, thickness = 3, wobble = 0.5, strands = 3, speed = 1, running = true,
}: PrismRingProps) {
  const ref = useCanvas((ctx, w, h, t) => {
    const energy = level ?? 0.5 + 0.4 * Math.sin(t * 1.3) * Math.sin(t * 0.7 + 2)
    const radius = Math.min(w, h) * 0.33
    const paint = ctx.createConicGradient(t * 0.5, w / 2, h / 2)
    const loop = [...colors, colors[0]]
    loop.forEach((c, i) => paint.addColorStop(i / (loop.length - 1), c))
    ctx.strokeStyle = paint
    ctx.globalCompositeOperation = 'lighter'
    for (let s = 0; s < strands; s++) {
      ctx.beginPath()
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * Math.PI * 2
        const bend = Math.sin(a * 2 + t * 1.1 + s * 2.1) + 0.6 * Math.sin(a * 3 - t * 1.6 + s)
        const r = radius * (1 + bend * wobble * 0.1 * (0.4 + energy))
        ctx.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r)
      }
      ctx.closePath()
      for (const [width, alpha] of [[9, 0.05], [5, 0.09], [2.4, 0.2], [1, 0.85]]) {
        ctx.globalAlpha = alpha * (s ? 0.55 : 1)
        ctx.lineWidth = thickness * width * (width > 1 ? 0.6 + energy : 1) * (s ? 0.6 : 1)
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  }, { running, speed })
  return <canvas ref={ref} aria-hidden="true" style={{ width: size, height: size, display: 'block' }} />
}
