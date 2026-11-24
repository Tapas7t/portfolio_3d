import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Centralized GSAP ScrollTrigger Storytelling System
 * Coordinates multi-section scroll timelines, parallax, reveals, and directional returns.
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

    // Hero text dissolves and slides up gently as user scrolls down
    heroTl.to('[data-animate="hero-content"]', {
      opacity: 0,
      y: -60,
      ease: 'power1.out',
    })

    // Narrative section entrance - continuous handoff from hero
    const narrativeTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#narrative',
        start: 'top 80%',
        end: 'top 25%',
        scrub: 1.2,
      },
    })

    narrativeTl
      .fromTo(
        '[data-animate="narrative-headline"]',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 1 }
      )
      .fromTo(
        '[data-animate="narrative-card"]',
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          ease: 'power2.out',
          duration: 1,
        },
        '-=0.5'
      )

    // -------------------------------------------------------------
    // 2. CAPABILITIES TRANSITION (CENTRAL OBJECT & SURROUNDING LABELS)
    // -------------------------------------------------------------
    const capTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#capabilities',
        start: 'top 75%',
        end: 'top 20%',
        scrub: 1.2,
      },
    })

    capTl
      .fromTo(
        '[data-animate="central-core"]',
        { scale: 0.8, opacity: 0.3, rotation: -25 },
        { scale: 1, opacity: 1, rotation: 0, ease: 'power2.out', duration: 1.2 }
      )
      .fromTo(
        '[data-animate="cap-node"]',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: {
            each: 0.12,
            from: 'center',
          },
          ease: 'power2.out',
          duration: 1,
        },
        '-=0.8'
      )

    // -------------------------------------------------------------
    // 3. EDITORIAL PROJECT SHOWCASES (PARALLAX & MASK TRANSITIONS)
    // -------------------------------------------------------------
    const projectCards = document.querySelectorAll('[data-animate="project-card"]')
    projectCards.forEach((card) => {
      const visual = card.querySelector('[data-animate="project-visual"]')
      const content = card.querySelector('[data-animate="project-info"]')

      const projectTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'top 35%',
          scrub: 1.2,
        },
      })

      if (visual) {
        projectTl.fromTo(
          visual,
          { clipPath: 'inset(8% 4% 8% 4%)', scale: 1.05, opacity: 0.7 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, ease: 'power2.out' }
        )
      }

      if (content) {
        projectTl.fromTo(
          content,
          { opacity: 0.3, y: 25 },
          { opacity: 1, y: 0, ease: 'power1.out' },
          '-=0.6'
        )
      }
    })

    // -------------------------------------------------------------
    // 4. PHILOSOPHY & TECHNICAL FACTS (RULED STAGGER)
    // -------------------------------------------------------------
    gsap.fromTo(
      '[data-animate="philosophy-step"]',
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#philosophy',
          start: 'top 75%',
          end: 'top 30%',
          scrub: 1.2,
        },
      }
    )

    gsap.fromTo(
      '[data-animate="fact-column"]',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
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
