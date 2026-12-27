'use client'

import { useCanvas } from '../useCanvas'

/** Steps around and along the surface. */
const U = 24
const V = 12

/** A point on the surface. u and v run from 0 to 1. */
function surface(u: number, v: number) {
  const s = u * 4
  const e = (s % 1) * 2 - 1
  const [x, z] = [
    [e, -1],
    [1, e],
    [-e, 1],
    [-1, -e],
  ][Math.floor(s) % 4]
  const r = 0.62 * Math.min(1, v * 6, (1 - v) * 6)
  const y = 0.62 * Math.max(-1, Math.min(1, (0.5 - v) * 3))
  return [x * r, y, z * r]
}

export interface CubeWireProps {
  /** Width and height in px. */
  size?: number
  color?: string
  speed?: number
  running?: boolean
}

/** A square box, drawn in wire. Turns slowly and tilts as it goes. */
export function CubeWire({ size = 200, color = '#ffffff', speed = 1, running = true }: CubeWireProps) {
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
