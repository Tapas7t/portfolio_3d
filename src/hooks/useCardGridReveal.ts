import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export interface UseCardGridRevealOptions {
  /** ScrollTrigger start offset (default: "top 86%") */
  start?: string
  /** Stagger interval in seconds (default: desktop 0.09s, mobile 0.05s) */
  stagger?: number
  /** Upward travel distance in pixels (default: desktop 24px, mobile 14px) */
  yDistance?: number
  /** Initial subtle scale before entrance (default: 0.975) */
  scaleFrom?: number
  /** Custom selector for cards inside container (default: '[data-reveal="card"]') */
  cardSelector?: string
  /** Duration in seconds (default: 0.75) */
  duration?: number
}

/**
 * useCardGridReveal
 * 
 * Reusable GSAP ScrollTrigger hook for smooth, staggered card grid entrances.
 * Coordinates upward translation, opacity fade, and subtle scale transitions.
 * Hands off transform control cleanly upon completion to preserve 3D hover/tilt effects.
 */
export function useCardGridReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseCardGridRevealOptions = {}
) {
  const containerRef = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const {
    start = 'top 86%',
    stagger,
    yDistance,
    scaleFrom = 0.975,
    cardSelector = '[data-reveal="card"]',
    duration = 0.75,
  } = options

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const cards = el.querySelectorAll<HTMLElement>(cardSelector)
    if (cards.length === 0) return

    // Accessibility: If user prefers reduced motion, immediately render cards
    if (prefersReducedMotion) {
      gsap.set(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'transform,opacity',
      })
      return
    }

    // Responsive calibration
    const isMobile = window.innerWidth < 768
    const finalYDistance = yDistance ?? (isMobile ? 14 : 24)
    const finalStagger = stagger ?? (isMobile ? 0.05 : 0.09)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: finalYDistance,
          scale: scaleFrom,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          ease: 'power2.out',
          stagger: finalStagger,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
            fastScrollEnd: true,
          },
          // Clear transform and opacity on completion so TiltCard mouse physics have 100% control
          onComplete: () => {
            gsap.set(cards, { clearProps: 'transform,opacity' })
          },
        }
      )
    }, el)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion, start, stagger, yDistance, scaleFrom, cardSelector, duration])

  return containerRef
}
