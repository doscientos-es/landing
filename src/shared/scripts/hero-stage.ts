import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** One reversible sequence, from scattered files to a completed order. */

let tl: gsap.core.Timeline | undefined

export const killHeroStage = () => {
  tl?.scrollTrigger?.kill()
  tl?.kill()
  tl = undefined
}

// Resting scale of a chip's card once it has popped in, and how far it has
// shrunk by the time it's fully absorbed into the window in phase 2.
const REST_SCALE = 0.9
const CONVERGE_SCALE = 0.18

// Phase boundaries, expressed as timeline position (not evenly spaced — each
// phase gets however long its beat needs): scattered work becomes an
// integrated result, then the completed software remains on screen as the
// closing proof point.
const P1_END = 0.2
const P2_END = 0.62
// Window has fully formed and its rows/metric have finished revealing by
// ~0.94 (see the phase 3 reveal loop below). Phase 4 then shows that a single
// user action triggers the remaining automated work.
const P3_END = 1

export const setupHeroStage = () => {
  killHeroStage()

  const hero = document.getElementById('hero')
  const stage = document.getElementById('hero-stage')
  const win = document.getElementById('hero-window')
  const linesLayer = document.getElementById('hero-lines')
  const chaosWraps = Array.from(document.querySelectorAll<HTMLElement>('.hero-chaos-item'))
  const chaosInners = Array.from(document.querySelectorAll<HTMLElement>('.hero-chaos-inner'))
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-row'))
  const metric = document.querySelector<HTMLElement>('.hero-window-metric')
  const rowStatuses = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-row-status'))
  const rowLoaders = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-row-loader'))
  const rowChecks = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-row-check'))
  const cursor = document.getElementById('hero-cursor')
  const flowLines = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-flow-line'))
  const flowPackets = Array.from(document.querySelectorAll<HTMLElement>('.hero-window-flow-packet'))
  // Content pieces inside each chip's preview (mail draft bars, spreadsheet/
  // calendar cells, WhatsApp photo + read receipt) — filled in progressively
  // during phase 1 instead of growing the whole card. See the gsap.set below
  // and the phase 1 tweens further down.
  const chaosBars = Array.from(document.querySelectorAll<HTMLElement>('.hero-chaos-bar'))
  const chaosActiveCells = Array.from(
    document.querySelectorAll<HTMLElement>('.hero-chaos-cell.is-active'),
  )
  const chaosChatPhotos = Array.from(
    document.querySelectorAll<HTMLElement>('.hero-chaos-chat-photo'),
  )
  const chaosChatMeta = Array.from(document.querySelectorAll<HTMLElement>('.hero-chaos-chat-meta'))
  const chaosWatermarks = Array.from(
    document.querySelectorAll<HTMLElement>('.hero-chaos-watermark'),
  )
  if (!hero || !stage || !win || chaosWraps.length === 0) return

  // Pre-compute how far each chip must travel to reach the stage's centre,
  // so the "absorption" tween reads as chips flying into the window rather
  // than a generic fade. Reading the transform GSAP finds on first tween
  // (translate(-50%,-50%) from CSS) as its baseline, so `x`/`y` below add on
  // top of that centring instead of overwriting it.
  const stageRect = stage.getBoundingClientRect()
  const cx = stageRect.left + stageRect.width / 2
  const cy = stageRect.top + stageRect.height / 2
  for (const wrap of chaosWraps) {
    const r = wrap.getBoundingClientRect()
    wrap.dataset.dx = String(cx - (r.left + r.width / 2))
    wrap.dataset.dy = String(cy - (r.top + r.height / 2))
  }

  // One connecting line per chip, drawn from the chip's own resting spot
  // towards the stage centre. Built fresh on every setup (view transitions
  // can call this again) so stale lines from a previous layout never linger.
  const lines: HTMLElement[] = []
  if (linesLayer) {
    linesLayer.innerHTML = ''
    for (const wrap of chaosWraps) {
      const dx = Number(wrap.dataset.dx)
      const dy = Number(wrap.dataset.dy)
      const length = Math.hypot(dx, dy)
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI
      const line = document.createElement('div')
      line.className = 'hero-chaos-line'
      line.style.left = wrap.style.left
      line.style.top = wrap.style.top
      line.style.setProperty('--chip-color', wrap.style.getPropertyValue('--chip-color'))
      linesLayer.appendChild(line)
      gsap.set(line, {
        width: length,
        rotation: angle,
        transformOrigin: '0% 50%',
        autoAlpha: 0,
        scaleX: 0,
      })
      lines.push(line)
    }
  }

  // Each preview starts partially filled — its content (draft text,
  // spreadsheet cells, chat photo) is filled in during phase 1 as the user
  // scrolls, rather than the old approach of growing the whole card to a
  // large peak scale (which looked bad and started overlapping neighbours
  // once the previews got bigger than the old icon pills).
  gsap.set(chaosBars, { scaleX: 0.55, transformOrigin: '0% 50%' })
  gsap.set(chaosActiveCells, { autoAlpha: 0.45, scale: 0.9 })
  gsap.set(chaosChatPhotos, { autoAlpha: 0.5, scale: 0.88 })
  gsap.set(chaosChatMeta, { autoAlpha: 0, y: 4 })
  gsap.set(chaosWatermarks, { autoAlpha: 0 })

  // Document-relative (scroll-invariant) resting offset of #hero from the
  // top of the viewport — i.e. the space the fixed navbar's spacer reserves
  // above it. getBoundingClientRect().top alone is viewport-relative, so if
  // window.scrollY isn't exactly 0 at the instant this runs (scroll-position
  // restoration, HMR, timing quirks) it silently bakes in whatever scroll
  // already happened, pushing the pin's start point further down the page
  // and creating a "dead" scroll range before the storyboard visibly reacts.
  // Adding scrollY back recovers the true resting offset regardless of when
  // this is measured.
  const heroOffset = Math.round(hero.getBoundingClientRect().top + window.scrollY)
  const startOffset = heroOffset > 0 ? `${heroOffset}px` : 'top'

  // Paint complete paper silhouettes immediately, even before the first scroll.
  gsap.set(chaosInners, { autoAlpha: 1, scale: REST_SCALE })
  tl = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: `top ${startOffset}`,
      pin: true,
      // The closing automation sequence earns a little extra scroll space so
      // the user can read the causal chain instead of seeing it flash by.
      end: '+=108%',
      // Lower smoothing than the default scrub:1 so the very first wheel
      // tick visibly moves the timeline right away instead of spending its
      // first fraction of a second catching up (which read as a dead
      // scroll).
      scrub: 0.22,
    },
  })

  // Move the two contour layers in opposite directions as the files merge.
  tl.to(
    stage.querySelectorAll('.tide-layer'),
    {
      xPercent: (i) => (i ? 4 : -4),
      scaleY: 0.72,
      duration: P3_END,
      ease: 'sine.inOut',
    },
    0,
  )
  const fillDuration = P1_END * 0.85
  if (chaosBars.length > 0) {
    tl.fromTo(
      chaosBars,
      { scaleX: 0.55 },
      {
        scaleX: 1,
        stagger: { each: 0.02, from: 'center' },
        ease: 'power2.out',
        duration: fillDuration,
        overwrite: false,
      },
      0,
    )
  }
  if (chaosActiveCells.length > 0) {
    tl.fromTo(
      chaosActiveCells,
      { autoAlpha: 0.45, scale: 0.9 },
      {
        autoAlpha: 1,
        scale: 1,
        stagger: { each: 0.03, from: 'center' },
        ease: 'back.out(2)',
        duration: fillDuration,
        overwrite: false,
      },
      0,
    )
  }
  if (chaosChatPhotos.length > 0) {
    tl.fromTo(
      chaosChatPhotos,
      { autoAlpha: 0.5, scale: 0.88 },
      {
        autoAlpha: 1,
        scale: 1,
        stagger: { each: 0.05, from: 'center' },
        ease: 'back.out(2)',
        duration: fillDuration,
        overwrite: false,
      },
      0,
    ).fromTo(
      chaosChatMeta,
      { autoAlpha: 0, y: 4 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: { each: 0.05, from: 'center' },
        ease: 'power2.out',
        duration: fillDuration * 0.6,
        overwrite: false,
      },
      P1_END * 0.3,
    )
  }
  if (chaosWatermarks.length > 0) {
    tl.fromTo(
      chaosWatermarks,
      { autoAlpha: 0 },
      {
        autoAlpha: 0.22,
        stagger: { each: 0.03, from: 'center' },
        ease: 'power1.out',
        duration: fillDuration,
        overwrite: false,
      },
      0,
    )
  }

  // Phase 2 (P1_END → P2_END): "lo conectamos todo" —
  // connecting lines radiate from every chip towards the centre while the
  // chips themselves get violently sucked inward (with a little chaotic
  // wind-up rotation per chip) and dissolve as the software window
  // materialises in their place. Every tween below is a `fromTo` with an
  // explicit start value (never a plain `.to()`), and none of them overlap
  // on the same property for the same target — this is what keeps the
  // scrubbed timeline symmetric in both scroll directions (see the reverse-
  // scroll fix above for why an implicit "from" breaks that).
  const fusionStart = P1_END
  const fusionSpan = P2_END - P1_END

  // Lines: draw from each chip toward the centre early in the phase, hold
  // at full length while the chips wind up and launch, then fade out as the
  // chips arrive and dissolve into the forming window.
  if (lines.length > 0) {
    tl.fromTo(
      lines,
      { scaleX: 0, autoAlpha: 0 },
      {
        scaleX: 1,
        autoAlpha: 0.9,
        stagger: { each: 0.02, from: 'center' },
        ease: 'power2.out',
        duration: fusionSpan * 0.35,
        overwrite: false,
      },
      fusionStart,
    ).fromTo(
      lines,
      { autoAlpha: 0.9 },
      {
        autoAlpha: 0,
        stagger: { each: 0.02, from: 'center' },
        ease: 'power1.in',
        duration: fusionSpan * 0.2,
        overwrite: false,
      },
      fusionStart + fusionSpan * 0.75,
    )
  }

  // Synchronise position and scale so each sheet folds into the same point.
  tl.fromTo(
    chaosWraps,
    { x: 0, y: 0, rotation: 0 },
    {
      x: (_i, target: HTMLElement) => Number(target.dataset.dx),
      y: (_i, target: HTMLElement) => Number(target.dataset.dy),
      rotation: (i) => (i - 2) * 5,
      stagger: { each: 0.02, from: 'edges' },
      ease: 'power2.inOut',
      duration: fusionSpan * 0.7,
      overwrite: false,
    },
    fusionStart + fusionSpan * 0.15,
  )
  tl.fromTo(
    chaosInners,
    { scale: REST_SCALE },
    {
      scale: CONVERGE_SCALE,
      stagger: { each: 0.02, from: 'edges' },
      ease: 'power2.in',
      duration: fusionSpan * 0.7,
      overwrite: false,
    },
    fusionStart + fusionSpan * 0.15,
  )
  // Separate, later tween for the fade so the chips stay fully visible while
  // they fly inward and only dissolve once they've essentially arrived —
  // reads as "colliding and merging" into the window rather than fading
  // away mid-flight. Only touches autoAlpha, so it never overlaps the scale
  // tween above on the same property.
  tl.fromTo(
    chaosInners,
    { autoAlpha: 1 },
    {
      autoAlpha: 0,
      stagger: { each: 0.02, from: 'center' },
      ease: 'power1.in',
      duration: fusionSpan * 0.15,
      overwrite: false,
    },
    fusionStart + fusionSpan * 0.8,
  )
  tl.fromTo(
    win,
    { autoAlpha: 0, y: 16, scale: 0.85 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      ease: 'back.out(1.5)',
      duration: fusionSpan * 0.35,
    },
    fusionStart + fusionSpan * 0.6,
  )

  // Phase 3 (P2_END → P3_END): "el resultado funciona" — the chips are
  // gone, fully integrated; reveal the window's rows and metric one by one.
  rows.forEach((row, i) => {
    tl?.fromTo(
      row,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.12 },
      P2_END + 0.05 + i * 0.09,
    )
  })
  if (metric) {
    tl.fromTo(
      metric,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.15 },
      P2_END + 0.05 + rows.length * 0.09,
    )
  }

  // Phase 4: the cursor represents the user starting the workflow once. An
  // invoice then visibly travels through the following steps, making the
  // remaining completions read as automation rather than more manual clicks.
  // All values are in the scrubbed timeline, which also makes this sequence
  // reverse cleanly when the visitor scrolls back.
  let proofStart = P3_END
  if (
    cursor &&
    rowStatuses.length === rows.length &&
    rowLoaders.length === rows.length &&
    rowChecks.length === rows.length &&
    rows.length > 0
  ) {
    const windowRect = win.getBoundingClientRect()
    const windowScale = windowRect.width / win.offsetWidth || 1
    const statusTargets = rowStatuses.map((status) => {
      const statusRect = status.getBoundingClientRect()
      return {
        x: (statusRect.left - windowRect.left) / windowScale + statusRect.width / windowScale / 2,
        y: (statusRect.top - windowRect.top) / windowScale + statusRect.height / windowScale / 2,
      }
    })
    const cursorTargets = statusTargets.map((target) => ({
      x: win.offsetLeft + target.x - 4,
      y: win.offsetTop + target.y - 4,
    }))
    const hasFlow = flowLines.length >= rows.length - 1 && flowPackets.length >= rows.length - 1
    const flowSegments = statusTargets.slice(0, -1).map((start, index) => {
      const end = statusTargets[index + 1]
      const dx = end.x - start.x
      const dy = end.y - start.y
      const line = flowLines[index]
      if (line) {
        gsap.set(line, {
          x: start.x,
          y: start.y,
          width: Math.hypot(dx, dy),
          rotation: (Math.atan2(dy, dx) * 180) / Math.PI,
          transformOrigin: '0% 50%',
          autoAlpha: 0,
          scaleX: 0,
        })
      }
      return { start, end, line, packet: flowPackets[index] }
    })
    const automationStart = P3_END
    const firstTarget = cursorTargets[0]
    const doneRow = (rowIndex: number, at: number) => {
      tl!.fromTo(
        rows[rowIndex],
        { backgroundColor: '#e3e5e7', borderColor: 'transparent' },
        {
          backgroundColor: '#e4f5cf',
          borderColor: 'transparent',
          duration: 0.1,
          ease: 'power1.out',
        },
        at,
      )
      tl!
        .to(rows[rowIndex], { scale: 1.012, duration: 0.08, ease: 'power1.out' }, at)
        .to(rows[rowIndex], { scale: 1, duration: 0.16, ease: 'power2.out' }, at + 0.08)
    }

    if (firstTarget) {
      tl!
        .fromTo(
          cursor,
          {
            autoAlpha: 0,
            x: firstTarget.x + 84,
            y: firstTarget.y + 28,
            scale: 0.85,
          },
          {
            autoAlpha: 1,
            x: firstTarget.x,
            y: firstTarget.y,
            scale: 1,
            duration: 0.1,
            ease: 'power2.out',
          },
          automationStart,
        )
        .fromTo(
          rowChecks[0],
          { autoAlpha: 0, scale: 0.45 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.08,
            ease: 'back.out(2)',
          },
          automationStart + 0.11,
        )
      doneRow(0, automationStart + 0.11)
      tl.to(
        cursor,
        {
          autoAlpha: 0,
          x: firstTarget.x + 26,
          y: firstTarget.y - 18,
          scale: 0.92,
          duration: 0.08,
          ease: 'power1.in',
        },
        automationStart + 0.21,
      )
    }

    rows.slice(1).forEach((_, index) => {
      const rowIndex = index + 1
      const flowStart = automationStart + 0.27 + index * 0.25
      const segment = flowSegments[index]
      if (hasFlow && segment?.line && segment.packet) {
        tl!
          .fromTo(
            segment.line,
            {
              autoAlpha: 0,
              scaleX: 0,
            },
            {
              autoAlpha: 0.72,
              scaleX: 1,
              duration: 0.1,
              ease: 'power2.out',
            },
            flowStart,
          )
          .fromTo(
            segment.packet,
            {
              autoAlpha: 0,
              x: segment.start.x,
              y: segment.start.y,
              scale: 0.7,
            },
            {
              autoAlpha: 1,
              x: segment.end.x,
              y: segment.end.y,
              scale: 1,
              duration: 0.13,
              ease: 'power1.inOut',
            },
            flowStart,
          )
          .to(
            segment.packet,
            { autoAlpha: 0, scale: 0.7, duration: 0.04, ease: 'power1.in' },
            flowStart + 0.13,
          )
      }
      tl!
        .fromTo(
          rowLoaders[rowIndex],
          { autoAlpha: 0, scale: 0.45, rotation: 0 },
          {
            autoAlpha: 1,
            scale: 1,
            rotation: 180,
            duration: 0.08,
            ease: 'power1.out',
          },
          flowStart + 0.08,
        )
        .to(
          rowLoaders[rowIndex],
          {
            autoAlpha: 0,
            scale: 0.45,
            rotation: 270,
            duration: 0.06,
            ease: 'power1.in',
          },
          flowStart + 0.16,
        )
        .fromTo(
          rowChecks[rowIndex],
          { autoAlpha: 0, scale: 0.45 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.08,
            ease: 'back.out(2)',
          },
          flowStart + 0.16,
        )
      doneRow(rowIndex, flowStart + 0.16)
    })

    proofStart = automationStart + 0.77
  }

  // Final proof beat: the completed workflow and its metric get a short,
  // high-contrast pulse without removing the system or the CTA.
  const metricValue = document.querySelector<HTMLElement>('.hero-window-metric-value')
  tl.to(win, { scale: 1.035, y: -6, duration: 0.16, ease: 'power2.out' }, proofStart)
    .to(win, { scale: 1, y: 0, duration: 0.16, ease: 'power2.inOut' }, '>')
    .to(
      metricValue,
      { scale: 1.12, color: '#1f5b35', duration: 0.16, ease: 'back.out(1.7)' },
      proofStart,
    )
    .to(metricValue, { scale: 1, duration: 0.2, ease: 'power2.out' }, '>')
    // Hold the finished product long enough to read the completed workflow
    // before the pin releases. The window then leaves naturally with the hero
    // as the next section enters the normal document flow.
    .to({}, { duration: 0.24 }, '>')
}
