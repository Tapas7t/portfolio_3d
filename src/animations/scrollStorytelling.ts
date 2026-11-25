import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Centralized GSAP ScrollTrigger Storytelling System (Stage 4 Refined)
 * Coordinates connected section-to-section handoffs, surface depth transitions,
 * and environmental shifts without conflicting with the persistent 3D arrow flight controller.
 */
export function initScrollStorytelling(prefersReducedMotion = false) {
  if (typeof window === 'undefined') return () => {}

  // If user prefers reduced motion, skip scrub-based transforms
  if (prefersReducedMotion) return () => {}

  const ctx = gsap.context(() => {
    // -------------------------------------------------------------
    // 0. INTRO (SCENE 00) TO HERO (SCENE 01) TRANSITION
    // -------------------------------------------------------------
    const introTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#intro',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.0,
      },
    })

    if (document.querySelector('[data-animate="intro-content"]')) {
      introTl.to('[data-animate="intro-content"]', {
        opacity: 0,
        y: -35,
        stagger: 0.08,
        ease: 'power1.out',
      })
    }

    // -------------------------------------------------------------
    // 1. HERO KINETIC TYPOGRAPHY & NARRATIVE HANDOFF
    // -------------------------------------------------------------
    // Handled natively inside HeroSection / HeroKineticTypography to prevent
    // competing ScrollTriggers and guarantee atomic phrase scrub synchronization.

    // -------------------------------------------------------------
    // 2. NARRATIVE TO ABOUT EDITORIAL TRANSITION
    // -------------------------------------------------------------
    const narrativeTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#narrative',
        start: 'bottom 90%',
        end: 'bottom 20%',
        scrub: 1.0,
      },
    })

    if (document.querySelector('[data-animate="narrative-content"]')) {
      narrativeTl.to('[data-animate="narrative-content"]', {
        opacity: 0.25,
        y: -25,
        ease: 'power1.out',
      })
    }

    // -------------------------------------------------------------
    // 3. ABOUT TO CAPABILITIES (WARM CREAM -> DEEP BURGUNDY ENVIRONMENT)
    // -------------------------------------------------------------
    const capTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#capabilities',
        start: 'top 95%',
        end: 'top 40%',
        scrub: 1.2,
      },
    })

    if (document.querySelector('[data-animate="capabilities-surface"]')) {
      capTl.fromTo(
        '[data-animate="capabilities-surface"]',
        { scale: 0.985, opacity: 0.90 },
        { scale: 1.0, opacity: 1.0, ease: 'power2.out' },
        0
      )
    }

    if (document.querySelector('[data-animate="central-core"]')) {
      capTl.fromTo(
        '[data-animate="central-core"]',
        { scale: 0.88, opacity: 0.45, rotation: -18 },
        { scale: 1.04, opacity: 1, rotation: 12, ease: 'power1.out' },
        0
      )
    }

    // -------------------------------------------------------------
    // 4. CAPABILITIES TO PHILOSOPHY (DEEP BURGUNDY -> WARM CREAM)
    // -------------------------------------------------------------
    const philTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#philosophy',
        start: 'top 92%',
        end: 'top 45%',
        scrub: 1.0,
      },
    })

    if (document.querySelector('[data-animate="philosophy-surface"]')) {
      philTl.fromTo(
        '[data-animate="philosophy-surface"]',
        { opacity: 0.75, y: 24 },
        { opacity: 1.0, y: 0, ease: 'power2.out' }
      )
    }

    // -------------------------------------------------------------
    // 5. PHILOSOPHY TO TECHNICAL FACTS (RULED TECHNICAL DIVIDER DRAW)
    // -------------------------------------------------------------
    const factsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#facts',
        start: 'top 85%',
        end: 'top 40%',
        scrub: 1.0,
      },
    })

    if (document.querySelector('[data-animate="facts-rule"]')) {
      factsTl.fromTo(
        '[data-animate="facts-rule"]',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, ease: 'power2.out' }
      )
    }

    // -------------------------------------------------------------
    // 6. TECHNICAL FACTS TO PROJECTS (SHOWCASE ENVIRONMENT INGRESS)
    // -------------------------------------------------------------
    // Projects heading cinematic zoom-to-content transition is orchestrated natively
    // inside ProjectsSection via useCinematicSectionTransition.

    // -------------------------------------------------------------
    // 7. PROJECTS TO FAQ (CALM EDITORIAL SURFACE)
    // -------------------------------------------------------------
    const faqTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#faq',
        start: 'top 88%',
        end: 'top 45%',
        scrub: 1.0,
      },
    })

    if (document.querySelector('[data-animate="faq-surface"]')) {
      faqTl.fromTo(
        '[data-animate="faq-surface"]',
        { opacity: 0.85, y: 18 },
        { opacity: 1.0, y: 0, ease: 'power2.out' }
      )
    }

    // -------------------------------------------------------------
    // 8. FAQ TO CONTACT (WARM CREAM -> DARK CINEMATIC FINALE)
    // -------------------------------------------------------------
    const contactTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 90%',
        end: 'top 35%',
        scrub: 1.2,
      },
    })

    if (document.querySelector('[data-animate="contact-surface"]')) {
      contactTl.fromTo(
        '[data-animate="contact-surface"]',
        { scale: 0.985, opacity: 0.90 },
        { scale: 1.0, opacity: 1.0, ease: 'power2.out' }
      )
    }
  })

  return () => {
    ctx.revert()
  }
}
