import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export interface UseCardGridRevealOptions {
  /** ScrollTrigger start offset (default: "top 85%") */
  start?: string
  /** Stagger interval in seconds (default: desktop 0.08s, mobile 0.04s) */
  stagger?: number
  /** Upward travel distance in pixels (default: desktop 30px, mobile 16px) */
  yDistance?: number
  /** Initial subtle scale before entrance (default: 0.94) */
  scaleFrom?: number
  /** Custom selector for cards inside container (default: '[data-reveal="card"]') */
  cardSelector?: string
  /** Duration in seconds (default: 0.75) */
  duration?: number
  /** Whether to use alternating horizontal offsets (-x, +x) for editorial rhythm */
  alternating?: boolean
  /** Alternating horizontal distance in px (default: 12px) */
  xDistance?: number
  /** Whether to apply showcase directional variation (e.g. card 0 from left, card 1 straight, card 2 from right) */
  showcaseVariation?: boolean
  /** Whether to support reverse scrolling (default: true) */
  reverse?: boolean
  /** Layered child selectors to stagger inside each card */
  layeredChildrenSelector?: string
}

/**
 * useCardGridReveal
 * 
 * Reusable GSAP ScrollTrigger hook for smooth, staggered card entrances.
 * Supports scale-up and settle, subtle directional translation, reverse-scrolling,
 * and optional layered child reveals without interfering with hover or modal physics.
 */
export function useCardGridReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseCardGridRevealOptions = {}
) {
  const containerRef = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const {
    start = 'top 85%',
    stagger,
    yDistance,
    scaleFrom = 0.94,
    cardSelector = '[data-reveal="card"]',
    duration = 0.75,
    alternating = false,
    xDistance = 12,
    showcaseVariation = false,
    reverse = true,
    layeredChildrenSelector,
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
        x: 0,
        scale: 1,
        clearProps: 'transform,opacity',
      })
      if (layeredChildrenSelector) {
        const layers = el.querySelectorAll<HTMLElement>(layeredChildrenSelector)
        gsap.set(layers, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
      }
      return
    }

    // Responsive calibration
    const isMobile = window.innerWidth < 768
    const finalYDistance = yDistance ?? (isMobile ? 16 : 30)
    const finalStagger = stagger ?? (isMobile ? 0.04 : 0.08)
    const toggleActions = reverse ? 'play reverse play reverse' : 'play none none none'

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions,
          fastScrollEnd: true,
        },
      })

      cards.forEach((card, idx) => {
        let initialX = 0
        if (alternating) {
          initialX = idx % 2 === 0 ? -xDistance : xDistance
        } else if (showcaseVariation && !isMobile) {
          if (idx === 0) initialX = -14
          else if (idx === 2) initialX = 14
        }

        const cardTl = gsap.timeline()
        cardTl.fromTo(
          card,
          {
            opacity: 0,
            y: finalYDistance,
            x: initialX,
            scale: scaleFrom,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration,
            ease: 'power2.out',
          }
        )

        // If layered internal elements are requested, stagger them softly
        if (layeredChildrenSelector) {
          const innerLayers = card.querySelectorAll<HTMLElement>(layeredChildrenSelector)
          if (innerLayers.length > 0) {
            cardTl.fromTo(
              innerLayers,
              { opacity: 0.2, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: duration * 0.7,
                stagger: 0.06,
                ease: 'power1.out',
              },
              `-=${duration * 0.45}`
            )
          }
        }

        // Add to master timeline with stagger offset
        masterTl.add(cardTl, idx * finalStagger)
      })
    }, el)

    return () => {
      ctx.revert()
    }
  }, [
    prefersReducedMotion,
    start,
    stagger,
    yDistance,
    scaleFrom,
    cardSelector,
    duration,
    alternating,
    xDistance,
    showcaseVariation,
    reverse,
    layeredChildrenSelector,
  ])

  return containerRef
}
