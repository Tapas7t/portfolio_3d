import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export type CardEntranceStyle =
  | 'stagger-depth'
  | 'alternating'
  | 'showcase'
  | 'ruled'
  | 'accordion'

export interface UseCinematicSectionTransitionOptions {
  /** Start trigger offset (default: 'top 85%') */
  start?: string
  /** End trigger offset (default: 'center 20%') */
  end?: string
  /** Maximum scale of the heading during Phase B exit (default: 1.75) */
  headingScale?: number
  /** Direction for transform-origin on heading (default: 'left center') */
  headingOrigin?: string
  /** Style of card entrance */
  entranceStyle?: CardEntranceStyle
  /** Card selector (default: '[data-cinematic="card"]') */
  cardSelector?: string
  /** Header block selector (default: '[data-cinematic="header"]') */
  headerSelector?: string
  /** Heading title selector (default: '[data-cinematic="title"]') */
  titleSelector?: string
  /** Subtitle / supporting text selector (default: '[data-cinematic="subtitle"]') */
  subtitleSelector?: string
  /** Optional nested children to stagger inside each card */
  layeredChildrenSelector?: string
  /** Scrub smoothing in seconds (default: 0.8) */
  scrub?: number | boolean
}

/**
 * useCinematicSectionTransition
 * 
 * Orchestrates Stage 5.1 coordinated heading-to-content transitions:
 * - Phase A: Heading takes over the visual focus.
 * - Phase B: Heading dramatically scales up, blurs slightly, and exits while supporting copy fades.
 * - Phase C: Cards/content enter with section-specific choreography (stagger, alternating, or showcase).
 * - Phase D: Content settles into its normal readable, fully-interactive layout.
 * 
 * Completely scrubbed by scroll progress and 100% reversible.
 */
export function useCinematicSectionTransition<T extends HTMLElement = HTMLElement>(
  options: UseCinematicSectionTransitionOptions = {}
) {
  const containerRef = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const {
    start = 'top 85%',
    end = 'center 15%',
    headingScale = 1.75,
    headingOrigin = 'left center',
    entranceStyle = 'stagger-depth',
    cardSelector = '[data-cinematic="card"]',
    headerSelector = '[data-cinematic="header"]',
    titleSelector = '[data-cinematic="title"]',
    subtitleSelector = '[data-cinematic="subtitle"]',
    layeredChildrenSelector,
    scrub = 0.8,
  } = options

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const header = el.querySelector<HTMLElement>(headerSelector)
    const title = el.querySelector<HTMLElement>(titleSelector) || header
    const subtitle = el.querySelector<HTMLElement>(subtitleSelector)
    const cards = Array.from(el.querySelectorAll<HTMLElement>(cardSelector))

    if (!header && cards.length === 0) return

    const isMobile = window.innerWidth < 768

    // Accessibility: If user prefers reduced motion, set settled states immediately
    if (prefersReducedMotion) {
      if (header) gsap.set(header, { opacity: 1, scale: 1, y: 0, clearProps: 'transform,opacity' })
      if (title) gsap.set(title, { opacity: 1, scale: 1, y: 0, clearProps: 'transform,opacity' })
      if (subtitle) gsap.set(subtitle, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
      if (cards.length > 0) {
        gsap.set(cards, { opacity: 1, scale: 1, y: 0, x: 0, clearProps: 'transform,opacity' })
      }
      return
    }

    const finalHeadingScale = isMobile ? Math.min(headingScale, 1.35) : headingScale

    const ctx = gsap.context(() => {
      // 1. Initial setup
      if (title) {
        gsap.set(title, {
          transformOrigin: headingOrigin,
          scale: 1,
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
        })
      }
      if (subtitle) {
        gsap.set(subtitle, { opacity: 1, y: 0 })
      }

      // Configure cards initial state
      cards.forEach((card, idx) => {
        let initX = 0
        let initY = isMobile ? 30 : 50
        let initScale = 0.93

        if (entranceStyle === 'alternating') {
          initX = idx % 2 === 0 ? (isMobile ? -8 : -16) : (isMobile ? 8 : 16)
          initY = isMobile ? 25 : 40
          initScale = 0.94
        } else if (entranceStyle === 'showcase' && !isMobile) {
          if (idx === 0) initX = -18
          else if (idx === 2) initX = 18
          initY = idx === 1 ? 55 : 42
          initScale = 0.92
        } else if (entranceStyle === 'ruled') {
          initY = isMobile ? 20 : 35
          initScale = 0.95
        } else if (entranceStyle === 'accordion') {
          initY = isMobile ? 18 : 28
          initScale = 0.96
        }

        gsap.set(card, {
          opacity: 0,
          y: initY,
          x: initX,
          scale: initScale,
        })
      })

      // 2. Master Scrubbed Timeline
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: prefersReducedMotion ? 0.3 : scrub,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      })

      // Timeline progresses from 0 to 1
      // -------------------------------------------------------------
      // PHASE A & B: HEADING ZOOM & EXIT (0.00 -> 0.50)
      // -------------------------------------------------------------
      if (subtitle) {
        masterTl.to(
          subtitle,
          {
            opacity: 0,
            y: -18,
            duration: 0.25,
            ease: 'power1.in',
          },
          0.08
        )
      }

      if (title) {
        // Heading scales up dramatically and gently lifts
        masterTl.to(
          title,
          {
            scale: finalHeadingScale,
            y: -35,
            duration: 0.45,
            ease: 'power1.inOut',
          },
          0.05
        )

        // Heading fades out as it expands past focus
        masterTl.to(
          title,
          {
            opacity: 0,
            filter: 'blur(3px)',
            duration: 0.22,
            ease: 'power2.in',
          },
          0.28
        )
      }

      // -------------------------------------------------------------
      // PHASE C & D: CONTENT ENTRANCE & SETTLE (0.35 -> 0.85)
      // -------------------------------------------------------------
      const cardStagger = isMobile ? 0.05 : 0.08
      cards.forEach((card, idx) => {
        const cardStartTime = 0.35 + idx * cardStagger

        masterTl.to(
          card,
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.38,
            ease: 'power2.out',
          },
          cardStartTime
        )

        // If layered inner children requested, stagger their arrival
        if (layeredChildrenSelector) {
          const innerLayers = card.querySelectorAll<HTMLElement>(layeredChildrenSelector)
          if (innerLayers.length > 0) {
            masterTl.fromTo(
              innerLayers,
              { opacity: 0.3, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.25,
                stagger: 0.04,
                ease: 'power1.out',
              },
              cardStartTime + 0.12
            )
          }
        }
      })

      // -------------------------------------------------------------
      // PHASE D: SETTLED STATE (0.85 -> 1.00)
      // Hold everything at 100% natural resting layout
      // -------------------------------------------------------------
      masterTl.to({}, { duration: 0.15 }, 0.85)
    }, el)

    return () => {
      ctx.revert()
    }
  }, [
    prefersReducedMotion,
    start,
    end,
    headingScale,
    headingOrigin,
    entranceStyle,
    cardSelector,
    headerSelector,
    titleSelector,
    subtitleSelector,
    layeredChildrenSelector,
    scrub,
  ])

  return containerRef
}
