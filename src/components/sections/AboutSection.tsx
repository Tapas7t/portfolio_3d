import React from 'react'
import { siteConfig } from '../../config/site'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      className="py-24 sm:py-32 px-6 sm:px-12 max-w-[1360px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Engineering Philosophy and Background"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-5 space-y-6">
          <SectionLabel number="03" label="Philosophy & Approach" />
          <EditorialHeading
            title="Rigorous logic,"
            italicWord="tactile polish."
          />
        </div>

        {/* Right Column: Narrative & Principles */}
        <div className="lg:col-span-7 space-y-8 font-sans">
          <p className="font-serif italic text-2xl sm:text-3xl text-[#F7F5F2] leading-snug">
            "{siteConfig.developer.editorialStatement}"
          </p>

          <div className="space-y-4 text-sm sm:text-base text-[#858187] font-light leading-relaxed">
            {siteConfig.developer.narrativeBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Core Tenets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#350D19]/40">
            <div className="space-y-2">
              <h4 className="font-serif italic text-xl text-[#F7F5F2]">1. Architecture First</h4>
              <p className="text-xs text-[#858187] leading-relaxed">
                Prioritizing clean separation of concerns, explicit domain types, and maintainable data contracts over superficial shortcuts.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-serif italic text-xl text-[#F7F5F2]">2. Intentional Aesthetics</h4>
              <p className="text-xs text-[#858187] leading-relaxed">
                Employing 3D WebGL accents and motion to clarify relationships and elevate storytelling without obscuring content or degrading performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
