---
name: bopui
description: Add and tune bopui React components for AI interfaces, covering loading, thinking, voice, image generation, streamed text, prompt boxes, agent steps and pointer effects. Use when the user mentions bopui, asks for "bopui list/review/apply/tune", or wants a waiting, listening or generating state that looks alive.
---

# bopui

React 19 components that are copied into the project as source. No runtime package, no other dependencies.

## Install a component

Run this from the project root. It copies the component and the helpers it needs into `src/components/bopui` (or `components/bopui` when there is no `src`).

```bash
npx https://bopui.pages.dev/bopui.tgz add halo-edge
```

- Several at once: `add halo-edge pulse-orb`
- Another folder: `--dir app/ui/bopui`
- Files the user has edited are kept. Only pass `--force` when they ask for it.
- shadcn projects can use `npx shadcn@latest add https://bopui.pages.dev/r/halo-edge.json`
- Pro components need a licence key, saved once with `bopui login <key>` or set as `BOPUI_KEY`. If a Pro component is refused, tell the user and offer the closest free one. Never write a key into the project.

Then import from the copied file:

```tsx
import { HaloEdge } from './components/bopui/HaloEdge'
```

## Pick a component

| Moment in the interface | Use |
| --- | --- |
| Prompt box, card or button while work runs | `HaloEdge` |
| Small status next to a text label | `PulseOrb` |
| Round add or action menu | `DropletMenu` |
| Recording or playback | `EchoBars` |
| Centre of a voice screen | `PrismRing` |
| Image being generated | `PixelBloom` |
| Quiet interactive backdrop | `PullField` |
| Reading pointer direction and distance | `NearDial` |
| Noticing rushed pointer movement | `PaceReader` |
| Hero or empty-state backdrop | `AuroraVeil` (Pro) |
| Streamed reply | `StreamText` (Pro) |
| List of agent steps | `ThoughtTrail` (Pro) |
| Submit button with progress | `MorphButton` (Pro) |
| Interactive light wall | `RippleGrid` (Pro) |
| Icon dock | `SwellDock` (Pro) |

## Props

Every prop is optional unless marked required. `colors` takes six-digit hex values such as `#5eead4`.

- `HaloEdge`: `children` (required), `active` true, `motion` 'travel' or 'breathe', `colors`, `duration` 3.2 s, `radius` 20 px (match the wrapped element), `strength` 0.9, `spread` 16 px
- `PulseOrb`: `mood` 'idle', 'thinking', 'listening' or 'solving', `size` 64 px, `speed` 1, `points` 180, `color`, `running` true, `label` 'Working'
- `DropletMenu`: `trigger` (required), `items` (required) `{ label, icon, onSelect }[]`, `distance` 62 px, `arc` 120 degrees, `duration` 0.55 s, `cling` 7, `size` 44 px, `color`
- `EchoBars`: `level` 0 to 1, `colors`, `bars` 32, `thickness` 3 px, `speed` 1, `running` true. Fills its parent.
- `PrismRing`: `level` 0 to 1, `colors`, `size` 160 px, `thickness` 3, `wobble` 0.5, `strands` 3, `speed` 1, `running` true
- `PixelBloom`: `progress` 0 to 1, `colors`, `cell` 12 px, `seed` 1, `speed` 1, `running` true. Fills its parent.
- `PullField`: `gap` 14 px, `reach` 90 px, `pull` 0.5 (negative pushes away), `color`, `running` true. Fills its parent.
- `NearDial`: `onRead({ bearing, closeness })`, `reach` 180 px, `ticks` 48, `color`, `accent`, `running` true. Fills its parent.
- `PaceReader`: `onRead({ pace, value })` with pace 'calm', 'steady' or 'hurried', `sensitivity` 1, `trail` 36, `color`, `running` true. Fills its parent.
- `AuroraVeil`: `colors` (three), `speed` 1, `strength` 0.8, `folds` 1.6, `grain` 0.5, `running` true. Fills a positioned parent.
- `StreamText`: `text` (required, append to it), `pace` 45 ms, `duration` 0.6 s, `blur` 6 px, `rise` 6 px
- `ThoughtTrail`: `steps` (required) `{ label, detail }[]`, `current` (required, index of the running step, `steps.length` when done), `accent`, `duration` 0.45 s, `gap` 14 px, `label`
- `MorphButton`: `state` 'idle', 'busy' or 'done', `labels` `{ idle, busy, done }`, `color`, `ink`, `duration` 0.45 s, `height` 42 px, `radius` 21 px, plus button attributes
- `RippleGrid`: `colors`, `gap` 14 px, `dot` 3 px, `band` 70 px, `speed` 1, `auto` true, `running` true. Fills its parent.
- `SwellDock`: `items` (required) `{ label, icon, onSelect }[]`, `size` 44 px, `swell` 26 px, `reach` 120 px, `spring` 0.2, `label`

`level` and `progress` play a simulated loop when left out. Pass the real value in product code.

## Commands

The user types these in chat.

- **bopui list**: show the table above.
- **bopui review**: read the project and find waiting states, voice inputs, image placeholders, streamed text and prompt boxes. Report file, line, component and reason for each. Do not edit.
- **bopui apply [name]**: add the named component, or the best match for the file in view. Install it, then wire it to real state.
- **bopui tune <description>**: change as few props as possible.

| The user says | Change |
| --- | --- |
| calmer, slower | lower `speed`, or raise `duration` |
| faster, snappier | raise `speed`, or lower `duration` |
| subtler | lower `strength`, `thickness`, `points` or `pull` |
| bolder | raise the same ones |
| warmer | `colors={['#fde047', '#fb923c', '#f43f5e']}` |
| cooler | `colors={['#a5f3fc', '#38bdf8', '#2563eb']}` |

## Wire it to real state

```tsx
<HaloEdge active={isStreaming} radius={16}>
  <PromptBox />
</HaloEdge>

{isStreaming && (
  <p><PulseOrb mood="thinking" size={24} label="" /> Thinking…</p>
)}
```

For voice, compute the level once per animation frame from an `AnalyserNode` and pass it to `EchoBars` or `PrismRing`.

## Rules

- One strong effect per view. More than that and none of them reads as a signal.
- Stop effects when the work stops: use `active` or `running`, or unmount.
- Keep a visible text label next to any status effect.
- Components that fill their parent need a parent with a height.
- Keep the reduced-motion handling in the copied files.
- Run the project's type check after adding files.
