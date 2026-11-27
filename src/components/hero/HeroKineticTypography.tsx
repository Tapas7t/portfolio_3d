import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface HeroKineticTypographyProps {
  /** The scrollable parent section (#hero) that drives the kinetic timeline */
  triggerElement: HTMLElement | null
  /** Whether the user has requested prefers-reduced-motion */
  prefersReducedMotion?: boolean
}

interface TypographyState {
  word: string
  subtitle: string
  step: string
}

const KINETIC_STATES: TypographyState[] = [
  {
    word: 'Design',
    subtitle: 'PURPOSEFUL INTERFACES WITH CLARITY AND TACTILE RESTRAINT',
    step: '01',
  },
  {
    word: 'Build',
    subtitle: 'RESILIENT FULL-STACK SYSTEMS FROM SCHEMA TO CLIENT',
    step: '02',
  },
  {
    word: 'Innovate',
    subtitle: 'PRACTICAL AI INTEGRATION DELIVERING MEASURABLE UTILITY',
    step: '03',
  },
]

export const HeroKineticTypography: React.FC<HeroKineticTypographyProps> = ({
  triggerElement,
  prefersReducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const phrase1Ref = useRef<HTMLDivElement>(null)
  const phrase2Ref = useRef<HTMLDivElement>(null)
  const phrase3Ref = useRef<HTMLDivElement>(null)

  const step1Ref = useRef<HTMLSpanElement>(null)
  const step2Ref = useRef<HTMLSpanElement>(null)
  const step3Ref = useRef<HTMLSpanElement>(null)

  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!triggerElement || !containerRef.current) return

    const p1 = phrase1Ref.current
    const p2 = phrase2Ref.current
    const p3 = phrase3Ref.current

    const st1 = step1Ref.current
    const st2 = step2Ref.current
    const st3 = step3Ref.current

    const bar = progressBarRef.current

    if (!p1 || !p2 || !p3) return

    const ctx = gsap.context(() => {
      // Base initial state for the 3 kinetic phrase blocks
      gsap.set(p1, { opacity: 1, y: 0, filter: 'blur(0px)' })
      gsap.set([p2, p3], {
        opacity: 0,
        y: prefersReducedMotion ? 0 : 32,
        filter: prefersReducedMotion ? 'none' : 'blur(4px)',
      })

      if (st1 && st2 && st3) {
        gsap.set(st1, { color: '#461B22', fontWeight: 600 })
        gsap.set([st2, st3], { color: 'rgba(115, 80, 59, 0.45)', fontWeight: 400 })
      }
      if (bar) {
        gsap.set(bar, { scaleX: 0.33 })
      }

      // Master scrubbed kinetic timeline driven by the #hero scroll distance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: prefersReducedMotion ? 0.3 : 0.8,
          invalidateOnRefresh: true,
        },
      })

      if (prefersReducedMotion) {
        // Accessible opacity-only transitions with zero blur and zero translation
        tl
          // Phrase 1 hold: 0.00 -> 0.22
          // Transition 1 -> 2: 0.22 -> 0.45
          .to(p1, { opacity: 0, duration: 0.20 }, 0.22)
          .to(p2, { opacity: 1, duration: 0.20 }, 0.25)
          .to(st1, { color: 'rgba(115, 80, 59, 0.45)', fontWeight: 400, duration: 0.15 }, 0.25)
          .to(st2, { color: '#461B22', fontWeight: 600, duration: 0.15 }, 0.25)
          .to(bar, { scaleX: 0.66, duration: 0.22 }, 0.22)

          // Phrase 2 hold: 0.45 -> 0.65
          // Transition 2 -> 3: 0.65 -> 0.88
          .to(p2, { opacity: 0, duration: 0.20 }, 0.65)
          .to(p3, { opacity: 1, duration: 0.20 }, 0.68)
          .to(st2, { color: 'rgba(115, 80, 59, 0.45)', fontWeight: 400, duration: 0.15 }, 0.68)
          .to(st3, { color: '#461B22', fontWeight: 600, duration: 0.15 }, 0.68)
          .to(bar, { scaleX: 1.0, duration: 0.20 }, 0.65)

          // Phrase 3 hold: 0.88 -> 0.94
          // Exit fade as narrative takes over: 0.94 -> 1.00
          .to(p3, { opacity: 0, duration: 0.06 }, 0.94)
      } else {
        // Full Cinematic Kinetic Sequence (Controlled upward motion, subtle blur 3-4px, full synchronization)
        tl
          // -------------------------------------------------------------
          // STEP 1 HOLD (0.00 -> 0.20)
          // Phrase 1 ("Design." + "DESIGNING THOUGHTFUL DIGITAL EXPERIENCES")
          // -------------------------------------------------------------

          // -------------------------------------------------------------
          // TRANSITION 1 -> 2 (0.20 -> 0.45)
          // Phrase 1 moves upward, fades, and softly blurs out
          // -------------------------------------------------------------
          .to(
            p1,
            {
              y: -30,
              opacity: 0,
              filter: 'blur(4px)',
              duration: 0.22,
              ease: 'power2.inOut',
            },
            0.20
          )
          // Phrase 2 rises from below, sharpens cleanly to blur(0px), and fades in
          .to(
            p2,
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.22,
              ease: 'power2.out',
            },
            0.25
          )
          // Step indicator & progress bar sync
          .to(st1, { color: 'rgba(115, 80, 59, 0.45)', fontWeight: 400, duration: 0.15 }, 0.25)
          .to(st2, { color: '#461B22', fontWeight: 600, duration: 0.15 }, 0.25)
          .to(bar, { scaleX: 0.66, duration: 0.25, ease: 'power1.out' }, 0.20)

          // -------------------------------------------------------------
          // STEP 2 HOLD (0.45 -> 0.65)
          // Phrase 2 ("Build." + "ENGINEERING MODERN WEB APPLICATIONS") held steady and sharp
          // -------------------------------------------------------------

          // -------------------------------------------------------------
          // TRANSITION 2 -> 3 (0.65 -> 0.88)
          // Phrase 2 moves upward, fades, and softly blurs out
          // -------------------------------------------------------------
          .to(
            p2,
            {
              y: -30,
              opacity: 0,
              filter: 'blur(4px)',
              duration: 0.22,
              ease: 'power2.inOut',
            },
            0.65
          )
          // Phrase 3 rises from below, sharpens cleanly to blur(0px), and fades in
          .to(
            p3,
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.22,
              ease: 'power2.out',
            },
            0.70
          )
          // Step indicator & progress bar sync
          .to(st2, { color: 'rgba(115, 80, 59, 0.45)', fontWeight: 400, duration: 0.15 }, 0.70)
          .to(st3, { color: '#461B22', fontWeight: 600, duration: 0.15 }, 0.70)
          .to(bar, { scaleX: 1.0, duration: 0.25, ease: 'power1.out' }, 0.65)

          // -------------------------------------------------------------
          // STEP 3 HOLD (0.88 -> 0.94)
          // Phrase 3 ("Innovate." + "EXPLORING INTELLIGENT SOLUTIONS WITH TECHNOLOGY") held steady and sharp
          // -------------------------------------------------------------

          // -------------------------------------------------------------
          // HERO EXIT TO NARRATIVE HANDOFF (0.94 -> 1.00)
          // Hero typography completely concludes before Narrative section enters
          // -------------------------------------------------------------
          .to(
            p3,
            {
              y: -25,
              opacity: 0,
              filter: 'blur(3px)',
              duration: 0.06,
              ease: 'power1.in',
            },
            0.94
          )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [triggerElement, prefersReducedMotion])

  return (
    <div ref={containerRef} className="w-full relative select-none">
      {/* 3 Kinetic Typography States — Stacked on CSS Grid Cell (Zero Layout Jumps) */}
      <div className="grid grid-cols-1 grid-rows-1 items-start min-h-[140px] sm:min-h-[180px] md:min-h-[220px] lg:min-h-[260px] xl:min-h-[290px]">
        {/* State 1: Design. */}
        <div
          ref={phrase1Ref}
          className="col-start-1 row-start-1 w-full will-change-transform will-change-[filter,opacity]"
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9.5rem] 2xl:text-[10.5rem] text-[#461B22] font-normal leading-[0.92] tracking-tight">
            {KINETIC_STATES[0].word}
            <span className="text-[#C88A58]">.</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#523828] font-semibold mt-4 sm:mt-5 max-w-xl leading-relaxed">
            {KINETIC_STATES[0].subtitle}
          </p>
        </div>

        {/* State 2: Build. */}
        <div
          ref={phrase2Ref}
          className="col-start-1 row-start-1 w-full will-change-transform will-change-[filter,opacity]"
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9.5rem] 2xl:text-[10.5rem] text-[#461B22] font-normal leading-[0.92] tracking-tight">
            {KINETIC_STATES[1].word}
            <span className="text-[#C88A58]">.</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#523828] font-semibold mt-4 sm:mt-5 max-w-xl leading-relaxed">
            {KINETIC_STATES[1].subtitle}
          </p>
        </div>

        {/* State 3: Innovate. */}
        <div
          ref={phrase3Ref}
          className="col-start-1 row-start-1 w-full will-change-transform will-change-[filter,opacity]"
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9.5rem] 2xl:text-[10.5rem] text-[#461B22] font-normal leading-[0.92] tracking-tight">
            {KINETIC_STATES[2].word}
            <span className="text-[#C88A58]">.</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#523828] font-semibold mt-4 sm:mt-5 max-w-xl leading-relaxed">
            {KINETIC_STATES[2].subtitle}
          </p>
        </div>
      </div>

      {/* Kinetic Step Indicator & Progress Hairline */}
      <div className="flex items-center gap-4 sm:gap-6 pt-6 sm:pt-8">
        <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-wider">
          <span ref={step1Ref} className="transition-colors duration-200">
            DESIGN
          </span>
          <span className="text-[#73503B]/30" aria-hidden="true">
            /
          </span>
          <span ref={step2Ref} className="transition-colors duration-200">
            BUILD
          </span>
          <span className="text-[#73503B]/30" aria-hidden="true">
            /
          </span>
          <span ref={step3Ref} className="transition-colors duration-200">
            INNOVATE
          </span>
        </div>

        {/* Dynamic 3-stage progress bar */}
        <div className="w-16 sm:w-24 h-0.5 bg-[#E0D5C1] rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#461B22] to-[#C88A58] origin-left will-change-transform"
          />
        </div>
      </div>
    </div>
  )
}
