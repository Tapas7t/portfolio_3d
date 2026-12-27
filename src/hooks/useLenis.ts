import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    // Prevent mobile browser address-bar resize from triggering jarring ScrollTrigger refreshes
    ScrollTrigger.config({ ignoreMobileResize: true })

    // Initialize Lenis with cinematic Dardo-style deceleration
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    })

    // Synchronize Lenis scroll events with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Synchronize RAF via GSAP ticker
    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    // Initial ScrollTrigger refresh after DOM layout stabilizes
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    // Expose lenis and ScrollTrigger globally for programmatic navigation, links, and testing
    ;(window as unknown as { lenis?: Lenis }).lenis = lenis
    ;(window as unknown as { ScrollTrigger?: typeof ScrollTrigger }).ScrollTrigger = ScrollTrigger

    return () => {
      clearTimeout(timer)
      gsap.ticker.remove(update)
      lenis.destroy()
      delete (window as unknown as { lenis?: Lenis }).lenis
      delete (window as unknown as { ScrollTrigger?: typeof ScrollTrigger }).ScrollTrigger
    }
  }, [enabled])
}
