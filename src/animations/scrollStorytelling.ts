import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Centralized GSAP ScrollTrigger Storytelling System (Phase 2 Refined)
 * Coordinates multi-section scroll milestones, parallax depth, and environmental transitions
 * without conflicting with Framer Motion component-level interactions or 3D card tilt.
 */
export function initScrollStorytelling(prefersReducedMotion = false) {
  if (typeof window === 'undefined') return () => {}

  // If user prefers reduced motion, skip scrub-based transforms
  if (prefersReducedMotion) return () => {}

  const ctx = gsap.context(() => {
    // -------------------------------------------------------------
    // 1. HERO TO NARRATIVE CONTINUOUS TRANSITION
    // -------------------------------------------------------------
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
      },
    })

    // Hero text dissolves and slides up gently as user scrolls into the narrative
    heroTl.to('[data-animate="hero-content"]', {
      opacity: 0,
      y: -60,
      ease: 'power1.out',
    })

    // -------------------------------------------------------------
    // 2. CAPABILITIES TRANSITION (CENTRAL OBJECT ROTATION & PARALLAX)
    // -------------------------------------------------------------
    const capTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#capabilities',
        start: 'top 85%',
        end: 'bottom 40%',
        scrub: 1.4,
      },
    })

    capTl.fromTo(
      '[data-animate="central-core"]',
      { scale: 0.85, opacity: 0.4, rotation: -20 },
      { scale: 1.05, opacity: 1, rotation: 15, ease: 'power1.out' }
    )

    // -------------------------------------------------------------
    // 3. TECHNICAL FACTS (RULED COLUMN STAGGER)
    // -------------------------------------------------------------
    gsap.fromTo(
      '[data-animate="fact-column"]',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#facts',
          start: 'top 75%',
          end: 'top 30%',
          scrub: 1.2,
        },
      }
    )
  })

  return () => {
    ctx.revert()
  }
}
