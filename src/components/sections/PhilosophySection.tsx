import React from 'react'
import { philosophyConfig } from '../../config/philosophy'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'

export const PhilosophySection: React.FC = () => {
  return (
    <section 
      id="philosophy" 
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Engineering Philosophy"
    >
      <div className="space-y-6 mb-16 max-w-4xl">
        <SectionLabel number="06" label="Methodology / Process" />
        <EditorialHeading
          title="How I approach"
          italicWord="building."
          subtitle="A five-stage engineering discipline transforming ambiguities into reliable, maintainable software."
        />
      </div>

      {/* 5 Sequential Philosophy Stages (GSAP Stagger Target) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {philosophyConfig.map((stage) => (
          <div
            key={stage.number}
            data-animate="philosophy-step"
            className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#140A0F]/50 flex flex-col justify-between hover:border-[#581526] transition-colors group will-change-transform"
          >
            <div>
              <span className="font-mono text-sm text-[#E24A6F] font-semibold block mb-4">
                /{stage.number}
              </span>
              <h3 className="font-serif text-2xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors mb-2 leading-tight">
                {stage.title}
              </h3>
              <p className="font-sans text-xs uppercase tracking-wider text-[#9E98A3] mb-4">
                {stage.summary}
              </p>
              <ul className="space-y-2 text-xs text-[#E8E6E4] font-light leading-relaxed border-t border-[#350D19]/30 pt-4">
                {stage.principles.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E24A6F] mt-1.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
