/**
 * Animation router — zero GSAP imports here.
 *
 * Mobile / prefers-reduced-motion: CSS-only reveals, no JS animation cost.
 * Desktop (≥ 768 px): dynamically imports the GSAP bundle so mobile never
 * downloads or parses the ~70 KB GSAP chunk.
 *
 * Section/title scroll reveals outside #hero are handled by
 * @polgubau/astro-reveal (pure CSS + IntersectionObserver).
 */

/** Immediately shows hero elements that GSAP would normally choreograph. */
const revealHeroStatic = () => {
  const scrollReveal = document.getElementById('hero-scroll-reveal')
  if (scrollReveal) {
    scrollReveal.style.opacity = '1'
    scrollReveal.style.visibility = 'visible'
    scrollReveal.style.transform = 'none'
  }
  // Reveal the h1 and any other hero [data-reveal] elements.
  for (const el of document.querySelectorAll<HTMLElement>('#hero [data-reveal]')) {
    el.style.opacity = '1'
    el.style.transform = 'none'
  }
}

const desktop = window.matchMedia(
  '(min-width: 768px) and (min-height: 561px) and (prefers-reduced-motion: no-preference)',
)
let disposeAnimations: (() => void) | undefined
let generation = 0

const initAnimations = async () => {
  const request = ++generation
  disposeAnimations?.()
  if (!desktop.matches) {
    revealHeroStatic()
    return
  }
  const animations = await import('./gsap-animations')
  if (request !== generation) return
  disposeAnimations = animations.stopDesktopAnimations
  animations.initDesktopAnimations()
}

desktop.addEventListener('change', initAnimations)
document.addEventListener('astro:page-load', initAnimations)
