'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const seed = Math.abs(Math.sin(Math.round(x * 40) * 12.9 + Math.round(y * 40) * 78.2) * 43758.5) % 1
  return 0.12 + Math.max(0, Math.sin(t * (0.6 + seed) + seed * 40)) ** 12
}

export interface GlitterCrossesProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Points that flash at random, in small plus signs. Fills its parent. */
export function GlitterCrosses({
  colors = ['#3f3f46', '#a1a1aa', '#ffffff'],
  gap = 16,
  speed = 1,
  running = true,
}: GlitterCrossesProps) {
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
