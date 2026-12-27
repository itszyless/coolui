'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const r = Math.hypot(x, y)
  return (0.5 + 0.5 * Math.sin(r * 11 - t * 3)) * Math.max(0, 1.15 - r * 0.6)
}

export interface RippleDotsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Rings that spread from the middle, drawn as a dot screen. Fills its parent. */
export function RippleDots({
  colors = ['#3f3f46', '#a1a1aa', '#ffffff'],
  gap = 13,
  speed = 1,
  running = true,
}: RippleDotsProps) {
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
