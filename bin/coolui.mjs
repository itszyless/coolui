#!/usr/bin/env node
import { chmod, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const site = (process.env.COOLUI_URL ?? 'https://coolui.pages.dev').replace(/\/$/, '')
const keyFile = join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'coolui', 'key')
const color = process.stdout.isTTY && !process.env.NO_COLOR
const dim = (s) => (color ? `\x1b[2m${s}\x1b[0m` : s)
const bold = (s) => (color ? `\x1b[1m${s}\x1b[0m` : s)

const help = `${bold('coolui')} adds animated React components to your project.

  npx itszyless/coolui list [group]          Show the groups, or everything in one
  npx itszyless/coolui search <words>        Find components by name or description
  npx itszyless/coolui add <name...>         Copy components into your project
  npx itszyless/coolui skill                 Install the agent skill in this project
  npx itszyless/coolui login <key>           Save your Pro licence key on this machine
  npx itszyless/coolui logout                Remove the saved key

Options
  --dir <path>    Where to put the files (default: src/components/coolui)
  --group <id>    With "add": the whole group
  --force         Replace files you have changed
  --global        With "skill": install for every project
`

class Problem extends Error {}
const read = (path) => readFile(path, 'utf8').catch(() => null)
const isDir = (path) => stat(path).then((s) => s.isDirectory(), () => false)
const registry = JSON.parse(await readFile(join(root, 'registry.json'), 'utf8'))
const groups = JSON.parse(await readFile(join(root, 'groups.json'), 'utf8'))
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const inside = (dir, path) => { const way = relative(dir, path); return way && !way.startsWith('..') && !isAbsolute(way) }

async function save(path, content, force) {
  const now = await read(path)
  const shown = relative(process.cwd(), path)
  if (now === content) return console.log(dim(`  same     ${shown}`))
  if (now !== null && !force) return console.log(`  kept     ${shown} ${dim('(you changed it, use --force to replace)')}`)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, content)
  console.log(`  ${now === null ? 'added   ' : 'replaced'} ${shown}`)
}

const savedKey = async () => (process.env.COOLUI_KEY ?? (await read(keyFile)))?.trim()

async function proFiles(item) {
  const key = await savedKey()
  if (!key) throw new Problem(`${item.name} is part of Pro. Run "npx itszyless/coolui login <key>" first, or see ${site}/pro`)
  let res
  try {
    res = await fetch(`${site}/r/pro/${item.slug}.json`, { headers: { authorization: `Bearer ${key}` } })
  } catch { throw new Problem(`Could not reach ${site}. Check your connection and try again.`) }
  if (res.status === 401) throw new Problem('Your licence key is not valid or has expired.')
  if (!res.ok) throw new Problem(`The server answered with ${res.status}. Try again in a moment.`)
  return (await res.json()).files.map((f) => ({ name: f.path.replace(/^components\/coolui\//, ''), content: f.content }))
}

const groupNamed = (id) => {
  const group = groups.find((g) => plain(g.id) === plain(id) || plain(g.name) === plain(id))
  if (!group) throw new Problem(`There is no group called "${id}". Run "npx itszyless/coolui list" to see them.`)
  return group
}
const show = (list) => {
  const width = Math.max(...list.map((i) => i.slug.length)) + 2
  for (const i of list) console.log(`  ${i.slug.padEnd(width)}${i.tier === 'pro' ? 'Pro   ' : 'Free  '}${dim(i.tagline)}`)
}

async function add(names, { dir, force, group }) {
  if (group) {
    const all = registry.filter((i) => i.group === groupNamed(group).id)
    const key = await savedKey()
    names = [...names, ...all.filter((i) => key || i.tier === 'free').map((i) => i.slug)]
    if (!key && all.some((i) => i.tier === 'pro')) console.log(dim(`Adding the free ones. ${all.filter((i) => i.tier === 'pro').length} more in this group need Pro.`))
  }
  if (!names.length) throw new Problem('Name at least one component, for example: npx itszyless/coolui add halo-edge')
  const picked = names.map((name) => {
    const wanted = plain(name)
    const item = registry.find((i) => plain(i.slug) === wanted || plain(i.component) === wanted)
    if (!item) throw new Problem(`There is no component called "${name}". Try "npx itszyless/coolui search ${name.split(/[-\s]/)[0]}".`)
    return item
  })
  const target = resolve(dir ?? ((await isDir('src')) ? 'src/components/coolui' : 'components/coolui'))
  // Fetch everything first, so a refused licence leaves the project untouched.
  const sets = []
  for (const item of picked) {
    sets.push(item.tier === 'pro'
      ? await proFiles(item)
      : await Promise.all(item.files.map(async (name) => ({ name, content: await readFile(join(root, 'src', name), 'utf8') }))))
  }
  const files = new Map(sets.flat().map((f) => [f.name, f.content]))
  // The server names these files, so make sure they stay in the folder.
  for (const name of files.keys()) if (!/^[\w/-]+\.tsx?$/.test(name) || !inside(target, join(target, name))) throw new Problem(`The server sent an unexpected file name: ${name}`)
  for (const [name, content] of files) await save(join(target, name), content, force)

  const pkg = JSON.parse((await read('package.json')) ?? '{}')
  const react = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies }.react
  if (!react) console.log(`\ncoolui needs React 19. Install it with: npm install react react-dom`)
  else if (/^[^\d]*(1[0-8]|[0-9])\./.test(react)) console.log(`\ncoolui needs React 19. This project asks for ${react}.`)
  console.log(`\nImport it with:`)
  const src = join(process.cwd(), 'src')
  const base = relative(inside(src, target) ? src : process.cwd(), target).replaceAll('\\', '/')
  for (const item of picked.slice(0, 10)) console.log(`  import { ${item.component} } from '${base.startsWith('.') ? '' : './'}${base}/${item.files[0].replace(/\.tsx$/, '')}'`)
  if (picked.length > 10) console.log(dim(`  and ${picked.length - 10} more`))
}

async function main() {
  const { values, positionals: [command, ...rest] } = parseArgs({
    allowPositionals: true,
    options: { dir: { type: 'string' }, group: { type: 'string' }, force: { type: 'boolean' }, global: { type: 'boolean' }, help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' } },
  })
  if (values.version) return console.log(JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version)
  if (values.help || !command || command === 'help') return console.log(help)
  if (command === 'list') {
    if (rest[0]) return show(registry.filter((i) => i.group === groupNamed(rest[0]).id))
    console.log(`${registry.length} components in ${groups.length} groups. See one with: npx itszyless/coolui list loaders\n`)
    for (const g of groups) console.log(`  ${g.id.padEnd(16)}${String(registry.filter((i) => i.group === g.id).length).padStart(4)}  ${dim(g.blurb)}`)
    return
  }
  if (command === 'search') {
    const words = rest.join(' ').toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) throw new Problem('Say what to look for, for example: npx itszyless/coolui search heart')
    const found = registry.filter((i) => words.every((w) => `${i.slug} ${i.group} ${i.description}`.toLowerCase().includes(w)))
    if (!found.length) throw new Problem('Nothing matches that. "npx itszyless/coolui list" shows the groups.')
    show(found.slice(0, 40))
    if (found.length > 40) console.log(dim(`\n  and ${found.length - 40} more. Add a word to narrow it down.`))
    return
  }
  if (command === 'add') return add(rest, values)
  if (command === 'skill') {
    const base = values.global ? homedir() : process.cwd()
    await save(join(base, '.claude', 'skills', 'coolui', 'SKILL.md'), await readFile(join(root, 'skills', 'coolui', 'SKILL.md'), 'utf8'), true)
    return console.log('\nClaude Code picks it up on its own. For other agents, point them to that file.')
  }
  if (command === 'login') {
    const key = rest[0]?.trim()
    if (!/^(cool_[a-z0-9]{32}|COOLUI-[0-9A-F-]{36})$/i.test(key ?? '')) throw new Problem('That does not look like a coolui key. It starts with "COOLUI-".')
    const res = await fetch(`${site}/api/license`, { headers: { authorization: `Bearer ${key}` } }).catch(() => null)
    if (!res) throw new Problem(`Could not reach ${site}. Check your connection and try again.`)
    if (res.status === 401) throw new Problem('That key is not valid or has expired.')
    if (!res.ok) throw new Problem(`The server answered with ${res.status}. Try again in a moment.`)
    await mkdir(dirname(keyFile), { recursive: true })
    await writeFile(keyFile, key, { mode: 0o600 })
    await chmod(keyFile, 0o600)
    return console.log(`Signed in. Plan: ${(await res.json()).plan}`)
  }
  if (command === 'logout') { await rm(keyFile, { force: true }); return console.log('Signed out on this machine.') }
  throw new Problem(`Unknown command "${command}". Run "coolui help".`)
}

main().catch((error) => {
  console.error(error instanceof Problem || error.code?.startsWith('ERR_PARSE_ARGS') ? error.message : error)
  process.exitCode = 1
})
