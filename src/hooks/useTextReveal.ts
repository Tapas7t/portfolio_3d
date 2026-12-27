import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export interface UseTextRevealOptions {
  /** ScrollTrigger start position (default: "top 88%") */
  start?: string
  /** ScrollTrigger toggleActions (default: "play reverse play reverse") */
  toggleActions?: string
  /** Stagger between heading lines in seconds (default: 0.12) */
  stagger?: number
  /** Delay before paragraph starts animating in seconds (default: 0.20) */
  paragraphDelay?: number
  /** Whether the trigger runs once or bidirectional (default: false) */
  once?: boolean
  /** Visual reveal choreography style (default: 'mask') */
  style?: 'mask' | 'fade-up' | 'scale-settle'
}

/**
 * useTextReveal
 * 
 * Reusable GSAP ScrollTrigger hook for line-by-line heading reveals,
 * subtle section label upward fades, horizontal rule draws, and delayed paragraph entrances.
 * Fully integrated with Lenis smooth scroll and respects prefers-reduced-motion.
 */
export function useTextReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseTextRevealOptions = {}
) {
  const containerRef = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const {
    start = 'top 88%',
    toggleActions = 'play reverse play reverse',
    stagger = 0.12,
    paragraphDelay = 0.18,
    once = false,
    style = 'mask',
  } = options

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    el.setAttribute('data-text-reveal-container', 'true')

    // Accessibility: Immediately reveal text if user prefers reduced motion
    if (prefersReducedMotion) {
      const labels = el.querySelectorAll('[data-reveal="label"]')
      const rules = el.querySelectorAll('[data-reveal="rule"]')
      const lines = el.querySelectorAll('[data-reveal="line"]')
      const paragraphs = el.querySelectorAll('[data-reveal="paragraph"]')
      const targets = [...labels, ...rules, ...lines, ...paragraphs]

      if (targets.length > 0) {
        gsap.set(targets, {
          opacity: 1,
          y: 0,
          scale: 1,
          scaleX: 1,
          yPercent: 0,
          clearProps: 'transform,opacity',
        })
      }
      return
    }

    const labels = el.querySelectorAll<HTMLElement>('[data-reveal="label"]')
    const rules = el.querySelectorAll<HTMLElement>('[data-reveal="rule"]')
    const lines = el.querySelectorAll<HTMLElement>('[data-reveal="line"]')
    const paragraphs = el.querySelectorAll<HTMLElement>('[data-reveal="paragraph"]')

    // Avoid initializing empty ScrollTrigger timeline if container has no marked text targets
    if (labels.length === 0 && rules.length === 0 && lines.length === 0 && paragraphs.length === 0) {
      return
    }

    const isMobile = window.innerWidth < 768
    const effectiveStart = isMobile ? 'top 92%' : start
    const effectiveToggleActions = isMobile || once ? 'play none none none' : toggleActions
    const effectiveStagger = isMobile ? Math.max(stagger, 0.16) : stagger
    const effectiveDelay = isMobile ? Math.max(paragraphDelay, 0.24) : paragraphDelay

    const ctx = gsap.context(() => {
      // Master timeline controlled by ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: effectiveStart,
          toggleActions: effectiveToggleActions,
          fastScrollEnd: true,
        },
      })

      // 1. Section Labels: subtle fade & upward motion
      if (labels.length > 0) {
        tl.fromTo(
          labels,
          { opacity: 0, y: isMobile ? 10 : 14 },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.9 : 0.6,
            ease: 'power2.out',
            stagger: isMobile ? 0.1 : 0.08,
          },
          0
        )
      }

      // 2. Horizontal Rules: progressive scaleX draw from left
      if (rules.length > 0) {
        tl.fromTo(
          rules,
          { scaleX: 0, opacity: 0.3, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: isMobile ? 0.95 : 0.75,
            ease: 'power2.out',
            stagger: 0.1,
          },
          0.04
        )
      }

      // 3. Heading Lines: choreographed by style ('mask', 'fade-up', 'scale-settle')
      if (lines.length > 0) {
        const lineStartTime = (labels.length > 0 || rules.length > 0) ? 0.08 : 0

        if (style === 'fade-up') {
          tl.fromTo(
            lines,
            { opacity: 0, y: isMobile ? 18 : 32 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 1.05 : 0.8,
              ease: 'power2.out',
              stagger: effectiveStagger,
            },
            lineStartTime
          )
        } else if (style === 'scale-settle') {
          tl.fromTo(
            lines,
            { opacity: 0, scale: isMobile ? 0.98 : 0.96, y: isMobile ? 14 : 22 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: isMobile ? 1.05 : 0.85,
              ease: 'power2.out',
              stagger: effectiveStagger,
            },
            lineStartTime
          )
        } else {
          // Default: masked line-by-line reveal
          tl.fromTo(
            lines,
            { yPercent: isMobile ? 45 : 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: isMobile ? 1.05 : 0.85,
              ease: isMobile ? 'power2.out' : 'power3.out',
              stagger: effectiveStagger,
            },
            lineStartTime
          )
        }
      }

      // 4. Supporting Paragraphs: slight delay, gentle upward rise
      if (paragraphs.length > 0) {
        const paragraphStartTime = lines.length > 0
          ? ((labels.length > 0 || rules.length > 0) ? 0.08 : 0) + effectiveDelay + (lines.length - 1) * (effectiveStagger * 0.5)
          : 0.15

        tl.fromTo(
          paragraphs,
          { opacity: 0, y: isMobile ? 12 : 16 },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.95 : 0.75,
            ease: 'power2.out',
            stagger: isMobile ? 0.14 : 0.10,
          },
          paragraphStartTime
        )
      }
    }, el)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion, start, toggleActions, stagger, paragraphDelay, once, style])

  return containerRef
}
