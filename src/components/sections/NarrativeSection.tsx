import React from 'react'
import { siteConfig } from '../../config/site'
import { SectionLabel } from '../ui/SectionLabel'

export const NarrativeSection: React.FC = () => {
  return (
    <section
      id="narrative"
      className="relative py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 overflow-hidden scroll-mt-20"
      aria-label="Narrative Statement"
    >
      {/* Decorative ambient backdrop shapes */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#581526]/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute left-12 bottom-8 w-64 h-64 rounded-full bg-[#350D19]/20 blur-2xl pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        <SectionLabel number="02" label="Narrative / Mindset" />

        {/* Large Editorial Statement */}
        <div className="space-y-6">
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F5F2] font-normal leading-[1.04] tracking-tight">
            Curiosity turns{' '}
            <span className="italic text-[#E8E6E4] block sm:inline underline decoration-[#581526] decoration-1 underline-offset-8">
              ideas into experiences.
            </span>
          </h2>
          <p className="font-sans text-base sm:text-xl text-[#858187] font-light max-w-3xl leading-relaxed">
            {siteConfig.developer.narrativeStatement}
          </p>
        </div>

        {/* Floating Geometric Card Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3">
            <span className="font-mono text-xs text-[#581526]">[01 / DISCOVERY]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Continuous Inquiry</h3>
            <p className="font-sans text-xs sm:text-sm text-[#858187] leading-relaxed">
              Diving deep into emerging protocols, database paradigms, and language features to solve concrete bottlenecks rather than chasing ephemeral hype.
            </p>
          </div>

          <div className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3">
            <span className="font-mono text-xs text-[#581526]">[02 / ENGINEERING]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Disciplined Architecture</h3>
            <p className="font-sans text-xs sm:text-sm text-[#858187] leading-relaxed">
              Writing defensively: structured schemas, explicit TypeScript types, clear error boundaries, and decoupled systems built to outlive initial deadlines.
            </p>
          </div>

          <div className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3">
            <span className="font-mono text-xs text-[#581526]">[03 / UTILITY]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Human Utility</h3>
            <p className="font-sans text-xs sm:text-sm text-[#858187] leading-relaxed">
              Every interface transition and database query exists for a person: reducing cognitive friction, clarifying data state, and empowering real tasks.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
