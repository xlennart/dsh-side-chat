import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import * as formalHost from '../dist/formal-host.mjs'

test('formal host exposes a normal DSH package face', () => {
  assert.equal(formalHost.name, 'dsh-side-chat')
  assert.equal(typeof formalHost.apply, 'function')
  assert.ok(formalHost.inject.includes('sessionPersistence'))
  assert.ok(formalHost.inject.includes('agentPresets'))
})

test('public npm identity and bundle resolution use the same scoped package', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  const patch = await readFile(new URL('../cordis.patch.yml', import.meta.url), 'utf8')
  assert.equal(pkg.name, '@xlennart/dsh-side-chat')
  assert.equal(pkg.publishConfig.access, 'public')
  assert.match(patch, /name: ['"]?@xlennart\/dsh-side-chat['"]?/)
  assert.equal(formalHost.name, 'dsh-side-chat', 'preserve the Cordis runtime identity')
  const client = await readFile(new URL('../dist/formal-client.cjs', import.meta.url), 'utf8')
  let registration
  runInNewContext(client, { __ModuleLoader__: { load: value => { registration = value } } })
  const plugin = registration.factory(() => ({}))
  assert.ok(!plugin.inject.includes('timer'), 'DSH 0.4 Web does not provide timer')
  assert.ok(plugin.inject.includes('connection'))
  assert.equal(registration?.id, pkg.name, 'the real browser module id must match the package boot roster')
})

test('portable client contains no absolute source checkout path', async () => {
  const client = await readFile(new URL('../dist/formal-client.cjs', import.meta.url), 'utf8')
  assert.ok(client.length > 1000)
  assert.doesNotMatch(client, /E:\/DSH_Work\/dsh-src/i)
  assert.match(client, /dsh-side-chat/)
  assert.match(client, /nativeRpc\.call\("\/side-chat"/)
  assert.match(client, /nativeRpc\.call\("\/api"/)
})

test('formal package composes exact authenticated API routes with a legacy fallback', async () => {
  const host = await readFile(new URL('../dist/formal-host.mjs', import.meta.url), 'utf8')
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  assert.match(host, /connection\.fetch\.register\(\{/)
  assert.match(host, /path: `\/api\/\$\{method\}`/)
  assert.match(host, /connection\.rpc\.handle\('\/side-chat'/)
  assert.match(host, /'session\.v4\.jsonl\.zstd'/)
  assert.match(host, /已关闭并保留数据/)
  assert.equal(pkg.peerDependencies['dsh-better-sidebar'], '>=0.24.1 <0.25.0')
  assert.equal(pkg.peerDependenciesMeta['dsh-better-sidebar'].optional, true)
})

test('package and lockfile agree on the supported DSH 0.4 releases', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'))
  assert.equal(lock.packages[''].version, pkg.version)
  assert.equal(lock.packages[''].engines.dsh, pkg.engines.dsh)
  for (const version of ['0.4.0-rc.1', '0.4.0-rc.2']) {
    assert.ok(pkg.engines.dsh.split(' || ').includes(version), version)
  }
})
