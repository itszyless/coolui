# bopui

React components that move, for the moments in an AI interface that usually sit still: thinking, listening, drawing a picture.

You get the source, not a dependency. Each component is one or two readable files that need React 19 and nothing else.

**[See them all](https://bopui.pages.dev)**

## Add one

```bash
npx https://bopui.pages.dev/bopui.tgz add halo-edge
```

This copies `HaloEdge.tsx` into `src/components/bopui`. Then:

```tsx
import { HaloEdge } from './components/bopui/HaloEdge'

<HaloEdge active={isGenerating} radius={16}>
  <PromptBox />
</HaloEdge>
```

With shadcn:

```bash
npx shadcn@latest add https://bopui.pages.dev/r/halo-edge.json
```

## Teach your agent

```bash
npx https://bopui.pages.dev/bopui.tgz skill
```

This installs a skill for Claude Code in `.claude/skills/bopui`. Then ask for `bopui review` or `bopui apply`.

## Components

| Name | What it does |
| --- | --- |
| Halo edge | Light that travels a border |
| Pulse orb | A small sphere that looks busy |
| Droplet menu | Buttons that split like liquid |
| Echo bars | A voice, drawn as it speaks |
| Prism ring | Strands of light that bend |
| Pixel bloom | A loader that grows a picture |
| Pull field | Dots that lean toward you |
| Near dial | Knows where you are, and how near |
| Pace reader | Notices when someone is rushing |

[bopui Pro](https://bopui.pages.dev/pro) adds six more components and the Studio.

## Good to know

- Canvas effects pause when they are off-screen, and hold still when the system asks for less motion.
- Every file starts with `'use client'`, so they work in the Next.js app router.
- Components that fill their parent need a parent with a height.

## Working on it

```bash
npm install
npm run build
npm test
```

MIT licence.
