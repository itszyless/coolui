'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  let sum = 0
  for (let i = 0; i < 4; i++) {
    const lane = (i - 1.5) * 0.5
    const head = (((t * (0.35 + i * 0.08) + i * 0.37) % 1.6) / 1.6) * 5 - 2.2
    const back = head - (x + lane * 0.4)
    if (back > 0) sum += Math.exp(-back * 1.7) * Math.exp(-((y - lane) ** 2) * 60)
  }
  return sum
}

export interface CometNeedlesProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Bright heads dragging long tails, told by turning needles. Fills its parent. */
export function CometNeedles({
  colors = ['#1e3a8a', '#60a5fa', '#ffffff'],
  gap = 16,
  speed = 1,
  running = true,
}: CometNeedlesProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      ctx.lineCap = 'round'
      const unit = Math.min(w, h) / 2
      for (let y = (h % gap || gap) / 2; y < h; y += gap)
        for (let x = (w % gap || gap) / 2; x < w; x += gap) {
          const v = Math.min(1, Math.max(0, field((x - w / 2) / unit, (y - h / 2) / unit, t)))
          if (v < 0.03) continue
          const tone = colors[Math.min(colors.length - 1, Math.floor(v * colors.length))]
          const angle = v * Math.PI
          const reach = gap * 0.42
          ctx.strokeStyle = tone
          ctx.lineWidth = 1 + v
          ctx.beginPath()
          ctx.moveTo(x - Math.cos(angle) * reach, y - Math.sin(angle) * reach)
          ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach)
          ctx.stroke()
        }
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
