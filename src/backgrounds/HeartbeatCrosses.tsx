'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const r = Math.hypot(x, y)
  const beat = (t * 0.8) % 1
  const ring = (at: number) => Math.exp(-((r - at * 2.2) ** 2) * 22) * (1 - at)
  return ring(beat) + 0.7 * ring((beat + 0.82) % 1)
}

export interface HeartbeatCrossesProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** A double thump you can see, in small plus signs. Fills its parent. */
export function HeartbeatCrosses({
  colors = ['#881337', '#fb7185', '#fff1f2'],
  gap = 16,
  speed = 1,
  running = true,
}: HeartbeatCrossesProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      ctx.lineCap = 'round'
      const unit = Math.min(w, h) / 2
      for (let y = (h % gap || gap) / 2; y < h; y += gap)
        for (let x = (w % gap || gap) / 2; x < w; x += gap) {
          const v = Math.min(1, Math.max(0, field((x - w / 2) / unit, (y - h / 2) / unit, t)))
          if (v < 0.03) continue
          const tone = colors[Math.min(colors.length - 1, Math.floor(v * colors.length))]
          const arm = v * gap * 0.36
          ctx.strokeStyle = tone
          ctx.lineWidth = 1.3
          ctx.beginPath()
          ctx.moveTo(x - arm, y)
          ctx.lineTo(x + arm, y)
          ctx.moveTo(x, y - arm)
          ctx.lineTo(x, y + arm)
          ctx.stroke()
        }
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
