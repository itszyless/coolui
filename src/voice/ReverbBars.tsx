'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const far = Math.abs(p - 0.5) * 2
  return level * (0.5 + 0.5 * Math.sin(far * 9 - t * 6)) * (1 - far * 0.6)
}

export interface ReverbBarsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** Rounded bars, rippling out from the centre. Pass the volume as `level`, or leave it out for a simulated voice. */
export function ReverbBars({
  level,
  color = '#ffffff',
  width = 220,
  height = 90,
  speed = 1,
  running = true,
}: ReverbBarsProps) {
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
