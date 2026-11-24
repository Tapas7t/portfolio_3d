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
}

/**
 * useTextReveal
 * 
 * Reusable GSAP ScrollTrigger hook for line-by-line heading reveals,
 * subtle section label upward fades, and delayed paragraph entrances.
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
  } = options

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    el.setAttribute('data-text-reveal-container', 'true')

    // Accessibility: Immediately reveal text if user prefers reduced motion
    if (prefersReducedMotion) {
      const labels = el.querySelectorAll('[data-reveal="label"]')
      const lines = el.querySelectorAll('[data-reveal="line"]')
      const paragraphs = el.querySelectorAll('[data-reveal="paragraph"]')

      gsap.set([...labels, ...lines, ...paragraphs], {
        opacity: 1,
        y: 0,
        yPercent: 0,
        clearProps: 'transform,opacity',
      })
      return
    }

    const ctx = gsap.context(() => {
      const labels = el.querySelectorAll<HTMLElement>('[data-reveal="label"]')
      const lines = el.querySelectorAll<HTMLElement>('[data-reveal="line"]')
      const paragraphs = el.querySelectorAll<HTMLElement>('[data-reveal="paragraph"]')

      // Master timeline controlled by ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once ? 'play none none none' : toggleActions,
          fastScrollEnd: true,
        },
      })

      // 1. Section Labels: subtle fade & 14px upward motion
      if (labels.length > 0) {
        tl.fromTo(
          labels,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.08,
          },
          0
        )
      }

      // 2. Heading Lines: masked line-by-line reveal from yPercent: 110%
      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger,
          },
          labels.length > 0 ? 0.08 : 0
        )
      }

      // 3. Supporting Paragraphs: slight delay, gentle 16px upward rise
      if (paragraphs.length > 0) {
        const paragraphStartTime = lines.length > 0
          ? (labels.length > 0 ? 0.08 : 0) + paragraphDelay + (lines.length - 1) * (stagger * 0.5)
          : 0.15

        tl.fromTo(
          paragraphs,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            stagger: 0.10,
          },
          paragraphStartTime
        )
      }
    }, el)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion, start, toggleActions, stagger, paragraphDelay, once])

  return containerRef
}
