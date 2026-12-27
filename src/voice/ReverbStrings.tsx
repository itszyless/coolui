'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const far = Math.abs(p - 0.5) * 2
  return level * (0.5 + 0.5 * Math.sin(far * 9 - t * 6)) * (1 - far * 0.6)
}

export interface ReverbStringsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** A sheaf of strings, rippling out from the centre. Pass the volume as `level`, or leave it out for a simulated voice. */
export function ReverbStrings({
  level,
  color = '#ffffff',
  width = 240,
  height = 110,
  speed = 1,
  running = true,
}: ReverbStringsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      for (let s = 0; s < 6; s++) {
        ctx.globalAlpha = 1 - s * 0.15
        ctx.lineWidth = 1.4
        ctx.beginPath()
        for (let x = 0; x <= w; x += 3) {
          const p = x / w
          ctx.lineTo(
            x,
            h / 2 +
              Math.sin(p * (7 + s) - t * 3 + s * 0.6) *
                loud(p, t) *
                h *
                (0.46 - s * 0.05) *
                Math.sin(p * Math.PI),
          )
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
