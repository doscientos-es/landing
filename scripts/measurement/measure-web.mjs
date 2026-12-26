import { spawn, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const [framework, app, ...input] = process.argv.slice(2)
if (!['next', 'vite'].includes(framework) || !app || !input.length) throw new Error('Usage: measure-web.mjs next|vite app phase=path ...')
const outputDir = path.dirname(fileURLToPath(import.meta.url))
const guard = path.join(outputDir, 'web-network-guard.cjs')
const date = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-')
const output = path.join(outputDir, `${app}-${date}.json`)
const latest = path.join(outputDir, `${app}-latest.json`)
const digest = async (file) => createHash('sha256').update(await fs.readFile(file)).digest('hex')
const report = {
  recordedAt: new Date().toISOString(), app, framework,
  node: process.version, platform: `${process.platform} ${os.release()} ${process.arch}`,
  cpu: os.cpus()[0]?.model, logicalCpus: os.availableParallelism(), memoryBytes: os.totalmem(),
  methodology: {
    repetitions: 1, warmups: 0,
    command: `node --require web-network-guard.cjs <installed ${framework} bin> build`,
    cache: 'Separate immutable checkouts, one build each on the same runner. Installation excluded. Existing/default framework caches only.',
    timing: 'Descriptive single observations, not a statistical benchmark or production latency.',
    artifactScope: framework === 'next' ? '.next excluding cache and dev; emitted JS/CSS are client static/ files only' : 'dist; emitted JS/CSS are all built JS/CSS files',
    gzip: 'Sum of individually gzip-compressed files, zlib level 9; theoretical compression, not a measured HTTP transfer.',
    network: 'Build permits only loopback and public fonts.googleapis.com/fonts.gstatic.com. Other fetch/http/https requests blocked. Telemetry disabled.',
    exclusions: 'No prebuild scripts, changelog generation, database calls or production credentials. Synthetic Supabase placeholders only.',
    chronology: 'Before, PR and post mean immutable code revisions; these builds can be computed chronologically after merging.',
  },
  variants: {},
}
async function save() {
  await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n')
  await fs.writeFile(latest, JSON.stringify(report, null, 2) + '\n')
}
async function walk(dir, base = dir) {
  const files = []
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name)
    const relative = path.relative(base, file).replaceAll('\\', '/')
    if (framework === 'next' && /^(cache|dev)(\/|$)/.test(relative)) continue
    if (item.isDirectory()) files.push(...await walk(file, base))
    else if (item.isFile()) files.push({ file, relative })
  }
  return files
}
async function footprint(dir) {
  const totals = {
    output: { count: 0, rawBytes: 0 }, html: { count: 0, rawBytes: 0, gzipBytes: 0 },
    emittedJs: { count: 0, rawBytes: 0, gzipBytes: 0 }, emittedCss: { count: 0, rawBytes: 0, gzipBytes: 0 },
    allJs: { count: 0, rawBytes: 0, gzipBytes: 0 }, allCss: { count: 0, rawBytes: 0, gzipBytes: 0 },
    images: { count: 0, rawBytes: 0 }, nonHtmlAssets: { count: 0, rawBytes: 0 },
  }
  const manifest = []
  for (const { file, relative } of (await walk(dir)).sort((a, b) => a.relative.localeCompare(b.relative))) {
    const data = await fs.readFile(file)
    const ext = path.extname(relative).toLowerCase()
    const emitted = framework !== 'next' || relative.startsWith('static/')
    const categories = ['output', ext === '.html' ? 'html' : 'nonHtmlAssets']
    if (['.js', '.mjs', '.cjs'].includes(ext)) { categories.push('allJs'); if (emitted) categories.push('emittedJs') }
    if (ext === '.css') { categories.push('allCss'); if (emitted) categories.push('emittedCss') }
    if (['.png', '.jpeg', '.jpg', '.webp', '.avif', '.svg', '.gif'].includes(ext)) categories.push('images')
    const gzipBytes = categories.some((key) => 'gzipBytes' in totals[key]) ? gzipSync(data, { level: 9 }).length : null
    for (const key of categories) {
      totals[key].count++; totals[key].rawBytes += data.length
      if ('gzipBytes' in totals[key]) totals[key].gzipBytes += gzipBytes
    }
    manifest.push({ file: relative, rawBytes: data.length, gzipBytes, sha256: createHash('sha256').update(data).digest('hex') })
  }
  return { totals, manifest }
}
for (const item of input) {
  const separator = item.indexOf('=')
  const label = item.slice(0, separator), cwd = path.resolve(item.slice(separator + 1))
  const pkgDir = path.join(cwd, 'node_modules', framework)
  const pkg = JSON.parse(await fs.readFile(path.join(pkgDir, 'package.json')))
  const cli = path.resolve(pkgDir, typeof pkg.bin === 'string' ? pkg.bin : pkg.bin[framework])
  const variant = report.variants[label] = {
    cwd, sha: execFileSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8' }).trim(),
    lockfileSha256: await digest(path.join(cwd, 'pnpm-lock.yaml')), frameworkVersion: pkg.version,
  }
  await save()
  const log = path.join(outputDir, `${app}-${date}-${label}.log`)
  const handle = await fs.open(log, 'w'), start = performance.now()
  const status = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--require', guard, cli, 'build'], {
      cwd, env: { ...process.env, CI: '1', NEXT_TELEMETRY_DISABLED: '1', ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' },
      stdio: ['ignore', handle.fd, handle.fd], windowsHide: true,
    })
    child.once('error', reject)
    child.once('close', (code, signal) => resolve({ code, signal }))
  })
  await handle.close()
  Object.assign(variant, status, { descriptiveWallSeconds: (performance.now() - start) / 1000, log })
  if (status.code !== 0) { await save(); throw new Error(`${app}/${label} failed; see ${log}`) }
  variant.footprint = await footprint(path.join(cwd, framework === 'next' ? '.next' : 'dist'))
  await save()
  console.log(JSON.stringify({ app, phase: label, seconds: variant.descriptiveWallSeconds, totals: variant.footprint.totals }))
}
console.log(`Saved ${output}`)
