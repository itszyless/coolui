---
name: coolui
description: Add and tune coolui React components, 1,671 animated pieces covering loaders, backgrounds, 3D shapes, voice, text effects, buttons, cards, borders, charts, progress, counters, tabs, toasts, form controls and AI states. Use when the user mentions coolui, asks for "coolui list/find/review/apply/tune", or wants a loading, waiting, listening, empty or hover state that looks alive.
---

# coolui

React 19 components that are copied into the project as source. No runtime package, no other dependencies.

## Install a component

Run this from the project root. It copies the component and the helpers it needs into `src/components/coolui` (or `components/coolui` when there is no `src`).

```bash
npx https://coolui.pages.dev/coolui.tgz add halo-edge
```

- Several at once: `add halo-edge chasing-ring`
- A whole group: `add --group loaders`
- Another folder: `--dir app/ui/coolui`
- Files the user has edited are kept. Only pass `--force` when they ask for it.
- shadcn projects can use `npx shadcn@latest add https://coolui.pages.dev/r/halo-edge.json`
- Pro components need a licence key, saved once with `coolui login <key>` or set as `COOLUI_KEY`. If a Pro component is refused, tell the user and offer the closest free one. Never write a key into the project.

Then import from the copied file:

```tsx
import { HaloEdge } from './components/coolui/HaloEdge'
```

## Find a component

There are 1,671: 1,105 free and 566 Pro. Never guess a name. Look it up:

```bash
npx https://coolui.pages.dev/coolui.tgz list            # the groups
npx https://coolui.pages.dev/coolui.tgz list loaders    # everything in one group
npx https://coolui.pages.dev/coolui.tgz search heart    # by name or description
```

| Group | What for | How many |
| --- | --- | --- |
| `signature` | The hand-tuned originals, each with its own idea. | 9 + 6 Pro |
| `backgrounds` | Live patterns for heroes, empty states and anything that feels bare. | 108 + 68 Pro |
| `solids` | Turning 3D shapes on a plain canvas. No WebGL and no three.js. | 7 + 77 Pro |
| `loaders` | Small signs of life for the seconds before an answer. | 99 + 33 Pro |
| `voice` | Ways to draw someone speaking. Feed them a level from 0 to 1. | 42 + 28 Pro |
| `text-entrances` | Headlines that arrive instead of just being there. | 70 + 32 Pro |
| `living-text` | Words that keep moving, for status lines and quiet emphasis. | 32 + 8 Pro |
| `buttons` | Native buttons with a reaction worth hovering for. | 72 + 40 Pro |
| `cards` | Content cards that answer when someone comes near. | 42 + 21 Pro |
| `frames` | Edges that move. Wrap a card, an input or a button in one. | 42 + 14 Pro |
| `reveals` | Ways to uncover a picture, a video or a whole section. | 48 + 22 Pro |
| `faces` | Small characters for assistants, empty states and error pages. | 48 + 32 Pro |
| `trails` | Things that follow, flee or fall from the pointer. | 36 + 28 Pro |
| `charts` | Small charts that build themselves. Plain SVG, no chart library. | 35 + 19 Pro |
| `progress` | Meters and gauges that make waiting feel like moving. | 48 + 15 Pro |
| `counters` | Numbers that show they have changed. | 30 + 12 Pro |
| `tabs` | Tab bars whose marker has somewhere to be. | 35 + 13 Pro |
| `toasts` | Messages that arrive politely and show how long they will stay. | 35 + 13 Pro |
| `status` | Tiny signals for live, busy, typing and done. | 35 + 13 Pro |
| `skeletons` | The outline of what is coming, so nothing jumps when it lands. | 40 + 14 Pro |
| `inputs` | Inputs whose labels move out of the way with manners. | 36 + 13 Pro |
| `switches` | On and off, with a little character in between. | 48 + 15 Pro |
| `checkboxes` | Native checkboxes with a tick you will want to press twice. | 42 + 12 Pro |
| `sliders` | Native range inputs in shapes you have not seen. | 36 + 13 Pro |
| `accordions` | Questions and answers that open and close smoothly, both ways. | 30 + 5 Pro |

Names are a shape or look plus a movement, such as `chasing-ring` or `globe-wire`. Everything in a group takes the same props, so swapping one for another only changes the import and the tag. Suggest two or three that fit and link to them, for example https://coolui.pages.dev/globe-wire, so the user can see them move.

Files land in a folder per group: `src/components/coolui/loaders/ChasingRing.tsx`. Signature pieces sit directly in `src/components/coolui`. Keep the folders, because the files import shared helpers from one level up.

## Props by group

Every prop is optional unless marked required. Colours are CSS colours. Read the copied file for defaults.

- `backgrounds`: `colors` (three hex values, quiet to bright), `gap` px, `speed`, `running`. Fills a parent that has a height.
- `solids`: `size` px, `color`, `speed`, `running`
- `loaders`: `size` px, `color`, `speed`, `running`, `label` for screen readers
- `voice`: `level` 0 to 1, `color`, `width`, `height`, `speed`, `running`. Simulates a voice when `level` is left out.
- `text-entrances`: `text` (required), `duration` s, `stagger` s, `delay` s. Change its `key` to play it again.
- `living-text`: `text` (required), `duration` s, `stagger` s, `running`
- `buttons`: all button attributes, `color` (the fill), `ink` (label on the fill), `active` to hold the hovered look
- `cards`: `title` and `text` (required), `children` (the picture), `href`, `active`, `color`, `width` px
- `frames`: `children` (required), `active`, `color`, `duration` s, `radius` px (match the wrapped element), `width` px
- `reveals`: `children` and `open` (required), `color` (the cover), `duration` s, `radius` px
- `faces`: `size` px, `color`, `ink`, `label`
- `trails`: `color`, `running`. Fills a parent that has a height and follows the pointer in it.
- `charts`: `values` and `label` (required), `color`, `duration` s, `stagger` s
- `progress`: `value` 0 to 1 (required), `label`, `color`
- `counters`: `value` (required), `size` px, `duration` s, `color`
- `tabs`: `items`, `value`, `onChange` (required), `label`, `color`
- `toasts`: `title` (required), `text`, `icon`, `onClose`, `duration` s, `color`
- `status`: `children` (required), `color`
- `skeletons`: `label`, `color`, `light`, `duration` s
- `inputs`: `label` (required), all input attributes, `color`, `active`
- `switches`: `label` (required), `checked`, `defaultChecked`, `onChange(checked)`, `color`, `disabled`
- `checkboxes`: all checkbox attributes, `children` (the label), `size` px, `color`, `ink`
- `sliders`: `label` (required), `value`, `defaultValue`, `onChange(value)`, `min`, `max`, `step`, `color`
- `accordions`: `items` (required) `{ title, content }[]`, `defaultOpen`, `open`, `onChange(index)`, `color`

## Signature pieces

`colors` takes six-digit hex values such as `#5eead4`.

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

- **coolui list**: show the groups above.
- **coolui find <words>**: run `search`, then suggest up to three that fit and say why.
- **coolui review**: read the project and find waiting states, voice inputs, image placeholders, streamed text and prompt boxes, plain buttons and empty states. Report file, line, component and reason for each. Do not edit.
- **coolui apply [name]**: add the named component, or the best match for the file in view. Install it, then wire it to real state.
- **coolui tune <description>**: change as few props as possible.

| The user says | Change |
| --- | --- |
| calmer, slower | lower `speed`, or raise `duration` |
| faster, snappier | raise `speed`, or lower `duration` |
| subtler | lower `strength`, `thickness`, `points` or `pull` |
| bolder | raise the same ones |
| warmer | `colors={['#fde047', '#fb923c', '#f43f5e']}`, or `color="#fbbf24"` |
| cooler | `colors={['#a5f3fc', '#38bdf8', '#2563eb']}`, or `color="#a5b4fc"` |

## Wire it to real state

```tsx
<HaloEdge active={isStreaming} radius={16}>
  <PromptBox />
</HaloEdge>

{isStreaming && (
  <p><PulseOrb mood="thinking" size={24} label="" /> Thinking…</p>
)}
```

For voice, compute the level once per animation frame from an `AnalyserNode` and pass it to `EchoBars`, `PrismRing` or any piece from `voice`.

## Rules

- One strong effect per view. More than that and none of them reads as a signal.
- Stop effects when the work stops: use `active` or `running`, or unmount.
- Keep a visible text label next to any status effect.
- Components that fill their parent need a parent with a height.
- Keep the reduced-motion handling in the copied files.
- Run the project's type check after adding files.
