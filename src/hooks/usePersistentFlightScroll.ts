import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export interface PersistentFlightScrollState {
  progress: number
  velocity: number
}

// Global shared scroll state reference to share between GSAP and R3F without React re-renders
export const globalFlightScroll = {
  progress: 0,
  velocity: 0,
}

/**
 * usePersistentFlightScroll
 * 
 * Centralized GSAP ScrollTrigger linking page scroll from top of #hero
 * to the bottom of #contact into normalized progress u ∈ [0, 1].
 */
export function usePersistentFlightScroll(prefersReducedMotion = false) {
  const scrollRef = useRef<PersistentFlightScrollState>({ progress: 0, velocity: 0 })

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return

    // Ensure DOM is ready before attaching trigger
    const timer = setTimeout(() => {
      const heroEl = document.getElementById('hero')
      const contactEl = document.getElementById('contact')

      if (!heroEl || !contactEl) return

      const trigger = ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        endTrigger: '#contact',
        end: 'bottom bottom',
        scrub: 1.0,
        onUpdate: (self) => {
          scrollRef.current.progress = self.progress
          scrollRef.current.velocity = self.getVelocity()
          globalFlightScroll.progress = self.progress
          globalFlightScroll.velocity = self.getVelocity()
        },
      })

      return () => {
        trigger.kill()
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [prefersReducedMotion])

  return scrollRef
}
