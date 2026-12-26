const http = require('node:http')
const https = require('node:https')

function allow(url) {
  const parsed = new URL(url)
  if (!['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname)) {
    throw new Error(`Measurement blocks external network access: ${parsed.origin}`)
  }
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
      if (typeof input === 'string' || input instanceof URL) allow(input)
      else {
        const host = input.hostname || input.host || 'localhost'
        allow(`${transport === https ? 'https' : 'http'}://${host}`)
      }
      return original.call(this, input, ...rest)
    }
  }
}
