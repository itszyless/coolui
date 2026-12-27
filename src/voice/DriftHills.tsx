'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const at = ((t * 0.45) % 1.4) - 0.2
  return level * (0.12 + 0.88 * Math.exp(-((p - at) ** 2) * 30))
}

export interface DriftHillsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** Rolling hills, with a peak that travels. Pass the volume as `level`, or leave it out for a simulated voice. */
export function DriftHills({
  level,
  color = '#ffffff',
  width = 240,
  height = 100,
  speed = 1,
  running = true,
}: DriftHillsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      for (let layer = 0; layer < 3; layer++) {
        ctx.globalAlpha = 0.25 + layer * 0.3
        ctx.beginPath()
        ctx.moveTo(0, h)
        for (let x = 0; x <= w; x += 4) {
          const p = x / w
          ctx.lineTo(
            x,
            h - loud((p + layer * 0.21) % 1, t + layer) * h * (0.95 - layer * 0.25) * Math.sin(p * Math.PI),
          )
        }
        ctx.lineTo(w, h)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
