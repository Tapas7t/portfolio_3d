import React from 'react'
import { skillsConfig } from '../../config/skills'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'

export const SkillsSection: React.FC = () => {
  return (
    <section 
      id="skills" 
      className="py-24 sm:py-32 px-6 sm:px-12 max-w-[1360px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Technical Skills and Technologies"
    >
      <div className="space-y-6 mb-16">
        <SectionLabel number="05" label="Technical Foundation" />
        <EditorialHeading
          title="Battle-tested tools for"
          italicWord="resilient execution."
          subtitle="A focused technology stack built around modern JavaScript/TypeScript, reactive frontend architectures, and battle-tested databases."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsConfig.map((category) => (
          <div
            key={category.title}
            className="p-8 border border-[#350D19]/40 bg-[#100E10] flex flex-col justify-between"
          >
            <div>
              <h3 className="font-serif text-2xl text-[#F7F5F2] mb-2">
                {category.title}
              </h3>
              <p className="font-sans text-xs text-[#858187] mb-6">
                {category.description}
              </p>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div 
                    key={skill.name}
                    className="p-3 bg-[#160B11]/40 border border-[#350D19]/30 flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#E8E6E4]">
                        {skill.name}
                      </span>
                      {skill.isCore && (
                        <span className="text-[10px] font-mono text-[#581526] uppercase">
                          Core
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-sans text-[#858187]">
                      {skill.focus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
