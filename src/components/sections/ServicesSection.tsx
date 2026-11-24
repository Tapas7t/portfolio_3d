import React from 'react'
import { motion } from 'framer-motion'
import { capabilitiesConfig } from '../../config/services'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { TiltCard } from '../ui/TiltCard'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export const ServicesSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()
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

        {/* 6 Capability Nodes (Desktop absolute positioning, Tablet/Mobile responsive grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full lg:absolute lg:inset-0 pointer-events-auto">
          {capabilitiesConfig.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 25, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              className={`h-full ${
                idx === 0 ? "lg:self-start lg:justify-self-start" :
                idx === 1 ? "lg:self-start lg:justify-self-end" :
                idx === 2 ? "lg:self-center lg:justify-self-start" :
                idx === 3 ? "lg:self-center lg:justify-self-end" :
                idx === 4 ? "lg:self-end lg:justify-self-start" :
                "lg:self-end lg:justify-self-end"
              }`}
            >
              <TiltCard
                maxTilt={5}
                scaleOnHover={1.02}
                spotlightColor="rgba(226, 74, 111, 0.09)"
                data-animate="cap-node"
                className="p-6 border border-[#350D19]/60 bg-[#100E10]/95 backdrop-blur-md hover:border-[#581526] flex flex-col justify-between group h-full transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#E24A6F] font-semibold">[0{idx + 1}]</span>
                    <span className="w-2 h-2 rounded-full bg-[#350D19] group-hover:bg-[#E24A6F] transition-colors" />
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
