#!/usr/bin/env node
import { chmod, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const site = (process.env.BOPUI_URL ?? 'https://bopui.pages.dev').replace(/\/$/, '')
const keyFile = join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'bopui', 'key')
const color = process.stdout.isTTY && !process.env.NO_COLOR
const dim = (s) => (color ? `\x1b[2m${s}\x1b[0m` : s)
const bold = (s) => (color ? `\x1b[1m${s}\x1b[0m` : s)

const help = `${bold('bopui')} adds animated React components to your project.

  bopui list                  Show every component
  bopui add <name...>         Copy components into your project
  bopui skill                 Install the agent skill in this project
  bopui login <key>           Save your Pro licence key on this machine
  bopui logout                Remove the saved key

Options
  --dir <path>    Where to put the files (default: src/components/bopui)
  --force         Replace files you have changed
  --global        With "skill": install for every project
`

class Problem extends Error {}
const read = (path) => readFile(path, 'utf8').catch(() => null)
const isDir = (path) => stat(path).then((s) => s.isDirectory(), () => false)
const registry = JSON.parse(await readFile(join(root, 'registry.json'), 'utf8'))

async function save(path, content, force) {
  const now = await read(path)
  const shown = relative(process.cwd(), path)
  if (now === content) return console.log(dim(`  same     ${shown}`))
  if (now !== null && !force) return console.log(`  kept     ${shown} ${dim('(you changed it, use --force to replace)')}`)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, content)
  console.log(`  ${now === null ? 'added   ' : 'replaced'} ${shown}`)
}

const savedKey = async () => (process.env.BOPUI_KEY ?? (await read(keyFile)))?.trim()

async function proFiles(item) {
  const key = await savedKey()
  if (!key) throw new Problem(`${item.name} is part of Pro. Run "bopui login <key>" first, or see ${site}/pro`)
  let res
  try {
    res = await fetch(`${site}/r/pro/${item.slug}.json`, { headers: { authorization: `Bearer ${key}` } })
  } catch { throw new Problem(`Could not reach ${site}. Check your connection and try again.`) }
  if (res.status === 401) throw new Problem('Your licence key is not valid or has expired.')
  if (!res.ok) throw new Problem(`The server answered with ${res.status}. Try again in a moment.`)
  return (await res.json()).files.map((f) => ({ name: f.path.split('/').pop(), content: f.content }))
}

async function add(names, { dir, force }) {
  if (!names.length) throw new Problem('Name at least one component, for example: bopui add halo-edge')
  const picked = names.map((name) => {
    const wanted = name.toLowerCase().replace(/[^a-z]/g, '')
    const item = registry.find((i) => i.component.toLowerCase() === wanted)
    if (!item) throw new Problem(`There is no component called "${name}". Run "bopui list" to see them all.`)
    return item
  })
  const target = resolve(dir ?? ((await isDir('src')) ? 'src/components/bopui' : 'components/bopui'))
  // Fetch everything first, so a refused licence leaves the project untouched.
  const sets = []
  for (const item of picked) {
    sets.push(item.tier === 'pro'
      ? await proFiles(item)
      : await Promise.all(item.files.map(async (name) => ({ name, content: await readFile(join(root, 'src', name), 'utf8') }))))
  }
  const files = new Map(sets.flat().map((f) => [f.name, f.content]))
  for (const [name, content] of files) await save(join(target, name), content, force)

  const pkg = JSON.parse((await read('package.json')) ?? '{}')
  const react = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies }.react
  if (!react) console.log(`\nbopui needs React 19. Install it with: npm install react react-dom`)
  else if (/^[^\d]*(1[0-8]|[0-9])\./.test(react)) console.log(`\nbopui needs React 19. This project asks for ${react}.`)
  console.log(`\nImport it with:`)
  for (const item of picked) console.log(`  import { ${item.component} } from './${relative(join(process.cwd(), 'src'), target).startsWith('..') ? relative(process.cwd(), target) : relative(join(process.cwd(), 'src'), target)}/${item.component}'`)
}

async function main() {
  const { values, positionals: [command, ...rest] } = parseArgs({
    allowPositionals: true,
    options: { dir: { type: 'string' }, force: { type: 'boolean' }, global: { type: 'boolean' }, help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' } },
  })
  if (values.version) return console.log(JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version)
  if (values.help || !command || command === 'help') return console.log(help)
  if (command === 'list') {
    for (const i of registry) console.log(`  ${i.slug.padEnd(15)}${i.tier === 'pro' ? 'Pro   ' : 'Free  '}${dim(i.tagline)}`)
    return
  }
  if (command === 'add') return add(rest, values)
  if (command === 'skill') {
    const base = values.global ? homedir() : process.cwd()
    await save(join(base, '.claude', 'skills', 'bopui', 'SKILL.md'), await readFile(join(root, 'skills', 'bopui', 'SKILL.md'), 'utf8'), true)
    return console.log('\nClaude Code picks it up on its own. For other agents, point them to that file.')
  }
  if (command === 'login') {
    const key = rest[0]?.trim()
    if (!/^bop_[a-z0-9]{32}$/.test(key ?? '')) throw new Problem('That does not look like a bopui key. It starts with "bop_".')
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
  throw new Problem(`Unknown command "${command}". Run "bopui help".`)
}

main().catch((error) => {
  console.error(error instanceof Problem || error.code?.startsWith('ERR_PARSE_ARGS') ? error.message : error)
  process.exitCode = 1
})
