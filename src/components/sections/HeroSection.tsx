import React, { useState, useEffect } from 'react'
import { siteConfig } from '../../config/site'
import { HeroScene, type HeroViewMode } from '../../scenes/hero/HeroScene'
import { ArrowInspectorModal } from '../../scenes/arrow/ArrowInspectorModal'
import { TargetPreviewModal } from '../../scenes/target/TargetPreviewModal'
import { FlightJourneyPreviewModal } from '../../scenes/arrow/FlightJourneyPreviewModal'
import { ArrowDown } from 'lucide-react'

export const HeroSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<HeroViewMode>('arrow')
  const [isInspectorOpen, setIsInspectorOpen] = useState(false)
  const [isTargetModalOpen, setIsTargetModalOpen] = useState(false)
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash === '#inspector' || window.location.search.includes('inspector')) {
        setIsInspectorOpen(true)
      } else if (window.location.hash === '#target' || window.location.search.includes('target')) {
        setIsTargetModalOpen(true)
      } else if (window.location.hash === '#flight' || window.location.search.includes('flight')) {
        setIsFlightModalOpen(true)
      }
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-5 sm:px-12 max-w-[1440px] mx-auto overflow-hidden bg-gradient-to-b from-[#100E10] via-[#1A0910] to-[#100E10]"
      aria-label="Cinematic 3D Hero"
    >
      {/* 3D Canvas - Right / Center-Right Composition */}
      <div
        className="absolute inset-0 z-0 flex items-center justify-end pointer-events-auto"
        aria-hidden="true"
      >
        <div className="w-full lg:w-[62%] h-full max-h-[880px] relative translate-x-2 sm:translate-x-6 lg:translate-x-14 opacity-80 sm:opacity-95 lg:opacity-100 transition-opacity">
          <HeroScene className="w-full h-full" viewMode={viewMode} />
        </div>
      </div>

      {/* Top Metadata Line & Interactive 3D Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 sm:pt-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#350D19] bg-[#100E10]/90 backdrop-blur-sm text-[11px] sm:text-xs font-sans text-[#E8E6E4]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{siteConfig.developer.availabilityStatus}</span>
          </div>

          {/* Quick 3D View Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-full border border-[#350D19] bg-[#100E10]/90 backdrop-blur-sm text-xs font-mono">
            <button
              onClick={() => setViewMode('arrow')}
              className={`px-3 py-1 rounded-full transition-all ${viewMode === 'arrow'
                ? 'bg-[#581526] text-white font-medium shadow-sm'
                : 'text-[#858187] hover:text-[#E8E6E4]'
                }`}
            >
              🏹 Arrow
            </button>
            <button
              onClick={() => setViewMode('target')}
              className={`px-3 py-1 rounded-full transition-all ${
                viewMode === 'target'
                  ? 'bg-[#581526] text-white font-medium shadow-sm'
                  : 'text-[#858187] hover:text-[#E8E6E4]'
              }`}
            >
              🎯 Target
            </button>
            <button
              onClick={() => setViewMode('sculpture')}
              className={`px-3 py-1 rounded-full transition-all ${viewMode === 'sculpture'
                ? 'bg-[#581526] text-white font-medium shadow-sm'
                : 'text-[#858187] hover:text-[#E8E6E4]'
                }`}
            >
              Sculpture
            </button>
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
            [ 01 / {viewMode === 'arrow' ? 'ARROW LAUNCH STANCE' : 'SCULPTURAL HERO'} ]
          </span>
        </div>
      </div>

      {/* Lower-Left Headline & Supporting Text */}
      <div
        data-animate="hero-content"
        className="relative z-10 mt-auto pt-16 sm:pt-20 pb-6 sm:pb-8 max-w-2xl pointer-events-none will-change-transform"
      >
        <p className="font-sans text-[11px] sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#858187] mb-3 sm:mb-4">
          Architectural Systems & Tactile Interfaces
        </p>

        {/* Responsive Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-[#F7F5F2] font-normal leading-[0.95] sm:leading-[0.93] tracking-tight drop-shadow-sm break-words">
          Building <span className="italic text-[#FFFFFF] block sm:inline">beyond the</span> ordinary.
        </h1>

        {/* Supporting Copy */}
        <p className="font-sans text-sm sm:text-base lg:text-lg text-[#E8E6E4] font-light mt-5 sm:mt-6 max-w-lg leading-relaxed">
          {siteConfig.developer.heroSupporting}
        </p>

        {/* Primary Focus Tags */}
        <div className="flex flex-wrap gap-2 pt-5 sm:pt-6 pointer-events-auto">
          {["Full-Stack Systems", "Interactive UI", "AI Workflows"].map((tag) => (
            <span
              key={tag}
              className="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono tracking-tight text-[#858187] bg-[#100E10]/95 border border-[#350D19]/70 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between pt-6 border-t border-[#350D19]/40 text-xs text-[#858187]">
        <div className="space-y-0.5">
          <p className="font-mono text-[10px] text-[#581526] uppercase tracking-wider">Coordinates</p>
          <p className="text-[#E8E6E4] font-sans text-xs">{siteConfig.developer.location}</p>
        </div>

        <a
          href="#narrative"
          className="inline-flex items-center gap-2 min-h-[44px] px-2 py-1 text-xs uppercase tracking-widest text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          aria-label="Scroll down to narrative section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#581526] animate-bounce" />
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
