'use client'

import { useCanvas } from '../useCanvas'

/** Steps around and along the surface. */
const U = 28
const V = 10

/** A point on the surface. u and v run from 0 to 1. */
function surface(u: number, v: number) {
  const a = u * 6.2832
  const b = v * 6.2832
  const r = 0.72 + 0.32 * Math.cos(b)
  return [r * Math.cos(a), 0.32 * Math.sin(b), r * Math.sin(a)]
}

export interface DonutWireProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
}

/** A ring you could eat, drawn in wire. Turns slowly and tilts as it goes. */
export function DonutWire({ size = 200, color = '#ffffff', speed = 1, running = true }: DonutWireProps) {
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
      for (let v = 0; v <= V; v++)
        for (let u = 0; u < U; u++) {
          const from = at(u / U, v / V)
          const to = at((u + 1) / U, v / V)
          ctx.globalAlpha = 0.08 + from.near * 0.75
          ctx.beginPath()
          ctx.moveTo(from.x, from.y)
          ctx.lineTo(to.x, to.y)
          ctx.stroke()
        }
      for (let u = 0; u <= U; u++)
        for (let v = 0; v < V; v++) {
          const from = at(u / U, v / V)
          const to = at(u / U, (v + 1) / V)
          ctx.globalAlpha = 0.08 + from.near * 0.75
          ctx.beginPath()
          ctx.moveTo(from.x, from.y)
          ctx.lineTo(to.x, to.y)
          ctx.stroke()
        }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: size, height: size }} />
}
