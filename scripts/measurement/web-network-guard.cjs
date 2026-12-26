const http = require('node:http')
const https = require('node:https')
const { syncBuiltinESMExports } = require('node:module')
const allowed = new Set(['localhost', '127.0.0.1', '[::1]', 'fonts.googleapis.com', 'fonts.gstatic.com'])
function allow(url) {
  const parsed = new URL(url)
  if (!allowed.has(parsed.hostname)) throw new Error(`Measurement blocks external network: ${parsed.origin}`)
}
const originalFetch = globalThis.fetch
globalThis.fetch = async (input, ...rest) => {
  allow(typeof input === 'string' || input instanceof URL ? input : input.url)
  return originalFetch(input, ...rest)
}
for (const transport of [http, https]) {
  for (const method of ['request', 'get']) {
    const original = transport[method]
    transport[method] = function (input, ...rest) {
      allow(typeof input === 'string' || input instanceof URL ? input : `${transport === https ? 'https' : 'http'}://${input.hostname || input.host || 'localhost'}`)
      return original.call(this, input, ...rest)
    }
  }
}
syncBuiltinESMExports()
