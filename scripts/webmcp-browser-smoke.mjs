// Run after a static build: CHROMIUM_BIN=/path/to/chromium node scripts/webmcp-browser-smoke.mjs
// Test-only browser flags; no external requests, no real leads or bookings.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const chrome = process.env.CHROMIUM_BIN
assert.ok(chrome, 'Set CHROMIUM_BIN')
const root = resolve('dist')
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}
async function serve(req, res) {
  try {
    let path = resolve(
      root,
      '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname),
    )
    assert.ok(path === root || path.startsWith(root + '/'))
    if ((await stat(path)).isDirectory()) path = join(path, 'index.html')
    res.writeHead(200, { 'Content-Type': mime[extname(path)] ?? 'application/octet-stream' })
    res.end(await readFile(path))
  } catch {
    res.writeHead(404).end()
  }
}
const server = createServer((req, res) => {
  void serve(req, res)
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const origin = 'http://127.0.0.1:' + server.address().port

async function browser(native) {
  const profile = await mkdtemp(join(tmpdir(), 'landing-webmcp-'))
  const child = spawn(
    resolve(chrome),
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      '--remote-debugging-port=0',
      '--no-zygote',
      `--user-data-dir=${profile}`,
      '--lang=es-ES',
      ...(native
        ? [
            '--enable-features=WebMCPTesting,DevToolsWebMCPSupport',
            '--enable-blink-features=WebMCP',
          ]
        : ['--disable-blink-features=WebMCP']),
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  let socket
  try {
    const endpoint = await Promise.race([
      new Promise((resolve, reject) => {
        let log = ''
        child.stderr.on('data', (data) => {
          log += data
          const match = log.match(/DevTools listening on (ws:\/\/[^\s]+)/)
          if (match) resolve(match[1])
        })
        child.once('error', reject)
        child.once('exit', (code) => reject(new Error('Chromium exit ' + code + ': ' + log)))
      }),
      delay(15000, undefined, { ref: false }).then(() => {
        throw new Error('Chromium startup timed out')
      }),
    ])
    const pages = await (await fetch('http://' + new URL(endpoint).host + '/json/list')).json()
    socket = new WebSocket(pages.find((page) => page.type === 'page').webSocketDebuggerUrl)
    await once(socket, 'open')
    let id = 0
    const pending = new Map()
    socket.addEventListener('message', ({ data }) => {
      const message = JSON.parse(data)
      const callback = pending.get(message.id)
      if (!callback) return
      pending.delete(message.id)
      if (message.error) callback.reject(new Error(JSON.stringify(message.error)))
      else callback.resolve(message.result)
    })
    const call = (method, params = {}) =>
      new Promise((resolve, reject) => {
        pending.set(++id, { resolve, reject })
        socket.send(JSON.stringify({ id, method, params }))
      })
    const evaluate = async (expression) => {
      const response = await call('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
      if (response.exceptionDetails)
        throw new Error(
          response.exceptionDetails.exception?.description ?? response.exceptionDetails.text,
        )
      return response.result.value
    }
    await call('Network.enable')
    await call('Network.setBlockedURLs', { urls: ['https://*', 'http://*cal.com*'] })
    const visit = async (path) => {
      await call('Page.navigate', { url: origin + path })
      await evaluate(
        `(async()=>{for(let i=0;i<100;i++){if(location.pathname===${JSON.stringify(path)}&&document.readyState==='complete')return true;await new Promise(r=>setTimeout(r,50))}throw Error('Page did not load')})()`,
      )
    }
    const names = async (expected) =>
      evaluate(
        `(async()=>{for(let i=0;i<100;i++){const tools=await document.modelContext?.getTools?.()??[];if(tools.length===${expected})return tools.map(t=>t.name).sort();await new Promise(r=>setTimeout(r,50))}throw Error('Unexpected tool count')})()`,
      )
    const invoke = async (name, args = {}) =>
      evaluate(
        `(async()=>{const t=(await document.modelContext.getTools()).find(t=>t.name===${JSON.stringify(name)});return document.modelContext.executeTool(t,${JSON.stringify(args)})})()`,
      )
    await visit('/ca/')
    if (!native) {
      await delay(500)
      assert.equal(await evaluate('Boolean(document.modelContext?.registerTool)'), false)
      assert.equal(
        await evaluate(
          "performance.getEntriesByType('resource').filter(r=>r.name.includes('/register.')).length",
        ),
        0,
      )
      return { supported: false, lazyRuntimeRequests: 0 }
    }
    const tools = await names(7)
    assert.deepEqual(tools, [
      'get_booking_link',
      'get_contact_options',
      'get_faq',
      'get_services',
      'open_projects',
      'open_service',
      'request_quote',
    ])
    assert.match(JSON.stringify(await invoke('get_services')), /Programari intern/)
    assert.match(JSON.stringify(await invoke('get_booking_link')), /booking_not_created/)
    assert.match(JSON.stringify(await invoke('get_faq')), /Quant costa/)
    const result = await invoke('open_service', { service: 'automation' })
    assert.match(JSON.stringify(result), /navigation_requested/)
    await evaluate(
      "(async()=>{for(let i=0;i<100;i++){if(location.pathname==='/ca/automatitzacio-processos')return true;await new Promise(r=>setTimeout(r,50))}throw Error('Navigation failed')})()",
    )
    await names(7)
    assert.match(JSON.stringify(await invoke('request_quote')), /navigation_requested/)
    await evaluate(
      "(async()=>{for(let i=0;i<100;i++){if(location.pathname==='/ca/contacte'&&location.hash==='#formulario')return true;await new Promise(r=>setTimeout(r,50))}throw Error('Contact navigation failed')})()",
    )
    await names(7)
    assert.equal(await evaluate('location.search'), '?ref=webmcp')
    await visit('/contact/')
    await names(7)
    assert.match(JSON.stringify(await invoke('get_services')), /Software interno/)
    await visit('/agencia-digital-maresme/')
    await names(7)
    await visit('/contact/gracias/')
    assert.deepEqual(await names(0), [])
    return {
      supported: true,
      registeredTools: tools.length,
      languages: 2,
      nativeInvocations: 6,
      navigationChecks: 2,
      toolsOnThanks: 0,
    }
  } finally {
    socket?.close()
    child.kill()
    await rm(profile, { recursive: true, force: true }).catch(() => {})
  }
}
try {
  process.stdout.write(
    JSON.stringify({ unsupported: await browser(false), native: await browser(true) }, null, 2) +
      '\n',
  )
} finally {
  server.close()
}
