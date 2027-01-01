import { describe, expect, it, vi } from 'vitest'

import { createWebMCPLifecycle } from './lifecycle'

describe('WebMCP browser lifecycle', () => {
  it('does not import the runtime in an unsupported browser', () => {
    const load = vi.fn()
    const controller = createWebMCPLifecycle({ supported: () => false, load })
    controller.start()
    expect(load).not.toHaveBeenCalled()
  })

  it('registers once, disposes on navigation and remounts on the next page', async () => {
    const cleanup = vi.fn()
    const load = vi.fn(async () => cleanup)
    const controller = createWebMCPLifecycle({ supported: () => true, load })
    controller.start()
    controller.start()
    await Promise.resolve()
    expect(load).toHaveBeenCalledTimes(1)
    controller.stop()
    expect(cleanup).toHaveBeenCalledTimes(1)
    controller.start()
    await Promise.resolve()
    expect(load).toHaveBeenCalledTimes(2)
    controller.stop()
    expect(cleanup).toHaveBeenCalledTimes(2)
  })

  it('cancels asynchronous module loads across swaps', async () => {
    const cleanup = vi.fn()
    let resolve!: (cleanup: () => void) => void
    const load = vi.fn(
      (_signal: AbortSignal) =>
        new Promise<() => void>((r) => {
          resolve = r
        }),
    )
    const controller = createWebMCPLifecycle({ supported: () => true, load })
    controller.start()
    const signal = load.mock.calls[0]?.[0]
    controller.stop()
    expect(signal?.aborted).toBe(true)
    resolve(cleanup)
    await Promise.resolve()
    expect(cleanup).toHaveBeenCalledOnce()
  })

  it('allows retry after registration failure', async () => {
    const load = vi.fn(async () => {
      throw new Error('registration failed')
    })
    const controller = createWebMCPLifecycle({ supported: () => true, load })
    controller.start()
    await Promise.resolve()
    controller.start()
    expect(load).toHaveBeenCalledTimes(2)
  })
})
