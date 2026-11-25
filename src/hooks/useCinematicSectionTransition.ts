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
  /** Start trigger offset (default: 'top 75%') */
  start?: string
  /** End trigger offset (default: 'bottom 45%') */
  end?: string
  /** Maximum scale of the heading during Phase 2 (default: 1.45) */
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
  /** Scrub smoothing in seconds (default: 1.0) */
  scrub?: number | boolean
  /** Custom motion multiplier (default: 1.0) */
  motionScale?: number
  /** Phase 1 Focus end progress ratio (default: 0.22) */
  focusEnd?: number
  /** Phase 2 Transition end progress ratio (default: 0.45) */
  transitionEnd?: number
  /** Phase 3 Ingress end progress ratio (default: 0.82) */
  ingressEnd?: number
  /** Phase 4 Settle end progress ratio (default: 1.00) */
  settleEnd?: number
  /**
   * When true (Stage 5.4 Visibility-First mode for Projects & FAQ):
   * Content animates into the viewport and once finished, permanently remains
   * at opacity: 1, scale: 1, following natural document flow without disappearing
   * during continued scrolling, stops, or accordion answer expansion.
   */
  visibilityFirst?: boolean
}

/**
 * useCinematicSectionTransition (Stage 5.2 Refined)
 * 
 * Orchestrates connected, scroll-driven heading-to-content storytelling:
 * - PHASE 1: Heading Focus (~25% of scroll runway)
 *   Heading sits at natural size, fully readable, supporting text visible.
 * - PHASE 2: Heading Transition (~25% of scroll runway)
 *   Supporting text exits, heading scales up gradually (1.35x - 1.55x),
 *   drifts slightly upward, cropping naturally beyond the viewport without sudden fading.
 * - PHASE 3: Cards Enter (~35% of scroll runway)
 *   Cards visibly travel into place from distinct directional vectors (bottom, lateral, scale)
 *   while physically within the user's viewport.
 * - PHASE 4: Cards Settle (~15% of scroll runway)
 *   Cards arrive at scale 1, zero displacement, full opacity, and remain fully interactive.
 */
export function useCinematicSectionTransition<T extends HTMLElement = HTMLElement>(
  options: UseCinematicSectionTransitionOptions = {}
) {
  const containerRef = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const {
    start = 'top 75%',
    end = 'bottom 45%',
    headingScale = 1.45,
    headingOrigin = 'left center',
    entranceStyle = 'stagger-depth',
    cardSelector = '[data-cinematic="card"]',
    headerSelector = '[data-cinematic="header"]',
    titleSelector = '[data-cinematic="title"]',
    subtitleSelector = '[data-cinematic="subtitle"]',
    layeredChildrenSelector,
    scrub = 1.0,
    motionScale = 1.0,
    focusEnd = 0.22,
    transitionEnd = 0.45,
    ingressEnd = 0.82,
    settleEnd = 1.00,
    visibilityFirst = false,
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

    const finalHeadingScale = isMobile ? Math.min(headingScale, 1.28) : headingScale

    const ctx = gsap.context(() => {
      // 1. Initial State Setup
      if (title) {
        gsap.set(title, {
          transformOrigin: headingOrigin,
          scale: 1,
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          willChange: 'transform, opacity',
        })
      }
      if (subtitle) {
        gsap.set(subtitle, {
          opacity: 1,
          y: 0,
          willChange: 'transform, opacity',
        })
      }

      // Configure cards initial spatial displacement (distinct directional vectors)
      cards.forEach((card, idx) => {
        let initX = 0
        let initY = isMobile ? 50 : 90 * motionScale
        let initScale = 0.90

        if (entranceStyle === 'showcase') {
          // Projects: strongest cinematic entrance
          if (!isMobile) {
            if (idx === 0) {
              initX = -65 * motionScale // Sweep from bottom-left
              initY = 130 * motionScale
              initScale = 0.86
            } else if (idx === 1) {
              initX = 0 // Rise straight up from deep below
              initY = 160 * motionScale
              initScale = 0.88
            } else {
              initX = 65 * motionScale // Sweep from bottom-right
              initY = 130 * motionScale
              initScale = 0.86
            }
          } else {
            initX = 0
            initY = 60 * motionScale
            initScale = 0.90
          }
        } else if (entranceStyle === 'stagger-depth') {
          // Capabilities: 6 cards in a 3-column grid
          const col = idx % 3
          if (!isMobile) {
            if (col === 0) initX = -45 * motionScale
            else if (col === 2) initX = 45 * motionScale
            else initX = 0

            initY = (idx < 3 ? 90 : 130) * motionScale
            initScale = 0.88
          } else {
            initX = idx % 2 === 0 ? -15 : 15
            initY = 50 * motionScale
            initScale = 0.92
          }
        } else if (entranceStyle === 'alternating') {
          // Philosophy: alternating lateral sweep
          if (!isMobile) {
            initX = idx % 2 === 0 ? -40 * motionScale : 40 * motionScale
            initY = (70 + (idx % 3) * 15) * motionScale
            initScale = 0.90
          } else {
            initX = idx % 2 === 0 ? -12 : 12
            initY = 40 * motionScale
            initScale = 0.93
          }
        } else if (entranceStyle === 'ruled') {
          // Technical Facts: 3 ruled columns entering in sequence
          if (!isMobile) {
            if (idx === 0) initX = -40 * motionScale
            else if (idx === 2) initX = 40 * motionScale
            else initX = 0
            initY = 90 * motionScale
            initScale = 0.91
          } else {
            initX = 0
            initY = 45 * motionScale
            initScale = 0.94
          }
        } else if (entranceStyle === 'accordion') {
          // FAQ: progressive downward cascade
          initX = 0
          initY = (isMobile ? 30 : 45) * motionScale
          initScale = 0.97
        }

        gsap.set(card, {
          opacity: 0,
          y: initY,
          x: initX,
          scale: initScale,
          willChange: 'transform, opacity',
        })
      })

      // 2. Timeline Orchestration
      if (visibilityFirst) {
        // -------------------------------------------------------------
        // VISIBILITY-FIRST ARCHITECTURE (STAGE 5.4 for Projects & FAQ)
        // 1. Heading transitions smoothly as user enters section
        // 2. Content plays entrance animation and stays permanently visible
        //    in normal document flow without fading during continued scrolling.
        // -------------------------------------------------------------
        const headerEl = header || el
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: headerEl,
            start: 'top 85%',
            end: 'bottom 15%',
            scrub: prefersReducedMotion ? 0.3 : 1.0,
            fastScrollEnd: true,
          },
        })

        if (subtitle) {
          headerTl.to(
            subtitle,
            {
              opacity: 0,
              y: -22,
              duration: 0.20,
              ease: 'power1.in',
            },
            0.15
          )
        }

        if (title) {
          headerTl.to(
            title,
            {
              scale: finalHeadingScale,
              y: -40,
              duration: 0.35,
              ease: 'power1.inOut',
            },
            0.18
          )
          headerTl.to(
            title,
            {
              opacity: 0,
              filter: 'blur(3px)',
              duration: 0.20,
              ease: 'power2.in',
            },
            0.32
          )
        }

        // Entrance timeline for cards that plays on entry and permanently leaves them in standard flow
        const cardsContainer = cards[0]?.parentElement || el
        const cardsTl = gsap.timeline({
          scrollTrigger: {
            trigger: cardsContainer,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })

        const cardDuration = 0.65
        const cardStagger = isMobile ? 0.06 : (entranceStyle === 'showcase' ? 0.12 : 0.08)

        cardsTl.to(cards, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: cardDuration,
          stagger: cardStagger,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(cards, { clearProps: 'transform,opacity,willChange' })
          },
        })

        if (layeredChildrenSelector) {
          const innerLayers = Array.from(el.querySelectorAll<HTMLElement>(layeredChildrenSelector))
          if (innerLayers.length > 0) {
            cardsTl.fromTo(
              innerLayers,
              { opacity: 0.3, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.03,
                ease: 'power1.out',
                clearProps: 'transform,opacity',
              },
              0.15
            )
          }
        }
      } else {
        // Continuous scrubbed master timeline for sections retaining continuous scrub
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

        // Timeline progresses from 0.00 to 1.00
        // -------------------------------------------------------------
        // PHASE 1: HEADING FOCUS (0.00 -> focusEnd)
        // Heading stays stationary at natural size, fully readable.
        // -------------------------------------------------------------
        const focusHoldDuration = Math.max(0.10, focusEnd - 0.02)
        masterTl.to({}, { duration: focusHoldDuration }, 0)

        // -------------------------------------------------------------
        // PHASE 2: HEADING TRANSITION (focusEnd -> transitionEnd)
        // Supporting text exits, heading gradually scales and lifts.
        // -------------------------------------------------------------
        const transitionSpan = transitionEnd - focusEnd
        const transStart = Math.max(0.12, focusEnd - 0.02)

        if (subtitle) {
          masterTl.to(
            subtitle,
            {
              opacity: 0,
              y: -22,
              duration: Math.max(0.12, transitionSpan * 0.7),
              ease: 'power1.in',
            },
            transStart
          )
        }

        if (title) {
          // Slow, controlled zoom with upward drift
          masterTl.to(
            title,
            {
              scale: finalHeadingScale,
              y: -45,
              duration: Math.max(0.18, transitionSpan + 0.04),
              ease: 'power1.inOut',
            },
            transStart
          )

          // Title gradually fades only as it nears maximum scale (no sudden pop)
          masterTl.to(
            title,
            {
              opacity: 0,
              filter: 'blur(3px)',
              duration: Math.max(0.10, transitionSpan * 0.55),
              ease: 'power2.in',
            },
            transStart + transitionSpan * 0.45
          )
        }

        // -------------------------------------------------------------
        // PHASE 3: CARDS ENTER (transitionEnd - 0.07 -> ingressEnd)
        // All cards visibly travel into position while inside the viewport.
        // Stagger is dynamically calculated so all cards finish by ingressEnd.
        // -------------------------------------------------------------
        const entryStart = Math.max(transStart + 0.10, transitionEnd - 0.07)
        const totalEntrySpan = ingressEnd - entryStart
        const cardDuration = Math.min(0.25, Math.max(0.18, totalEntrySpan * 0.65))
        const entryWindow = Math.max(0.04, totalEntrySpan - cardDuration)
        const cardCount = cards.length
        const cardStagger = cardCount > 1 ? entryWindow / (cardCount - 1) : 0

        cards.forEach((card, idx) => {
          const cardStartTime = entryStart + idx * cardStagger

          masterTl.to(
            card,
            {
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              duration: cardDuration,
              ease: 'power2.out',
            },
            cardStartTime
          )

          // Layered sub-elements reveal (e.g. project preview visual and metadata)
          if (layeredChildrenSelector) {
            const innerLayers = card.querySelectorAll<HTMLElement>(layeredChildrenSelector)
            if (innerLayers.length > 0) {
              masterTl.fromTo(
                innerLayers,
                { opacity: 0.25, y: 16 },
                {
                  opacity: 1,
                  y: 0,
                  duration: Math.max(0.12, cardDuration * 0.75),
                  stagger: 0.03,
                  ease: 'power1.out',
                },
                cardStartTime + 0.05
              )
            }
          }
        })

        // -------------------------------------------------------------
        // PHASE 4: CARD SETTLE (ingressEnd -> settleEnd)
        // Settle and hold at identity transforms for natural reading & interaction
        // -------------------------------------------------------------
        const settleHold = Math.max(0.10, settleEnd - ingressEnd)
        masterTl.to({}, { duration: settleHold }, ingressEnd)
      }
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
    motionScale,
    focusEnd,
    transitionEnd,
    ingressEnd,
    settleEnd,
    visibilityFirst,
  ])

  return containerRef
}
