[![coolui](.github/cover.png)](https://coolui.pages.dev)

# coolui

1,671 animated React components with some cool in them. 1,105 are free and in this repository.

You get the source, not a dependency. Each component is one to three readable files that need React 19 and nothing else.

**[See them all](https://coolui.pages.dev)** · [How to use](https://coolui.pages.dev/how-to-use) · [Pro](https://coolui.pages.dev/pro)

[![Some of the components](.github/components.png)](https://coolui.pages.dev/components)

## Add one

```bash
npx https://coolui.pages.dev/coolui.tgz add halo-edge
```

This copies `HaloEdge.tsx` into `src/components/coolui`. Then:

```tsx
import { HaloEdge } from './components/coolui/HaloEdge'

<HaloEdge active={isGenerating} radius={16}>
  <PromptBox />
</HaloEdge>
```

With shadcn:

```bash
npx shadcn@latest add https://coolui.pages.dev/r/halo-edge.json
```

## Teach your agent

```bash
npx https://coolui.pages.dev/coolui.tgz skill
```

This installs a skill for Claude Code in `.claude/skills/coolui`. Then ask for `coolui review` or `coolui apply`.

## Find one

```bash
npx https://coolui.pages.dev/coolui.tgz list
npx https://coolui.pages.dev/coolui.tgz search heart
npx https://coolui.pages.dev/coolui.tgz add --group loaders
```

| Group | What for | Free | Pro |
| --- | --- | --- | --- |
| [Signature](https://coolui.pages.dev/components/signature) | The hand-tuned originals, each with its own idea. | 9 | 6 |
| [Backgrounds](https://coolui.pages.dev/components/backgrounds) | Live patterns for heroes, empty states and anything that feels bare. | 108 | 68 |
| [Solids](https://coolui.pages.dev/components/solids) | Turning 3D shapes on a plain canvas. No WebGL and no three.js. | 7 | 77 |
| [Loaders](https://coolui.pages.dev/components/loaders) | Small signs of life for the seconds before an answer. | 99 | 33 |
| [Voice](https://coolui.pages.dev/components/voice) | Ways to draw someone speaking. Feed them a level from 0 to 1. | 42 | 28 |
| [Text entrances](https://coolui.pages.dev/components/text-entrances) | Headlines that arrive instead of just being there. | 70 | 32 |
| [Living text](https://coolui.pages.dev/components/living-text) | Words that keep moving, for status lines and quiet emphasis. | 32 | 8 |
| [Buttons](https://coolui.pages.dev/components/buttons) | Native buttons with a reaction worth hovering for. | 72 | 40 |
| [Cards](https://coolui.pages.dev/components/cards) | Content cards that answer when someone comes near. | 42 | 21 |
| [Frames](https://coolui.pages.dev/components/frames) | Edges that move. Wrap a card, an input or a button in one. | 42 | 14 |
| [Reveals](https://coolui.pages.dev/components/reveals) | Ways to uncover a picture, a video or a whole section. | 48 | 22 |
| [Faces](https://coolui.pages.dev/components/faces) | Small characters for assistants, empty states and error pages. | 48 | 32 |
| [Pointer trails](https://coolui.pages.dev/components/trails) | Things that follow, flee or fall from the pointer. | 36 | 28 |
| [Charts](https://coolui.pages.dev/components/charts) | Small charts that build themselves. Plain SVG, no chart library. | 35 | 19 |
| [Progress](https://coolui.pages.dev/components/progress) | Meters and gauges that make waiting feel like moving. | 48 | 15 |
| [Counters](https://coolui.pages.dev/components/counters) | Numbers that show they have changed. | 30 | 12 |
| [Tabs](https://coolui.pages.dev/components/tabs) | Tab bars whose marker has somewhere to be. | 35 | 13 |
| [Toasts](https://coolui.pages.dev/components/toasts) | Messages that arrive politely and show how long they will stay. | 35 | 13 |
| [Status](https://coolui.pages.dev/components/status) | Tiny signals for live, busy, typing and done. | 35 | 13 |
| [Skeletons](https://coolui.pages.dev/components/skeletons) | The outline of what is coming, so nothing jumps when it lands. | 40 | 14 |
| [Text fields](https://coolui.pages.dev/components/inputs) | Inputs whose labels move out of the way with manners. | 36 | 13 |
| [Switches](https://coolui.pages.dev/components/switches) | On and off, with a little character in between. | 48 | 15 |
| [Checkboxes](https://coolui.pages.dev/components/checkboxes) | Native checkboxes with a tick you will want to press twice. | 42 | 12 |
| [Sliders](https://coolui.pages.dev/components/sliders) | Native range inputs in shapes you have not seen. | 36 | 13 |
| [Accordions](https://coolui.pages.dev/components/accordions) | Questions and answers that open and close smoothly, both ways. | 30 | 5 |

Everything in a group takes the same props, so you can swap one for another by changing the import.

[coolui Pro](https://coolui.pages.dev/pro) adds 566 more components and the Studio.

## Good to know

- Canvas effects pause when they are off-screen, and hold still when the system asks for less motion.
- Every file starts with `'use client'`, so they work in the Next.js app router.
- Components that fill their parent need a parent with a height.

## Working on it

```bash
npm install
npm run typecheck
npm test
```

MIT licence.
