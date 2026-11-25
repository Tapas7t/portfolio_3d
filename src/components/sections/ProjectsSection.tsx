import React from 'react'
import { projectsConfig } from '../../config/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ProjectCard } from '../ui/ProjectCard'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'

export const ProjectsSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 85%',
    end: 'top 12%',
    headingScale: 1.85,
    headingOrigin: 'left center',
    entranceStyle: 'showcase',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    layeredChildrenSelector: '[data-animate="project-visual"], [data-animate="project-info"]',
    scrub: 0.85,
  })

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 overflow-hidden text-[#191615]"
      aria-label="Selected Projects Showcase"
    >
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-6 mb-12 sm:mb-16 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel number="07" label="Selected Works / Case Studies" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="Practical software built for"
            italicWord="real operational needs."
            style="mask"
            subtitle="Three core full-stack platforms reflecting authentic scope, clear architecture, and measurable utility — without exaggerated metrics or fictional features."
          />
        </div>
      </div>

      {/* 3 Large Editorial Project Showcases */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projectsConfig.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
