import React from 'react'
import { technicalFactsConfig } from '../../config/skills'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'

export const TechnicalFactsSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 85%',
    end: 'top 15%',
    headingScale: 1.65,
    headingOrigin: 'left center',
    entranceStyle: 'ruled',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    layeredChildrenSelector: '[data-reveal="tech-item"]',
    scrub: 0.85,
  })

  return (
    <section 
      id="facts" 
      ref={sectionRef}
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 text-[#191615] overflow-hidden"
      aria-label="Technical Facts and Stack"
    >
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-6 mb-16 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel number="06" label="Technical Facts / Stack" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="Verified toolchain &"
            italicWord="active frontiers."
            style="fade-up"
            subtitle="A ruled inventory distinguishing production-tested technologies from domains currently under active investigation."
          />
        </div>
      </div>

      {/* Ruled Editorial Column Layout */}
      <div data-animate="facts-rule" className="border-t border-[#73503B]/25 divide-y divide-[#73503B]/20 will-change-transform">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#73503B]/20">
          {technicalFactsConfig.map((group) => (
            <div 
              key={group.category}
              data-cinematic="card"
              className={`group p-6 sm:p-8 flex flex-col justify-between will-change-transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:z-10 ${
                group.isExploring 
                  ? "bg-[#F0E6D6] hover:bg-[#EAE0D0] border-l-2 border-[#461B22]" 
                  : "bg-[#FBF8F3] hover:bg-[#F0E6D6] hover:border-b hover:border-[#461B22]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#73503B] group-hover:text-[#523828] transition-colors font-medium">
                    {group.isExploring ? "Exploratory" : "Core Skill"}
                  </span>
                  {group.isExploring ? (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-[#461B22] text-[#461B22] bg-[#FBF8F3] transition-all font-semibold">
                      R&D Focus
                    </span>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E0D5C1] group-hover:bg-[#C88A58] transition-all duration-300 group-hover:scale-125" />
                  )}
                </div>

                <h3 className="font-serif text-2xl text-[#461B22] group-hover:text-[#5A232C] transition-colors mb-6">
                  {group.category}
                </h3>

                <ul className="space-y-2.5 font-sans">
                  {group.technologies.map((tech) => (
                    <li 
                      key={tech}
                      data-reveal="tech-item"
                      className="group/item flex items-center justify-between text-xs sm:text-sm text-[#523828] pb-2 border-b border-[#73503B]/15 hover:border-[#461B22]/30 transition-colors will-change-transform"
                    >
                      <span className="font-mono group-hover/item:translate-x-1 group-hover/item:text-[#461B22] transition-all duration-200 inline-block font-medium">
                        {tech}
                      </span>
                      <span className="text-[#C88A58] font-mono text-[10px] font-semibold transition-transform duration-200 group-hover/item:scale-105">
                        {group.isExploring ? "Exploring" : "Active"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
