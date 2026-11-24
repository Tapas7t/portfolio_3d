import React from 'react'
import { projectsConfig } from '../../config/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ProjectCard } from '../ui/ProjectCard'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const ProjectsSection: React.FC = () => {
  const cardGridRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 85%',
    stagger: 0.12,
    scaleFrom: 0.98,
  })

  return (
    <section 
      id="projects" 
      className="py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Selected Projects Showcase"
    >
      <div className="space-y-6 mb-12 sm:mb-16 max-w-4xl">
        <SectionLabel number="05" label="Selected Works / Case Studies" />
        <EditorialHeading
          title="Practical software built for"
          italicWord="real operational needs."
          subtitle="Three core full-stack platforms reflecting authentic scope, clear architecture, and measurable utility — without exaggerated metrics or fictional features."
        />
      </div>

      {/* 3 Large Editorial Project Showcases (Responsive Grid: 1 col on mobile, 2 col on tablet, 3 col on desktop) */}
      <div ref={cardGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projectsConfig.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
