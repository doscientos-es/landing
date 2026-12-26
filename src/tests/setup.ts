import { beforeEach, vi } from 'vitest'

beforeEach(() => {
  if (typeof window === 'undefined') return
  // Node 26 exposes its own storage globals. Browser tests must use the
  // current JSDOM window's origin-scoped storage, including after unstubbing.
  vi.stubGlobal('localStorage', window.localStorage)
  vi.stubGlobal('sessionStorage', window.sessionStorage)
})
