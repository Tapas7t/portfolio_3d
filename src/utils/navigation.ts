/**
 * Centralized Smooth Navigation Helper
 * 
 * Synchronizes anchor navigation with Lenis smooth scrolling and GSAP ScrollTrigger ticker.
 * Works seamlessly across both upward and downward scrolling, respecting sticky headers
 * and section offsets without jarring native browser jumps or layout freezes.
 */
export function scrollToAnchor(
  target: string | HTMLElement,
  options?: { offset?: number; duration?: number }
): void {
  if (typeof window === 'undefined') return

  const lenis = (window as unknown as { lenis?: { scrollTo: (target: any, options?: any) => void } }).lenis
  const el = typeof target === 'string' ? document.querySelector(target) : target

  const offset = options?.offset ?? -40
  const duration = options?.duration ?? 1.2

  // Immediate top scroll for prologue / intro
  if (typeof target === 'string' && (target === '#top' || target === '#intro')) {
    if (lenis) {
      lenis.scrollTo(0, { offset: 0, duration })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    history.pushState(null, '', '#intro')
    return
  }

  if (el) {
    if (lenis) {
      lenis.scrollTo(el, { offset, duration })
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({ top, behavior: 'smooth' })
    }

    if (typeof target === 'string' && target.startsWith('#')) {
      history.pushState(null, '', target)
    }
  }
}
