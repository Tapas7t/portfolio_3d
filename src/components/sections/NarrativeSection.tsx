import React from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../../config/site'
import { SectionLabel } from '../ui/SectionLabel'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export const NarrativeSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()
  return (
    <section
      id="narrative"
      className="relative py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 overflow-hidden scroll-mt-20"
      aria-label="Narrative Statement"
    >
      {/* Decorative ambient backdrop shapes */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#581526]/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute left-12 bottom-8 w-64 h-64 rounded-full bg-[#350D19]/20 blur-2xl pointer-events-none" aria-hidden="true" />

      {/* Floating circular editorial badge (Desktop only) */}
      <div 
        className="absolute right-12 top-16 hidden lg:flex items-center justify-center w-24 h-24 rounded-full border border-[#581526]/50 bg-[#100E10]/80 backdrop-blur-md animate-[spin_20s_linear_infinite]"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#E8E6E4]">
          • CONTINUUM •
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto space-y-10 sm:space-y-12">
        <SectionLabel number="02" label="Narrative / Mindset" />

        {/* Large Editorial Statement with Line-by-Line Reveal */}
        <div data-animate="narrative-headline" className="space-y-5 sm:space-y-6 will-change-transform">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[#F7F5F2] font-normal leading-[1.05] tracking-tight break-words">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block will-change-transform"
              >
                Curiosity turns
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
                className="italic text-[#E8E6E4] inline-block underline decoration-[#E24A6F] decoration-1 underline-offset-8 will-change-transform"
              >
                ideas into experiences.
              </motion.span>
            </span>
          </h2>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="font-sans text-sm sm:text-lg md:text-xl text-[#9E98A3] font-light max-w-3xl leading-relaxed will-change-transform"
          >
            {siteConfig.developer.narrativeStatement}
          </motion.p>
        </div>

        {/* Floating Geometric Card Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-4 sm:pt-6">
          <div 
            data-animate="narrative-card"
            className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3 will-change-transform transition-colors hover:border-[#581526]"
          >
            <span className="font-mono text-xs text-[#E24A6F] font-semibold">[01 / DISCOVERY]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Continuous Inquiry</h3>
            <p className="font-sans text-xs sm:text-sm text-[#9E98A3] leading-relaxed font-light">
              Diving deep into emerging protocols, database paradigms, and language features to solve concrete bottlenecks rather than chasing ephemeral hype.
            </p>
          </div>

          <div 
            data-animate="narrative-card"
            className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3 will-change-transform transition-colors hover:border-[#581526]"
          >
            <span className="font-mono text-xs text-[#E24A6F] font-semibold">[02 / ENGINEERING]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Disciplined Architecture</h3>
            <p className="font-sans text-xs sm:text-sm text-[#9E98A3] leading-relaxed font-light">
              Writing defensively: structured schemas, explicit TypeScript types, clear error boundaries, and decoupled systems built to outlive initial deadlines.
            </p>
          </div>

          <div 
            data-animate="narrative-card"
            className="p-6 border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] to-[#160B11]/60 space-y-3 will-change-transform transition-colors hover:border-[#581526]"
          >
            <span className="font-mono text-xs text-[#E24A6F] font-semibold">[03 / UTILITY]</span>
            <h3 className="font-serif italic text-2xl text-[#F7F5F2]">Human Utility</h3>
            <p className="font-sans text-xs sm:text-sm text-[#9E98A3] leading-relaxed font-light">
              Every interface transition and database query exists for a person: reducing cognitive friction, clarifying data state, and empowering real tasks.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
