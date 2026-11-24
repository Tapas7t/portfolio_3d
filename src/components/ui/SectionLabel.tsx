import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

gsap.registerPlugin(ScrollTrigger)

interface SectionLabelProps {
  number: string
  label: string
  className?: string
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  label,
  className,
}) => {
  const labelRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return

    const el = labelRef.current
    if (!el) return

    // If already inside an active useTextReveal parent, avoid duplicate triggers
    if (el.closest('[data-text-reveal-container]')) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play reverse play reverse',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div
      ref={labelRef}
      data-reveal="label"
      className={cn(
        "inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#9E98A3] will-change-transform",
        className
      )}
    >
      <span className="text-[#E24A6F] font-mono font-semibold tracking-wider">[{number}]</span>
      <span className="w-6 h-px bg-[#581526]/70" aria-hidden="true" />
      <span className="tracking-[0.22em] text-[#E8E6E4]">{label}</span>
    </div>
  )
}
