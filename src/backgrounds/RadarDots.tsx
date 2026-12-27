'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const turn = ((((Math.atan2(y, x) - t * 1.4) / 6.2832) % 1) + 1) % 1
  return turn ** 5 * (1.2 - Math.hypot(x, y) * 0.45)
}

export interface RadarDotsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** A sweep that leaves a fading trail, drawn as a dot screen. Fills its parent. */
export function RadarDots({
  colors = ['#14532d', '#4ade80', '#f0fdf4'],
  gap = 13,
  speed = 1,
  running = true,
}: RadarDotsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      ctx.lineCap = 'round'
      const unit = Math.min(w, h) / 2
      for (let y = (h % gap || gap) / 2; y < h; y += gap)
        for (let x = (w % gap || gap) / 2; x < w; x += gap) {
          const v = Math.min(1, Math.max(0, field((x - w / 2) / unit, (y - h / 2) / unit, t)))
          if (v < 0.03) continue
          const tone = colors[Math.min(colors.length - 1, Math.floor(v * colors.length))]
          ctx.fillStyle = tone
          ctx.beginPath()
          ctx.arc(x, y, 0.4 + v * gap * 0.34, 0, 7)
          ctx.fill()
        }
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
