import React from 'react'
import { philosophyConfig } from '../../config/philosophy'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { TiltCard } from '../ui/TiltCard'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'

export const PhilosophySection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 75%',
    end: 'bottom 45%',
    headingScale: 1.35,
    headingOrigin: 'left center',
    entranceStyle: 'alternating',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    layeredChildrenSelector: '[data-reveal="principle-item"]',
    scrub: 1.0,
    motionScale: 1.0,
  })

  return (
    <section 
      id="philosophy" 
      ref={sectionRef}
      data-animate="philosophy-surface"
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 text-[#191615] overflow-hidden will-change-transform"
      aria-label="Engineering Philosophy"
    >
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-6 mb-16 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel number="05" label="Methodology / Process" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="How I approach"
            italicWord="building."
            style="scale-settle"
            subtitle="A five-stage engineering discipline transforming ambiguities into reliable, maintainable software."
          />
        </div>
      </div>

      {/* 5 Sequential Philosophy Stages with Restrained Alternating Entrance */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {philosophyConfig.map((stage) => (
          <div
            key={stage.number}
            data-cinematic="card"
            className="h-full will-change-transform"
          >
            <TiltCard
              maxTilt={4}
              scaleOnHover={1.018}
              spotlightColor="rgba(200, 138, 88, 0.10)"
              data-animate="philosophy-step"
              className="p-6 border border-[#E0D5C1] bg-[#FBF8F3] hover:border-[#461B22] flex flex-col justify-between hover:shadow-xl transition-all duration-500 group h-full shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm text-[#C88A58] font-semibold block">
                    /{stage.number}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0D5C1] group-hover:bg-[#C88A58] transition-all duration-300 group-hover:scale-125" />
                </div>
                <h3 className="font-serif text-2xl text-[#461B22] group-hover:text-[#5A232C] transition-colors mb-2 leading-tight">
                  {stage.title}
                </h3>
                <p className="font-sans text-xs uppercase tracking-wider text-[#73503B] mb-4 font-medium">
                  {stage.summary}
                </p>
                <ul className="space-y-2 text-xs text-[#523828] font-normal leading-relaxed border-t border-[#73503B]/20 pt-4">
                  {stage.principles.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      data-reveal="principle-item"
                      className="flex items-start gap-2 will-change-transform"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] mt-1.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  )
}
