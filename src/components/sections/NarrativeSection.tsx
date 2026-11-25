import React from 'react'
import { siteConfig } from '../../config/site'
import { SectionLabel } from '../ui/SectionLabel'
import { TiltCard } from '../ui/TiltCard'
import { useTextReveal } from '../../hooks/useTextReveal'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const NarrativeSection: React.FC = () => {
  const narrativeHeaderRef = useTextReveal<HTMLDivElement>({
    start: 'top 85%',
    toggleActions: 'play reverse play reverse',
  })
  const narrativeCardsRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 85%',
    stagger: 0.10,
    scaleFrom: 0.98,
  })

  return (
    <section
      id="narrative"
      className="relative py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 overflow-hidden scroll-mt-20 text-[#191615]"
      aria-label="Narrative Statement"
    >
      {/* Decorative ambient backdrop shapes */}
      <div className="absolute right-0 sm:right-8 top-1/2 -translate-y-1/2 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#C88A58]/5 blur-3xl pointer-events-none motion-reduce:hidden" aria-hidden="true" />
      <div className="absolute left-0 sm:left-12 bottom-8 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-[#461B22]/5 blur-2xl pointer-events-none motion-reduce:hidden" aria-hidden="true" />

      {/* Floating circular editorial badge (Desktop only) */}
      <div 
        className="absolute right-12 top-16 hidden lg:flex items-center justify-center w-24 h-24 rounded-full border border-[#E0D5C1] bg-[#FBF8F3]/80 backdrop-blur-md animate-[spin_20s_linear_infinite] motion-reduce:animate-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#73503B]">
          • CONTINUUM •
        </span>
      </div>

      <div data-animate="narrative-content" className="relative z-10 max-w-5xl mx-auto space-y-10 sm:space-y-12 will-change-transform">
        <div ref={narrativeHeaderRef} className="space-y-6">
          <SectionLabel number="02" label="Narrative / Mindset" />

          {/* Large Editorial Statement with Line-by-Line Reveal */}
          <div data-animate="narrative-headline" className="space-y-5 sm:space-y-6 will-change-transform">
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[#461B22] font-normal leading-[1.05] tracking-tight break-words">
              <span className="block overflow-hidden py-0.5">
                <span
                  data-reveal="line"
                  className="inline-block will-change-transform"
                >
                  Curiosity turns
                </span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span
                  data-reveal="line"
                  className="italic text-[#5A232C] inline-block underline decoration-[#C88A58] decoration-1 underline-offset-8 will-change-transform"
                >
                  ideas into experiences.
                </span>
              </span>
            </h2>
            <p
              data-reveal="paragraph"
              className="font-sans text-sm sm:text-lg md:text-xl text-[#523828] font-normal max-w-3xl leading-relaxed will-change-transform"
            >
              {siteConfig.developer.narrativeStatement}
            </p>
          </div>
        </div>

        {/* Floating Geometric Card Breakdown with GSAP Staggered Entrance & 3D Tilt */}
        <div ref={narrativeCardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-4 sm:pt-6">
          {[
            {
              num: '[01 / DISCOVERY]',
              title: 'Continuous Inquiry',
              desc: 'Diving deep into emerging protocols, database paradigms, and language features to solve concrete bottlenecks rather than chasing ephemeral hype.',
            },
            {
              num: '[02 / ENGINEERING]',
              title: 'Disciplined Architecture',
              desc: 'Writing defensively: structured schemas, explicit TypeScript types, clear error boundaries, and decoupled systems built to outlive initial deadlines.',
            },
            {
              num: '[03 / UTILITY]',
              title: 'Human Utility',
              desc: 'Every interface transition and database query exists for a person: reducing cognitive friction, clarifying data state, and empowering real tasks.',
            },
          ].map((card, i) => (
            <div
              key={i}
              data-reveal="card"
              className="h-full will-change-transform"
            >
              <TiltCard
                maxTilt={6}
                scaleOnHover={1.02}
                spotlightColor="rgba(200, 138, 88, 0.10)"
                data-animate="narrative-card"
                className="h-full p-6 border border-[#E0D5C1] bg-[#FBF8F3] space-y-3 transition-colors hover:border-[#461B22] shadow-sm hover:shadow-md"
              >
                <span className="font-mono text-xs text-[#C88A58] font-semibold">{card.num}</span>
                <h3 className="font-serif italic text-2xl text-[#461B22]">{card.title}</h3>
                <p className="font-sans text-xs sm:text-sm text-[#523828] leading-relaxed font-normal">
                  {card.desc}
                </p>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
