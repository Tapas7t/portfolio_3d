import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { HeroKineticTypography } from '../hero/HeroKineticTypography'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ArrowDown } from 'lucide-react'
import { scrollToAnchor } from '../../utils/navigation'

export const HeroSection: React.FC = () => {
  const [heroElement, setHeroElement] = useState<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      ref={setHeroElement}
      className="relative min-h-[240svh] w-full bg-gradient-to-b from-transparent via-[#FBF8F3]/30 to-transparent text-[#191615]"
      aria-label="Hero Section"
    >
      {/* Anchor alias for sitemap links */}
      <div id="overview" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      {/* 
        Sticky Viewport Container:
        Locks the editorial frame to 100svh using native CSS sticky positioning.
        Guarantees ZERO GSAP pin-spacers and zero layout jumps while scrubbing
        through all 3 kinetic typography states across the scroll track.
      */}
      <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-between pt-16 sm:pt-24 pb-6 sm:pb-10 px-4 sm:px-12 max-w-[1440px] mx-auto overflow-hidden pointer-events-none">
        
        {/* Top Row: Availability Status */}
        <div className="relative z-10 flex items-center justify-start pt-1 sm:pt-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full border border-[#E0D5C1] bg-[#FBF8F3]/95 backdrop-blur-sm text-[11px] sm:text-xs font-sans text-[#523828] shadow-sm">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#C88A58] animate-pulse" aria-hidden="true" />
            <span>{siteConfig.developer.availabilityStatus}</span>
          </div>
        </div>

        {/* 
          Two-Column Editorial Composition:
          - Left Column (55-58% width): Large editorial kinetic serif typography and supporting copy.
          - Right Column (42-45% width): Unobstructed open corridor reserved for the persistent 3D arrow.
        */}
        <div className="relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column: Kinetic Typography Experience */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-6 max-w-2xl">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58]" aria-hidden="true" />
              <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#73503B] font-medium">
                Full-Stack Engineering & Interaction
              </span>
            </div>

            {/* Kinetic Typography Rotator (Design -> Build -> Innovate) */}
            <HeroKineticTypography
              triggerElement={heroElement}
              prefersReducedMotion={prefersReducedMotion}
            />

            {/* Focus Tags */}
            <div className="flex flex-wrap gap-2 pt-2 pointer-events-auto">
              {['Full-Stack Systems', 'Interactive UI', 'AI Workflows'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono tracking-tight text-[#523828] bg-[#FBF8F3] border border-[#E0D5C1] shadow-sm hover:border-[#461B22] transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Corridor for the 3D Metallic Arrow */}
          <div
            className="hidden lg:block lg:col-span-5 xl:col-span-5 pointer-events-none"
            aria-hidden="true"
          >
            {/* Intentionally preserved as open space — the Three.js Canvas renders the arrow here */}
          </div>
        </div>

        {/* Bottom Row: Coordinates & Amber-Accented Scroll Indicator */}
        <div className="relative z-10 flex items-end justify-between pt-4 border-t border-[#73503B]/20 text-xs text-[#73503B]">
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] text-[#C88A58] uppercase tracking-wider font-semibold">
              Coordinates
            </p>
            <p className="text-[#523828] font-sans text-xs">{siteConfig.developer.location}</p>
          </div>

          {/* Small Scroll Indicator with Burgundy Text & Warm Amber Accent */}
          <a
            href="#narrative"
            onClick={(e) => {
              e.preventDefault()
              scrollToAnchor('#narrative', { offset: -30, duration: 1.2 })
            }}
            className="group inline-flex items-center gap-2.5 min-h-[44px] px-4 py-1.5 rounded-full border border-[#E0D5C1] bg-[#FBF8F3]/90 hover:bg-[#FBF8F3] hover:border-[#461B22] text-xs font-mono uppercase tracking-widest text-[#461B22] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] pointer-events-auto cursor-pointer"
            aria-label="Scroll down to advance through hero into narrative"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] animate-pulse" aria-hidden="true" />
            <span>Scroll to advance</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:translate-y-0.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
