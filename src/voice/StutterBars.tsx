'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const step = Math.floor(t * 9)
  return (
    level * (0.1 + 0.9 * (Math.abs(Math.sin(Math.floor(p * 17) * 12.9 + step * 78.2) * 43758.5) % 1) ** 2)
  )
}

export interface StutterBarsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** Rounded bars, jumping from step to step. Pass the volume as `level`, or leave it out for a simulated voice. */
export function StutterBars({
  level,
  color = '#ffffff',
  width = 220,
  height = 90,
  speed = 1,
  running = true,
}: StutterBarsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      const count = 30
      const step = w / count
      for (let i = 0; i < count; i++) {
        const tall = Math.max(3, loud(i / (count - 1), t) * h)
        ctx.fillRect(i * step + step * 0.25, (h - tall) / 2, step * 0.5, tall)
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
