import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'

export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    // Initialize Lenis with cinematic deceleration
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    })

    // Connect Lenis to GSAP ticker for synchronized scroll-driven animations
    lenis.on('scroll', () => {
      // triggers GSAP updates if ScrollTrigger is attached
    })

    function update(time: number) {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [enabled])
}
