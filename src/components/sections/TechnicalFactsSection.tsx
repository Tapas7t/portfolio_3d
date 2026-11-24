import React from 'react'
import { technicalFactsConfig } from '../../config/skills'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const TechnicalFactsSection: React.FC = () => {
  const techGridRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 85%',
    stagger: 0.08,
    scaleFrom: 0.98,
  })

  return (
    <section 
      id="facts" 
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Technical Facts and Stack"
    >
      <div className="space-y-6 mb-16 max-w-4xl">
        <SectionLabel number="07" label="Technical Facts / Stack" />
        <EditorialHeading
          title="Verified toolchain &"
          italicWord="active frontiers."
          subtitle="A ruled inventory distinguishing production-tested technologies from domains currently under active investigation."
        />
      </div>

      {/* Ruled Editorial Column Layout (GSAP Stagger Target) */}
      <div className="border-t border-[#350D19]/60 divide-y divide-[#350D19]/40">
        <div ref={techGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#350D19]/40">
          {technicalFactsConfig.map((group) => (
            <div 
              key={group.category}
              data-reveal="card"
              className={`p-6 sm:p-8 flex flex-col justify-between will-change-transform ${
                group.isExploring ? "bg-[#350D19]/10 border-l border-[#581526]" : "bg-[#100E10]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#9E98A3]">
                    {group.isExploring ? "Exploratory" : "Core Skill"}
                  </span>
                  {group.isExploring && (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-[#E24A6F] text-[#F7F5F2] bg-[#581526]/40">
                      R&D Focus
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl text-[#F7F5F2] mb-6">
                  {group.category}
                </h3>

                <ul className="space-y-2.5 font-sans">
                  {group.technologies.map((tech) => (
                    <li 
                      key={tech}
                      className="flex items-center justify-between text-xs sm:text-sm text-[#E8E6E4] pb-2 border-b border-[#350D19]/20"
                    >
                      <span className="font-mono">{tech}</span>
                      <span className="text-[#E24A6F] font-mono text-[10px] font-medium">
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
