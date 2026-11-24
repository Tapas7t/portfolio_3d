import React from 'react'
import { capabilitiesConfig } from '../../config/services'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="capabilities" 
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Capabilities and Services"
    >
      <div className="space-y-6 mb-16 max-w-4xl">
        <SectionLabel number="04" label="Capabilities / Spectrum" />
        <EditorialHeading
          title="Disciplined execution across"
          italicWord="the modern stack."
          subtitle="Specialized capabilities engineered to deliver robust digital products from foundational database architecture through refined client interactions."
        />
      </div>

      {/* Central Visual Showcase Layout */}
      <div className="relative mt-12 lg:mt-20 min-h-[640px] flex items-center justify-center">
        {/* Central Visual Object (GSAP Scale & Rotate Target) */}
        <div 
          data-animate="central-core"
          className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#581526]/50 bg-gradient-to-tr from-[#350D19]/30 via-[#100E10] to-[#581526]/20 flex items-center justify-center shadow-2xl p-6 pointer-events-none will-change-transform"
          role="img"
          aria-label="Central Architectural Core"
        >
          {/* Inner Geometric Rings */}
          <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-[#E8E6E4]/20 flex items-center justify-center animate-[spin_25s_linear_infinite]">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-[#581526]/60 border-dashed animate-[spin_18s_linear_infinite_reverse]" />
          </div>
          
          {/* Central Emblem */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#581526]">CORE</span>
            <span className="font-serif italic text-2xl text-[#F7F5F2]">Engineering</span>
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#858187] mt-0.5">Discipline</span>
          </div>
        </div>

        {/* 6 Surrounding Capability Nodes (GSAP Stagger Target) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full lg:absolute lg:inset-0 pointer-events-auto">
          {capabilitiesConfig.map((cap, idx) => (
            <div
              key={cap.id}
              data-animate="cap-node"
              className={`p-6 border border-[#350D19]/50 bg-[#100E10]/90 backdrop-blur-md hover:border-[#581526] transition-all flex flex-col justify-between group will-change-transform ${
                idx === 0 ? "lg:self-start lg:justify-self-start" :
                idx === 1 ? "lg:self-start lg:justify-self-end" :
                idx === 2 ? "lg:self-center lg:justify-self-start" :
                idx === 3 ? "lg:self-center lg:justify-self-end" :
                idx === 4 ? "lg:self-end lg:justify-self-start" :
                "lg:self-end lg:justify-self-end"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-[#581526] font-medium">[0{idx + 1}]</span>
                  <span className="w-2 h-2 rounded-full bg-[#350D19] group-hover:bg-[#581526] transition-colors" />
                </div>
                <h3 className="font-serif text-2xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors mb-1">
                  {cap.title}
                </h3>
                <p className="font-sans text-xs uppercase tracking-wider text-[#858187] mb-3">
                  {cap.tagline}
                </p>
                <p className="font-sans text-xs sm:text-sm text-[#E8E6E4] font-light leading-relaxed">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
