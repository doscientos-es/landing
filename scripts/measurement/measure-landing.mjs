import { spawn, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const measurementsDir = path.dirname(fileURLToPath(import.meta.url))
const root = path.dirname(measurementsDir)
const node = process.execPath
// Default: one artifact sample per variant. Set MEASURE_RUNS=3 explicitly
// for one excluded warmup followed by three timing observations per variant.
const repetitions = Number(process.env.MEASURE_RUNS || 0)
const artifactOnly = repetitions === 0
const guard = path.join(measurementsDir, 'landing-network-guard.cjs')
const supplied = process.argv.slice(2)
const variants = supplied.length
  ? supplied.map((item) => {
      const separator = item.indexOf('=')
      return { label: item.slice(0, separator), cwd: path.resolve(item.slice(separator + 1)) }
    })
  : [
      { label: 'baseline', cwd: path.join(root, 'landing-baseline-measure') },
      { label: 'branch', cwd: path.join(root, 'landing') },
    ]

const sha = (cwd) => execFileSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8' }).trim()
const digest = async (file) => createHash('sha256').update(await fs.readFile(file)).digest('hex')
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

async function walk(dir, base = dir) {
  const result = []
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name)
    if (item.isDirectory()) result.push(...(await walk(file, base)))
    else if (item.isFile()) result.push({ file, relative: path.relative(base, file).replaceAll('\\', '/') })
  }
  return result
}

async function footprint(cwd) {
  const files = await walk(path.join(cwd, 'dist'))
  const totals = {
    dist: { count: 0, rawBytes: 0 },
    html: { count: 0, rawBytes: 0, gzipBytes: 0 },
    emittedJs: { count: 0, rawBytes: 0, gzipBytes: 0 },
    emittedCss: { count: 0, rawBytes: 0, gzipBytes: 0 },
    allShippedJs: { count: 0, rawBytes: 0, gzipBytes: 0 },
    allShippedCss: { count: 0, rawBytes: 0, gzipBytes: 0 },
    emittedImages: { count: 0, rawBytes: 0 },
    nonHtmlAssets: { count: 0, rawBytes: 0 },
  }
  const manifest = []
  for (const entry of files.sort((a, b) => a.relative.localeCompare(b.relative))) {
    const data = await fs.readFile(entry.file)
    const size = data.length
    const ext = path.extname(entry.relative).toLowerCase()
    const emitted = entry.relative.startsWith('_astro/')
    const categories = ['dist']
    if (ext === '.html') categories.push('html')
    else categories.push('nonHtmlAssets')
    if (['.js', '.mjs', '.cjs'].includes(ext)) {
      categories.push('allShippedJs')
      if (emitted) categories.push('emittedJs')
    }
    if (ext === '.css') {
      categories.push('allShippedCss')
      if (emitted) categories.push('emittedCss')
    }
    if (emitted && ['.svg', '.png', '.jpeg', '.jpg', '.webp', '.avif', '.gif'].includes(ext)) {
      categories.push('emittedImages')
    }
    const gzipBytes = categories.some((key) => 'gzipBytes' in totals[key])
      ? gzipSync(data, { level: 9 }).length
      : null
    for (const key of categories) {
      totals[key].count++
      totals[key].rawBytes += size
      if ('gzipBytes' in totals[key]) totals[key].gzipBytes += gzipBytes
    }
    manifest.push({ file: entry.relative, rawBytes: size, gzipBytes })
  }
  return { totals, manifest }
}

const report = {
  recordedAt: new Date().toISOString(),
  node: process.version,
  nodeExecutable: node,
  platform: `${process.platform} ${os.release()} ${process.arch}`,
  cpu: os.cpus()[0]?.model,
  logicalCpus: os.availableParallelism(),
  memoryBytes: os.totalmem(),
  methodology: {
    command: 'node --require landing-network-guard.cjs <installed Astro package bin> build',
    mode: artifactOnly ? 'single artifact sample; wall time descriptive only' : 'warm-cache timing observations',
    warmupsPerVariant: artifactOnly ? 0 : 1,
    measuredRepetitionsPerVariant: artifactOnly ? 1 : repetitions,
    order: artifactOnly ? 'one build for each supplied variant, in supplied order' : 'one warmup for each variant, then alternating variants for each repetition',
    cache: 'existing separate worktree caches retained; dist rebuilt by Astro; no clean-cache or isolated-host timing claim',
    gzip: 'sum of each individual file compressed with zlib gzip level 9, not measured network transfer',
    emittedDefinition: 'files inside dist/_astro; allShipped categories include public JS/CSS',
    exclusions: 'dependency installation, brand-token network synchronization and changelog generation are excluded; checked-in snapshots are retained',
    network: 'fetch/http/https external requests blocked by preload; telemetry disabled',
    timingCaveat: 'shared Windows workstation, no isolated CPU/disk scheduling; descriptive measurements, not a controlled benchmark or runtime latency',
  },
  variants: {},
  sequence: [],
}

const outputName = `landing-${new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-')}.json`
const output = path.join(measurementsDir, outputName)
async function save() {
  await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n')
  await fs.writeFile(path.join(measurementsDir, 'landing-latest.json'), JSON.stringify(report, null, 2) + '\n')
}

for (const variant of variants) {
  report.variants[variant.label] = {
    cwd: variant.cwd,
    sha: sha(variant.cwd),
    lockfileSha256: await digest(path.join(variant.cwd, 'pnpm-lock.yaml')),
    brandSnapshotSha256: await digest(path.join(variant.cwd, 'src/data/brand-tokens.json')),
    changelogSnapshotSha256: await digest(path.join(variant.cwd, 'src/data/changelog.json')),
    packageAstro: JSON.parse(await fs.readFile(path.join(variant.cwd, 'node_modules/astro/package.json'))).version,
    runs: [],
  }
  const astroPackage = JSON.parse(await fs.readFile(path.join(variant.cwd, 'node_modules/astro/package.json')))
  variant.cli = path.resolve(variant.cwd, 'node_modules/astro', typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro)
}
await save()

async function build(variant, warmup, index) {
  const label = `${variant.label}-${warmup ? 'warmup' : index}`
  const log = path.join(measurementsDir, `${outputName.slice(0, -5)}-${label}.log`)
  const handle = await fs.open(log, 'w')
  const start = performance.now()
  const startedAt = new Date().toISOString()
  const freeMemoryBytesBefore = os.freemem()
  const result = await new Promise((resolve, reject) => {
    const child = spawn(node, ['--require', guard, variant.cli, 'build'], {
      cwd: variant.cwd,
      env: { ...process.env, CI: '1', ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' },
      stdio: ['ignore', handle.fd, handle.fd],
      windowsHide: true,
    })
    child.once('error', reject)
    child.once('close', (code, signal) => resolve({ code, signal }))
  })
  await handle.close()
  const item = { label, warmup, index, startedAt, wallSeconds: (performance.now() - start) / 1000, freeMemoryBytesBefore, ...result, log }
  report.sequence.push(item)
  report.variants[variant.label].runs.push(item)
  if (result.code !== 0) {
    report.failed = item
    await save()
    throw new Error(`${label} failed; see ${log}`)
  }
  report.variants[variant.label].footprint = await footprint(variant.cwd)
  const values = report.variants[variant.label].runs.filter((run) => !run.warmup).map((run) => run.wallSeconds)
  if (values.length && !artifactOnly) report.variants[variant.label].medianWarmWallSeconds = median(values)
  if (artifactOnly) report.variants[variant.label].descriptiveWallSeconds = item.wallSeconds
  await save()
  console.log(JSON.stringify({ label, wallSeconds: item.wallSeconds, output }))
}

if (artifactOnly) {
  for (const variant of variants) await build(variant, false, 1)
} else {
  for (const variant of variants) await build(variant, true, 0)
  for (let index = 1; index <= repetitions; index++) {
    for (const variant of variants) await build(variant, false, index)
  }
}
console.log(`Saved ${output}`)
