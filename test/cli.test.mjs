import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('../bin/bopui.mjs', import.meta.url))
const key = `bop_${'a'.repeat(32)}`
const project = async () => { const dir = await mkdtemp(join(tmpdir(), 'bopui-')); await mkdir(join(dir, 'src')); return dir }
const run = (cwd, args, env = {}) => new Promise((done) =>
  execFile(process.execPath, [bin, ...args], { cwd, env: { ...process.env, XDG_CONFIG_HOME: join(cwd, 'config'), BOPUI_KEY: undefined, ...env } },
    (error, out, err) => done({ code: error?.code ?? 0, out, err })))

test('every registry file exists', async () => {
  const registry = JSON.parse(await readFile(new URL('../registry.json', import.meta.url), 'utf8'))
  for (const item of registry.filter((i) => i.tier === 'free')) for (const f of item.files) await stat(new URL(`../src/${f}`, import.meta.url))
})

test('add copies a component with its helpers', async () => {
  const dir = await project()
  const result = await run(dir, ['add', 'pull-field', 'HaloEdge'])
  assert.equal(result.code, 0, result.err)
  assert.deepEqual((await readdir(join(dir, 'src/components/bopui'))).sort(), ['HaloEdge.tsx', 'PullField.tsx', 'useCanvas.ts', 'usePointer.ts'])
  assert.match(result.out, /from '\.\/components\/bopui\/HaloEdge'/)
})

test('add keeps edited files unless forced', async () => {
  const dir = await project()
  const file = join(dir, 'src/components/bopui/HaloEdge.tsx')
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
  assert.match(pro.err, /bopui login/)
  assert.deepEqual(await readdir(join(dir, 'src')), [])
})

test('login stores a key privately and unlocks Pro files', async () => {
  const server = createServer((req, res) => {
    if (req.headers.authorization !== `Bearer ${key}`) return res.writeHead(401).end()
    res.setHeader('content-type', 'application/json')
    res.end(JSON.stringify(req.url === '/api/license' ? { plan: 'pro' } : { files: [{ path: 'x/../../AuroraVeil.tsx', content: 'veil' }] }))
  }).listen(0)
  const env = { BOPUI_URL: `http://localhost:${server.address().port}` }
  const dir = await project()
  assert.equal((await run(dir, ['login', `bop_${'b'.repeat(32)}`], env)).code, 1)
  assert.equal((await run(dir, ['login', key], env)).code, 0)
  if (process.platform !== 'win32') assert.equal((await stat(join(dir, 'config/bopui/key'))).mode & 0o777, 0o600)
  assert.equal((await run(dir, ['add', 'aurora-veil'], env)).code, 0)
  assert.equal(await readFile(join(dir, 'src/components/bopui/AuroraVeil.tsx'), 'utf8'), 'veil')
  server.close()
})

test('skill installs into the project', async () => {
  const dir = await project()
  await run(dir, ['skill'])
  assert.match(await readFile(join(dir, '.claude/skills/bopui/SKILL.md'), 'utf8'), /^---\nname: bopui/)
})
