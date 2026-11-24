import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../../config/site'
import { ArrowInspectorModal } from '../../scenes/arrow/ArrowInspectorModal'
import { TargetPreviewModal } from '../../scenes/target/TargetPreviewModal'
import { FlightJourneyPreviewModal } from '../../scenes/arrow/FlightJourneyPreviewModal'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ArrowDown } from 'lucide-react'

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()
  const [isInspectorOpen, setIsInspectorOpen] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.location.hash === '#inspector' || window.location.search.includes('inspector')
  })
  const [isTargetModalOpen, setIsTargetModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.location.hash === '#target' || window.location.search.includes('target')
  })
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.location.hash === '#flight' || window.location.search.includes('flight')
  })

  // Listen for hash changes while page is open
  useEffect(() => {
    const handleHash = () => {
      setIsInspectorOpen(window.location.hash === '#inspector')
      setIsTargetModalOpen(window.location.hash === '#target')
      setIsFlightModalOpen(window.location.hash === '#flight')
    }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-5 sm:px-12 max-w-[1440px] mx-auto overflow-hidden bg-gradient-to-b from-transparent via-[#1A0910]/30 to-transparent"
      aria-label="Cinematic 3D Hero"
    >
      {/* Top Metadata Line & Interactive 3D Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 sm:pt-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#350D19] bg-[#100E10]/90 backdrop-blur-sm text-[11px] sm:text-xs font-sans text-[#E8E6E4]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{siteConfig.developer.availabilityStatus}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setIsFlightModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#721D32] bg-[#581526] hover:bg-[#721D32] text-white text-xs font-mono transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526] cursor-pointer"
          >
            <span>🚀 3D Flight Journey</span>
          </button>

          <button
            onClick={() => setIsInspectorOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#721D32] bg-[#581526]/30 hover:bg-[#581526]/60 text-[#F7F5F2] text-xs font-mono transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526] cursor-pointer"
          >
            <span>🏹 Arrow</span>
          </button>

          <button
            onClick={() => setIsTargetModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#721D32] bg-[#581526]/30 hover:bg-[#581526]/60 text-[#F7F5F2] text-xs font-mono transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526] cursor-pointer"
          >
            <span>🎯 Target</span>
          </button>

          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#858187] hidden xl:block">
            [ 01 / PERSISTENT 3D JOURNEY ]
          </span>
        </div>
      </div>

      {/* Lower-Left Headline & Supporting Text */}
      <div
        data-animate="hero-content"
        className="relative z-10 mt-auto pt-16 sm:pt-20 pb-6 sm:pb-8 max-w-2xl pointer-events-none will-change-transform"
      >
        <p className="font-sans text-[11px] sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#9E98A3] mb-3 sm:mb-4">
          Architectural Systems & Tactile Interfaces
        </p>

        {/* Responsive Headline with Line-by-Line Masked Reveals */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-[#F7F5F2] font-normal leading-[0.95] sm:leading-[0.93] tracking-tight drop-shadow-sm break-words">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="inline-block will-change-transform"
            >
              Building
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              className="italic text-[#FFFFFF] inline-block will-change-transform"
            >
              beyond the
            </motion.span>{' '}
            <motion.span
              initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
              className="inline-block will-change-transform"
            >
              ordinary.
            </motion.span>
          </span>
        </h1>

        {/* Supporting Copy */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="font-sans text-sm sm:text-base lg:text-lg text-[#E8E6E4] font-light mt-5 sm:mt-6 max-w-lg leading-relaxed"
        >
          {siteConfig.developer.heroSupporting}
        </motion.p>

        {/* Primary Focus Tags */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="flex flex-wrap gap-2 pt-5 sm:pt-6 pointer-events-auto"
        >
          {["Full-Stack Systems", "Interactive UI", "AI Workflows"].map((tag) => (
            <span
              key={tag}
              className="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono tracking-tight text-[#E8E6E4] bg-[#100E10]/95 border border-[#350D19]/70 backdrop-blur-sm hover:border-[#E24A6F] transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between pt-6 border-t border-[#350D19]/40 text-xs text-[#9E98A3]">
        <div className="space-y-0.5">
          <p className="font-mono text-[10px] text-[#E24A6F] uppercase tracking-wider font-medium">Coordinates</p>
          <p className="text-[#E8E6E4] font-sans text-xs">{siteConfig.developer.location}</p>
        </div>

        <a
          href="#narrative"
          className="inline-flex items-center gap-2 min-h-[44px] px-2 py-1 text-xs uppercase tracking-widest text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E24A6F]"
          aria-label="Scroll down to narrative section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#E24A6F] animate-bounce" />
        </a>
      </div>

      {/* 3D Arrow Studio Inspector Modal */}
      <ArrowInspectorModal
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
      />

      {/* 3D Futuristic Target Inspector Modal (Stage 2) */}
      <TargetPreviewModal
        isOpen={isTargetModalOpen}
        onClose={() => setIsTargetModalOpen(false)}
      />

      {/* 3D Arrow Flight Journey Preview Modal (Stage 3) */}
      <FlightJourneyPreviewModal
        isOpen={isFlightModalOpen}
        onClose={() => setIsFlightModalOpen(false)}
      />
    </section>
  )
}
