import React from 'react'
import { capabilitiesConfig } from '../../config/services'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { TiltCard } from '../ui/TiltCard'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'
import { ArrowUpRight } from 'lucide-react'

export const ServicesSection: React.FC = () => {
  const cardGridRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 85%',
    stagger: 0.08,
    scaleFrom: 0.97,
  })
  return (
    <section 
      id="capabilities" 
      className="py-24 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Capabilities and Services"
    >
      <div className="space-y-6 mb-12 sm:mb-16 max-w-4xl">
        <SectionLabel number="04" label="Capabilities / Spectrum" />
        <EditorialHeading
          title="Disciplined execution across"
          italicWord="the modern stack."
          subtitle="Specialized capabilities engineered to deliver robust digital products from foundational database architecture through refined client interactions."
        />
      </div>

      {/* Central Visual Showcase Layout */}
      <div className="relative mt-8 sm:mt-12 lg:mt-20 min-h-0 lg:min-h-[640px] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
        {/* Central Visual Object */}
        <div 
          data-animate="central-core"
          className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border border-[#581526]/50 bg-gradient-to-tr from-[#350D19]/15 via-transparent to-[#581526]/10 backdrop-blur-[2px] flex items-center justify-center shadow-2xl p-4 sm:p-6 pointer-events-none will-change-transform mb-6 lg:mb-0"
          role="img"
          aria-label="Central Architectural Core"
        >
          {/* Inner Geometric Rings */}
          <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full border border-[#E8E6E4]/20 flex items-center justify-center animate-[spin_25s_linear_infinite]">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#581526]/60 border-dashed animate-[spin_18s_linear_infinite_reverse]" />
          </div>
          
          {/* Central Emblem */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#E24A6F] font-semibold">CORE</span>
            <span className="font-serif italic text-xl sm:text-2xl text-[#F7F5F2]">Engineering</span>
            <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-widest text-[#9E98A3] mt-0.5">Discipline</span>
          </div>
        </div>

        {/* 6 Capability Nodes with GSAP Staggered Entrance */}
        <div
          ref={cardGridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full lg:absolute lg:inset-0 pointer-events-auto"
        >
          {capabilitiesConfig.map((cap, idx) => (
            <div
              key={cap.id}
              data-reveal="card"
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
                spotlightColor="rgba(226, 74, 111, 0.09)"
                data-animate="cap-node"
                className="p-6 border border-[#350D19]/60 bg-gradient-to-b from-[#100E10]/95 to-[#12080D]/95 backdrop-blur-md hover:border-[#581526] hover:from-[#140A10] hover:to-[#1A0C14] flex flex-col justify-between group h-full transition-all duration-500"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#E24A6F] font-semibold">[0{idx + 1}]</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-[#9E98A3] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        Explore
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9E98A3] group-hover:text-[#E24A6F] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors mb-1">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-xs uppercase tracking-wider text-[#9E98A3] mb-3">
                    {cap.tagline}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-[#E8E6E4] font-light leading-relaxed">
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
