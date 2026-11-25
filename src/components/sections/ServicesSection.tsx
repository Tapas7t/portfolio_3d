import React from 'react'
import { capabilitiesConfig } from '../../config/services'
import { EditorialHeading } from '../ui/EditorialHeading'
import { TiltCard } from '../ui/TiltCard'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'
import { ArrowUpRight } from 'lucide-react'

export const ServicesSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 75%',
    end: 'bottom 45%',
    headingScale: 1.45,
    headingOrigin: 'left center',
    entranceStyle: 'stagger-depth',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    scrub: 1.0,
    motionScale: 1.1,
  })

  return (
    <section 
      id="capabilities" 
      ref={sectionRef}
      data-animate="capabilities-surface"
      className="py-24 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#461B22]/40 bg-gradient-to-b from-[#2C0D13]/95 via-[#3B141E]/95 to-[#2C0D13]/95 backdrop-blur-sm text-[#FBF8F3] rounded-2xl my-8 scroll-mt-20 overflow-hidden shadow-2xl will-change-transform"
      aria-label="Capabilities and Services"
    >
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-6 mb-12 sm:mb-16 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#E0D5C1] will-change-transform">
          <span className="text-[#C88A58] font-mono font-semibold tracking-wider">[04]</span>
          <span className="w-6 h-px bg-[#C88A58]/50" aria-hidden="true" />
          <span className="tracking-[0.22em] text-[#FBF8F3] font-medium">Capabilities / Spectrum</span>
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            dark
            disableReveal
            title="Disciplined execution across"
            italicWord="the modern stack."
            subtitle="Specialized capabilities engineered to deliver robust digital products from foundational database architecture through refined client interactions."
          />
        </div>
      </div>

      {/* Central Visual Showcase Layout */}
      <div className="relative mt-8 sm:mt-12 lg:mt-20 min-h-0 lg:min-h-[640px] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
        {/* Central Visual Object */}
        <div 
          data-animate="central-core"
          className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border border-[#C88A58]/40 bg-gradient-to-tr from-[#191615]/80 via-transparent to-[#461B22]/40 backdrop-blur-[2px] flex items-center justify-center shadow-2xl p-4 sm:p-6 pointer-events-none will-change-transform mb-6 lg:mb-0"
          role="img"
          aria-label="Central Architectural Core"
        >
          {/* Inner Geometric Rings */}
          <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full border border-[#C88A58]/30 flex items-center justify-center animate-[spin_25s_linear_infinite] motion-reduce:animate-none">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#E0D5C1]/40 border-dashed animate-[spin_18s_linear_infinite_reverse] motion-reduce:animate-none" />
          </div>
          
          {/* Central Emblem */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#C88A58] font-semibold">CORE</span>
            <span className="font-serif italic text-xl sm:text-2xl text-[#FBF8F3]">Engineering</span>
            <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-widest text-[#E0D5C1] mt-0.5">Discipline</span>
          </div>
        </div>

        {/* 6 Capability Nodes with Staggered Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full lg:absolute lg:inset-0 pointer-events-auto">
          {capabilitiesConfig.map((cap, idx) => (
            <div
              key={cap.id}
              data-cinematic="card"
              className={`h-full will-change-transform ${
                idx === 0 ? "lg:self-start lg:justify-self-start" :
                idx === 1 ? "lg:self-start lg:justify-self-end" :
                idx === 2 ? "lg:self-center lg:justify-self-start" :
                idx === 3 ? "lg:self-center lg:justify-self-end" :
                idx === 4 ? "lg:self-end lg:justify-self-start" :
                "lg:self-end lg:justify-self-end"
              }`}
            >
              <TiltCard
                maxTilt={4}
                scaleOnHover={1.018}
                spotlightColor="rgba(200, 138, 88, 0.12)"
                data-animate="cap-node"
                className="p-6 border border-[#5A232C] bg-[#191615]/90 backdrop-blur-md hover:border-[#C88A58] hover:bg-[#24171A] flex flex-col justify-between group h-full transition-all duration-500 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#C88A58] font-semibold">[0{idx + 1}]</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-[#E0D5C1] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        Explore
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E0D5C1] group-hover:text-[#C88A58] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-[#FBF8F3] group-hover:text-[#FFFFFF] transition-colors mb-1">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-xs uppercase tracking-wider text-[#C88A58] mb-3">
                    {cap.tagline}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-[#E0D5C1] font-normal leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
