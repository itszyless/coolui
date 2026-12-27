'use client'

import { useCanvas } from '../useCanvas'

/** Steps around and along the surface. */
const U = 26
const V = 9

/** A point on the surface. u and v run from 0 to 1. */
function surface(u: number, v: number) {
  const a = u * 6.2832
  const b = (v - 0.5) * 3.1416
  const k = Math.cos(b) * 0.058
  const x = 16 * Math.sin(a) ** 3
  const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)
  return [x * k, y * k, Math.sin(b) * 0.42]
}

export interface HeartStarsProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
}

/** A heart with real depth, made of points. Turns slowly and tilts as it goes. */
export function HeartStars({ size = 200, color = '#ffffff', speed = 1, running = true }: HeartStarsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const turn = t * 0.5
      const tilt = 0.45 + Math.sin(t * 0.35) * 0.3
      const at = (u: number, v: number, grow = 1) => {
        const [px, py, pz] = surface(u, v)
        const x = px * Math.cos(turn) - pz * Math.sin(turn)
        const z = px * Math.sin(turn) + pz * Math.cos(turn)
        const y = py * Math.cos(tilt) - z * Math.sin(tilt)
        const depth = py * Math.sin(tilt) + z * Math.cos(tilt)
        const scale = (Math.min(w, h) * 0.4 * grow) / (1 - depth * 0.18)
        return { x: w / 2 + x * scale, y: h / 2 - y * scale, near: Math.min(1, Math.max(0, (depth + 1) / 2)) }
      }
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      for (let u = 0; u < U; u++)
        for (let v = 0; v <= V; v++) {
          const p = at(u / U, v / V)
          ctx.globalAlpha = 0.1 + p.near * 0.9
          ctx.beginPath()
          ctx.arc(p.x, p.y, 0.5 + p.near * 1.6, 0, 7)
          ctx.fill()
        }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: size, height: size }} />
}
