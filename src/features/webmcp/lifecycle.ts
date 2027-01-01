// Keeps the lazy module out of browsers without WebMCP, and revokes old tools
// before Astro swaps the document or a pending import finishes.
export function createWebMCPLifecycle({
  supported,
  load,
}: {
  supported: () => boolean
  load: (signal: AbortSignal) => Promise<(() => void) | undefined>
}) {
  let active: AbortController | undefined
  let dispose: (() => void) | undefined
  return {
    start() {
      if (active || !supported()) return
      const controller = new AbortController()
      active = controller
      void load(controller.signal).then(
        (cleanup) => {
          if (controller.signal.aborted) cleanup?.()
          else if (cleanup) dispose = cleanup
          else active = undefined
        },
        () => {
          if (active === controller) active = undefined
        },
      )
    },
    stop() {
      active?.abort()
      active = undefined
      dispose?.()
      dispose = undefined
    },
  }
}
