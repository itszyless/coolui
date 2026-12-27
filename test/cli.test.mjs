import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('../bin/coolui.mjs', import.meta.url))
const key = `cool_${'a'.repeat(32)}`
const project = async () => { const dir = await mkdtemp(join(tmpdir(), 'coolui-')); await mkdir(join(dir, 'src')); return dir }
const run = (cwd, args, env = {}) => new Promise((done) =>
  execFile(process.execPath, [bin, ...args], { cwd, env: { ...process.env, XDG_CONFIG_HOME: join(cwd, 'config'), COOLUI_KEY: undefined, ...env } },
    (error, out, err) => done({ code: error?.code ?? 0, out, err })))

test('every registry file exists', async () => {
  const registry = JSON.parse(await readFile(new URL('../registry.json', import.meta.url), 'utf8'))
  for (const item of registry.filter((i) => i.tier === 'free')) for (const f of item.files) await stat(new URL(`../src/${f}`, import.meta.url))
})

test('add copies a component with its helpers', async () => {
  const dir = await project()
  const result = await run(dir, ['add', 'pull-field', 'HaloEdge'])
  assert.equal(result.code, 0, result.err)
  assert.deepEqual((await readdir(join(dir, 'src/components/coolui'))).sort(), ['HaloEdge.tsx', 'PullField.tsx', 'useCanvas.ts', 'usePointer.ts'])
  assert.match(result.out, /from '\.\/components\/coolui\/HaloEdge'/)
})

test('add keeps the folder of a group, so shared helpers still resolve', async () => {
  const dir = await project()
  const result = await run(dir, ['add', 'chasing-ring', 'tide-dots'])
  assert.equal(result.code, 0, result.err)
  assert.deepEqual((await readdir(join(dir, 'src/components/coolui'))).sort(), ['backgrounds', 'loaders', 'useCanvas.ts'])
  assert.match(result.out, /from '\.\/components\/coolui\/loaders\/ChasingRing'/)
})

test('list, search and --group find components', async () => {
  const dir = await project()
  assert.match((await run(dir, ['list'])).out, /backgrounds +\d+/)
  assert.match((await run(dir, ['list', 'loaders'])).out, /chasing-ring +Free/)
  assert.match((await run(dir, ['search', 'heart', 'progress'])).out, /heart-fade-progress/)
  assert.equal((await run(dir, ['search', 'zzzz'])).code, 1)
  assert.equal((await run(dir, ['add', '--group', 'status'])).code, 0)
  const free = JSON.parse(await readFile(new URL('../registry.json', import.meta.url), 'utf8')).filter((i) => i.group === 'status' && i.tier === 'free')
  assert.equal((await readdir(join(dir, 'src/components/coolui/status'))).length, free.length)
})

test('add keeps edited files unless forced', async () => {
  const dir = await project()
  const file = join(dir, 'src/components/coolui/HaloEdge.tsx')
  await run(dir, ['add', 'halo-edge'])
  await writeFile(file, 'mine')
  assert.match((await run(dir, ['add', 'halo-edge'])).out, /kept/)
  assert.equal(await readFile(file, 'utf8'), 'mine')
  await run(dir, ['add', 'halo-edge', '--force'])
  assert.notEqual(await readFile(file, 'utf8'), 'mine')
})

test('unknown names and missing keys fail without writing', async () => {
  const dir = await project()
  assert.equal((await run(dir, ['add', 'nope'])).code, 1)
  const pro = await run(dir, ['add', 'halo-edge', 'aurora-veil'])
  assert.equal(pro.code, 1)
  assert.match(pro.err, /coolui login/)
  assert.deepEqual(await readdir(join(dir, 'src')), [])
})

test('login stores a key privately and unlocks Pro files', async (t) => {
  const bought = 'COOLUI-1C285B2D-6CE6-4BC7-B8BE-ADB6A7E304DA'
  const server = createServer((req, res) => {
    if (![key, bought].some((k) => req.headers.authorization === `Bearer ${k}`)) return res.writeHead(401).end()
    res.setHeader('content-type', 'application/json')
    res.end(JSON.stringify(req.url === '/api/license' ? { plan: 'pro' } : { files: [{ path: req.url.includes('knot') ? 'components/coolui/../../Evil.tsx' : 'components/coolui/AuroraVeil.tsx', content: 'veil' }] }))
  }).listen(0)
  t.after(() => server.close())
  const env = { COOLUI_URL: `http://localhost:${server.address().port}` }
  const dir = await project()
  assert.equal((await run(dir, ['login', `cool_${'b'.repeat(32)}`], env)).code, 1)
  assert.match((await run(dir, ['login', 'nonsense'], env)).err, /does not look like/)
  assert.equal((await run(dir, ['login', bought], env)).code, 0)
  assert.equal((await run(dir, ['login', key], env)).code, 0)
  if (process.platform !== 'win32') assert.equal((await stat(join(dir, 'config/coolui/key'))).mode & 0o777, 0o600)
  assert.equal((await run(dir, ['add', 'aurora-veil'], env)).code, 0)
  assert.equal(await readFile(join(dir, 'src/components/coolui/AuroraVeil.tsx'), 'utf8'), 'veil')
  const bad = await run(dir, ['add', 'knot-wire'], env)
  assert.equal(bad.code, 1)
  assert.match(bad.err, /unexpected file name/)
})

test('skill installs into the project', async () => {
  const dir = await project()
  await run(dir, ['skill'])
  assert.match(await readFile(join(dir, '.claude/skills/coolui/SKILL.md'), 'utf8'), /^---\nname: coolui/)
})
