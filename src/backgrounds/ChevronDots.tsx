'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const zig = Math.abs(((((x * 1.6) % 1) + 1) % 1) - 0.5)
  return (0.5 + 0.5 * Math.sin((y - zig) * 9 + t * 2.6)) ** 2
}

export interface ChevronDotsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Arrowheads marching upward, drawn as a dot screen. Fills its parent. */
export function ChevronDots({
  colors = ['#3f3f46', '#facc15', '#fefce8'],
  gap = 13,
  speed = 1,
  running = true,
}: ChevronDotsProps) {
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
