'use client'

import type { CSSProperties, ReactNode } from 'react'

export interface HaloEdgeProps {
  children: ReactNode
  active?: boolean
  /** `travel` sends the light around the edge, `breathe` fades the whole edge in and out. */
  motion?: 'travel' | 'breathe'
  colors?: string[]
  /** Seconds per lap or breath. */
  duration?: number
  radius?: number
  /** 0 to 1. */
  strength?: number
  /** How far the glow reaches inward, in px. */
  spread?: number
}

const css = `
.halo { position: relative; border-radius: var(--halo-radius); }
.halo-clip, .halo-blur, .halo-ring { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; }
.halo-clip { overflow: hidden; opacity: 0; transition: opacity .5s; }
.halo[data-active=true] > .halo-clip { opacity: var(--halo-strength); }
.halo-blur { filter: blur(calc(var(--halo-spread) * .7)); }
.halo-ring {
  container-type: size; overflow: hidden; padding: var(--halo-size);
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.halo-light {
  position: absolute; left: 50%; top: 50%; width: calc(100cqw + 100cqh + 4 * var(--halo-size)); aspect-ratio: 1;
  translate: -50% -50%; background: conic-gradient(var(--halo-stops)); will-change: rotate;
  animation: halo-turn var(--halo-duration) linear infinite;
}
.halo[data-active=false] .halo-light { animation-play-state: paused; }
.halo[data-motion=breathe] .halo-light { animation: halo-breathe var(--halo-duration) ease-in-out infinite; }
@keyframes halo-turn { to { rotate: 360deg; } }
@keyframes halo-breathe { 50% { opacity: .15; } }
@media (prefers-reduced-motion: reduce) { .halo .halo-light { animation: none; } }
`

/** A band of light that lives on the edge of whatever you wrap. */
export function HaloEdge({
  children, active = true, motion = 'travel', colors = ['#5eead4', '#818cf8', '#f472b6'],
  duration = 3.2, radius = 20, strength = 0.9, spread = 16,
}: HaloEdgeProps) {
  const stops = motion === 'travel'
    ? ['transparent 0 48%', ...colors, 'transparent'].join(', ')
    : [...colors, colors[0]].join(', ')
  const style = {
    '--halo-radius': `${radius}px`, '--halo-duration': `${duration}s`, '--halo-strength': strength,
    '--halo-spread': `${spread}px`, '--halo-stops': stops,
  } as CSSProperties
  return (
    <div className="halo" data-active={active} data-motion={motion} style={style}>
      <style href="coolui-halo-edge" precedence="default">{css}</style>
      {children}
      <span className="halo-clip" aria-hidden="true">
        <span className="halo-blur">
          <span className="halo-ring" style={{ '--halo-size': 'calc(var(--halo-spread) * .6)' } as CSSProperties}><span className="halo-light" /></span>
        </span>
        <span className="halo-ring" style={{ '--halo-size': '1px' } as CSSProperties}><span className="halo-light" /></span>
      </span>
    </div>
  )
}
